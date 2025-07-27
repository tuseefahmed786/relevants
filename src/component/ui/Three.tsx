import styles from '@styles/components/ThreeStepCard.module.scss';

type Step = {
    step: string;
    title: string;
    description: string;
    image: string;
};

interface ThreeStepCardProps {
    steps: Step[];
}

export default function ThreeStepCard({ steps }: ThreeStepCardProps) {
    return (
        <div className={styles.container}>
            {steps.map((item, index) => (
                    <div className={styles.stepContainer} key={index}>
                        <p className={styles.step}>{item.step}</p>

                        <div className={styles.card}>
                            <h3 className={styles.title}>{item.title}</h3>
                            <p className={styles.description}>{item.description}</p>
                            <img className={styles.image} src={item.image} alt={`step-${index + 1}`} />
                        </div>
                    </div>
            ))}
        </div>
    );
}
