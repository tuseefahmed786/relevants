import styles from '@styles/layout/Progress.module.scss';
import { PercentageBar } from '@/component/ui/PercentageBar';

interface ProgressProps {
    titlePercent: number;
    title: string;
    description: string;
    progressData: { text: string; percent: number }[];
    lightColor?: string;
    darkColor?: string;
    reverse?: boolean;
}
const designProgressData = [
    { text: 'UI/UX, веб-дизайн', percent: 35 },
    { text: 'Логотипы, брендинг, фирстиль', percent: 15 },
    { text: '3D и Моушн-дизайн', percent: 10 },
    { text: 'Презентации и визуализация', percent: 10 },
    { text: 'Иллюстрации и Art', percent: 10 },
    { text: 'Прочий digital-дизайн', percent: 20 },
];

const devProgressData = [
    { text: 'SMM', percent: 35 },
    { text: 'Таргетированная реклама', percent: 15 },
    { text: 'Контекст и SEO', percent: 10 },
    { text: 'Email / CRM-маркетинг', percent: 10 },
    { text: 'Аналитика и BI', percent: 10 },
    { text: 'Продюсирование и запуски', percent: 20 },
    { text: 'Прочий маркетинг', percent: 20 },

];

const marketingProgressData = [
    { text: 'Веб — и мобильная разработка', percent: 35 },
    { text: 'No-code / Webflow / Tilda', percent: 15 },
    { text: 'Telegram-боты и мини-приложения', percent: 10 },
    { text: 'Чат-боты и автоматизация', percent: 10 },
    { text: 'Нейросети и AI-интеграции', percent: 5 },
    { text: 'Блокчейн и токены', percent: 5 },
    { text: 'Прочий IT-аутсорсинг', percent: 20 },

];

export const ProgressContainer = () => {
    return (
        <>
        <div className={styles.textContainer}>
            <h1>Посмотрите, на какие задачи уже нанимают специалистов</h1>
            <p>Вот как распределены профили  — по сферам и задачам, с которыми они уже работают.</p>
        </div>

            <Progress
                titlePercent={49}
                title="Дизайн"
                description="Каждый второй на платформе — дизайнер. Большинство делают интерфейсы и сайты"
                progressData={designProgressData}
                lightColor="#F1EFFF"
                darkColor="#D3BFFF"
            />

            <Progress
                titlePercent={25}
                title="Маркетинг"
                description="Маркетологи с сильной экспертизой по запуску, анализу и продвижению — от постов до сквозной аналитики."
                progressData={devProgressData}
                lightColor="#E5F8E8"
                darkColor="#BEFACD"
                reverse
            />

            <Progress
                titlePercent={19}
                title="IT-разработка"
                description="Инженерные решения, Telegram-боты, no-code и сложные проекты"
                progressData={marketingProgressData}
                lightColor="#b9dbf5c3"
                darkColor="#ADDBFF"
            />
        </>
    );
}



const Progress: React.FC<ProgressProps> = ({
    titlePercent,
    title,
    description,
    progressData,
    lightColor,
    darkColor,
    reverse
}) => {
    return (
        <div className={styles.main}>
            <div className={`${styles.container} ${reverse ? styles.reverse : ''}`}>
                <div className={styles.left}>
                    <h1>{titlePercent}%</h1>
                    <div className={styles.subInfo}>
                        <h2>{title}</h2>
                        <p>{description}</p>
                    </div>
                </div>

                <div className={styles.right}>
                    {progressData?.map((item, index) => (
                        <PercentageBar
                            key={index}
                            percent={item.percent}
                            text={item.text}
                            lightColor={lightColor}
                            darkColor={darkColor}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};