import styles from './FeaturesSection.module.css';
import { useContent } from '../../hooks/useContent';
import { fetchFeaturesContent } from '../../services/api';
import Carousel from '../ui/Carousal';
import ProductCard from '../ui/ProductCard';
import { useCarousel } from '../../hooks/useCarousal.js';

export default function FeaturesSection() {
  const { data, loading, error, retry } = useContent(fetchFeaturesContent);

  const { index, next, prev } = useCarousel(data?.products?.length || 0);

  if (loading) return <div>Loading...</div>;

  if (error)
    return (
      <div>
        Error loading features
        <button onClick={retry}>Retry</button>
      </div>
    );

  return (
    <section className={styles.section}>
      <div className={styles.topContent}>
        <h2 className={styles.heading}>{data.topContent.heading}</h2>
        <h2 className={styles.heading}>{data.topContent.headingLineTwo}</h2>
        <p className={styles.description}>{data.topContent.description}</p>

        <div className={styles.divider}></div>
      </div>

      <div className={styles.carouselWrapper}>
        <Carousel index={index} next={next} prev={prev}>
          {data.products.map((item, i) => (
            <ProductCard key={i} {...item} />
          ))}
        </Carousel>
      </div>
    </section>
  );
}
