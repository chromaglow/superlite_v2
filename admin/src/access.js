// The Worker's own login check. Cloudflare Access already stands in front; this holds if Access is ever
// switched off, misconfigured or bypassed.
import { createRemoteJWKSet, jwtVerify } from 'jose';

const HEADER = 'cf-access-jwt-assertion';
const keySets = new Map();   // one per team domain; jose refetches when it meets a key it does not know

function keysFor(team) {
  if (!keySets.has(team)) keySets.set(team, createRemoteJWKSet(new URL(`https://${team}/cdn-cgi/access/certs`)));
  return keySets.get(team);
}

/** @returns {Promise<{ ok: true } | { ok: false, why: string }>} `why` is for the log, never for the visitor */
export async function checkLogin(request, settings) {
  const token = request.headers.get(HEADER);
  if (!token) return { ok: false, why: 'no-token' };
  let claims;
  try {
    ({ payload: claims } = await jwtVerify(token, keysFor(settings.ACCESS_TEAM_DOMAIN), {
      algorithms: ['RS256'],
      issuer: `https://${settings.ACCESS_TEAM_DOMAIN}`,
      audience: settings.ACCESS_AUD,
      requiredClaims: ['exp', 'iat', 'sub', 'email'],
      clockTolerance: 5,
    }));
  } catch (error) {
    return { ok: false, why: typeof error?.code === 'string' ? error.code : 'token-check-failed' };
  }
  // "app" is a person's login to this one application. Service tokens have no person behind them, and
  // "org" is the team-wide session, which says nothing about this application.
  if (claims.type !== 'app' || !claims.sub || claims.common_name) return { ok: false, why: 'not-a-person' };
  if (typeof claims.email !== 'string' || claims.email.toLowerCase() !== settings.ALLOWED_EMAIL.toLowerCase()) {
    return { ok: false, why: 'wrong-email' };
  }
  return { ok: true };
}
