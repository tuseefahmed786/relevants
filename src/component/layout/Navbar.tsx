import styles from '@styles/layout/Navbar.module.scss';
import { Button } from '../ui/Button';

export default function Navbar() {
    return (
            <nav className={`${styles.navbar} ${styles.main}`}>
                <div className={`${styles.logo} ${styles.center}`}>
                    <img src="/Images/logo.png" alt="Logo" />
                </div>
                <div className={styles.links}>
                    <a href="#">Relevants в цифрах</a>
                    <a href="#">Инструкция</a>
                    <a href="#">Преимущества</a>
                    <a href="#">Отзывы</a>
                    <a href="#">Вопросы и ответы</a>
                </div>
                <div className={styles.buttons}>
                    <Button text='Я нанимаю' variant='outline' />
                    <Button text='Я ищу проект' variant='outline' />
                </div>
            </nav>
    );
}
