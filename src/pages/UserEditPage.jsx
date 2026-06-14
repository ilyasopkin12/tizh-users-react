import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { fetchFoodList, fetchUser, updateUser } from '../api/users';
import { UserForm } from '../components/UserForm';

export function UserEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [foodList, setFoodList] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      setError('');

      try {
        const [userData, foodData] = await Promise.all([
          fetchUser(Number(id)),
          fetchFoodList(),
        ]);
        setUser(userData);
        setFoodList(foodData);
      } catch (loadError) {
        setError(loadError.message || 'Ошибка загрузки');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [id]);

  const handleSubmit = async (values) => {
    if (!user) {
      return;
    }

    await updateUser(user.id, values);
    navigate(`/view/${user.id}`);
  };

  if (loading) {
    return <div>Загрузка...</div>;
  }

  if (error || !user) {
    return <div className="alert alert-warning">{error || 'Пользователь не найден'}</div>;
  }

  return (
    <div>
      <h1 className="mb-3">Редактирование: {user.username}</h1>
      <UserForm
        foodList={foodList}
        initialValues={{
          username: user.username,
          email: user.email,
          birthdate: user.birthdate,
          favorite_food_ids: user.favorite_food_ids.map(Number),
        }}
        onSubmit={handleSubmit}
      />
      <p className="mt-3">
        <Link to={`/view/${user.id}`}>Отмена</Link>
      </p>
    </div>
  );
}
