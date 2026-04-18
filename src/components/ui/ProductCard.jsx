import styles from './ProductCard.module.css';

export default function ProductCard({ title, image }) {
  return (
    <div className={styles.card}>
      <h3 className={styles.title}>{title}</h3>
      <img src={image} alt={title} className={styles.image} />
    </div>
  );
}
