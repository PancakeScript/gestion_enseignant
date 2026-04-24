import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import { getEnseignants } from '../services/api';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  CartesianGrid, ResponsiveContainer, Cell
} from 'recharts';

export default function Bilan() {
  const [data, setData] = useState([]);

  useEffect(() => {
    getEnseignants().then(res => {
      setData(res.data.map(e => ({
        nom: e.nom,
        salaire: parseFloat((e.nbheures * e.tauxhoraire).toFixed(2)),
      })));
    });
  }, []);

  const salaires = data.map(d => d.salaire);
  const min = salaires.length ? Math.min(...salaires) : 0;
  const max = salaires.length ? Math.max(...salaires) : 0;

  return (
    <>
      <Navbar />
      <div style={styles.container}>
        <h2>📊 Bilan des Salaires</h2>

        {/* Cartes stats */}
        <div style={styles.cards}>
          <div style={{ ...styles.card, borderLeft: '4px solid #e74c3c' }}>
            <span style={styles.label}>💰 Salaire Minimal</span>
            <span style={styles.value}>{min.toLocaleString()} Ar</span>
          </div>
          <div style={{ ...styles.card, borderLeft: '4px solid #27ae60' }}>
            <span style={styles.label}>🏆 Salaire Maximal</span>
            <span style={styles.value}>{max.toLocaleString()} Ar</span>
          </div>
          <div style={{ ...styles.card, borderLeft: '4px solid #3498db' }}>
            <span style={styles.label}>👥 Nb Enseignants</span>
            <span style={styles.value}>{data.length}</span>
          </div>
        </div>

        {/* Graphique */}
        <div style={styles.chartBox}>
          <h3 style={{ marginBottom: '16px' }}>Histogramme des salaires</h3>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="nom" />
              <YAxis />
              <Tooltip formatter={v => `${v.toLocaleString()} Ar`} />
              <Bar dataKey="salaire" radius={[6, 6, 0, 0]}>
                {data.map((entry, i) => (
                  <Cell key={i}
                    fill={entry.salaire === max ? '#27ae60' :
                          entry.salaire === min ? '#e74c3c' : '#3498db'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <p style={styles.legend}>🟢 Max &nbsp; 🔴 Min &nbsp; 🔵 Autres</p>
        </div>
      </div>
    </>
  );
}

const styles = {
  container: { padding: '24px' },
  cards: { display: 'flex', gap: '16px', marginBottom: '28px', flexWrap: 'wrap' },
  card: { background: 'white', padding: '16px 24px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.08)', display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '180px' },
  label: { fontSize: '0.85rem', color: '#888' },
  value: { fontSize: '1.4rem', fontWeight: 'bold', color: '#2c3e50' },
  chartBox: { background: 'white', padding: '24px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.08)' },
  legend: { textAlign: 'center', marginTop: '12px', color: '#666', fontSize: '0.9rem' },
};