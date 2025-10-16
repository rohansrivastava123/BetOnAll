import { GameStatus } from '@pp/core/src/store/slices/game/types';

import { Bets } from '../../../config/bets';

export interface GameResultBetType {
  wbc: string;
  wmul: string;
  value: string;
}

export interface GameResultType {
  betSpot: Bets;
  bonusMultiplier: number;
}

export enum BonusGameName {
  'TotemOne' = 'TOTEM_ONE',
  'TotemTwo' = 'TOTEM_TWO',
  'BoardThree' = 'BOARD_THREE',
  'BoardFive' = 'BOARD_FIVE',
}

export interface BaseBonusGameType {
  name: BonusGameName;
}

export interface GlobalMulType {
  betSpot: string;
  multiplier: string;
  r: number;
}

export interface TotemOneBonusGameType extends BaseBonusGameType {
  name: BonusGameName.TotemOne;
  multipliers?: number;
  timer?: number;
}

export interface TotemTwoBonusGameType extends BaseBonusGameType {
  name: BonusGameName.TotemTwo;
  multipliers?: number;
  timer?: number;
}

export interface BoardThreeBonusGameType extends BaseBonusGameType {
  name: BonusGameName.BoardThree;
  multipliers?: number;
  timer?: number;
}

export interface BoardFiveBonusGameType extends BaseBonusGameType {
  name: BonusGameName.BoardFive;
  multipliers?: number;
  timer?: number;
}

export type CurrentBonusGameType =
  | TotemOneBonusGameType
  | TotemTwoBonusGameType
  | BoardThreeBonusGameType
  | BoardFiveBonusGameType
  | null;

export const BetSpotNames: Record<Bets, string> = {
  [Bets.ONE]: '1',
  [Bets.TWO]: '2',
  [Bets.FIVE]: '5',
  [Bets.TEN]: '10',
  [Bets.TOTEM_ONE]: 'Totem One',
  [Bets.TOTEM_TWO]: 'Totem Two',
  [Bets.BOARD_THREE]: 'Board Three',
  [Bets.BOARD_FIVE]: 'Board Five',
};

export enum SNLSpecificGameStatus {
  'RESULT_1' = 'RESULT_1',
  'RESULT_2' = 'RESULT_2',
  'RESULT_5' = 'RESULT_5',
  'RESULT_10' = 'RESULT_10',
  'WIN_1' = 'WIN_1',
  'WIN_2' = 'WIN_2',
  'WIN_5' = 'WIN_5',
  'WIN_10' = 'WIN_10',
  'RESULT_TOTEM_ONE' = 'RESULT_TOTEM_ONE',
  'RESULT_TOTEM_TWO' = 'RESULT_TOTEM_TWO',
  'RESULT_BOARD_THREE' = 'RESULT_BOARD_THREE',
  'RESULT_BOARD_FIVE' = 'RESULT_BOARD_FIVE',
  'SPINNING' = 'SPINNING',
  'MULTIPLIER' = 'MULTIPLIER',
}
export const SNLGameStatus = {
  ...GameStatus,
  ...SNLSpecificGameStatus,
};

export interface TotemBonusInfoType {
  totemLivesRem?: number;
  totalTotemMul: string;
  playerPosition: string;
  diceInfo: number;
  r: number;
  isUndo: boolean;
}

export interface TotemResultType {
  totalTotemMul: string;
  playerPosition: string;
  r: number;
}

export interface BoardBonusInfoType {
  rollsRem?: number;
  multiplier: string;
  playerPosition: string;
  diceInfo: number;
  r: number;
  isUndo: boolean;
}

export interface BoardResultType {
  totalBoardMul: string;
  playerPosition: string;
  r: number;
}

export enum HeartBreakAnimStatus {
  NOANIM = 'noanim',
  DISABLE = 'disable',
  ACTIVE = 'active',
}

export interface RollsLeftState {
  diceAnimationCompleted: boolean;
  heartOneAnimStatus: HeartBreakAnimStatus;
  heartTwoAnimStatus: HeartBreakAnimStatus;
}
