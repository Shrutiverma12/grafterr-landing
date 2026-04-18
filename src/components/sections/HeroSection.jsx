import styles from './HeroSection.module.css';
import GradientButton from '../ui/GradientButton';
import { useContent } from '../../hooks/useContent';
import { fetchHeroContent } from '../../services/api';

export default function HeroSection() {
  const { data, loading, error, retry } = useContent(fetchHeroContent);

  if (loading) return <div>Loading...</div>;

  if (error)
    return (
      <div>
        Error loading hero
        <button onClick={retry}>Retry</button>
      </div>
    );

  return (
    <section className={styles.section}>
      <h1 className={styles.title}>
        {data.headlinePrefix} <br />
        <span className={styles.gradient}>{data.headlineGradient}</span>
      </h1>

      <p className={styles.subtitle}>{data.subheadline}</p>

      <div className={styles.button}>
        <GradientButton>{data.cta}</GradientButton>
      </div>
    </section>
  );
}
