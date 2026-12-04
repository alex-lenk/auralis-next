import { ReactNode } from 'react';
import { clsx } from 'clsx';

interface TooltipProps {
  children: ReactNode;
  className?: string;
}

/**
 * Подсказка, всплывающая над родителем при наведении.
 * Родителю нужны классы `relative group`.
 */
const Tooltip = ({ children, className }: TooltipProps) => (
  <span
    className={clsx(
      'absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-max px-2 py-1 rounded',
      'bg-black text-white text-xs opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none',
      className
    )}
  >
    {children}
  </span>
);

export default Tooltip;
