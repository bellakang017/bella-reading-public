import React, { useState, useEffect } from 'react';
import { Search, Plus, Filter, LayoutGrid, List as ListIcon, Moon, Sun } from 'lucide-react';
import ReadingList from './components/ReadingList';
import AddReadingModal from './components/AddReadingModal';
import { supabase } from './supabaseClient';
import './index.css';

// Import Assets
import iconWeb from './assets/icon-web.png';
import iconSave from './assets/icon-save.png';
import iconLoad from './assets/icon-load.png';
import filterAll from './assets/icon-all.png';
import filterBook from './assets/icon-book.png';
import filterVideo from './assets/icon-video.png';
import filterArticle from './assets/icon-article.png';
import filterPaper from './assets/icon-paper.png';
import catBg from './assets/cat-bg.png';
import iconDoll from './assets/icon-doll.png';
import iconBird from './assets/icon-bird.png';

function App() {
  const [readingList, setReadingList] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filterCategory, setFilterCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isExtension] = useState(!!window.chrome && !!window.chrome.runtime && !!window.chrome.runtime.id);
  const [darkMode, setDarkMode] = useState(false);

  // Detect Extension and apply class
  useEffect(() => {
    if (isExtension) {
      document.body.classList.add('popup-mode');
    }
  }, [isExtension]);

  // Load from LocalStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem('readingList');
    if (savedData) {
      setReadingList(JSON.parse(savedData));
    }
  }, []);

  // Save to LocalStorage whenever list changes
  useEffect(() => {
    localStorage.setItem('readingList', JSON.stringify(readingList));
  }, [readingList]);

  const handleAddReading = (item) => {
    const newItem = { ...item, id: Date.now(), date: new Date().toLocaleDateString() };
    setReadingList([newItem, ...readingList]);
  };

  const handleDelete = (id) => {
    setReadingList(readingList.filter(item => item.id !== id));
  };

  // --- Cloud Functions (Supabase) ---
  const handleCloudSave = async () => {
    try {
      const { error: deleteError } = await supabase.from('reading_list').delete().neq('id', 0); // Clear old
      if (deleteError) throw deleteError;

      const { error: insertError } = await supabase.from('reading_list').insert(
        readingList.map(({ id, ...rest }) => rest) // Remove local ID if needed, or keep
      );

      if (insertError) throw insertError;
      alert('☁️ Saved to Cloud Successfully!');
    } catch (error) {
      console.error('Error saving:', error);
      alert('Failed to save to cloud.');
    }
  };

  const handleCloudLoad = async () => {
    try {
      const { data, error } = await supabase.from('reading_list').select('*');
      if (error) throw error;
      if (data) {
        setReadingList(data);
        alert('☁️ Loaded from Cloud!');
      }
    } catch (error) {
      console.error('Error loading:', error);
      alert('Failed to load from cloud.');
    }
  };

  // Toggle Dark Mode
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.body.classList.toggle('dark-mode');
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem', position: 'relative', minHeight: '100vh' }}>

      {/* Header / Top Bar */}
      {/* Header / Top Bar */}
      <header className="app-header">
        <div style={{ textAlign: 'center', position: 'relative' }}>
          {/* Header Title Only - Animals Removed */}
          <h1 className="app-title">
            Bella's Reading Archive
          </h1>
        </div>
      </header>

      {/* Quote Bubble */}
      <div className="quote-bubble">
        <p>
          "Curiosity becomes knowledge, knowledge becomes innovation—<br />
          and I, Bella Kang, grow into a leader who changes the world"
        </p>
      </div>

      {/* Search Bar */}
      <div className="search-container" style={{ maxWidth: '600px', margin: '0 auto 2rem auto', position: 'relative' }}>
        <Search className="pixelart" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)', zIndex: 1 }} size={20} />
        <input
          type="text"
          placeholder="Search your collection..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{
            width: '100%',
            padding: '1rem 1rem 1rem 3rem',
            borderRadius: '50px',
            border: '2px solid var(--grid-color)',
            background: 'var(--card-bg)',
            color: 'var(--text-main)',
            fontSize: '1rem',
            outline: 'none',
            transition: 'all 0.3s ease',
            boxShadow: 'var(--shadow-sm)'
          }}
          onFocus={(e) => {
            e.target.style.borderColor = 'var(--card-border)';
            e.target.style.boxShadow = 'var(--shadow-md)';
          }}
          onBlur={(e) => {
            e.target.style.borderColor = 'var(--grid-color)';
            e.target.style.boxShadow = 'var(--shadow-sm)';
          }}
        />
      </div>

      {/* Filter Container */}
      <div className="filter-container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', marginBottom: '3rem' }}>
        <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          {[
            { id: 'all', icon: filterAll },
            { id: 'book', icon: filterBook },
            { id: 'video', icon: filterVideo },
            { id: 'article', icon: filterArticle },
            { id: 'paper', icon: filterPaper }
          ].map((cat) => (
            <div key={cat.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
              <button
                onClick={() => setFilterCategory(cat.id)}
                title={cat.id.charAt(0).toUpperCase() + cat.id.slice(1)}
                style={{
                  width: '50px',
                  height: '50px',
                  borderRadius: '16px',
                  border: `2px solid ${filterCategory === cat.id ? 'var(--card-border)' : 'transparent'}`,
                  background: filterCategory === cat.id ? 'var(--card-bg)' : 'rgba(255,255,255,0.5)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.3s cubic-bezier(0.25, 1, 0.5, 1)',
                  boxShadow: filterCategory === cat.id ? 'var(--shadow-md)' : 'none',
                  transform: filterCategory === cat.id ? 'translateY(-4px)' : 'translateY(0)'
                }}
                onMouseEnter={(e) => {
                  if (filterCategory !== cat.id) {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (filterCategory !== cat.id) {
                    e.currentTarget.style.transform = 'translateY(0)';
                  }
                }}
              >
                <img
                  src={cat.icon}
                  alt={cat.id}
                  className="pixelart"
                  style={{
                    width: '32px',
                    height: '32px',
                    objectFit: 'contain',
                    filter: filterCategory === cat.id ? 'none' : 'grayscale(0.2) opacity(0.8)',
                  }}
                />
              </button>
              <span style={{
                fontSize: '0.85rem',
                fontWeight: 700,
                color: filterCategory === cat.id ? 'var(--text-active)' : 'var(--text-main)',
                transition: 'color 0.2s'
              }}>
                {cat.id.toUpperCase()}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Masonry Grid List */}
      <div className="masonry-grid">
        <ReadingList
          items={readingList.filter(item => {
            const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
              (item.note && item.note.toLowerCase().includes(searchQuery.toLowerCase()));
            const matchesCategory = filterCategory === 'all' || item.category === filterCategory;
            return matchesSearch && matchesCategory;
          })}
          onDelete={handleDelete}
          darkMode={darkMode}
        />
      </div>

      {/* 🐦 Dark Mode Toggle - Top Right (Fixed) */}
      <button
        onClick={toggleDarkMode}
        title="Toggle Dark Mode"
        style={{
          position: 'fixed',
          top: '2rem',
          right: '2rem',
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          background: 'var(--card-bg)',
          border: '3px solid var(--card-border)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          boxShadow: 'var(--shadow-md)',
          zIndex: 100
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'scale(1.1) rotate(10deg)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'scale(1) rotate(0deg)';
        }}
      >
        <img src={iconBird} alt="Dark Mode" className="pixelart" style={{ width: '36px', height: '36px', objectFit: 'contain' }} />
      </button>

      {/* ⚡️ Bottom Right Action Cluster: Save/Load + Add */}
      <div style={{
        position: 'fixed',
        bottom: '5rem',
        right: '2rem',
        display: 'flex',
        gap: '1rem',
        alignItems: 'flex-end', /* Align to bottom so labels line up */
        zIndex: 100
      }}>

        {/* Save & Load Buttons (Labubu Style) */}
        {[{ icon: iconSave, action: handleCloudSave, title: 'Save' },
        { icon: iconLoad, action: handleCloudLoad, title: 'Load' }
        ].map((btn, idx) => (
          <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
            <button
              onClick={btn.action}
              title={btn.title}
              style={{
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                background: 'var(--card-bg)',
                border: '2px solid var(--card-border)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
                boxShadow: 'var(--shadow-sm)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.1) rotate(-5deg)';
                e.currentTarget.style.borderColor = 'var(--text-main)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1) rotate(0deg)';
                e.currentTarget.style.borderColor = 'var(--card-border)';
              }}
            >
              <img src={btn.icon} alt={btn.title} className="pixelart" style={{ width: '28px', height: '28px', objectFit: 'contain' }} />
            </button>
            <span className="fab-label" style={{
              fontSize: '12px',
              fontWeight: 700,
              color: 'var(--text-main)',
              textShadow: '1px 1px 0px white'
            }}>
              {btn.title}
            </span>
          </div>
        ))}

        {/* 🧸 FAB Add Button (Largest) */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', marginLeft: '0.5rem' }}>
          <button
            onClick={() => setIsModalOpen(true)}
            title="Add New Entry"
            style={{
              width: '100px',
              height: '100px',
              borderRadius: '50%',
              background: 'var(--card-bg)',
              border: '3px solid var(--card-border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
              boxShadow: 'var(--shadow-md)',
              filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.15))'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.1) rotate(-10deg)';
              e.currentTarget.style.borderColor = 'var(--accent-main)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1) rotate(0deg)';
              e.currentTarget.style.borderColor = 'var(--card-border)';
            }}
          >
            <img src={iconDoll} alt="Add" className="pixelart" style={{ width: '75px', height: '75px', objectFit: 'contain' }} />
          </button>
          <span className="fab-label" style={{
            fontSize: '14px',
            fontWeight: 800,
            color: 'var(--text-main)',
            textShadow: '1px 1px 0px white'
          }}>
            New
          </span>
        </div>
      </div>

      <AddReadingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddReading}
      />
    </div>
  );
}

export default App;
