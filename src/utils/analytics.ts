export function calculateResponseRate(totalMessages: number, repliedMessages: number): number {
  if (totalMessages === 0) return 0;
  return Math.round((repliedMessages / totalMessages) * 100);
}

export function calculateEngagementScore(
  connections: number,
  messages: number,
  deals: number
): number {
  const weights = {
    connections: 0.3,
    messages: 0.3,
    deals: 0.4,
  };

  return Math.round(
    (connections * weights.connections +
    messages * weights.messages +
    deals * weights.deals) * 100
  );
}