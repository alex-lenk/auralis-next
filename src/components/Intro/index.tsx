'use client';

import { observer } from 'mobx-react-lite';
import { useRouter } from '@/i18n/routing';
import { urlPage } from '@/shared/enum/urlPage';
import Button from '@/components/Button';
import styles from './page.module.scss';

type IntroProps = {
  ctaText: string;
};

const Intro = observer(({ ctaText }: IntroProps) => {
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
});

export default Intro;
