export const promoCodes = {
  MERCH10: { percent: 10 },
  MERCH20: { percent: 20 },
}

export function findPromoCode(value) {
  const code = String(value || '').trim().toUpperCase()
  const promo = promoCodes[code]
  if (!promo) return null
  return { code, percent: promo.percent }
}
