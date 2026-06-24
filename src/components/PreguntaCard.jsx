import React from 'react';

export default function PreguntaCard({ pregunta, valor, onChange }) {
  return (
    <div style={styles.card}>
      <label style={styles.label}>
        <strong>{pregunta.id}.</strong> {pregunta.texto}
      </label>
      
      {pregunta.tieneImagen ? (
        <div style={styles.imageSection}>
          {/* Aquí puedes poner un input file para subir tu dibujo o un placeholder */}
          <input 
            type="file" 
            accept="image/*" 
            onChange={(e) => onChange(pregunta.id, 'imagen', e.target.files[0])}
            style={styles.fileInput}
          />
          <textarea
            value={valor?.descripcion || ''}
            onChange={(e) => onChange(pregunta.id, 'descripcion', e.target.value)}
            placeholder="Escribe tu descripción profesional aquí..."
            rows={4}
            style={styles.textarea}
          />
        </div>
      ) : (
        <textarea
          value={valor || ''}
          onChange={(e) => onChange(pregunta.id, null, e.target.value)}
          placeholder="Escribe tu respuesta aquí..."
          rows={3}
          style={styles.textarea}
        />
      )}
    </div>
  );
}

const styles = {
  card: {
    background: '#ffffff',
    padding: '20px',
    borderRadius: '8px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    marginBottom: '20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  },
  label: { fontSize: '16px', color: '#333', lineHeight: '1.5' },
  textarea: { width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc', fontFamily: 'inherit', resize: 'vertical' },
  imageSection: { display: 'flex', flexDirection: 'column', gap: '10px' },
  fileInput: { padding: '5px 0' }
};
