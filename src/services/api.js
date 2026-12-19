import categories from "../data/categories.json";
import dishes from "../data/dishes.json";
import deals from "../data/deals.json";
import reviews from "../data/reviews.json";
import deliverySlots from "../data/deliverySlots.json";
import faqs from "../data/faqs.json";
const BASE_URL = import.meta.env.VITE_API_BASE_URL;
const USE_MOCK = import.meta.env.VITE_USE_MOCK === "true";
// fake waiting time so you can SEE your loaders while using mock data
const wait = (ms = 400) => new Promise((resolve) => setTimeout(resolve, ms));
async function request(path, options = {}) {
  const response = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: { Accept: "application/json", ...options.headers },
  });
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  const json = await response.json();
  return json.data ?? json; // Laravel wraps lists in { data: [...] }
}
async function getList(path, mockData) {
  if (USE_MOCK) {
    await wait();
    return mockData;
  }
  return request(path);
}
export const getCategories = () => getList("/categories", categories);
export const getDishes = () => getList("/dishes", dishes);
export const getDeals = () => getList("/deals", deals);
export const getReviews = () => getList("/reviews", reviews);
export const getDeliverySlots = () => getList("/delivery-slots", deliverySlots);
export const getFaqs = () => getList("/faqs", faqs);
// validatePromo() is added at the bottom of this file in Step 9
