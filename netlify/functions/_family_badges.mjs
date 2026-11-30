// TAKY family badges: one place where the 60 exploration badges are awarded and read back.
// Taky 2026-11-30 picked "실제 획득까지": apps send explicit child-action observations, this server matches them to the
// catalog (exact tuple only, never a score/time/AI guess) and keeps an append-only award log per family member.
//
// Identity: the same verified family bearer every TAKY app already uses (/api/family/*). The server checks the Google
// subject + family membership itself, so a child can only write and read their own badges (adults: granted members).
// Storage: Netlify Blobs, one key per (member, badge, source event) so a repeated send never double-counts and there
// is no read-modify-write of a shared document.
import crypto from 'node:crypto';
import { BADGE_CATALOG } from './_badge_catalog.mjs';
import { validateBadgeObservation } from './_badge_transport_core.mjs';

export const BADGES_PATH = '/api/family/badges';
export const MAX_OBSERVATIONS = 12;
const ID = /^[A-Za-z0-9._:-]{1,64}$/;
const BEARER = /^Bearer ([A-Za-z0-9._~+/-]{16,4096}=*)$/;
const TIERS = ['GREEN', 'BLUE', 'RED', 'GOLD', 'PLATINUM'];
const pad = n => String(n).padStart(3, '0');
const seg = v => encodeURIComponent(String(v));
const tupleKey = m => [m.app_id, m.event_family, m.behavior_code, m.source_contract_id].map(x => String(x).toUpperCase()).join('|');
const BY_TUPLE = new Map();
for (const b of BADGE_CATALOG) {
  const k = tupleKey(b.matcher);
  BY_TUPLE.set(k, [...(BY_TUPLE.get(k) || []), b]);
}

// First award = tier GREEN, 0 stars. Every distinct later source event adds a star; five stars move up a tier.
export function progressFromCount(count = 0) {
  const n = Math.max(0, Math.floor(Number(count) || 0));
  if (!n) return { tier: null, stars: 0 };
  const re = n - 1, i = Math.min(TIERS.length - 1, Math.floor(re / 5));
  return { tier: TIERS[i], stars: i < TIERS.length - 1 ? re % 5 : Math.min(5, re - (TIERS.length - 1) * 5) };
}

export function matchObservation(observation) {
  return BY_TUPLE.get(tupleKey({ app_id: observation.app_id, event_family: observation.event_family,
    behavior_code: observation.behavior_code, source_contract_id: observation.source_contract_id })) || [];
}

// A CHILD only reaches itself; adults reach self + granted members (same rule as the central principal).
export function authorizedFor(rows, familyId) {
  const out = new Set();
  for (const r of Array.isArray(rows) ? rows : []) {
    if (r?.status !== 'ACTIVE' || r.family_id !== familyId || !r.self_member_id) continue;
    out.add(r.self_member_id);
    if (r.role !== 'CHILD') for (const g of r.learning_evidence_submit_member_ids || []) out.add(String(g));
  }
  return out;
}

