// A deal is active if it is switched on AND today is between its dates
export function isDealActive(deal) {
  // "en-CA" gives today's local date as YYYY-MM-DD
  const today = new Date().toLocaleDateString("en-CA");

  return deal.is_active && deal.start_date <= today && deal.end_date >= today;
}
