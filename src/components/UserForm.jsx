import { useState } from 'react';

function toInputDate(value) {
  const parts = value.split('.');
  if (parts.length !== 3) {
    return '';
  }
  const [day, month, year] = parts;
  return `${year}-${month}-${day}`;
}

function toApiDate(value) {
  const parts = value.split('-');
  if (parts.length !== 3) {
    return '';
  }
  const [year, month, day] = parts;
  return `${day}.${month}.${year}`;
}

export function UserForm({ foodList, initialValues, onSubmit }) {
  const [username, setUsername] = useState(initialValues?.username ?? '');
  const [email, setEmail] = useState(initialValues?.email ?? '');
  const [birthdate, setBirthdate] = useState(toInputDate(initialValues?.birthdate ?? ''));
  const [favoriteFoodIds, setFavoriteFoodIds] = useState(initialValues?.favorite_food_ids ?? []);
  const [photo, setPhoto] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleFoodChange = (foodId) => {
    if (favoriteFoodIds.includes(foodId)) {
      setFavoriteFoodIds(favoriteFoodIds.filter((id) => id !== foodId));
    } else {
      setFavoriteFoodIds([...favoriteFoodIds, foodId]);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      await onSubmit({
        username,
        email,
        birthdate: toApiDate(birthdate),
        favorite_food_ids: favoriteFoodIds,
        upload_photo: photo,
      });
    } catch (submitError) {
      setError(submitError.message || 'Не удалось сохранить');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="user-form">
      {error && <div className="alert alert-danger">{error}</div>}

      <div className="mb-3">
        <label className="form-label" htmlFor="username">
          Имя
        </label>
        <input
          id="username"
          type="text"
          className="form-control"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          required
        />
      </div>

      <div className="mb-3">
        <label className="form-label" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          type="email"
          className="form-control"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />
      </div>

      <div className="mb-3">
        <label className="form-label" htmlFor="birthdate">
          Дата рождения
        </label>
        <input
          id="birthdate"
          type="date"
          className="form-control"
          value={birthdate}
          onChange={(event) => setBirthdate(event.target.value)}
          required
        />
      </div>

      <div className="mb-3">
        <p className="form-label mb-2">Любимая еда</p>
        {Object.entries(foodList).map(([id, name]) => (
          <div key={id} className="form-check">
            <input
              id={`food-${id}`}
              type="checkbox"
              className="form-check-input"
              checked={favoriteFoodIds.includes(Number(id))}
              onChange={() => handleFoodChange(Number(id))}
            />
            <label className="form-check-label" htmlFor={`food-${id}`}>
              {name}
            </label>
          </div>
        ))}
      </div>

      <div className="mb-3">
        <label className="form-label" htmlFor="photo">
          Фото
        </label>
        <input
          id="photo"
          type="file"
          className="form-control"
          accept="image/*"
          onChange={(event) => setPhoto(event.target.files?.[0] ?? null)}
        />
      </div>

      <button type="submit" className="btn btn-success" disabled={loading}>
        {loading ? 'Сохранение...' : 'Сохранить'}
      </button>
    </form>
  );
}
