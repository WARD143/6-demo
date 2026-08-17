'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/lib/store/CartContext';
import styles from './MenuGrid.module.css';

type MenuItem = {
  id: string;
  name: string;
  description: string | null;
  price: number;
  isVegetarian: boolean;
  categoryId: string;
};

type MenuCategory = {
  id: string;
  name: string;
};

export default function MenuGrid({
  items,
  categories
}: {
  items: MenuItem[];
  categories: MenuCategory[];
}) {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const { addItem } = useCart();

  const filteredItems = activeCategory === 'All' 
    ? items 
    : items.filter(item => item.categoryId === activeCategory);

  return (
    <div className={styles.menuContainer}>
      <div className={styles.filterBar}>
        <button 
          className={`${styles.filterBtn} ${activeCategory === 'All' ? styles.active : ''}`}
          onClick={() => setActiveCategory('All')}
        >
          All
        </button>
        {categories.map(cat => (
          <button 
            key={cat.id}
            className={`${styles.filterBtn} ${activeCategory === cat.id ? styles.active : ''}`}
            onClick={() => setActiveCategory(cat.id)}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <motion.div layout className={styles.grid}>
        <AnimatePresence>
          {filteredItems.map(item => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              key={item.id}
              className={styles.menuCard}
            >
              <div className={styles.cardHeader}>
                <h3 className={styles.itemName}>{item.name}</h3>
                <span className={styles.itemPrice}>₹{item.price}</span>
              </div>
              <p className={styles.itemDesc}>{item.description}</p>
              
              <div className={styles.tags}>
                {item.isVegetarian && <span className={styles.tag}>Veg</span>}
                <div className={styles.actionButtons}>
                  <Link href={`/menu/${item.id}`} className={styles.viewDetails}>
                    Details
                  </Link>
                  <button 
                    className={styles.addToCartBtn}
                    onClick={() => addItem({ id: item.id, name: item.name, price: item.price })}
                  >
                    + Add
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
