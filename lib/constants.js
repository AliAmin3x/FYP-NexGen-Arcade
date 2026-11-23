export const CATEGORIES = [
  "Action",
  "Adventure",
  "RPG",
  "Strategy",
  "Sports",
  "Racing",
  "Puzzle",
  "Simulation",
  "Battle Royale",
  "Open-World",
];

export const LISTING_TYPES = [
  { value: "recommended", label: "Standard" },
  { value: "featured", label: "Featured" },
];

export const GAME_STATUSES = ["Pending", "Approved", "Rejected"];

export const ORDER_STATUS = {
  AWAITING_PAYMENT: "awaiting_payment",
  PENDING_REVIEW: "pending_review",
  PAID: "paid",
  REJECTED: "rejected",
};

export const PAYMENT_METHODS = {
  card: { label: "Card", description: "Visa, Mastercard via Stripe" },
  easypaisa: { label: "EasyPaisa", description: "Mobile wallet transfer" },
  jazzcash: { label: "JazzCash", description: "Mobile wallet transfer" },
};

// Share of each sale kept by the platform; the rest goes to the developer.
export const PLATFORM_FEE = 0.2;
