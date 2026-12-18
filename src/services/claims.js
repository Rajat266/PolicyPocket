/**
 * Three-step claim timeline.
 * Submitted is always reached.
 * Under review is reached once someone is looking at the claim, and stays reached after a decision.
 * The last step is the outcome: Approved or Rejected. Until then it stays pending.
 */
export function buildTimeline(status) {
  const stage = status === 'Submitted' ? 0 : status === 'Under review' ? 1 : 2;
  const decisionLabel =
    status === 'Rejected'
      ? 'Rejected'
      : status === 'Approved'
      ? 'Approved'
      : 'Approved / Rejected';

  return [
    {
      key: 'submitted',
      label: 'Submitted',
      tone: 'done',
    },
    {
      key: 'review',
      label: 'Under review',
      tone: stage > 1 ? 'done' : stage === 1 ? 'current' : 'pending',
    },
    {
      key: 'decision',
      label: decisionLabel,
      tone:
        status === 'Rejected' ? 'rejected' : stage >= 2 ? 'done' : 'pending',
    },
  ];
}

export function isOpenClaim(claim) {
  return claim.status === 'Submitted' || claim.status === 'Under review';
}
