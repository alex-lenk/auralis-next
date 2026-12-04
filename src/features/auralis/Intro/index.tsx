'use client';

import { useRouter } from '@/i18n/routing';
import { urlPage } from '@/shared/enum/AURALIS/urlPage';
import Button from '@/features/auralis/Button';
import styles from './page.module.scss';

type IntroProps = {
  ctaText: string;
};

const Intro = ({ ctaText }: IntroProps) => {
  const router = useRouter();

  const handleButtonClick = () => {
    router.push(urlPage.Walkman);
  };

  return (
    <Button
      onClick={handleButtonClick}
      className={styles.btn}
    >
      {ctaText}
    </Button>
  );
};

export default Intro;
