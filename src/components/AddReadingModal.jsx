import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check } from 'lucide-react';
import iconBook from '../assets/icon-book.png';
import iconVideo from '../assets/icon-video.png';
import iconArticle from '../assets/icon-article.png';
import iconPaper from '../assets/icon-paper.png';
import { supabase } from '../supabaseClient';

const AddReadingModal = ({ isOpen, onClose, onAdd }) => {
    const [title, setTitle] = useState('');
    const [url, setUrl] = useState('');
    const [category, setCategory] = useState('book');
    const [note, setNote] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false); // Loading state

    // Reset form when modal opens/closes
    useEffect(() => {
        if (isOpen) {
            setTitle('');
            setUrl('');
            setCategory('book');
            setNote('');
            setIsSubmitting(false);
        }
    }, [isOpen]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!title.trim()) return;

        setIsSubmitting(true); // Start loading

        const newItem = {
            title,
            url,
            category,
            note,
            created_at: new Date().toISOString(),
            image_url: null // Placeholder for now
        };

        try {
            // 1. Insert into Supabase
            const { data, error } = await supabase
                .from('reading_list')
                .insert([newItem])
                .select();

            if (error) throw error;

            console.log('Saved to Supabase:', data);

            // 2. Update Local State (via onAdd)
            if (data && data.length > 0) {
                onAdd(data[0]); // Pass the returned row (with ID)
            } else {
                // Fallback if select() doesn't return (shouldn't happen with .select())
                onAdd(newItem);
            }

            // 3. Success UI
            // Wait a moment for the user to see "Saved!" animation if we had one
            setTimeout(() => {
                onClose();
                setIsSubmitting(false);
                alert("🍓 Saved successfully to your collection!");
            }, 500);

        } catch (error) {
            console.error('Error adding document:', error);
            alert("⚠️ Failed to save. Please check your connection.");
            setIsSubmitting(false);
        }
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'rgba(31, 11, 21, 0.4)', /* Darker, rose-tinted overlay */
                    backdropFilter: 'blur(8px)',
                    zIndex: 1000,
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    padding: '1rem'
                }}
            >
                <motion.div
                    initial={{ scale: 0.9, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.9, opacity: 0, y: 20 }}
                    onClick={(e) => e.stopPropagation()}
                    style={{
                        background: 'var(--card-bg)', // Adapts to Dark Mode
                        width: '100%',
                        maxWidth: '500px',
                        borderRadius: '24px',
                        padding: '2rem',
                        boxShadow: 'var(--shadow-md)',
                        border: '1px solid var(--glass-border)',
                        position: 'relative',
                        overflow: 'hidden'
                    }}
                >
                    {/* Pink Grid Pattern Overlay for Texture */}
                    <div style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        height: '6px',
                        background: 'repeating-linear-gradient(45deg, var(--accent-main), var(--accent-main) 10px, transparent 10px, transparent 20px)',
                        opacity: 0.5
                    }}></div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem', alignItems: 'center' }}>
                        <h2 style={{
                            fontSize: '1.4rem',
                            fontFamily: 'var(--font-serif)',
                            fontWeight: 700,
                            color: 'var(--text-main)',
                            margin: 0,
                            letterSpacing: '-0.02em',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem'
                        }}>
                            <span style={{ fontSize: '1.2em' }}>🍓</span> New Entry
                        </h2>
                        <button
                            onClick={onClose}
                            style={{
                                background: 'transparent',
                                border: 'none',
                                cursor: 'pointer',
                                color: 'var(--text-secondary)',
                                transition: 'color 0.2s'
                            }}
                        >
                            <X size={24} />
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

                        {/* Title Input (First) */}
                        <div className="input-group">
                            <input
                                type="text"
                                placeholder="Title of your discovery..."
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                style={{
                                    width: '100%',
                                    padding: '0.8rem 0',
                                    background: 'transparent',
                                    border: 'none',
                                    borderBottom: '2px solid #F3C8DD', /* Underline Style */
                                    fontSize: '1.1rem',
                                    color: 'var(--text-main)',
                                    fontFamily: 'var(--font-serif)',
                                    outline: 'none',
                                    transition: 'border-color 0.3s'
                                }}
                                onFocus={(e) => e.target.style.borderBottom = '2px solid var(--card-border)'}
                                onBlur={(e) => e.target.style.borderBottom = '2px solid #F3C8DD'}
                                autoFocus
                            />
                        </div>

                        {/* Link Input (Second) */}
                        <div className="input-group">
                            <input
                                type="url"
                                placeholder="https://..."
                                value={url}
                                onChange={(e) => setUrl(e.target.value)}
                                style={{
                                    width: '100%',
                                    padding: '0.8rem 0',
                                    background: 'transparent',
                                    border: 'none',
                                    borderBottom: '2px solid #F3C8DD',
                                    fontSize: '1rem',
                                    color: 'var(--text-main)',
                                    outline: 'none',
                                    transition: 'border-color 0.3s'
                                }}
                                onFocus={(e) => e.target.style.borderBottom = '2px solid var(--card-border)'}
                                onBlur={(e) => e.target.style.borderBottom = '2px solid #F3C8DD'}
                            />
                        </div>

                        {/* Category Selection (Pixel Icons) */}
                        <div>
                            <label style={{
                                display: 'block',
                                marginBottom: '0.8rem',
                                fontSize: '0.9rem',
                                fontWeight: 600,
                                color: 'var(--text-secondary)',
                                textTransform: 'uppercase',
                                letterSpacing: '0.05em'
                            }}>
                                Category
                            </label>
                            <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center' }}>
                                {[
                                    { id: 'book', icon: iconBook, label: 'Book' },
                                    { id: 'video', icon: iconVideo, label: 'Video' },
                                    { id: 'article', icon: iconArticle, label: 'Article' },
                                    { id: 'paper', icon: iconPaper, label: 'Paper' }
                                ].map((cat) => (
                                    <motion.button
                                        key={cat.id}
                                        type="button"
                                        onClick={() => setCategory(cat.id)}
                                        whileHover={{ scale: 1.1, rotate: 5 }}
                                        whileTap={{ scale: 0.95 }}
                                        style={{
                                            background: 'transparent',
                                            border: 'none',
                                            cursor: 'pointer',
                                            opacity: category === cat.id ? 1 : 0.5,
                                            transform: category === cat.id ? 'scale(1.1)' : 'scale(1)',
                                            transition: 'opacity 0.2s',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            alignItems: 'center',
                                            gap: '0.3rem'
                                        }}
                                    >
                                        <div style={{
                                            position: 'relative',
                                            padding: '4px',
                                            borderRadius: '8px',
                                            background: category === cat.id ? 'rgba(255,255,255,0.2)' : 'transparent'
                                        }}>
                                            <img src={cat.icon} alt={cat.label} className="pixelart" style={{ width: '36px', height: '36px' }} />
                                            {category === cat.id && (
                                                <motion.div
                                                    layoutId="active-dot"
                                                    style={{
                                                        position: 'absolute',
                                                        bottom: '-6px',
                                                        left: '0',
                                                        right: '0',
                                                        height: '4px',
                                                        background: 'var(--accent-main)',
                                                        borderRadius: '2px',
                                                        margin: '0 auto',
                                                        width: '12px'
                                                    }}
                                                />
                                            )}
                                        </div>
                                    </motion.button>
                                ))}
                            </div>
                        </div>

                        {/* Note Textarea (Post-it Style) */}
                        <div>
                            <textarea
                                placeholder="Thoughts, quotes, or ideas..."
                                value={note}
                                onChange={(e) => setNote(e.target.value)}
                                rows={4}
                                style={{
                                    width: '100%',
                                    padding: '1rem',
                                    borderRadius: '12px',
                                    border: 'none', // Removed border
                                    background: '#FFF0F5', // Post-it Pink
                                    color: '#4B1535', // Force Dark Text for readability on post-it
                                    fontSize: '0.95rem',
                                    lineHeight: '1.5',
                                    resize: 'none',
                                    boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.05)',
                                    fontFamily: 'var(--font-sans)',
                                    marginTop: '0.5rem'
                                }}
                            />
                        </div>

                        {/* Submit Button */}
                        <motion.button
                            type="submit"
                            disabled={isSubmitting}
                            whileHover={{ y: isSubmitting ? 0 : -2, boxShadow: '4px 8px 0px var(--text-main)' }}
                            whileTap={{ y: 2, boxShadow: '2px 2px 0px var(--text-main)' }}
                            style={{
                                width: '100%',
                                padding: '1.2rem',
                                borderRadius: '16px',
                                border: '2px solid var(--text-main)',
                                background: isSubmitting ? 'var(--card-border)' : 'var(--accent-main)',
                                color: 'var(--text-main)',
                                fontSize: '1rem',
                                fontWeight: 800,
                                cursor: isSubmitting ? 'not-allowed' : 'pointer',
                                boxShadow: '4px 4px 0px var(--text-main)',
                                transition: 'all 0.1s ease',
                                marginTop: '1rem',
                                letterSpacing: '0.05em',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '0.5rem'
                            }}
                        >
                            {isSubmitting ? (
                                <>
                                    <span style={{ animation: 'spin 1s linear infinite', display: 'inline-block' }}>🍓</span>
                                    Saving...
                                </>
                            ) : (
                                "ADD TO COLLECTION"
                            )}
                        </motion.button>

                    </form>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default AddReadingModal;
