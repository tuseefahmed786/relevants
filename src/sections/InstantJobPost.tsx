import styles from '@styles/layout/InstantJobPost.module.scss';
import { Button } from '@/component/ui/Button';
import ThreeStepCard from '@/component/ui/Three';

export const InstantJobPost = () => {
  return (
    <>
      <div className={styles.wrapper}>
        <h1>Запуск мгновенно. Только по делу. Приватность под контролем</h1>
        <p>
          Создайте вакансию меньше чем за минуту, без регистрации. Никакого
          спама и случайных контактов, только подборка подходящих профилей.
          Общение через Telegram — ваши контакты видят с вашего согласия.
        </p>
        <Button text="Разместить задачу" variant="solid" />
      </div>
      <ThreeStepCard steps={steps} />;
    </>
  );
};

const steps = [
  {
    step: '1 шаг',
    title: 'Создайте резюме или вакансию',
    description:
      'Вы можете создавать два типа профилей. Создавайте множество профилей, если вам нужно собрать команду под проект',
    image: '/Images/Step_1.png',
  },
  {
    step: '2 шаг',
    title: 'Получите подборку подходящих анкет',
    description:
      'Больше никакого спама: вы сами просматриваете подошедшие профили или отклоняете их, получая новые и более релевантные',
    image: '/Images/Step_2.png',
  },
  {
    step: '3 шаг',
    title: 'Получайте лайки и начинайте общаться',
    description:
      'Выражайте интерес к профилям других пользователей и подтверждайте полученные лайки. После мэтча в бот вам придут контакты для связи',
    image: '/Images/Step_3.png',
  },
];
