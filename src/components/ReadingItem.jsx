import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, CheckCircle, Clock, ExternalLink, Trash2, X, AlertCircle } from 'lucide-react';
import iconRabbit from '../assets/icon-rabbit-labubu.png';

const ReadingItem = ({ item, onDelete, onStatusChange }) => {
    const { id, title, url, status, note } = item;

    const [showDeleteConfirm, setShowDeleteConfirm] = React.useState(false);

    const getStatusColor = (s) => {
        switch (s) {
            case 'reading': return { bg: '#FFF4E6', text: '#FF922B', border: '#FFD8A8' }; // Warm Yellow/Orange
            case 'done': return { bg: '#E6FCF5', text: '#20C997', border: '#B2F2BB' }; // Fresh Mint/Green
            default: return { bg: '#FFF0F6', text: '#FAA2C1', border: '#FCC2D7' }; // Soft Pink (Toread)
        }
    };

    const statusIcon = {
        'toread': <Clock size={16} />,
        'reading': <BookOpen size={16} />,
        'done': <CheckCircle size={16} />
    };

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            whileHover={{ y: -5, rotate: 1, boxShadow: 'var(--shadow-md)' }} /* Life Effect */
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            style={{
                background: 'var(--card-bg)',
                borderRadius: '16px',
                padding: '1.5rem',
                border: '1px solid var(--card-border)',
                boxShadow: 'var(--shadow-sm)',
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
                position: 'relative', /* For Washi Tape */
                overflow: 'visible'
            }}
        >
            {/* Washi Tape Visual */}
            <div className="washi-tape"></div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <span style={{
                    fontSize: '0.75rem',
                    background: 'var(--grid-color)', /* Queen Pink */
                    color: 'var(--text-main)',
                    padding: '0.3rem 0.8rem',
                    borderRadius: '20px',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em'
                }}>
                    {item.category?.toUpperCase() || 'GENERAL'}
                </span>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {/* External Link */}
                    {item.url && (
                        <a href={item.url} target="_blank" rel="noreferrer" style={{ color: 'var(--text-active)', opacity: 0.7, transition: 'opacity 0.2s' }}>
                            <ExternalLink size={18} />
                        </a>
                    )}
                    <button
                        onClick={() => setShowDeleteConfirm(true)}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, color: 'var(--text-secondary)', opacity: 0.5 }}
                    >
                        <Trash2 size={18} />
                    </button>
                </div>
            </div>

            {/* Image Thumbnail */}
            {item.imageUrl && (
                <div style={{
                    borderRadius: '12px',
                    overflow: 'hidden',
                    border: '1px solid rgba(0,0,0,0.05)',
                    height: '160px', /* Fixed height for nice grid */
                    width: '100%'
                }}>
                    <img
                        src={item.imageUrl}
                        alt="Cover"
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        onError={(e) => e.target.style.display = 'none'}
                    />
                </div>
            )}

            <div>
                <h3 style={{
                    margin: '0 0 0.5rem 0',
                    fontSize: '1.25rem',
                    fontFamily: 'var(--font-serif)',
                    fontWeight: 700,
                    color: 'var(--text-main)',
                    lineHeight: '1.3',
                    textAlign: 'left'
                }}>
                    {item.title || 'Untitled Note'}
                </h3>

                {/* Note Area */}
                {item.note && (
                    <p style={{
                        fontSize: '0.9rem',
                        color: 'var(--text-secondary)',
                        margin: '0 0 1rem 0',
                        lineHeight: 1.5,
                        fontStyle: 'italic'
                    }}>
                        {item.note}
                    </p>
                )}

                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <span style={{
                        fontSize: '0.75rem',
                        padding: '4px 10px',
                        borderRadius: '20px',
                        background: 'var(--grid-color)', /* Queen Pink */
                        color: 'var(--text-main)',
                        fontWeight: 600,
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em'
                    }}>
                        {item.category?.toUpperCase() || 'GENERAL'}
                    </span>
                </div>
            </div>

            <div style={{ marginTop: 'auto', paddingTop: '0.5rem', borderTop: '1px dashed var(--grid-color)' }}>
                {url && (
                    <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px',
                            textDecoration: 'none',
                            color: 'var(--text-active)',
                            fontSize: '0.85rem',
                            fontWeight: 600,
                            transition: 'opacity 0.2s',
                            width: 'fit-content'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.opacity = 0.7}
                        onMouseLeave={(e) => e.currentTarget.style.opacity = 1}
                    >
                        <ExternalLink size={14} />
                        <span>Read on {new URL(url).hostname.replace('www.', '')}</span>
                    </a>
                )}
            </div>

            <div style={{ display: 'flex', gap: '8px', marginTop: 'auto', paddingTop: '1rem' }}>
                {['toread', 'reading', 'done'].map((s) => {
                    const colors = getStatusColor(s);
                    const isActive = status === s;
                    return (
                        <button
                            key={s}
                            onClick={() => onStatusChange(id, s)}
                            style={{
                                border: `1px solid ${isActive ? colors.border : 'transparent'}`,
                                background: isActive ? colors.bg : 'transparent',
                                color: isActive ? colors.text : 'var(--text-muted)',
                                padding: '6px 12px',
                                borderRadius: '999px', // Pill shape
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '6px',
                                fontSize: '0.8rem',
                                fontWeight: isActive ? 600 : 400,
                                transition: 'all 0.2s ease',
                                transform: isActive ? 'scale(1.05)' : 'scale(1)',
                                boxShadow: isActive ? '0 2px 4px rgba(0,0,0,0.05)' : 'none'
                            }}
                        >
                            {statusIcon[s]}
                            {s.charAt(0).toUpperCase() + s.slice(1)}
                        </button>
                    );
                })}
            </div>

            {/* Delete Confirmation Modal Overlay */}
            {showDeleteConfirm && (
                <div style={{
                    position: 'absolute',
                    top: 0, left: 0, right: 0, bottom: 0,
                    background: 'rgba(255,255,255,0.95)',
                    backdropFilter: 'blur(2px)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: '16px',
                    zIndex: 10,
                    padding: '1rem',
                    textAlign: 'center'
                }}>
                    <img src={iconRabbit} alt="Sad Rabbit" style={{ width: '60px', marginBottom: '0.5rem' }} />
                    <p style={{ fontSize: '1rem', color: 'var(--text-main)', fontWeight: 600, marginBottom: '1rem' }}>
                        Really delete this?<br />
                        <span style={{ fontSize: '0.8rem', fontWeight: 400, color: 'var(--text-muted)' }}>It will be gone forever!</span>
                    </p>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button
                            onClick={() => setShowDeleteConfirm(false)}
                            style={{
                                padding: '0.5rem 1rem',
                                borderRadius: '8px',
                                border: '1px solid var(--border-color)',
                                background: '#fff',
                                cursor: 'pointer',
                                fontSize: '0.9rem',
                                color: 'var(--text-muted)'
                            }}
                        >
                            Cancel
                        </button>
                        <button
                            onClick={() => onDelete(id)}
                            style={{
                                padding: '0.5rem 1rem',
                                borderRadius: '8px',
                                border: 'none',
                                background: '#fa5252', // Red
                                color: '#fff',
                                cursor: 'pointer',
                                fontSize: '0.9rem',
                                fontWeight: 600,
                                boxShadow: '0 2px 4px rgba(250, 82, 82, 0.3)'
                            }}
                        >
                            Delete
                        </button>
                    </div>
                </div>
            )}
        </motion.div>
    );
};

export default ReadingItem;
