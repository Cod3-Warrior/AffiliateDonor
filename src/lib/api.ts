import axios, { AxiosError, AxiosRequestConfig, AxiosResponse } from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8080/api";

export interface ApiResponse<T> {
  data: T;
  status: number;
  message?: string;
}

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: false
});

type RequestConfig = AxiosRequestConfig & { skipAuth?: boolean };

api.interceptors.request.use((config: RequestConfig) => {
  if (config.skipAuth) {
    return config;
  }

  const token = localStorage.getItem("affiliatedonor_token");
  if (token) {
    config.headers = {
      ...config.headers,
      Authorization: `Bearer ${token}`
    };
  }
  return config;
});

api.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("affiliatedonor_token");
      localStorage.removeItem("affiliatedonor_user");
      if (window.location.pathname !== "/login") {
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);

async function handleRequest<T>(
  method: "get" | "post" | "put" | "delete",
  url: string,
  data?: unknown,
  config?: RequestConfig
): Promise<ApiResponse<T>> {
  try {
    const response = await api.request<T>({
      method,
      url,
      data,
      ...config
    });
    return {
      data: response.data,
      status: response.status,
      message: (response.data as any)?.message
    };
  } catch (error) {
    const axiosError = error as AxiosError;
    const message =
      (axiosError.response?.data as { message?: string })?.message ||
      axiosError.message ||
      "An unexpected error occurred";

    throw {
      status: axiosError.response?.status,
      message,
      data: axiosError.response?.data
    };
  }
}

export const http = {
  get: <T>(url: string, config?: RequestConfig) => handleRequest<T>("get", url, undefined, config),
  post: <T>(url: string, data?: unknown, config?: RequestConfig) => handleRequest<T>("post", url, data, config),
  put: <T>(url: string, data?: unknown, config?: RequestConfig) => handleRequest<T>("put", url, data, config),
  del: <T>(url: string, config?: RequestConfig) => handleRequest<T>("delete", url, undefined, config)
};

export default api;
