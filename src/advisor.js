export function advise(awareness, day) {
  const price = 6;
  const stock = Math.round(100 - 10 * price + awareness);
  const adSpend = day === 9 ? 0 : 16; // day 9 is the 10th day

  return {
    price,
    stock,
    adSpend,
    why: {
      price: "Each ₹1 increase loses about 10 customers but earns more per cup. ₹6 balances the two.",
      stock: `We expect about ${stock} customers. Each unsold cup wastes ₹2.`,
      adSpend: day === 9
        ? "Ads only work from the next day, and this is the last one."
        : "₹16 adds about 8 customers tomorrow, and the effect halves each day after.",
    },
  };
}