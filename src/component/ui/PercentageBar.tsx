import styles from '@styles/components/PercentageBar.module.scss';
interface Props {
  percent: number;
  text: string;
  lightColor?: string;
  darkColor?: string;
}

export const PercentageBar: React.FC<Props> = ({
  percent,
  text,
  lightColor = '#f5edff',
  darkColor = '#d4b5ff',
}) => {
  return (
    <>
      <div className={styles.percentageBarContainer}>
        <div
          className={styles.percentageBar}
          style={{ backgroundColor: lightColor }}
        >
          <div
            className={styles.indicator}
            style={{ width: `${percent}%`, backgroundColor: darkColor }}
          />
          <span className={styles.text}>{text}</span>
        </div>
        <span>{percent}%</span>
      </div>
    </>
  );
};
