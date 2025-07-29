import styles from '@styles/components/DonutChart.module.scss';
import Image from 'next/image';

type ChartData = {
  label: string;
  value: number;
  color: string;
};

type DonutChartProps = {
  title: string;
  imageUrl: string;
  data: ChartData[];
};

const DonutChart: React.FC<DonutChartProps> = ({ title, imageUrl, data }) => {
  return (
    <div className={styles.card}>
      <h3>{title}</h3>
      <div className={styles.chartContainer}>
        <div className={styles.chartImage}>
          <Image src={imageUrl} alt="Donut chart" />
        </div>
        <ul className={styles.legend}>
          {data.map((item, i) => (
            <li key={i}>
              <span style={{ backgroundColor: item.color }} />
              {item.label} <strong>{item.value}%</strong>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default DonutChart;
