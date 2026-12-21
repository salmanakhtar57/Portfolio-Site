const RAW_BASE_URL =
  process.env.NEXT_PUBLIC_BASE_URL || "https://salman-akhtar.vercel.app";

// Always without a trailing slash so paths can be appended safely.
export const BASE_URL = RAW_BASE_URL.replace(/\/+$/, "");
