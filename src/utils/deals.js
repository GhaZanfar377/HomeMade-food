import { toDateInputValue } from "./dateHelpers";
export function isDealActive(deal) {
  const today = toDateInputValue(new Date());
  return deal.start_date <= today && today <= deal.end_date;
}
