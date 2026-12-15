const ENV_API_URL = process.env.NEXT_PUBLIC_API_URL ?? "https://sanjanahr.com/api-proxy.php?path=";

export const API_URL =
  typeof window !== "undefined" && window.location.hostname.endsWith("sanjanahr.com")
    ? "/api-proxy.php?path="
    : ENV_API_URL;
