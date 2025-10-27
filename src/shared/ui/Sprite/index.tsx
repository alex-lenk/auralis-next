import { FC, CSSProperties } from 'react'
import { IconName } from './iconsList'

interface ISpriteProps {
  icon: IconName;
  className?: string;
  styles?: CSSProperties;
}

const Sprite: FC<ISpriteProps> = ({ icon, className, styles }) => {
  return (
    <svg className={ className } style={ styles }>
      <use href={ `/assets/img/sprite.svg#${ icon }` } />
    </svg>
  )
}

export default Sprite
