import { useQuery } from "@tanstack/react-query";
import { getRecipeById } from "../api/recipes";

export default function useRecipe(id: string | undefined) {
  return useQuery({
    queryKey: ["recipes", id],
    queryFn: () => getRecipeById(Number(id)),
    enabled: !!id && !isNaN(Number(id)),
  });
}
