import type { FC, ReactElement } from 'react';
import { memo, useCallback, useContext, useLayoutEffect, useRef } from 'react';

import { PassiveComponentContext } from '@pp/core/src/components/context';
import { useAudioTrigger } from '@pp/core/src/controllers/audioController/hooks';

import { Bets } from '../../../config/bets';

import type { BetSpotChipProps, BetSpotChipRef } from './betSpotChip/BetSpotChip';
import { BetSpotChip } from './betSpotChip/BetSpotChip';
import type { BetSpotMultiplierProps } from './betSpotMultiplier/BetSpotMultiplier';
import { BetSpotMultiplier } from './betSpotMultiplier/BetSpotMultiplier';
import type { BetSpotPassiveProps, BetSpotPassiveRef } from './betSpotPassive/BetSpotPassive';
import { BetSpotPassive } from './betSpotPassive/BetSpotPassive';

export interface BetSpotProps extends BetSpotChipProps, BetSpotMultiplierProps, BetSpotPassiveProps {
  clickSound?: string;
  onBet: (bet: Bets) => void;
}

const BetSpotInner: FC<BetSpotProps> = ({
  bet,
  betSpotRef,
  chipColor,
  chipRef,
  clickSound,
  disabled,
  fromHelp,
  globalMultiplier,
  isBonusIndicator,
  isRectangularBonusIndicator,
  isBonusTransition,
  isDraggedFrom,
  isHovered,
  isMultiplierAnimated,
  isMultiplierPlanted,
  isMultiplierRefresh,
  locale,
  multiplier,
  onBet,
  spotMultiplier,
  value,
  weight,
  winning,
}): ReactElement => {
  const audioTrigger = useAudioTrigger();

  const isPassive = useContext(PassiveComponentContext);

  const betSpotChipRef = useRef<BetSpotChipRef>(null);
  const betSpotPassiveRef = useRef<BetSpotPassiveRef>(null);
  const previousValueRef = useRef(0);

  const hasChip = value > 0;

  const playSound = useCallback(
    (clickSound: string) => {
      audioTrigger.play({ name: clickSound });
    },
    [audioTrigger]
  );

  const dropChip = useCallback(() => {
    if (!isPassive) {
      betSpotChipRef.current?.onChipDrop();
      betSpotPassiveRef.current?.onChipDrop();
    }
  }, [isPassive]);

  /* Trigger chip drop animation on value increase */
  useLayoutEffect(() => {
    if (value && !disabled) {
      if (previousValueRef.current < value) {
        dropChip();
      }
      previousValueRef.current = value;
    } else {
      previousValueRef.current = 0;
    }
  }, [disabled, dropChip, value]);

  const handleRelease = useCallback((): void => {
    if (disabled) return;
    onBet(bet);
    if (clickSound != null) {
      playSound(clickSound);
    }
    setTimeout(() => {
      window.navigator.vibrate?.([50]);
    }, 1);
  }, [bet, clickSound, disabled, onBet, playSound]);

  return (
    <div onPointerUp={handleRelease}>
      <BetSpotPassive
        bet={bet}
        betSpotRef={betSpotRef}
        disabled={disabled}
        fromHelp={fromHelp}
        globalMultiplier={globalMultiplier}
        hasChip={hasChip}
        isBonusIndicator={isBonusIndicator}
        isRectangularBonusIndicator={isRectangularBonusIndicator}
        isBonusTransition={isBonusTransition}
        isHovered={isHovered}
        isMultiplierAnimated={isMultiplierAnimated}
        isMultiplierPlanted={isMultiplierPlanted}
        multiplier={multiplier}
        ref={betSpotPassiveRef}
        spotMultiplier={spotMultiplier}
        winning={winning}
      >
        <BetSpotMultiplier
          disabled={disabled}
          fromHelp={fromHelp}
          globalMultiplier={globalMultiplier}
          hasChip={hasChip}
          isBonusIndicator={isBonusIndicator}
          isBonusTransition={isBonusTransition}
          isMultiplierAnimated={isMultiplierAnimated}
          isMultiplierPlanted={isMultiplierPlanted}
          isMultiplierRefresh={isMultiplierRefresh}
          multiplier={multiplier}
          spotMultiplier={spotMultiplier}
        />
        <BetSpotChip
          chipRef={chipRef}
          chipColor={chipColor}
          fromHelp={fromHelp}
          isBonusIndicator={isBonusIndicator}
          isRectangularBonusIndicator={isRectangularBonusIndicator}
          isDraggedFrom={isDraggedFrom}
          locale={locale}
          ref={betSpotChipRef}
          value={value}
          weight={weight}
        />
      </BetSpotPassive>
    </div>
  );
};

BetSpotInner.displayName = 'BetSpot';

export const BetSpot = memo(BetSpotInner);
