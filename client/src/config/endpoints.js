const CLOUD_URL = "https://live-chat-application-byd9.onrender.com";

const isPrivateIPv4 = (host = "") => {
  return /^(192\.168\.|10\.|172\.(1[6-9]|2\d|3[0-1])\.)/.test(host);
};

const isLocalHost = (host = "") => {
  return host === "localhost" || host === "127.0.0.1" || host === "::1";
};

const isVercelHost = (host = "") => {
  return /(^|\.)vercel\.app$/i.test(host);
};

const normalizeUrl = (value = "") => value.trim().replace(/\/$/, "");

const isFrontendLikeUrl = (value = "") => {
  try {
    const url = new URL(normalizeUrl(value));
    return url.origin === window.location.origin || isVercelHost(url.hostname);
  } catch {
    return false;
  }
};

const resolveDefaultBaseUrl = () => {
  const host = window.location.hostname;

  if (isLocalHost(host) || isPrivateIPv4(host)) {
    return `http://${host}:9006`;
  }

  return CLOUD_URL;
};

const defaultBaseUrl = resolveDefaultBaseUrl();

const configuredApiUrl = normalizeUrl(import.meta.env.VITE_API_URL || "https://live-chat-application-byd9.onrender.com");
const configuredSocketUrl = normalizeUrl(import.meta.env.VITE_SOCKET_URL || "https://live-chat-application-byd9.onrender.com");

export const API_URL = configuredApiUrl && !isFrontendLikeUrl(configuredApiUrl) ? configuredApiUrl : defaultBaseUrl;
export const SOCKET_URL = configuredSocketUrl && !isFrontendLikeUrl(configuredSocketUrl)
  ? configuredSocketUrl
  : API_URL;
