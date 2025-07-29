import { Button } from '@/component/ui/Button';
import style from '@/styles/layout/Hero.module.scss';
import Navbar from '@/component/layout/Navbar';
import Image from 'next/image';

export const Hero = () => {
  return (
    <>
      <main className={style.hero}>
        <div className={style.desktopLayout}>
          <Navbar />
          <section className={style.main}>
            <div className={style.textContainer}>
              <div>
                <h1>
                  Relevants — получайте доступ к специалистам{' '}
                  <span className={style.relativeBg}>
                    мгновенно
                    <Image src="/Images/bg-lines.svg" alt="bg lines" />
                  </span>
                </h1>

                <p>
                  Здесь можно нанять специалиста на проект, задачу напрямую —
                  без чатов, спама и ожидания
                </p>
              </div>
              <div className={style.buttons}>
                <Button text="Разместить задачу" variant="solid" />
                <Button text="Найти исполнителя" variant="outline" />
              </div>
            </div>

            <div className={style.imageContainer}>
              <Image
                src="/Images/hero-image.png"
                alt="Hero Image"
                className="hero-image"
              />
            </div>
          </section>
        </div>
      </main>
    </>
  );
};
