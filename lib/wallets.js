// Wallet accounts buyers send money to. Override with NEXT_PUBLIC_*_ACCOUNT in .env.local.
export const WALLET_ACCOUNTS = {
  easypaisa: process.env.NEXT_PUBLIC_EASYPAISA_ACCOUNT || "03107516474",
  jazzcash: process.env.NEXT_PUBLIC_JAZZCASH_ACCOUNT || "03010004273",
};
