import { VisualizerCanvas } from '@/features/auralis/Player/components/VisualizerCanvas';
import Control from '@/features/auralis/Player/components/Control';
import ModeList from '@/features/auralis/Player/components/ModeList';
import styles from './styles.module.scss';

const Player = () => {
  return (
    <>
      <div className={styles.modeDecor}>
        <VisualizerCanvas />
      </div>

      <div className={styles.panel}>
        <Control />
        <ModeList />
      </div>
    </>
  );
};

export default Player;
