import React from 'react';
import ReactMarkdown from 'react-markdown';
import { Pin, Trash, Archive, Edit2 } from 'lucide-react';

const NoteCard = ({ note, onClick, onPin, onArchive, onDelete }) => {
  return (
    <div 
      style={{
        backgroundColor: note.color || 'var(--surface-color)',
        borderRadius: 'var(--radius-md)',
        padding: '1.5rem',
        border: '1px solid var(--border-color)',
        boxShadow: 'var(--shadow-sm)',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
        position: 'relative',
        transition: 'transform 0.2s, box-shadow 0.2s',
        cursor: 'pointer'
      }}
      onClick={() => onClick(note)}
      onMouseEnter={(e) => e.currentTarget.style.boxShadow = 'var(--shadow-md)'}
      onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'var(--shadow-sm)'}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <h3 style={{ margin: 0, fontSize: '1.125rem' }}>{note.title}</h3>
        <button 
          onClick={(e) => { e.stopPropagation(); onPin(note.id); }} 
          style={{ color: note.isPinned ? 'var(--primary-color)' : 'var(--text-secondary)' }}
        >
          <Pin size={18} fill={note.isPinned ? "currentColor" : "none"} />
        </button>
      </div>
      
      <div style={{ flex: 1, overflow: 'hidden', color: 'var(--text-secondary)', fontSize: '0.875rem', maxHeight: '100px' }}>
        <ReactMarkdown>{note.content}</ReactMarkdown>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
        {note.tags?.map(tag => (
          <span key={tag} style={{ backgroundColor: 'rgba(0,0,0,0.05)', padding: '0.25rem 0.5rem', borderRadius: '1rem', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
            #{tag}
          </span>
        ))}
      </div>

      <div style={{ 
        display: 'flex', 
        justifyContent: 'flex-end', 
        gap: '0.5rem', 
        borderTop: '1px solid var(--border-color)',
        paddingTop: '0.75rem',
        marginTop: '0.5rem'
      }}>
        <button onClick={(e) => { e.stopPropagation(); onClick(note); }} style={{ color: 'var(--text-secondary)' }}><Edit2 size={16} /></button>
        <button onClick={(e) => { e.stopPropagation(); onArchive(note.id); }} style={{ color: 'var(--text-secondary)' }}><Archive size={16} /></button>
        <button onClick={(e) => { e.stopPropagation(); onDelete(note.id); }} style={{ color: 'var(--danger-color)' }}><Trash size={16} /></button>
      </div>
    </div>
  );
};

export default NoteCard;
