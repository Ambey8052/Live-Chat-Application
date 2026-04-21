const CLOUD_URL = "https://live-chat-application-byd9.onrender.com";

const isPrivateIPv4 = (host = "") => {
  return /^(192\.168\.|10\.|172\.(1[6-9]|2\d|3[0-1])\.)/.test(host);
};

const isLocalHost = (host = "") => {
  return host === "localhost" || host === "127.0.0.1" || host === "::1";
};

const resolveDefaultBaseUrl = () => {
  const host = window.location.hostname;

  if (isLocalHost(host) || isPrivateIPv4(host)) {
    return `http://${host}:9006`;
  }

  return CLOUD_URL;
};

const defaultBaseUrl = resolveDefaultBaseUrl();

export const API_URL = import.meta.env.VITE_API_URL || defaultBaseUrl;
export const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || API_URL;
