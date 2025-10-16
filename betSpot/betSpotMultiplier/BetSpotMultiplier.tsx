import type { FC, ReactNode } from 'react';
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';

import { useModifiers } from '@pp/core/src/styles/hooks/useModifiers';

import { Multiplier } from '../../../multiplier/Multiplier';
import { useGameGridContext } from '../../GameGridContext';

import styles from './BetSpotMultiplier.module.css';

export type BetSpotMultiplierProps = {
  disabled?: boolean;
  fromHelp?: boolean;
  globalMultiplier?: number;
  hasChip?: boolean;
  isBonusIndicator?: boolean;
  isBonusTransition?: boolean;
  isMultiplierAnimated?: boolean;
  isMultiplierPlanted?: boolean;
  isMultiplierRefresh?: boolean;
  multiplier: boolean;
  spotMultiplier?: number;
};

export const BetSpotMultiplier: FC<BetSpotMultiplierProps> = ({
  disabled,
  fromHelp,
  globalMultiplier = 0,
  hasChip,
  isBonusIndicator,
  isBonusTransition,
  isMultiplierAnimated,
  isMultiplierPlanted,
  isMultiplierRefresh,
  multiplier,
  spotMultiplier = 1,
}): ReactNode => {
  const gameMultiplierRef = useRef<HTMLDivElement>(null);

  const [multiplierValue, setMultiplierValue] = useState(0);

  const multiplierFinalValue = useMemo(() => globalMultiplier * spotMultiplier, [globalMultiplier, spotMultiplier]);

  const isMulAnimCompleted = multiplierValue === multiplierFinalValue;

  const {
    setters: { setGameMultiplierRefState },
  } = useGameGridContext();

  useEffect(() => {
    if (setGameMultiplierRefState && multiplier) {
      setGameMultiplierRefState(gameMultiplierRef);
    }
  }, [multiplier, setGameMultiplierRefState]);

  useLayoutEffect(() => {
    if (!multiplier) {
      return;
    }

    if (isBonusIndicator || isBonusTransition || isMultiplierRefresh) {
      setMultiplierValue(multiplierFinalValue);
    } else if (globalMultiplier) {
      setMultiplierValue(globalMultiplier);
    }
  }, [globalMultiplier, isBonusIndicator, isBonusTransition, isMultiplierRefresh, multiplier, multiplierFinalValue]);

  useEffect(() => {
    if (!multiplier || !multiplierFinalValue || isMulAnimCompleted || isBonusIndicator || !isMultiplierAnimated) {
      return;
    }

    let animationFrameHandle: number;
    let incrementByValue: number;

    const updateAnimation = (): void => {
      setMultiplierValue((prevMultiplierValue) => {
        if (typeof incrementByValue === 'undefined') {
          incrementByValue = (multiplierFinalValue - prevMultiplierValue) / 30;
        }

        const newMultiplierVal = prevMultiplierValue + incrementByValue;
        if (newMultiplierVal < multiplierFinalValue) {
          animationFrameHandle = window.requestAnimationFrame(updateAnimation);
          return newMultiplierVal;
        } else {
          return multiplierFinalValue;
        }
      });
    };

    animationFrameHandle = window.requestAnimationFrame(updateAnimation);

    return () => {
      window.cancelAnimationFrame(animationFrameHandle);
    };
  }, [isBonusIndicator, isMulAnimCompleted, isMultiplierAnimated, multiplier, multiplierFinalValue]);

  const betSpotMultiplierClassName = useModifiers(
    styles,
    'betSpotMultiplier',
    { disabled, fromHelp, hasChip, isBonusIndicator, isBonusTransition, isMultiplierAnimated, isMultiplierPlanted },
    { withBaseClass: true }
  );

  return multiplier ? (
    <div className={betSpotMultiplierClassName} ref={gameMultiplierRef}>
      <Multiplier value={fromHelp ? 20 : Math.floor(multiplierValue)} fromBetSpot={true} />
    </div>
  ) : null;
};
