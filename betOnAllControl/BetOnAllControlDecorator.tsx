import type { FC, PropsWithChildren } from 'react';

import styles from './BetOnAllControlDecorator.module.css';

export const BetOnAllControlDecorator: FC<PropsWithChildren> = ({ children }) => {
  return <div className={styles.betOnAll}>{children}</div>;
};
