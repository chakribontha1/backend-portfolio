/**
 * API utility — all requests use RELATIVE paths.
 * In production: CloudFront routes /api/* → EC2/Nginx → Express.
 * In development: Vite dev server proxies /api/* → localhost:5000.
 * ZERO CORS issues in both environments.
 */

const BASE_URL = "/api";

const request = async (endpoint, options = {}) => {
  const url = `${BASE_URL}${endpoint}`;
  const config = {
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options,
  };
  const response = await fetch(url, config);
  const data = await response.json();
  if (!response.ok) {
    const error = new Error(data.message || "Something went wrong");
    error.status = response.status;
    error.errors = data.errors || [];
    throw error;
  }
  return data;
};

export const fetchProjects = async (params = {}) => {
  const query = new URLSearchParams(
    Object.fromEntries(Object.entries(params).filter(([, v]) => v !== undefined))
  ).toString();
  return request(`/projects${query ? "?" + query : ""}`);
};

export const fetchProjectById = async (id) => request("/projects/" + id);

export const submitContactForm = async (formData) =>
  request("/contact", { method: "POST", body: JSON.stringify(formData) });

export const checkHealth = async () => request("/health");
