import { API_URL } from '../config';
import type { FoodList, User, UserFormValues } from '../types/user';

function buildFormData(values: UserFormValues): FormData {
  const formData = new FormData();
  formData.append('username', values.username);
  formData.append('email', values.email);
  formData.append('birthdate', values.birthdate);

  values.favorite_food_ids.forEach((foodId) => {
    formData.append('favorite_food_ids[]', String(foodId));
  });

  if (values.upload_photo) {
    formData.append('upload_photo', values.upload_photo);
  }

  return formData;
}

export function getFoodNames(foodIds: string[], foodList: FoodList): string {
  return foodIds.map((id) => foodList[id] ?? id).join(', ');
}

export async function fetchUsers(): Promise<User[]> {
  const response = await fetch(`${API_URL}/v1/user/index?per-page=100`);

  if (!response.ok) {
    throw new Error('Не удалось загрузить пользователей');
  }

  return response.json();
}

export async function fetchUser(id: number): Promise<User> {
  const response = await fetch(`${API_URL}/v1/user/view?id=${id}`);

  if (!response.ok) {
    throw new Error('Не удалось загрузить пользователя');
  }

  return response.json();
}

export async function fetchFoodList(): Promise<FoodList> {
  const response = await fetch(`${API_URL}/v1/user/get-food-list`);

  if (!response.ok) {
    throw new Error('Не удалось загрузить список блюд');
  }

  return response.json();
}

export async function createUser(values: UserFormValues): Promise<void> {
  const response = await fetch(`${API_URL}/v1/user/create`, {
    method: 'POST',
    body: buildFormData(values),
  });

  if (!response.ok) {
    throw new Error('Не удалось создать пользователя');
  }
}

export async function updateUser(id: number, values: UserFormValues): Promise<void> {
  const response = await fetch(`${API_URL}/v1/user/update?id=${id}`, {
    method: 'PUT',
    body: buildFormData(values),
  });

  if (!response.ok) {
    throw new Error('Не удалось обновить пользователя');
  }
}

export async function deleteUser(id: number): Promise<void> {
  const response = await fetch(`${API_URL}/v1/user/delete?id=${id}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw new Error('Не удалось удалить пользователя');
  }
}
