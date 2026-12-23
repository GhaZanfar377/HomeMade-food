import categories from "../data/categories.json";
import dishes from "../data/dishes.json";
import deals from "../data/deals.json";
import reviews from "../data/reviews.json";
import deliverySlots from "../data/deliverySlots.json";
import faqs from "../data/faqs.json";
import cookProfile from "../data/cookProfile.json";
import { isDealActive } from "../utils/isDealActive";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;
const USE_MOCK = import.meta.env.VITE_USE_MOCK === "true";
// fake waiting time so you can SEE your loaders while using mock data
const wait = (ms = 400) => new Promise((resolve) => setTimeout(resolve, ms));
async function request(path, options = {}) {
  const response = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: { Accept: "application/json", ...options.headers },
  });
  if (!response.ok) {
    // Read the message Laravel sent (if any)
    const body = await response.json().catch(() => ({}));
    const error = new Error(
      body.message || `Request failed: ${response.status}`,
    );
    error.status = response.status;
    throw error;
  }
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
// Change the backend's deal shape into the shape our app uses
function toAppDeal(deal) {
  return {
    ...deal,
    title: deal.name,
    type: deal.deal_type,
    image: deal.items?.[0]?.dish?.image, // use the first dish's photo
    dish_ids: (deal.items || []).map((item) => item.dish_id),
  };
}

export async function getDeals() {
  const list = await getList("/deals", deals);
  return USE_MOCK ? list : list.map(toAppDeal);
}
export const getReviews = () => getList("/reviews", reviews);
export const getDeliverySlots = () => getList("/delivery-slots", deliverySlots);
export const getFaqs = () => getList("/faqs", faqs);
// No backend for this: always read the local JSON file
export const getCookProfile = () => Promise.resolve(cookProfile);

// Returns { valid, message, code, type, value, min_order_amount }
export async function validatePromo(code, subtotal) {
  const cleanCode = code.trim();

  if (!USE_MOCK) {
    try {
      const data = await request("/promo/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ promo_code: cleanCode, order_amount: subtotal }),
      });
      // Change his field names into the names our app uses
      return {
        valid: true,
        message: "Promo code applied!",
        code: data.promo_code,
        type: data.discount_type,
        value: data.discount_value,
        min_order_amount: data.min_order_amount || 0,
      };
    } catch (error) {
      // 422 means "bad code" or "order too small"
      if (error.status === 422) {
        return { valid: false, message: error.message };
      }
      throw error; // server down etc.
    }
  }

  await wait();

  const wanted = cleanCode.toLowerCase();
  const deal = deals.find(
    (d) => d.type !== "combo" && d.promo_code?.toLowerCase() === wanted,
  );

  if (!deal || !isDealActive(deal)) {
    return { valid: false, message: "This code is not valid or has expired" };
  }

  if (subtotal < deal.min_order_amount) {
    const missing = deal.min_order_amount - subtotal;
    return {
      valid: false,
      message: `Add Rs. ${missing.toLocaleString("en-PK")} more to use this code.`,
    };
  }

  return {
    valid: true,
    message: "Promo code applied!",
    code: deal.promo_code,
    type: deal.type,
    value: deal.discount_value,
    min_order_amount: deal.min_order_amount,
  };
}
