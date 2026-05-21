export function generateOrderNumber(sequence: number): string {
  const year = new Date().getFullYear();
  const padded = String(sequence).padStart(5, "0");
  return `SEA-${year}-${padded}`;
}

export async function getNextOrderNumber(db: {
  order: { count: () => Promise<number> };
}): Promise<string> {
  const count = await db.order.count();
  return generateOrderNumber(count + 1);
}
