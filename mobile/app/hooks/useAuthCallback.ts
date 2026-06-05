import { useApi } from "../utils/axios";
import { useMutation } from "@tanstack/react-query";

export const useAuthCallback = () => {
  const { apiWithAuth } = useApi();
  return useMutation({
    mutationFn: async () => {
      const { data } = await apiWithAuth({
        method: "POST",
        url: "/auth/callback",
      });
      return data;
    },
  });
};
