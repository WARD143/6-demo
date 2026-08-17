import { PrismaClient } from '@prisma/client';
import MenuGrid from '@/components/menu/MenuGrid';
import styles from './menu.module.css';

const prisma = new PrismaClient();

export const revalidate = 60; // revalidate this page every 60 seconds

export default async function MenuPage() {
  const categories = await prisma.menuCategory.findMany({
    orderBy: { order: 'asc' }
  });
  
  const items = await prisma.menuItem.findMany({
    where: { isAvailable: true },
    orderBy: { name: 'asc' }
  });

  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <h1 className={styles.title}>Made to linger over.</h1>
        <p className={styles.subtitle}>
          Thoughtful plates and specialty coffee, prepared with intention.
        </p>
      </header>
      
      <section className={styles.menuSection}>
        <MenuGrid items={items} categories={categories} />
      </section>
    </main>
  );
}
