import { useQuery } from "@tanstack/react-query";
import { getRecipes } from "../api/recipes";
export default function useRecipes() {
  return useQuery({
    queryKey: ["recipes"],
    queryFn: getRecipes,
  });
}
