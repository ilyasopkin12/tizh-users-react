import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { deleteUser, fetchFoodList, fetchUser, getFoodNames } from '../api/users';
import { getPhotoUrl } from '../config';

export function UserViewPage() {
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

  const handleDelete = async () => {
    if (!user || !window.confirm('Удалить пользователя?')) {
      return;
    }

    try {
      await deleteUser(user.id);
      navigate('/');
    } catch (deleteError) {
      window.alert(deleteError.message || 'Ошибка удаления');
    }
  };

  if (loading) {
    return <div>Загрузка...</div>;
  }

  if (error || !user) {
    return <div className="alert alert-warning">{error || 'Пользователь не найден'}</div>;
  }

  return (
    <div>
      <h1 className="mb-3">{user.username}</h1>

      <img className="avatar mb-3" src={getPhotoUrl(user.photo_id)} alt="" />

      <table className="table table-bordered">
        <tbody>
          <tr>
            <th>ID</th>
            <td>{user.id}</td>
          </tr>
          <tr>
            <th>Email</th>
            <td>{user.email}</td>
          </tr>
          <tr>
            <th>Дата рождения</th>
            <td>{user.birthdate}</td>
          </tr>
          <tr>
            <th>Любимая еда</th>
            <td>{getFoodNames(user.favorite_food_ids, foodList) || '—'}</td>
          </tr>
        </tbody>
      </table>

      <Link className="btn btn-primary me-2" to={`/edit/${user.id}`}>
        Изменить
      </Link>
      <button type="button" className="btn btn-danger me-2" onClick={handleDelete}>
        Удалить
      </button>
      <Link className="btn btn-link" to="/">
        Назад к списку
      </Link>
    </div>
  );
}
