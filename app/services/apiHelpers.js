// app/services/apiHelpers.js
import apiClient from "./apiClient";

export const apiGet = (url) => apiClient.get(url);
export const apiPost = (url, data) => apiClient.post(url, data);
export const apiPut = (url, data) => apiClient.put(url, data);
export const apiDelete = (url) => apiClient.delete(url);
