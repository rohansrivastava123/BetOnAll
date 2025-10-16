import type { ForwardRefRenderFunction, ReactNode, RefObject } from 'react';
import { forwardRef, useImperativeHandle, useRef } from 'react';

import { Chip } from '@pp/core/src/components/game/chip/Chip';
import type { ChipWeights } from '@pp/core/src/store/slices/chips/types';
import { useModifiers } from '@pp/core/src/styles/hooks/useModifiers';

import { setAnimationClass } from '../utils';

import styles from './BetSpotChip.module.css';

export interface BetSpotChipRef {
  onChipDrop: () => void;
}

export interface BetSpotChipProps {
  chipColor?: string;
  chipRef?: RefObject<HTMLDivElement>;
  fromHelp?: boolean;
  isBonusIndicator?: boolean;
  isRectangularBonusIndicator?: boolean;
  isDraggedFrom?: boolean;
  locale: string;
  value: number;
  weight: ChipWeights;
}

const BetSpotChipInner: ForwardRefRenderFunction<BetSpotChipRef, BetSpotChipProps> = (
  { chipColor, chipRef, fromHelp, isBonusIndicator, isRectangularBonusIndicator, isDraggedFrom, locale, value, weight },
  ref
): ReactNode => {
  const fallingChipRef = useRef<HTMLDivElement>(null);

  useImperativeHandle(
    ref,
    () => ({
      onChipDrop(): void {
        if (fallingChipRef.current) {
          setAnimationClass(fallingChipRef.current, styles.betSpotChip__falling_animate);
        }
      },
    }),
    []
  );

  const betSpotChipClassName = useModifiers(
    styles,
    'betSpotChip',
    { fromHelp, isBonusIndicator, isRectangularBonusIndicator },
    { withBaseClass: true }
  );

  const displayChip = !isDraggedFrom && value > 0;

  return displayChip ? (
    <div className={betSpotChipClassName}>
      <div className={styles.betSpotChip__base} ref={chipRef}>
        <Chip color={chipColor} locale={locale} size="grow" value={value} weight={weight} />
      </div>
      <div className={styles.betSpotChip__falling} ref={fallingChipRef}>
        <Chip color={chipColor} locale={locale} size="grow" value={value} weight={weight} />
      </div>
    </div>
  ) : null;
};

BetSpotChipInner.displayName = 'BetSpotChip';

export const BetSpotChip = forwardRef(BetSpotChipInner);
