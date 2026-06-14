import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createUser, fetchFoodList } from '../api/users';
import { UserForm } from '../components/UserForm';

export function UserCreatePage() {
  const navigate = useNavigate();
  const [foodList, setFoodList] = useState({});

  useEffect(() => {
    fetchFoodList().then(setFoodList).catch(() => setFoodList({}));
  }, []);

  const handleSubmit = async (values) => {
    await createUser(values);
    navigate('/');
  };

  return (
    <div>
      <h1 className="mb-3">Новый пользователь</h1>
      <UserForm foodList={foodList} onSubmit={handleSubmit} />
      <p className="mt-3">
        <Link to="/">Назад к списку</Link>
      </p>
    </div>
  );
}
