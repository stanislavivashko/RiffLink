import LoginForm from '../components/LoginForm';
import { useNavigate } from 'react-router-dom';

export default function LoginPage({ onLogin, loading, error }) {
  const navigate = useNavigate();

  const handleLogin = async (email, password) => {
    try {
      await onLogin(email, password);
      navigate('/');
    } catch {
    }
  };
  return (
    <div className="login-page-wrapper">
      {error && <p className="login-error-text">{error}</p>}
      <LoginForm onSubmit={handleLogin} />
      {loading && <p className="login-loading-text">⏳ Перевірка...</p>}
    </div>
  );
}