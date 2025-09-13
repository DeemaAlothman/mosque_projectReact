import { useQuery } from "@tanstack/react-query";
import { fetchMosques } from "../servieces/mosque.services"; // عدّل المسار حسب هيكل مشروعك

export const useMosques = () => {
  return useQuery({
    queryKey: ["mosques"],
    queryFn: fetchMosques,
  });
};

