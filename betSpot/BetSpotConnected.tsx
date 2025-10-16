import type { FC, ReactElement, RefObject } from 'react';
import { memo, useEffect, useRef, useState } from 'react';

import { useDragAndDropOriginConnected } from '@pp/core/src/components/dragAndDrop/useDragAndDropOriginConnected';
import { useDragAndDropTargetConnected } from '@pp/core/src/components/dragAndDrop/useDragAndDropTargetConnected';
import { Tooltip } from '@pp/core/src/components/tooltip/Tooltip';
import { useBetSlice } from '@pp/core/src/store/slices/bets/selectors';
import { useChipSlice } from '@pp/core/src/store/slices/chips/selectors';
import { useGameStateSlice } from '@pp/core/src/store/slices/game/selectors';
import { gameStateActions } from '@pp/core/src/store/slices/game/slice';
import { useSettingsSlice } from '@pp/core/src/store/slices/settings/selectors';

import { Bets } from '../../../config/bets';
import { useGameDispatch } from '../../../store/GameStore';
import { useSNLStateSlice } from '../../../store/slices/snlState/selectors';
import { SNLGameStatus } from '../../../store/slices/snlState/types';
import { BlockReason, useBetBlockedStatusConnected } from '../hooks/useBetBlockedStatusConnected';
import { useBetSpotMultiplierConnected } from '../hooks/useBetSpotMultiplierConnected';
import { useBetSpotValueConnected } from '../hooks/useBetSpotValueConnected';
import { useIsWinningBetSpotConnected } from '../hooks/useIsWinningBetSpotConnected';
import { useOnBetCallbackConnected } from '../hooks/useOnBetCallbackConnected';

import { BetSpot } from './BetSpot';

export interface BetSpotConnectedProps {
  betSpot: Bets;
  betSpotRef?: RefObject<HTMLDivElement>;
  clickSound?: string;
  isBonusIndicator?: boolean;
  isRectangularBonusIndicator?: boolean;
  multiplier: boolean;
  noTooltip?: boolean;
  overrideMultiplierView?: boolean;
}

