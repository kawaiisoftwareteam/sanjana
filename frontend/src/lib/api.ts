export const API_URL =
  process.env.NEXT_PUBLIC_API_URL ??
  (process.env.NODE_ENV === "production"
    ? "/api-proxy.php?path="
    : "http://169.58.202.250:8090/api");
