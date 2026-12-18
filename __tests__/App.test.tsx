import { CLAIMS, POLICIES } from '../src/data/mockData';
import { buildTimeline } from '../src/services/claims';
import { filterPolicies } from '../src/services/policies';

test('searches by policy number and filters by status', () => {
  const byNumber = filterPolicies(POLICIES, '100245', 'All');
  expect(byNumber).toHaveLength(1);
  expect(byNumber[0].policyNumber).toBe('PP-100245');

  const expired = filterPolicies(POLICIES, '', 'Expired');
  expect(expired.every(item => item.status === 'Expired')).toBe(true);
  expect(expired.length).toBeGreaterThan(0);

  const missed = filterPolicies(POLICIES, 'PP-000000', 'Active');
  expect(missed).toHaveLength(0);
});

test('claim timeline moves from submitted to a decision', () => {
  expect(buildTimeline('Submitted').map(step => step.tone)).toEqual([
    'done',
    'pending',
    'pending',
  ]);
  expect(buildTimeline('Under review')[1].tone).toBe('current');
  expect(buildTimeline('Approved')[2]).toMatchObject({
    label: 'Approved',
    tone: 'done',
  });
  expect(buildTimeline('Rejected')[2]).toMatchObject({
    label: 'Rejected',
    tone: 'rejected',
  });
  expect(CLAIMS.map(claim => claim.status)).toEqual([
    'Submitted',
    'Under review',
    'Approved',
    'Rejected',
  ]);
});
