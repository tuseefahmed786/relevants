import styles from '@styles/layout/SearchBanner.module.scss';

export const SearchBanner = () => {
  return (
    <section className={styles.main}>
      <div className={styles.banner}>
        <div className={styles.content}>
          <h1>
            Найдите специалиста сейчас,
            <br />
            система спрогнозирует шанс мэтча
          </h1>
          <p>Вы сразу увидите тех, кто уже доступен под ваш запрос</p>

          <div className={styles.searchBox}>
            <input
              type="text"
              placeholder="Введите название специалиста или услуги"
              className={styles.input}
            />
            <button className={styles.button}>Найти</button>
          </div>
        </div>
      </div>
    </section>
  );
};
