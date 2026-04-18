import styles from './FloatingShape.module.css';

export default function FloatingShape({ type, position }) {
  return <div className={`${styles.shape} ${styles[type]}`} style={position} />;
}
