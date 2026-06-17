import { useQuery } from "@tanstack/react-query";
import { getRecipes } from "../api/recipes";
export default function useRecipes(search?: string, category?: string) {
  return useQuery({
    queryKey: ["recipes", search, category],
    queryFn: () => getRecipes(search, category),
  });
}
