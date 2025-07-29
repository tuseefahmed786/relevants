import styles from '@styles/components/ImageCard.module.scss';

type ImageCardProps = {
  src: string;
  alt?: string;
  width?: string;
  height?: string;
  borderRadius?: 'sm' | 'md' | 'lg' | 'full';
};

export const ImageCard = ({
  src,
  alt = 'Image',
  width = '150px',
  height = '290px',
  borderRadius = 'md',
}: ImageCardProps) => {
  const radiusClass =
    borderRadius === 'sm'
      ? styles['radius-sm']
      : borderRadius === 'lg'
        ? styles['radius-lg']
        : borderRadius === 'full'
          ? styles['radius-full']
          : styles['radius-md'];

  return (
    <div
      className={`${styles.imageCard} ${radiusClass}`}
      style={{ width, height }}
    >
      <img src={src} alt={alt} />
    </div>
  );
};
