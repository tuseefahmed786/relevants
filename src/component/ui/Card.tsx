import styles from '@styles/components/Card.module.scss';

type CardProps = {
    name: string
    image: string
    bgColor: string
    rotation?: string
}

export default function Card({ name, image, bgColor, rotation }: CardProps) {
    return (
        <div className={styles.cardContainer}
            style={{
                transform: `rotate(${rotation || '0deg'})`,
            }}>
            <div
                className={styles.card}
                style={{
                    backgroundColor: bgColor,
                }}
            >
                <img src={image} alt={name} className={styles.image} />
            
            </div>
                <div>
                    <p>{name}</p>
                </div>
        </div>
    )
}
