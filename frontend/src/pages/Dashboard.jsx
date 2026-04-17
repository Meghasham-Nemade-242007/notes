import React, { useState } from 'react';
import NoteCard from '../components/NoteCard';
import NoteModal from '../components/NoteModal';
import { Plus } from 'lucide-react';

const DUMMY_NOTES = [
  { id: 1, title: 'Project Ideas', content: '1. Build a MERN stack app\n2. Learn Docker\n3. Create a portfolio', isPinned: true, tags: ['coding', 'ideas'], color: 'var(--surface-color)' },
  { id: 2, title: 'Grocery List', content: '- Milk\n- Eggs\n- Bread\n- Coffee', isPinned: false, tags: ['personal'], color: '#fcd34d' }
];

const Dashboard = () => {
  const [notes, setNotes] = useState(DUMMY_NOTES);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(null);

  const handleSaveNote = (noteData) => {
    if (noteData.id) {
      setNotes(notes.map(n => n.id === noteData.id ? noteData : n));
    } else {
      setNotes([{ ...noteData, id: Date.now(), isPinned: false, tags: [] }, ...notes]);
    }
  };

  const openNewNote = () => {
    setEditingNote(null);
    setIsModalOpen(true);
  };

  const openEditNote = (note) => {
    setEditingNote(note);
    setIsModalOpen(true);
  };

  const handlePin = (id) => {
    setNotes(notes.map(n => n.id === id ? { ...n, isPinned: !n.isPinned } : n));
  };
  
  const handleArchive = (id) => {
    console.log("Archive note", id);
  };

  const handleDelete = (id) => {
    setNotes(notes.filter(n => n.id !== id));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>All Notes</h1>
        <button onClick={openNewNote} className="btn btn-primary">
          <Plus size={20} /> New Note
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
        {notes.map(note => (
          <NoteCard 
            key={note.id} 
            note={note} 
            onClick={openEditNote} 
            onPin={handlePin}
            onArchive={handleArchive}
            onDelete={handleDelete}
          />
        ))}
      </div>

      <NoteModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        initialData={editingNote}
        onSave={handleSaveNote}
      />
    </div>
  );
};

export default Dashboard;
