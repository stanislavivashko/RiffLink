  import { useState, useEffect } from 'react';
  import { useParams, Link } from 'react-router-dom';
  import GuitaristCard from './GuitaristCard';
  import { useGuitarists, useGuitaristById } from '../hooks/useGuitarists';
  import styles from './Catalog.module.css';

  export default function Catalog({ searchQuery = '', favorites = [], toggleFavorite }) {
    const { guitarists = [], loading, error } = useGuitarists();
    const [showOnlyFavorites, setShowOnlyFavorites] = useState(false);
    const { id } = useParams();
    const {
      guitarist: singleGuitarist,
      loading: singleLoading,
      error: singleError,
    } = useGuitaristById(id);

    if (id) {
      return (
        <div className="login-page-wrapper">
          <Link to="/catalog" className="profile-back-btn">
            ← Показати всіх гітаристів
          </Link>

          {singleLoading && <p className="login-loading-text">⏳ Пошук гітариста...</p>}
          {singleError && <p className="login-error-text">{singleError}</p>}

          {singleGuitarist && !singleLoading && !singleError && (
            <GuitaristCard
              id={singleGuitarist.id}
              name={singleGuitarist.name}
              genre={singleGuitarist.genre}
              rate={singleGuitarist.rate}
              city={singleGuitarist.city}
              tuning={singleGuitarist.tuning}
              avatar={singleGuitarist.avatar}
              isFavorite={favorites.includes(singleGuitarist.id)}
              toggleFavorite={toggleFavorite}
            />
          )}
        </div>
      );
    }

    const filteredGuitarists = guitarists.filter((g) => {
      const query = (searchQuery || '').toLowerCase().trim();
      const matchesSearch =
        g.name.toLowerCase().includes(query) ||
        g.genre.toLowerCase().includes(query) ||
        g.city.toLowerCase().includes(query) ||
        g.tuning.toLowerCase().includes(query);

      const matchesFavorites = showOnlyFavorites ? favorites.includes(g.id) : true;

      return matchesSearch && matchesFavorites;
    });

    if (loading) return <div className={styles.status}>Завантаження...</div>;
    if (error) return <div className={styles.status}>Помилка: {error}</div>;

    return (
      <section className={styles.catalogContainer}>
        <div className={styles.headerArea}>
          <div>
            <h2 className={styles.title}>Каталог сесійних гітаристів</h2>
            <p className={styles.subtitle}>Обирай виконавця за строєм гітари, жанром та ставкою</p>
          </div>

          <button
            onClick={() => setShowOnlyFavorites((prev) => !prev)}
            className={`${styles.favBtn} ${showOnlyFavorites ? styles.favBtnActive : ''}`}
          >
            {showOnlyFavorites ? 'Показати всіх гітаристів' : `❤️ Тільки обрані (${favorites.length})`}
          </button>
        </div>

        {filteredGuitarists.length === 0 ? (
          <div className={styles.emptyState}>
            {showOnlyFavorites
              ? 'У тебе поки немає обраних гітаристів. Натисни ❤️ на картці, щоб додати!'
              : `Нікого не знайдено за запитом "${searchQuery}"`}
          </div>
        ) : (
          <div className={styles.grid}>
            {filteredGuitarists.map((item) => (
              <GuitaristCard
                key={item.id}
                {...item}
                isFavorite={favorites.includes(item.id)}
                onToggleFavorite={() => toggleFavorite(item.id)}
              />
            ))}
          </div>
        )}
      </section>
    );
  } 