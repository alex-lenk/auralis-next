import { CSSProperties } from 'react';
import { IconName } from './iconsList';

interface SpriteProps {
  icon: IconName;
  className?: string;
  styles?: CSSProperties;
}

const Sprite = ({ icon, className, styles }: SpriteProps) => {
  return (
    <svg className={className} style={styles}>
      <use href={`/assets/auralis/img/icons.svg#${icon}`} />
    </svg>
  );
};

export default Sprite;
