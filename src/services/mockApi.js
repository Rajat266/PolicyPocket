import { CLAIMS, DEMO_USER, POLICIES } from '../data/mockData';

function wait(data, ms = 500) {
  return new Promise(resolve => {
    setTimeout(() => resolve(data), ms);
  });
}

export async function mockLogin(email, password) {
  await wait(null, 400);
  const emailMatches =
    String(email || '')
      .trim()
      .toLowerCase() === DEMO_USER.email;
  const passwordMatches = password === DEMO_USER.password;
  if (!emailMatches || !passwordMatches) {
    return {
      ok: false,
      message: 'Email or password does not match the demo account.',
    };
  }
  return {
    ok: true,
    user: {
      email: DEMO_USER.email,
      name: DEMO_USER.name,
    },
  };
}

export function fetchPolicies() {
  return wait(POLICIES.map(policy => ({ ...policy })));
}

export function fetchClaims() {
  return wait(
    CLAIMS.map(claim => ({
      ...claim,
      documents: claim.documents.map(document => ({ ...document })),
    })),
  );
}

export function createClaim(draft) {
  const claim = {
    id: `CLM-${Date.now().toString().slice(-5)}`,
    policyId: draft.policyId,
    policyNumber: draft.policyNumber,
    claimType: draft.claimType,
    incidentDate: draft.incidentDate,
    description: draft.description.trim(),
    documents: draft.documents.map(document => ({ ...document })),
    status: 'Submitted',
    createdAt: new Date().toISOString(),
  };
  return wait(claim, 400);
}
