import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <nav style={styles.nav}>
      <span style={styles.brand}>🎓 Gestion Enseignants</span>
      <div style={styles.links}>
        <Link to="/" style={styles.link}>📋 Liste</Link>
        <Link to="/bilan" style={styles.link}>📊 Bilan</Link>
        <button onClick={logout} style={styles.btn}>Déconnexion</button>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: 'flex', justifyContent: 'space-between',
    alignItems: 'center', padding: '12px 24px',
    background: '#2c3e50', color: 'white',
  },
  brand: { fontSize: '1.2rem', fontWeight: 'bold' },
  links: { display: 'flex', alignItems: 'center', gap: '16px' },
  link: { color: 'white', textDecoration: 'none', fontSize: '1rem' },
  btn: {
    background: '#e74c3c', color: 'white', border: 'none',
    padding: '8px 16px', borderRadius: '6px', cursor: 'pointer',
  },
};