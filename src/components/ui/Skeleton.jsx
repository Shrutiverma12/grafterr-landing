import styles from './Skeleton.module.css';

export default function Skeleton({ type }) {
  return <div className={`${styles.skeleton} ${styles[type]}`} />;
}
