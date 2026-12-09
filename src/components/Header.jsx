import Button from './ReButton.jsx';
import styles from './Header.module.css';
import { useNavigate, Link } from 'react-router-dom'


export default function Header({ isLoggedIn, searchQuery, setSearchQuery, favoritesCount ,user,
  onLogout,}) {
  console.log('Поточний стан в Header:', isLoggedIn);
  const navigate = useNavigate()
  const handleSearchChange =(e)=>{
    setSearchQuery(e.target.value)
    if (window.location.pathname !== '/catalog') {
      navigate('/catalog');
    }
  }
  return (
    <header className={styles.header}>
      <div className={styles.logo} onClick={() => navigate('/')}style={{cursor:"pointer"}}>RiffLink</div>
      <div className={styles.searchContainer}>
        <input
          type="text"
          className={styles.searchInput}
          placeholder="Пошук (ім'я, стрій Drop D, місто...)"
          value={searchQuery}
          onChange={handleSearchChange}
        />
        {searchQuery && (
            <button type="button" onClick={() => setSearchQuery('')}>
              ✕
            </button>
          )}
      </div>
      <nav className={styles.nav}>
        <Button variant="def" onClick={() => navigate('/catalog')}>Каталог гітаристів</Button>
        <Button variant="def" onClick={() => navigate('/order')}>Оформити замовлення</Button>
       {isLoggedIn ? (
        <div className={styles.userBlock}>
          <span className={styles.userEmail}>{user?.email || 'Мій акаунт'}</span>
          <button type="button" onClick={onLogout} className={styles.logoutBtn}>
            Вийти
          </button>
        </div>
      ) : (
        <Link to="/login" className={styles.loginBtn}>
          Логін
        </Link>
      )}
        
      </nav>
    </header>
  );
}