import styles from './Carousal.module.css';

export default function Carousel({ children, index, next, prev }) {
  return (
    <div className={styles.carousel}>
      <div className={styles.viewport}>
        <div
          className={styles.track}
          style={{
            transform: `translateX(-${index * (100 / 3)}%)`,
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
