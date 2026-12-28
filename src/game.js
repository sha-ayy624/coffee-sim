export const NOISE = [3, -5, 0, 6, -2, -6, 4, 1, -3, 2];
export const COST_PER_CUP = 2;

export function simulateRound({ price, stock, adSpend }, awareness, noise) {
  const demand = Math.max(0, Math.round(100 - 10 * price + awareness + noise));
  const sold = Math.min(demand, stock);
  const lostSales = demand - sold; 
  const profit = price * sold - COST_PER_CUP * stock - adSpend;
  const nextAwareness = 0.5 * awareness + 2 * Math.sqrt(adSpend);

  return { demand, sold, lostSales, profit, nextAwareness };
}