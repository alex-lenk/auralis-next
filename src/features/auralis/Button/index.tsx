import { AriaAttributes, AriaRole, FC, ReactNode, Ref } from 'react';
import { clsx } from 'clsx';
import Sprite from '@/features/auralis/Sprite';
import { Icons } from '@/features/auralis/Sprite/iconsList';
import styles from './styles.module.scss';

type ButtonAria = Pick<
  AriaAttributes,
  'aria-label' | 'aria-haspopup' | 'aria-expanded' | 'aria-selected' | 'aria-controls'
>;

interface ButtonProps extends ButtonAria {
  role?: AriaRole;
  variant?: 'primary' | 'secondary' | 'transparent' | 'white' | 'disabled';
  size?: 'xl' | 'lg' | 'md' | 'sm';
  type?: 'submit' | 'button';
  iconName?: Icons;
  iconPosition?: 'left' | 'right';
  children?: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  isIcon?: boolean;
  className?: string;
  href?: string;
  target?: '_self' | '_blank';
  ref?: Ref<HTMLButtonElement | HTMLAnchorElement>;
}

const Button: FC<ButtonProps> = ({
  variant = 'primary',
  size = 'lg',
  type = 'button',
  iconName,
  iconPosition,
  children,
  onClick,
  disabled = false,
  isIcon = false,
  className,
  href,
  target,
  ref,
  ...aria
}) => {
  const classes = clsx(
    styles.button,
    styles[`button--${variant}`],
    styles[`button--${size}`],
    className,
    { [styles.disabled]: disabled },
    { [styles.justIcon]: isIcon }
  );

  const content = (
    <>
      {iconName && (
        <Sprite
          icon={iconName}
          className={clsx(styles.icon, styles[`icon--${iconPosition}`])}
        />
      )}
      {children}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={target === '_blank' ? 'noopener noreferrer' : undefined}
        ref={ref as Ref<HTMLAnchorElement>}
        className={classes}
        onClick={disabled ? (event) => event.preventDefault() : onClick}
        aria-disabled={disabled}
        {...aria}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      ref={ref as Ref<HTMLButtonElement>}
      className={classes}
      onClick={onClick}
      disabled={disabled}
      {...aria}
    >
      {content}
    </button>
  );
};

export default Button;
