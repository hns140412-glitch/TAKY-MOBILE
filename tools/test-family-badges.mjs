// /api/family/badges: verified family member only, exact-tuple matching, idempotent per source event, stars per
// distinct event, LIST returns all 60 with art. Run: node tools/test-family-badges.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs';
import crypto from 'node:crypto';
import { createFamilyBadgesHandler, progressFromCount, matchObservation } from '../netlify/functions/_family_badges.mjs';
import { BADGE_CATALOG } from '../netlify/functions/_badge_catalog.mjs';

function memStore() {
  const m = new Map();
  return { m, async list({ prefix }) { return { blobs: [...m.keys()].filter(k => k.startsWith(prefix)).map(key => ({ key })) }; },
    async setJSON(k, v) { m.set(k, JSON.stringify(v)); } };
}
const rows = { 'sub-child': [{ status: 'ACTIVE', family_id: 'fam1', self_member_id: 'kid1', role: 'CHILD' }],
  'sub-parent': [{ status: 'ACTIVE', family_id: 'fam1', self_member_id: 'mom', role: 'PARENT', learning_evidence_submit_member_ids: ['kid1'] }],
  'sub-other': [{ status: 'ACTIVE', family_id: 'fam2', self_member_id: 'kid9', role: 'CHILD' }] };
const tokens = { tokChildxxxxxxxxxxxx: 'sub-child', tokParentxxxxxxxxxxx: 'sub-parent', tokOtherxxxxxxxxxxxxx: 'sub-other' };
let t = 1_800_000_000_000;
const store = memStore();
const handle = createFamilyBadgesHandler({ verifySubject: async tok => { if (!tokens[tok]) throw new Error('bad'); return tokens[tok]; },
  lookupMemberships: async ({ subject }) => rows[subject] || [], store, allowedOrigins: ['https://ready.example'], now: () => t++ });
const call = (body, tok = 'tokChildxxxxxxxxxxxx', origin = 'https://ready.example') => handle(new Request('https://taky.example/api/family/badges', {
  method: 'POST', headers: { 'content-type': 'application/json', ...(tok ? { authorization: 'Bearer ' + tok } : {}), ...(origin ? { origin } : {}) }, body: JSON.stringify(body) }));
const obs = (slot, event_id) => { const b = BADGE_CATALOG[slot - 1]; return { contract_version: 'TAKY_BADGE_SOURCE_OBSERVATION_V1', event_id, app_id: b.matcher.app_id,
  event_family: b.matcher.event_family, behavior_code: b.matcher.behavior_code, source_contract_id: b.matcher.source_contract_id,
  occurred_at: new Date(t).toISOString(), evidence_ref: 'test:' + event_id, explicit_child_action: true, disposition: 'OBSERVATION_ONLY',
  badge_award_authorized: false, economy_mutation_authorized: false, catalog_activation_allowed: false }; };

// catalog + art
assert.equal(BADGE_CATALOG.length, 60);
for (const b of BADGE_CATALOG) {
  const bytes = fs.readFileSync(new URL('../badges/art/' + b.art, import.meta.url));
  assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'), b.art_sha256, 'art sha ' + b.slot);
  assert.ok(matchObservation({ app_id: b.matcher.app_id, event_family: b.matcher.event_family, behavior_code: b.matcher.behavior_code, source_contract_id: b.matcher.source_contract_id }).some(x => x.slot === b.slot));
}
assert.deepEqual(progressFromCount(0), { tier: null, stars: 0 });
assert.deepEqual(progressFromCount(1), { tier: 'GREEN', stars: 0 });
assert.deepEqual(progressFromCount(6), { tier: 'BLUE', stars: 0 });

// auth gates
assert.equal((await call({ action: 'LIST', family_id: 'fam1', member_id: 'kid1' }, null)).status, 401);
assert.equal((await call({ action: 'LIST', family_id: 'fam1', member_id: 'kid1' }, 'tokBadxxxxxxxxxxxxxxx')).status, 401);
assert.equal((await call({ action: 'LIST', family_id: 'fam1', member_id: 'kid1' }, 'tokOtherxxxxxxxxxxxxx')).status, 403);
assert.equal((await call({ action: 'LIST', family_id: 'fam1', member_id: 'mom' }, 'tokChildxxxxxxxxxxxx')).status, 403, 'child cannot read parent');
assert.equal((await call({ action: 'LIST', family_id: 'fam1', member_id: 'kid1' }, 'tokChildxxxxxxxxxxxx', 'https://evil.example')).status, 403);
assert.equal(store.m.size, 0);

// empty codex
let r = await (await call({ action: 'LIST', family_id: 'fam1', member_id: 'kid1' })).json();
assert.equal(r.total, 60); assert.equal(r.earned, 0); assert.match(r.badges[0].art_url, /\/badges\/art\/001\.webp$/);

// first award, duplicate send, second distinct event = star
r = await (await call({ action: 'OBSERVE', family_id: 'fam1', member_id: 'kid1', observations: [obs(47, 'ses_1:47')] })).json();
assert.equal(r.results[0].matched[0].slot, 47); assert.equal(r.results[0].matched[0].first, true); assert.equal(r.results[0].matched[0].tier, 'GREEN');
r = await (await call({ action: 'OBSERVE', family_id: 'fam1', member_id: 'kid1', observations: [obs(47, 'ses_1:47')] })).json();
assert.equal(r.results[0].matched[0].duplicate, true); assert.equal(r.results[0].matched[0].count, 1);
r = await (await call({ action: 'OBSERVE', family_id: 'fam1', member_id: 'kid1', observations: [obs(47, 'ses_2:47')] }, 'tokParentxxxxxxxxxxx')).json();
assert.equal(r.results[0].matched[0].first, false); assert.equal(r.results[0].matched[0].count, 2); assert.equal(r.results[0].matched[0].stars, 1);

// fail-closed observations
const bad = obs(13, 'ses_3:13'); bad.explicit_child_action = false;
const auth = obs(13, 'ses_3:13b'); auth.badge_award_authorized = true;
const wrong = obs(13, 'ses_3:13c'); wrong.source_contract_id = 'READY_SOMETHING_ELSE_V1';
r = await (await call({ action: 'OBSERVE', family_id: 'fam1', member_id: 'kid1', observations: [bad, auth, wrong] })).json();
assert.equal(r.results[0].ok, false); assert.equal(r.results[1].ok, false); assert.deepEqual(r.results[2].matched, []);
assert.equal((await call({ action: 'OBSERVE', family_id: 'fam1', member_id: 'kid1', observations: Array.from({ length: 13 }, (_, i) => obs(13, 'x' + i)) })).status, 400);

r = await (await call({ action: 'LIST', family_id: 'fam1', member_id: 'kid1' })).json();
assert.equal(r.earned, 1); const b47 = r.badges.find(b => b.slot === 47); assert.equal(b47.count, 2); assert.ok(b47.first_at && b47.last_at);
// another family never sees it
assert.equal([...store.m.keys()].every(k => k.startsWith('a/fam1/kid1/047/')), true);
console.log('PASS family badges: catalog 60 + art sha, auth gates, exact match, idempotent, stars, list');
