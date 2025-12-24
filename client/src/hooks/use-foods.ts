import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type CreateFoodRequest } from "@shared/routes";

export function useFoods() {
  return useQuery({
    queryKey: [api.foods.list.path],
    queryFn: async () => {
      const res = await fetch(api.foods.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch foods");
      return api.foods.list.responses[200].parse(await res.json());
    },
  });
}

export function useCreateFood() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: CreateFoodRequest) => {
      const res = await fetch(api.foods.create.path, {
        method: api.foods.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });
      if (!res.ok) {
        if (res.status === 400) {
          const error = api.foods.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Failed to create food");
      }
      return api.foods.create.responses[201].parse(await res.json());
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [api.foods.list.path] }),
  });
}
