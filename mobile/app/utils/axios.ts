import { useAuth } from "@clerk/expo";
import axios from "axios";
import * as Sentry from "@sentry/react-native";
import { useCallback } from "react";

const API_URL = "https://whisper-ijeje.sevalla.app/api";

// this is the same thing we did with useEffect setup but it's optimized version - it's better!!

const apiClient = axios.create({
  baseURL: API_URL,
  headers: { "Content-Type": "application/json" },
});

// Response interceptor registered once
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      Sentry.logger.error(
        Sentry.logger
          .fmt`API request failed: ${error.config?.method?.toUpperCase()} ${error.config?.url}`,
        {
          status: error.response.status,
          endpoint: error.config?.url,
          method: error.config?.method,
        },
      );
    } else if (error.request) {
      Sentry.logger.warn("API request failed - no response", {
        endpoint: error.config?.url,
        method: error.config?.method,
      });
    }
    return Promise.reject(error);
  },
);

export const useApi = () => {
  const { getToken } = useAuth();

  const apiWithAuth = useCallback(
    async <T>(config: Parameters<typeof apiClient.request>[0]) => {
      const token = await getToken();
      return apiClient.request<T>({
        ...config,
        headers: {
          ...config.headers,
          ...(token && { Authorization: `Bearer ${token}` }),
        },
      });
    },
    [getToken],
  );

  return { apiClient, apiWithAuth };
};
