import type { FC, ReactElement, SVGTextElementAttributes } from 'react';

import { L12nText } from '@pp/core/src/components/text/L12nText';

import styles from './PaysText.module.css';

export interface PaysTextProps {
  globalMultiplier?: number;
  spotMultiplier: number;
}

export const PaysText: FC<PaysTextProps> = ({ globalMultiplier, spotMultiplier }): ReactElement => (
  <g className={styles.paysText}>
    <PaysTextValue y={112}>
      <L12nText tk="PAYS" />
    </PaysTextValue>
    <PaysTextValue y={125}>
      {spotMultiplier}X{globalMultiplier ?? ''}
    </PaysTextValue>
  </g>
);

const PaysTextValue: FC<SVGTextElementAttributes<SVGTextElement>> = ({ children, y }): ReactElement => (
  <text
    x="50%"
    y={y}
    fontSize="12"
    stroke="#000"
    strokeWidth=".2"
    fill="#000"
    fillOpacity=".5"
    strokeOpacity=".5"
    textAnchor="middle"
    className={styles.paysText__value}
  >
    {children}
  </text>
);
