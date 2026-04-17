import React, { useState, useEffect } from 'react';
import { X, Save } from 'lucide-react';

const NoteModal = ({ isOpen, onClose, onSave, initialData }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [color, setColor] = useState('var(--surface-color)');
  
  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title || '');
      setContent(initialData.content || '');
      setColor(initialData.color || 'var(--surface-color)');
    } else {
      setTitle('');
      setContent('');
      setColor('var(--surface-color)');
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
      <div style={{ backgroundColor: color, width: '600px', maxWidth: '90%', borderRadius: 'var(--radius-lg)', padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', boxShadow: 'var(--shadow-lg)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <input 
            type="text" 
            placeholder="Title" 
            value={title} 
            onChange={(e) => setTitle(e.target.value)}
            style={{ fontSize: '1.5rem', fontWeight: 'bold', border: 'none', background: 'transparent', outline: 'none', width: '100%', color: 'var(--text-primary)' }}
          />
          <button onClick={onClose}><X size={24} color="var(--text-secondary)" /></button>
        </div>
        
        <textarea 
          placeholder="Take a note... (Markdown supported)"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          style={{ minHeight: '200px', border: 'none', background: 'transparent', outline: 'none', resize: 'vertical', color: 'var(--text-primary)', fontFamily: 'inherit', fontSize: '1rem' }}
        />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem' }}>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            {['var(--surface-color)', '#fca5a5', '#fcd34d', '#86efac', '#93c5fd', '#d8b4fe'].map(c => (
              <button 
                key={c}
                onClick={() => setColor(c)}
                style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: c, border: color === c ? '2px solid var(--text-primary)' : '1px solid var(--border-color)' }}
              />
            ))}
          </div>
          <button onClick={() => { onSave({ ...initialData, title, content, color }); onClose(); }} className="btn btn-primary" style={{ gap: '0.5rem' }}>
            <Save size={18} /> Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default NoteModal;
