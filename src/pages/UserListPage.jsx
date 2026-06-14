import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { deleteUser, fetchFoodList, fetchUsers, getFoodNames } from '../api/users';
import { getPhotoUrl } from '../config';

export function UserListPage() {
  const [users, setUsers] = useState([]);
  const [foodList, setFoodList] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      setError('');

      try {
        const [usersData, foodData] = await Promise.all([fetchUsers(), fetchFoodList()]);
        setUsers(usersData);
        setFoodList(foodData);
      } catch (loadError) {
        setError(loadError.message || 'Ошибка загрузки');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const reloadUsers = async () => {
    setUsers(await fetchUsers());
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Удалить пользователя?')) {
      return;
    }

    try {
      await deleteUser(id);
      await reloadUsers();
    } catch (deleteError) {
      window.alert(deleteError.message || 'Ошибка удаления');
    }
  };

  if (loading) {
    return <div>Загрузка...</div>;
  }

  return (
    <div>
      <h1 className="mb-3">Список пользователей</h1>

      {error && <div className="alert alert-danger">{error}</div>}

      <p>
        <Link className="btn btn-success" to="/create">
          Добавить пользователя
        </Link>
      </p>

      <table className="table table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Фото</th>
            <th>Имя</th>
            <th>Email</th>
            <th>Дата рождения</th>
            <th>Любимая еда</th>
            <th>Действия</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>
                <img className="table-avatar" src={getPhotoUrl(user.photo_id)} alt="" />
              </td>
              <td>{user.username}</td>
              <td>{user.email}</td>
              <td>{user.birthdate}</td>
              <td>{getFoodNames(user.favorite_food_ids, foodList)}</td>
              <td>
                <Link className="btn btn-sm btn-outline-primary me-1" to={`/view/${user.id}`}>
                  Просмотр
                </Link>
                <Link className="btn btn-sm btn-outline-secondary me-1" to={`/edit/${user.id}`}>
                  Изменить
                </Link>
                <button
                  type="button"
                  className="btn btn-sm btn-outline-danger"
                  onClick={() => handleDelete(user.id)}
                >
                  Удалить
                </button>
              </td>
            </tr>
          ))}
          {users.length === 0 && (
            <tr>
              <td colSpan={7} className="text-center text-muted">
                Пользователей нет
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
