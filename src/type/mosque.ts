export interface Activity {
  activity_id: number;
  name: string;
  details: string;
  mosque_id: number;
  mosque?: Mosque;
}

export interface MosqueImage {
  image_id: number;
  image_url: string;
  mosque_id: number;
  mosque?: Mosque;
}

export interface Rating {
  rating_id: number;
  rating_value: number;
  comment: string;
  user_id: number;
  mosque_id: number;
  user?: User;
  mosque?: Mosque;
}

export interface Service {
  service_id: number;
  service_name: string;
  description: string;
  mosque_id: number;
  mosque?: Mosque;
}

export interface User {
  user_id: number;
  name_user: string;
  email: string;
  password: string;
  phone_number: string;
  ratings?: Rating[];
}

export interface Mosque {
  mosque_id: number;
  name_mosque: string;
  address: string;
  latitude: number;
  longitude: number;
  phone_number: string;
  is_historical: boolean;
  activities?: Activity[];
  mosque_images?: MosqueImage[];
  ratings?: Rating[];
  services?: Service[];
  

}
