import type { IBetSpots } from '@pp/core/src/store/slices/bets/types';

import type { Bets } from '../../../config/bets';
import type { GameRootState } from '../../GameStore';
import { useGameSelector } from '../../GameStore';

import type { SNLStateSliceProps } from './slice';
import type { BonusGameName, CurrentBonusGameType, RollsLeftState } from './types';

const betSpotsSelector = (state: GameRootState): IBetSpots | undefined => {
  return state.bets.betStack?.[state.bets.betStack.length - 1]?.betSpots;
};

export const useSNLStateSlice = {
  betSpotValue: (bet?: Bets): number | null => {
    return useGameSelector((state) => (bet && betSpotsSelector(state)?.[bet]?.value) || null);
  },
  getGameResult: (): SNLStateSliceProps['gameResult'] => {
    return useGameSelector(({ snlState }) => snlState.gameResult);
  },
  getWaitForWinResult: (): boolean => {
    return useGameSelector(({ snlState }) => snlState.waitForWinResult);
  },
  getCurrentBonusGame: (): CurrentBonusGameType => {
    return useGameSelector(({ snlState }) => snlState.currentBonusGame);
  },
  getCurrentBonusGameName: (): BonusGameName | undefined => {
    return useGameSelector(({ snlState }) => snlState.currentBonusGame?.name);
  },
  getGlobalMultiplier: (): boolean => {
    return useGameSelector(({ snlState }) => snlState.globalMultiplier);
  },
  getSpotMultiplier: (): boolean => {
    return useGameSelector(({ snlState }) => snlState.spotMultiplier);
  },
  getGlobalMulValue: (): number | undefined => {
    return useGameSelector(({ snlState }) => snlState.globalMulValue);
  },
  getGlobalMulSpot: (): Bets | undefined => {
    return useGameSelector(({ snlState }) => snlState.globalMulSpot);
  },
  getBonusDiceInfo: (): number => {
    return useGameSelector(({ snlState }) => snlState.bonusDiceInfo);
  },
  getPlayerPositionInfo: (): string => {
    return useGameSelector(({ snlState }) => snlState.playerPosition);
  },
  getBonusMultiplierInfo: (): string => {
    return useGameSelector(({ snlState }) => snlState.bonusMultiplier);
  },
  getTotemRemainingLives: (): number => {
    return useGameSelector(({ snlState }) => snlState.totemLivesRemaining);
  },
  getGameRefresh: (): boolean => {
    return useGameSelector(({ snlState }) => snlState.gameRefresh);
  },
  getBoardRollsRemaining: (): number => {
    return useGameSelector(({ snlState }) => snlState.boardRollsRemaining);
  },
  getBonusWinAmount: (): number | null => {
    return useGameSelector(({ snlState }) => snlState.bonusWinAmount);
  },
  getIsBonusTransition: (): boolean => {
    return useGameSelector(({ snlState }) => snlState.isBonusTransit);
  },
  getIsBonusRound: (): boolean => {
    return useGameSelector(({ snlState }) => snlState.isBonusRound);
  },
  getIsBonusMultiplierTransit: (): boolean => {
    return useGameSelector(({ snlState }) => snlState.isBonusMultiplierTransit);
  },
  getBonusPanelVisible: (): boolean => {
    return useGameSelector(({ snlState }) => snlState.isBonusPanelsVisible);
  },
  getMultiplierRefresh: (): boolean => {
    return useGameSelector(({ snlState }) => snlState.multiplierRefresh);
  },
  getWheelRefresh: (): boolean => {
    return useGameSelector(({ snlState }) => snlState.wheelRefresh);
  },
  getBonusUndo: (): boolean => {
    return useGameSelector(({ snlState }) => snlState.bonusUndo);
  },
  getPlusOne: (): boolean => {
    return useGameSelector(({ snlState }) => snlState.plusOne);
  },
  getBetOnAllHover: (): boolean => {
    return useGameSelector(({ snlState }) => snlState.betOnAllHover);
  },
  getExtraRollInfoFinish: (): boolean => {
    return useGameSelector(({ snlState }) => snlState.extraRollInfoFinish);
  },
  getSpotOnHover: (): boolean => {
    return useGameSelector(({ snlState }) => snlState.spotOnHover);
  },
  getStartTime: (): number => {
    return useGameSelector(({ snlState }) => snlState.startTime);
  },
  getRollAnim: (): boolean => {
    return useGameSelector(({ snlState }) => snlState.rollAnim);
  },
  getRollsLeftState: (): RollsLeftState => {
    return useGameSelector(({ snlState }) => snlState.rollsLeftState);
  },
  isBetStackEmpty: (): boolean => {
    return useGameSelector(({ bets }) => !bets.betStack?.length);
  },
  isBonusGame: (): boolean => {
    return useGameSelector(({ snlState }) => !!snlState.currentBonusGame?.name);
  },
  lastBetSpotValue: (bet?: Bets): number | null => {
    return useGameSelector(({ bets }) => (bet && bets.lastBet?.betSpots?.[bet]?.value) || null);
  },
};
