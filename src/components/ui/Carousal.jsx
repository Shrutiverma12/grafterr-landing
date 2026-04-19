import { useEffect, useState } from 'react';
import styles from './Carousal.module.css';

export default function Carousel({ children, index, next, prev }) {
  const [itemsPerView, setItemsPerView] = useState(3);

  // 👇 touch state
  const [startX, setStartX] = useState(0);
  const [endX, setEndX] = useState(0);

  useEffect(() => {
    const updateItems = () => {
      if (window.innerWidth < 640) setItemsPerView(1);
      else if (window.innerWidth < 1024) setItemsPerView(2);
      else setItemsPerView(3);
    };

    updateItems();
    window.addEventListener('resize', updateItems);
    return () => window.removeEventListener('resize', updateItems);
  }, []);

  // 👇 Touch Handlers
  const handleTouchStart = (e) => {
    setStartX(e.touches[0].clientX);
  };

  const handleTouchMove = (e) => {
    setEndX(e.touches[0].clientX);
  };

  const handleTouchEnd = () => {
    const distance = startX - endX;

    if (distance > 50) {
      next(); // swipe left → next
    } else if (distance < -50) {
      prev(); // swipe right → prev
    }
  };

  return (
    <div className={styles.carousel}>
      <div
        className={styles.viewport}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className={styles.track}
          style={{
            transform: `translateX(-${index * (100 / itemsPerView)}%)`,
          }}
        >
          {children}
        </div>
      </div>

      <div className={styles.arrowContainer}>
        <button onClick={prev} className={styles.arrow}>
          ←
        </button>
        <button onClick={next} className={styles.arrow}>
          →
        </button>
      </div>
    </div>
  );
}
