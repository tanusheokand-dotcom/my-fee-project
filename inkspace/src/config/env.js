/**
 * Centralized public frontend environment configuration.
 * Only variables prefixed with VITE_ are exposed by Vite to client bundles.
 * Never store private API keys, tokens, or secrets in VITE_* variables.
 */
const rawEnv = import.meta.env;

function normalizeBaseUrl(url) {
  const trimmed = String(url || "").trim();
  if (!trimmed) return "";
  return trimmed.replace(/\/+$/, "");
}

export const ENV = Object.freeze({
  appName: rawEnv.VITE_APP_NAME || "InkSpace",
  appEnv: rawEnv.VITE_APP_ENV || rawEnv.MODE || "development",
  apiBaseUrl: normalizeBaseUrl(rawEnv.VITE_API_BASE_URL),
  enableDemoNotice: rawEnv.VITE_ENABLE_DEMO_NOTICE !== "false",
  isProduction: Boolean(rawEnv.PROD || rawEnv.NODE_ENV === "production"),
});

/**
 * Safely joins a relative API path with the configured VITE_API_BASE_URL.
 */
export function buildApiUrl(path = "") {
  const cleanPath = String(path).startsWith("/") ? path : `/${path}`;
  return ENV.apiBaseUrl ? `${ENV.apiBaseUrl}${cleanPath}` : cleanPath;
}
