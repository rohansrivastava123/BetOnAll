import type { FC, ReactElement } from 'react';

import { L12nText } from '@pp/core/src/components/text/L12nText';

import type { BonusBetCodes } from '../../../../config/bets';
import { Bets } from '../../../../config/bets';

import styles from './BonusText.module.css';

const BonusTextColor: Record<BonusBetCodes, string> = {
  [Bets.TOTEM_ONE]: '#6CCEB6',
  [Bets.TOTEM_TWO]: '#4E94EA',
  [Bets.BOARD_THREE]: '#D33EB2',
  [Bets.BOARD_FIVE]: '#D61D1F',
};

export interface BonusTextProps {
  betCode: BonusBetCodes;
}

export const BonusText: FC<BonusTextProps> = ({ betCode }): ReactElement => (
  <g className={styles.bonusText}>
    <text
      x="50%"
      y="125"
      fontSize="15"
      stroke={BonusTextColor[betCode]}
      strokeWidth=".2"
      fill={BonusTextColor[betCode]}
      textAnchor="middle"
      className={styles.bonusText__value}
    >
      <L12nText tk="BONUS" />
    </text>
  </g>
);
