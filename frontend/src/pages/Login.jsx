import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../services/api';

export default function Login() {
  const [form, setForm] = useState({ username: '', password: '' });
  const [msg, setMsg] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async () => {
    try {
      const res = await login(form);
      localStorage.setItem('token', res.data.token);
      navigate('/');
    } catch {
      setMsg('Identifiants incorrects');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={{ textAlign: 'center' }}>🔐 Connexion</h2>
        <input
          placeholder="Nom d'utilisateur"
          style={styles.input}
          value={form.username}
          onChange={e => setForm({ ...form, username: e.target.value })}
        />
        <input
          placeholder="Mot de passe"
          type="password"
          style={styles.input}
          value={form.password}
          onChange={e => setForm({ ...form, password: e.target.value })}
        />
        <button onClick={handleSubmit} style={styles.btn}>
          Se connecter
        </button>
        {msg && <p style={{ color: 'red', textAlign: 'center' }}>{msg}</p>}
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex', justifyContent: 'center',
    alignItems: 'center', height: '100vh', background: '#ecf0f1',
  },
  card: {
    background: 'white', padding: '40px', borderRadius: '12px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
    display: 'flex', flexDirection: 'column', gap: '16px', width: '320px',
  },
  input: {
    padding: '10px', borderRadius: '6px',
    border: '1px solid #ccc', fontSize: '1rem',
  },
  btn: {
    padding: '10px', background: '#2c3e50', color: 'white',
    border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '1rem',
  },
};