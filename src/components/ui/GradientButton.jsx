import styles from './GradientButton.module.css';

export default function GradientButton({ children, onClick }) {
  return (
    <button className={styles.button} onClick={onClick}>
      {children}
    </button>
  );
}