const BetSpotConnectedInner: FC<BetSpotConnectedProps> = ({
  betSpot,
  betSpotRef,
  clickSound,
  isBonusIndicator,
  isRectangularBonusIndicator,
  multiplier,
  noTooltip,
  overrideMultiplierView,
}): ReactElement => {
  const dispatch = useGameDispatch();

  const onBet = useOnBetCallbackConnected();
  const value = useBetSpotValueConnected(betSpot);
  const isWinningBetSpot = useIsWinningBetSpotConnected(betSpot);
  const blockedStatus = useBetBlockedStatusConnected(betSpot);
  const spotMultiplier = useBetSpotMultiplierConnected(betSpot) || 1;

  const chipRef = useDragAndDropOriginConnected({ value, betSpot });
  const [targetRef, { isDraggedFrom }] = useDragAndDropTargetConnected({ betSpot, ref: betSpotRef, clickSound });

  const isBetsOpenStatus = useGameStateSlice.isBetsOpenStatus();
  const balance = useGameStateSlice.getDeductibleBalance();
  const hasTotalBet = useBetSlice.hasTotalBet();
  const isLowBalance = useBetSlice.isLowBalance(balance);
  const { color, weight } = useChipSlice.getChipByValue(value);
  const locale = useSettingsSlice.currentLanguage();

  const isBonusTransition = useSNLStateSlice.getIsBonusTransition();
  const globalMultiplier = useSNLStateSlice.getGlobalMulValue();
  const isBetStackEmpty = useSNLStateSlice.isBetStackEmpty();
  const isBonusGame = useSNLStateSlice.isBonusGame();
  const isMultiplierRefresh = useSNLStateSlice.getMultiplierRefresh();
  const isMultiplierSpot = useSNLStateSlice.getSpotMultiplier();
  const isBetOnAllHovered = useSNLStateSlice.getBetOnAllHover();
  const isRebetHovered = useSNLStateSlice.getSpotOnHover();
  const lastBetSpotValue = useSNLStateSlice.lastBetSpotValue(betSpot);

  const multiplierAnimatedTimerRef = useRef<number>();

  const [isMultiplierAnimated, setIsMultiplierAnimated] = useState(false);
  const [isMultiplierPlanted, setIsMultiplierPlanted] = useState(false);

  const isDisabled = !isBetsOpenStatus || isLowBalance;
  const isHovered = isBetOnAllHovered || (isRebetHovered && !!(value || lastBetSpotValue));

  useEffect(() => {
    if (!multiplier) {
      return;
    }

    if (isMultiplierRefresh || isMultiplierPlanted || isBonusIndicator) {
      setIsMultiplierAnimated(false);
      setIsMultiplierPlanted(true);
      window.clearTimeout(multiplierAnimatedTimerRef.current);
    } else if (overrideMultiplierView || (isMultiplierSpot && !isMultiplierAnimated)) {
      const isDocumentHidden = document.visibilityState === 'hidden';
      setIsMultiplierAnimated(!isDocumentHidden);
      setIsMultiplierPlanted(isDocumentHidden);
      window.clearTimeout(multiplierAnimatedTimerRef.current);

      if (!isDocumentHidden) {
        multiplierAnimatedTimerRef.current = window.setTimeout(() => {
          setIsMultiplierAnimated(false);
          setIsMultiplierPlanted(true);
        }, 600);
      }
    }
  }, [
    isBonusIndicator,
    isMultiplierAnimated,
    isMultiplierPlanted,
    isMultiplierRefresh,
    isMultiplierSpot,
    multiplier,
    overrideMultiplierView,
  ]);

  useEffect(() => {
    if (isBetsOpenStatus) {
      setIsMultiplierAnimated(false);
      setIsMultiplierPlanted(false);
    }

    return () => {
      window.clearTimeout(multiplierAnimatedTimerRef.current);
    };
  }, [isBetsOpenStatus]);

  useEffect(() => {
    if (
      (isMultiplierPlanted || (isMultiplierAnimated && !multiplier)) &&
      !isBonusGame &&
      !isBetsOpenStatus &&
      !isBetStackEmpty
    ) {
      dispatch(gameStateActions.setCurrentGameStatus(SNLGameStatus.SPINNING));
    }
  }, [dispatch, isBetStackEmpty, isMultiplierAnimated, isBetsOpenStatus, isBonusGame, isMultiplierPlanted, multiplier]);

  const BetSpotElement = (
    <BetSpot
      bet={betSpot}
      betSpotRef={targetRef as RefObject<HTMLDivElement>}
      chipColor={color}
      chipRef={chipRef as RefObject<HTMLDivElement>}
      clickSound={clickSound}
      disabled={isDisabled}
      globalMultiplier={globalMultiplier}
      isBonusIndicator={isBonusIndicator}
      isRectangularBonusIndicator={isRectangularBonusIndicator}
      isBonusTransition={isBonusTransition}
      isDraggedFrom={isDraggedFrom}
      isHovered={isHovered}
      isMultiplierAnimated={isMultiplierAnimated}
      isMultiplierPlanted={isMultiplierPlanted}
      isMultiplierRefresh={isMultiplierRefresh}
      locale={locale}
      multiplier={multiplier}
      onBet={onBet}
      spotMultiplier={spotMultiplier}
      value={value}
      weight={weight}
      winning={isWinningBetSpot}
    />
  );

  if (noTooltip) return BetSpotElement;

  /**
   * We don't want to display betspot tooltip if:
   * - If the betspot is disabled (except for BlockReason.LowBalance tooltip)
   * - If there is a bet on any betspot already and there is not enough balance to place more bets
   * - If there is no blockedStatus.message (No reason to show an empty tooltip)
   */
  const disableTooltip =
    (blockedStatus.reason === BlockReason.LowBalance ? hasTotalBet : isDisabled) || !blockedStatus.message;

  return (
    <Tooltip
      text={blockedStatus.message ?? ''}
      attrs={blockedStatus.attr}
      disabled={disableTooltip}
      displayOnTouch={true}
    >
      {BetSpotElement}
    </Tooltip>
  );
};

BetSpotConnectedInner.displayName = 'BetSpotConnected';

export const BetSpotConnected = memo(BetSpotConnectedInner);
