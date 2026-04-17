import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Star, Archive, Trash2, Settings } from 'lucide-react';

const Sidebar = () => {
  const links = [
    { name: 'All Notes', icon: <Home size={20} />, path: '/' },
    { name: 'Pinned', icon: <Star size={20} />, path: '/pinned' },
    { name: 'Archived', icon: <Archive size={20} />, path: '/archived' },
    { name: 'Trash', icon: <Trash2 size={20} />, path: '/trash' },
  ];

  return (
    <aside style={{
      width: '250px',
      backgroundColor: 'var(--surface-color)',
      borderRight: '1px solid var(--border-color)',
      display: 'flex',
      flexDirection: 'column',
      padding: '2rem 1rem'
    }}>
      <div style={{ flex: 1 }}>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {links.map((link) => (
            <li key={link.name} style={{ marginBottom: '0.5rem' }}>
              <NavLink 
                to={link.path}
                style={({ isActive }) => ({
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0.75rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  color: isActive ? 'var(--primary-color)' : 'var(--text-secondary)',
                  backgroundColor: isActive ? 'rgba(59, 130, 246, 0.1)' : 'transparent',
                  fontWeight: isActive ? '500' : '400',
                  transition: 'all 0.2s'
                })}
              >
                {link.icon}
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
      
      <div style={{ marginTop: 'auto' }}>
        <NavLink to="/profile" style={{
          display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem', color: 'var(--text-secondary)'
        }}>
          <Settings size={20} />
          Settings
        </NavLink>
      </div>
    </aside>
  );
};

export default Sidebar;
