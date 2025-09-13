import { apiClient } from "../utils/api";

export const getMosqueRatings = async (mosqueId: string) => {
  const res = await apiClient.get("/rating/mosques/ratings", {
    params: { id: mosqueId },
  });
  return res.data.ratings;
};

export const addMosqueRating = async (payload: {
  mosque_id: string;
  user_id: number;
  rating_value: number;
  comment: string;
}) => {
  return apiClient.post("/rating/mosques/ratings", payload);
};

export const deleteMosqueRating = async (ratingId: number) => {
  return apiClient.delete(`/rating/mosques/${ratingId}`);
};
