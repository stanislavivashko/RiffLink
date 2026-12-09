import styles from './GuitaristCard.module.css';
import { useState } from 'react' 

export default function GuitaristCard({
  id,
  name,
  genre,
  rate,
  avatar,
  city,
  tuning,
  isFavorite,
  onToggleFavorite
}) {
  const [ isModalOpen , setIsModalOpen] = useState(false)
  return (
    <div className={styles.card}>
      <div className={styles.imageBox}>
        <img src={avatar} alt={name} className={styles.avatarImg} />
        
        <button
          type="button"
          onClick={onToggleFavorite}
          className={`${styles.favoriteBtn} ${isFavorite ? styles.favoriteActive : ''}`}
        >
          {isFavorite ? '❤️' : '🤍'}
        </button>
      </div>

      <div className={styles.cardBody}>
        <span className={styles.tuningTag}>{tuning}</span>
        <h3 className={styles.name}>{name}</h3>
        <p className={styles.city}>📍 {city}</p>
        <p className={styles.genre}>{genre}</p>

        <div className={styles.footerRow}>
          <span className={styles.rate}>{rate} ₴/трек</span>
          <button type="button" className={styles.orderBtn} onClick={()=> setIsModalOpen(true)}>
            Замовити
          </button >
        </div>
          {isModalOpen && (
            <div className={styles.modalBox}>
              <h3 className={styles.modalTitle}>🚀 Швидке замовлення</h3>
              <p className={styles.modalText}>
                Залиш свій Telegram і ми зв'яжемося за 15 хвилин.
              </p>

              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className={styles.modalCloseBtn}
              >
                Закрити ✕
              </button>
            </div>
          )}
      </div>
    </div>
  );
}