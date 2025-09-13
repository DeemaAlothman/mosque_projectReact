// import { apiClient } from "../utils/api"; // عدّل المسار حسب موقع الملف
// import type { Mosque } from "../type/mosque";

// export const fetchMosques = async (): Promise<Mosque[]> => {
//   const res = await apiClient.get<Mosque[]>("/mosques");
//   return res.data;
// };


import { apiClient } from "../utils/api";
import type { Mosque } from "../type/mosque";

interface FilterParams {
  name?: string;
  area?: string;
  services?: string[];
}



interface LoginPayload {
  name_user: string;
  password: string;
}

interface User {
  user_id: number;
  name_user: string;
  email: string;
  phone_number: string;
}

interface RegisterPayload {
  name_user: string;
  email: string;
  password: string;
  phone_number: string;
}

export const fetchFilteredMosques = async (
  filters: FilterParams,
  token: string
): Promise<Mosque[]> => {
  const res = await apiClient.get("/mosque/get_filtered_mosques", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    params: {
      name: filters.name || "",
      area: filters.area || "",
      services: (filters.services || []).join(","),
    },
  });

  return res.data.mosques;
};


export const fetchHistoricalMosques = async (): Promise<Mosque[]> => {
  const res = await apiClient.get("/mosque/historical");
  return res.data.mosques;
};


export const loginUser = async (payload: LoginPayload): Promise<string> => {
  const response = await apiClient.post("/auth/user_login", payload);
  return response.data.token; // فقط التوكين نرجعه
};


export const registerUser = async (payload: RegisterPayload): Promise<void> => {
  await apiClient.post("/auth/user_register", payload);
};

export const fetchUserProfile = async (): Promise<User> => {
  const response = await apiClient.get("/auth/profile");
  return response.data.user;
};




export const getMosqueById = async (id: string) => {
  const res = await apiClient.get(`/mosque/getById/${id}`);
  return res.data.mosque;
};

export const createMosque = async (data: any) => {
  return apiClient.post("/admin/mosques", data);
};

export const updateMosque = async (id: string, data: any) => {
  return apiClient.put(`/admin/mosques/${id}`, data);
};

export const addMosqueImage = async (mosqueId: number, imageUrl: string) => {
  return apiClient.post("/mosque_images/", {
    image_url: imageUrl,
    mosque_id: mosqueId,
  });
};

export const getMosqueDetails = async (id: string) => {
  const res = await apiClient.get(`/mosque/getById/${id}`);
  return res.data.mosque;
};

export const fetchAllMosques = async (): Promise<Mosque[]> => {
  const res = await apiClient.get("/mosque/getMosques");
  return res.data.mosques;
};

// حذف مسجد حسب ID
export const deleteMosqueById = async (id: number): Promise<void> => {
  await apiClient.delete(`/admin/mosques/${id}`);
};


export const addNewMosque = async (data: {
  name_mosque: string;
  address: string;
  phone_number: string;
  latitude: number;
  longitude: number;
  is_historical: boolean;
}) => {
  const res = await apiClient.post("/admin/mosques", data);
  return res.data;
};