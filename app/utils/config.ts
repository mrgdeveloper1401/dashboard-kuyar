// app/utils/config.ts
const backendUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
const dockerUrl = process.env.INTERNAL_API_URL;

export const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL;

const isDev = process.env.NODE_ENV === "development";

export const baseUrl = isDev ? backendUrl : dockerUrl;
