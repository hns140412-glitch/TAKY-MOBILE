// /api/family/badges — OBSERVE (an app reports an explicit child action) and LIST (the child's 60-badge codex).
import googleAuthLibrary from 'google-auth-library';
import { getStore, getDeployStore } from '@netlify/blobs';
import { readCentralConfig, notConfigured } from './_central_host.mjs';
import { createDriveClient, createDriveMembershipProvider } from './_central_drive.mjs';
import { createDeviceTokens, deviceAwareOAuthClient, subjectVerifier } from './_family_device.mjs';
import { createFamilyBadgesHandler } from './_family_badges.mjs';

const STORE = 'taky-family-badges';
function badgeStore() {
  // Production keeps one store across deploys; previews get their own so tests never touch real awards.
  return globalThis.Netlify?.context?.deploy?.context === 'production' ? getStore(STORE, { consistency: 'strong' }) : getDeployStore(STORE);
}

export function familyBadgesFor({ config = readCentralConfig(), fetchImpl, oauth2Client, store } = {}) {
  if (config.missing.length) return { ok: false, missing: config.missing };
  const drive = createDriveClient({ ...config.drive, ...(fetchImpl ? { fetchImpl } : {}) });
  const client = deviceAwareOAuthClient(oauth2Client || new googleAuthLibrary.OAuth2Client(), createDeviceTokens(config.ticketSecret));
  return { ok: true, handle: createFamilyBadgesHandler({ verifySubject: subjectVerifier(client, config.clientIds),
    lookupMemberships: createDriveMembershipProvider({ drive, folderId: config.folderId }), store: store || badgeStore(), allowedOrigins: config.allowedOrigins }) };
}

export default async request => { const c = familyBadgesFor(); return c.ok ? c.handle(request) : notConfigured(c.missing); };
// Netlify reads this statically at build time: it must be a string literal.
export const config = { path: '/api/family/badges' };
