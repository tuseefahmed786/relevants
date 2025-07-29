import { Button } from '@/component/ui/Button';
import Card from '@/component/ui/Card';
import styles from '@styles/layout/Services.module.scss';
const data = [
  {
    name: 'Digital-агентства',
    image: '/Images/Avatar-1.png',
    bgColor: '#f3eefe',
    rotation: '-10deg',
  },
  {
    name: 'Production студии',
    image: '/Images/Avatar-2.png',
    bgColor: '#ffeef1',
    rotation: '-5deg',
  },
  {
    name: 'Дизайн студии',
    image: '/Images/Avatar-3.png',
    bgColor: '#e9fff2',
    rotation: '0deg',
  },
  {
    name: 'Фрилансеры',
    image: '/Images/Avatar-4.png',
    bgColor: '#ffefdb',
    rotation: '5deg',
  },
  {
    name: 'Предприниматели',
    image: '/Images/Avatar-5.png',
    bgColor: '#e3f3ff',
    rotation: '10deg',
  },
];

export const Service = () => {
  return (
    <>
      <div className={styles.main}>
        <div className={styles.textContainer}>
          <h1>Мы помогаем собирать команды по всему миру</h1>
          <p>
            С Relevants вы быстрее запускаете проекты — за счёт точного
            AI-подбора фрилансеров и сотрудников под ваши задачи
          </p>
          <p>
            Поиск — как в TikTok: листаете подборку анкет и выбираете тех,
            кто вам подходит. При взаимном мэтче контакты приходят в Telegram —
            быстро, удобно, без лишних действий
          </p>
        </div>

        <div className={styles.container}>
          <div className={styles.cards}>
            {data.map((item, idx) => (
              <Card key={idx} {...item} />
            ))}
          </div>
        </div>
        <div className={styles.buttonContainer}>
          <p>Расскажите, что вы ищете</p>
          <Button text="Подобрать исполнителя → 30 секунд" variant="solid" />
        </div>
      </div>
    </>
  );
};
