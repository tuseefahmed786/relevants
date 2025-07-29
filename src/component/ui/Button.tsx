import styles from '@styles/components/Button.module.scss';

type ButtonProps = {
  text: string;
  variant?: 'solid' | 'outline';
  color?: 'primary' | 'secondary';
  borderRadius?: 'sm' | 'md' | 'lg' | 'full';
  onClick?: () => void;
};

export const Button = ({
  text,
  variant = 'outline',
  color = 'primary',
  borderRadius = 'full',
  onClick,
}: ButtonProps) => {
  const className = [
    styles.button,
    styles[variant || 'solid'],
    styles[color || 'primary'],
    styles[`radius-${borderRadius || 'md'}`],
  ].join(' ');

  return (
    <button onClick={onClick} className={className}>
      {text}
    </button>
  );
};
