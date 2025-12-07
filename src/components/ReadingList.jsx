import React from 'react';
import ReadingItem from './ReadingItem';
import { motion, AnimatePresence } from 'framer-motion';

const ReadingList = ({ items, onDelete, darkMode }) => {
    if (items.length === 0) {
        return (
            <div style={{
                textAlign: 'center',
                color: 'var(--text-secondary)',
                marginTop: '4rem',
                fontFamily: 'var(--font-serif)',
                fontStyle: 'italic',
                opacity: 0.7
            }}>
                <p style={{ fontSize: '1.2rem' }}>"The journal is empty... time to start a new chapter."</p>
            </div>
        );
    }

    return (
        /* Masonry Grid is handled by parent CSS column-count */
        <>
            <AnimatePresence>
                {items.map((item) => (
                    <div key={item.id} style={{ breakInside: 'avoid', marginBottom: '2rem' }}>
                        <ReadingItem item={item} onDelete={onDelete} darkMode={darkMode} />
                    </div>
                ))}
            </AnimatePresence>
        </>
    );
};

export default ReadingList;
