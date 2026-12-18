export const POLICY_FILTERS = ['All', 'Active', 'Expired', 'Cancelled'];

export function filterPolicies(policies, query, status) {
  const needle = String(query || '')
    .trim()
    .toLowerCase();
  return policies.filter(policy => {
    const statusMatches = status === 'All' || policy.status === status;
    const numberMatches =
      !needle || policy.policyNumber.toLowerCase().includes(needle);
    return statusMatches && numberMatches;
  });
}