export function createFamilyBadgesHandler({ verifySubject, lookupMemberships, store, allowedOrigins, now = () => Date.now() }) {
  const json = (status, body, cors) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'private, no-store, max-age=0', 'X-Content-Type-Options': 'nosniff', ...cors } });
  const base = (f, m) => `a/${seg(f)}/${seg(m)}/`;
  const evHash = (o) => crypto.createHash('sha256').update(o.app_id + '\n' + o.event_id).digest('hex').slice(0, 32);

  async function listAwards(family_id, member_id) {
    const by = new Map();
    const listed = await store.list({ prefix: base(family_id, member_id) });
    for (const { key } of listed.blobs || []) {
      const [slot, , ts] = key.slice(base(family_id, member_id).length).split('/');
      const n = Number(slot), t = Number(ts);
      if (!n || !t) continue;
      const cur = by.get(n) || { count: 0, first: Infinity, last: 0 };
      cur.count++; cur.first = Math.min(cur.first, t); cur.last = Math.max(cur.last, t); by.set(n, cur);
    }
    return by;
  }

  function view(b, a, origin) {
    const p = progressFromCount(a?.count || 0);
    return { slot: b.slot, badge_id: b.badge_id, title: b.title, detail: b.detail, category: b.category, nature: b.nature,
      app_id: b.matcher.app_id, art_url: new URL('/badges/art/' + b.art, origin).href, earned: !!a,
      count: a?.count || 0, first_at: a ? new Date(a.first).toISOString() : null, last_at: a ? new Date(a.last).toISOString() : null, ...p };
  }

  return async function handle(request) {
    const origin = request.headers.get('origin');
    if (origin && !allowedOrigins.includes(origin)) return json(403, { ok: false, reason: 'ORIGIN_NOT_ALLOWED' }, {});
    const cors = origin ? { 'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization', 'Vary': 'Origin' } : {};
    if (request.method === 'OPTIONS') return origin ? new Response(null, { status: 204, headers: cors }) : json(404, { ok: false }, {});
    if (request.method !== 'POST') return json(405, { ok: false, reason: 'METHOD_NOT_ALLOWED' }, cors);
    let body; try { body = await request.json(); } catch { return json(400, { ok: false, reason: 'INVALID_JSON' }, cors); }
    const family_id = String(body?.family_id || ''), member_id = String(body?.member_id || ''), action = String(body?.action || '');
    if (!ID.test(family_id) || !ID.test(member_id)) return json(400, { ok: false, reason: 'FAMILY_AND_MEMBER_REQUIRED' }, cors);
    if (!['OBSERVE', 'LIST'].includes(action)) return json(400, { ok: false, reason: 'ACTION_INVALID' }, cors);
    const m = String(request.headers.get('authorization') || '').trim().match(BEARER);
    if (!m) return json(401, { ok: false, reason: 'VERIFIED_BEARER_REQUIRED' }, cors);
    let rows;
    try { rows = await lookupMemberships({ provider: 'GOOGLE_OIDC', subject: await verifySubject(m[1]) }); }
    catch { return json(401, { ok: false, reason: 'BEARER_IDENTITY_VERIFICATION_FAILED' }, cors); }
    if (!Array.isArray(rows) || !rows.some(r => r?.status === 'ACTIVE')) return json(401, { ok: false, reason: 'VERIFIED_FAMILY_MEMBERSHIP_REQUIRED' }, cors);
    if (!authorizedFor(rows, family_id).has(member_id)) return json(403, { ok: false, reason: 'AUTHORIZED_MEMBER_REQUIRED' }, cors);
    const site = new URL(request.url).origin;
    try {
      if (action === 'LIST') {
        const by = await listAwards(family_id, member_id);
        const badges = BADGE_CATALOG.map(b => view(b, by.get(b.slot), site));
        return json(200, { ok: true, total: badges.length, earned: badges.filter(b => b.earned).length, badges }, cors);
      }
      const list = Array.isArray(body.observations) ? body.observations : [];
      if (!list.length || list.length > MAX_OBSERVATIONS) return json(400, { ok: false, reason: 'OBSERVATIONS_1_TO_' + MAX_OBSERVATIONS }, cors);
      const results = [];
      for (const raw of list) {
        let o; try { o = validateBadgeObservation(raw); } catch (e) { results.push({ event_id: String(raw?.event_id || ''), ok: false, reason: String(e.message || e) }); continue; }
        const matched = matchObservation(o);
        if (!matched.length) { results.push({ event_id: o.event_id, ok: true, matched: [] }); continue; }
        const awards = [];
        for (const b of matched) {
          const slotPrefix = `${base(family_id, member_id)}${pad(b.slot)}/`, evPrefix = `${slotPrefix}${evHash(o)}/`;
          const seen = await store.list({ prefix: evPrefix });
          let duplicate = (seen.blobs || []).length > 0;
          if (!duplicate) {
            await store.setJSON(`${evPrefix}${now()}`, { badge_id: b.badge_id, app_id: o.app_id, event_id: o.event_id, occurred_at: o.occurred_at,
              evidence_ref: o.evidence_ref, source_contract_id: o.source_contract_id });
          }
          const all = await store.list({ prefix: slotPrefix });
          const count = (all.blobs || []).length;
          awards.push({ slot: b.slot, badge_id: b.badge_id, title: b.title, detail: b.detail, category: b.category,
            art_url: new URL('/badges/art/' + b.art, site).href, first: !duplicate && count === 1, duplicate, count, ...progressFromCount(count) });
        }
        results.push({ event_id: o.event_id, ok: true, matched: awards });
      }
      return json(200, { ok: true, results }, cors);
    } catch (e) { if (process.env.TAKY_TEST_DEBUG) console.error(e); return json(503, { ok: false, reason: 'BADGE_STORE_UNAVAILABLE' }, cors); }
  };
}
