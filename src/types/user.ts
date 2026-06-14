export interface User {
  id: number;
  username: string;
  email: string;
  birthdate: string;
  favorite_food_ids: string[];
  photo_id: number | null;
}

export type FoodList = Record<string, string>;

export interface UserFormValues {
  username: string;
  email: string;
  birthdate: string;
  favorite_food_ids: number[];
  upload_photo: File | null;
}
