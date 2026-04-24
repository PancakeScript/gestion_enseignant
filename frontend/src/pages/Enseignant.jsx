import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import {
  getEnseignants, addEnseignant,
  updateEnseignant, deleteEnseignant
} from '../services/api';

const emptyForm = { numEns: '', nom: '', nbheures: '', tauxhoraire: '' };

export default function Enseignant() {
  const [enseignants, setEnseignants] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(null);
  const [msg, setMsg] = useState({ text: '', ok: true });

  const load = async () => {
    const res = await getEnseignants();
    setEnseignants(res.data);
  };

  useEffect(() => { load(); }, []);

  const showMsg = (text, ok = true) => {
    setMsg({ text, ok });
    setTimeout(() => setMsg({ text: '', ok: true }), 3000);
  };

  const handleSubmit = async () => {
    if (!form.numEns || !form.nom || !form.nbheures || !form.tauxhoraire) {
      showMsg('❌ Remplissez tous les champs', false);
      return;
    }
    try {
      if (editing) {
        await updateEnseignant(editing, form);
        showMsg('✅ Mise à jour réussie');
        setEditing(null);
      } else {
        await addEnseignant(form);
        showMsg('✅ Insertion réussie');
      }
      setForm(emptyForm);
      load();
    } catch {
      showMsg('❌ Erreur lors de l\'opération', false);
    }
  };

  const handleEdit = (e) => {
    setEditing(e.numEns);
    setForm({ numEns: e.numEns, nom: e.nom, nbheures: e.nbheures, tauxhoraire: e.tauxhoraire });
  };

  const handleCancel = () => {
    setEditing(null);
    setForm(emptyForm);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Supprimer cet enseignant ?')) return;
    try {
      await deleteEnseignant(id);
      showMsg('✅ Suppression réussie');
      load();
    } catch {
      showMsg('❌ Erreur suppression', false);
    }
  };

  return (
    <>
      <Navbar />
      <div style={styles.container}>
        <h2>📋 Liste des Enseignants</h2>

        {/* Formulaire */}
        <div style={styles.formBox}>
          <h3>{editing ? '✏️ Modifier' : '➕ Ajouter'}</h3>
          <div style={styles.formRow}>
            <input placeholder="N° Enseignant" style={styles.input}
              value={form.numEns} disabled={!!editing}
              onChange={e => setForm({ ...form, numEns: e.target.value })} />
            <input placeholder="Nom" style={styles.input}
              value={form.nom}
              onChange={e => setForm({ ...form, nom: e.target.value })} />
            <input placeholder="Nb Heures" type="number" style={styles.input}
              value={form.nbheures}
              onChange={e => setForm({ ...form, nbheures: e.target.value })} />
            <input placeholder="Taux Horaire" type="number" style={styles.input}
              value={form.tauxhoraire}
              onChange={e => setForm({ ...form, tauxhoraire: e.target.value })} />
          </div>
          <div style={{ display: 'flex', gap: '10px', marginTop: '12px' }}>
            <button onClick={handleSubmit} style={styles.btnGreen}>
              {editing ? 'Mettre à jour' : 'Ajouter'}
            </button>
            {editing && (
              <button onClick={handleCancel} style={styles.btnGray}>Annuler</button>
            )}
          </div>
          {msg.text && (
            <p style={{ color: msg.ok ? 'green' : 'red', marginTop: '8px' }}>
              {msg.text}
            </p>
          )}
        </div>

        {/* Tableau */}
        <table style={styles.table}>
          <thead>
            <tr style={{ background: '#2c3e50', color: 'white' }}>
              <th style={styles.th}>N° Ens</th>
              <th style={styles.th}>Nom</th>
              <th style={styles.th}>Nb Heures</th>
              <th style={styles.th}>Taux Horaire</th>
              <th style={styles.th}>Salaire</th>
              <th style={styles.th}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {enseignants.length === 0 ? (
              <tr>
                <td colSpan={6} style={{ textAlign: 'center', padding: '20px', color: '#888' }}>
                  Aucun enseignant enregistré
                </td>
              </tr>
            ) : (
              enseignants.map(e => (
                <tr key={e.numEns}>
                  <td style={styles.td}>{e.numEns}</td>
                  <td style={styles.td}>{e.nom}</td>
                  <td style={styles.td}>{e.nbheures}</td>
                  <td style={styles.td}>{e.tauxhoraire} Ar</td>
                  <td style={styles.td}>
                    <strong>{(e.nbheures * e.tauxhoraire).toLocaleString()} Ar</strong>
                  </td>
                  <td style={styles.td}>
                    <button onClick={() => handleEdit(e)} style={styles.btnEdit}>✏️ Modifier</button>
                    <button onClick={() => handleDelete(e.numEns)} style={styles.btnDel}>🗑️ Supprimer</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}

const styles = {
  container: { padding: '24px' },
  formBox: { background: '#f8f9fa', padding: '20px', borderRadius: '10px', marginBottom: '24px' },
  formRow: { display: 'flex', gap: '12px', flexWrap: 'wrap' },
  input: { padding: '9px 12px', border: '1px solid #ccc', borderRadius: '6px', fontSize: '0.95rem', flex: '1', minWidth: '140px' },
  btnGreen: { padding: '9px 20px', background: '#27ae60', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' },
  btnGray: { padding: '9px 20px', background: '#95a5a6', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { padding: '12px 16px', textAlign: 'left' },
  td: { padding: '10px 16px', border: '1px solid #ddd' },
  btnEdit: { background: '#f39c12', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer', marginRight: '8px' },
  btnDel: { background: '#e74c3c', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer' },
};