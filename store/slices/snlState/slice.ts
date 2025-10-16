import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';

import { GameStatus } from '@pp/core/src/store/slices/game/types';

import type { Bets } from '../../../config/bets';

import type {
  GameResultType,
  CurrentBonusGameType,
  GlobalMulType,
  TotemBonusInfoType,
  TotemResultType,
  BoardBonusInfoType,
  BoardResultType,
  RollsLeftState,
} from './types';
import { HeartBreakAnimStatus } from './types';

export interface SNLStateSliceProps {
  gameResult: GameResultType | null;
  waitForWinResult: boolean;
  currentStatus: GameStatus | string;
  roundCounter: number;
  currentBonusGame: CurrentBonusGameType;
  globalMultiplier: boolean;
  globalMulValue?: number;
  globalMulSpot?: Bets;
  bonusDiceInfo: number;
  totemLivesRemaining: number;
  bonusMultiplier: string;
  gameRefresh: boolean;
  boardRollsRemaining: number;
  bonusWinAmount: number | null;
  spotMultiplier: boolean;
  playerPosition: string;
  isBonusTransit: boolean;
  isBonusRound: boolean;
  isBonusMultiplierTransit: boolean;
  isBonusPanelsVisible: boolean;
  multiplierRefresh: boolean;
  wheelRefresh: boolean;
  bonusUndo: boolean;
  plusOne: boolean;
  betOnAllHover: boolean;
  extraRollInfoFinish: boolean;
  spotOnHover: boolean;
  startTime: number;
  rollAnim: boolean;
  rollsLeftState: RollsLeftState;
}

const initialState: SNLStateSliceProps = {
  currentStatus: GameStatus.WaitForNextGame,
  currentBonusGame: null,
  gameResult: null,
  waitForWinResult: true,
  roundCounter: 0,
  globalMultiplier: false,
  bonusDiceInfo: 0,
  totemLivesRemaining: 0,
  bonusMultiplier: '',
  gameRefresh: false,
  boardRollsRemaining: 0,
  bonusWinAmount: null,
  spotMultiplier: false,
  playerPosition: '',
  isBonusTransit: false,
  isBonusRound: false,
  isBonusMultiplierTransit: false,
  isBonusPanelsVisible: false,
  multiplierRefresh: false,
  wheelRefresh: false,
  bonusUndo: false,
  plusOne: false,
  betOnAllHover: false,
  extraRollInfoFinish: false,
  spotOnHover: false,
  startTime: 0,
  rollAnim: false,
  rollsLeftState: {
    diceAnimationCompleted: false,
    heartOneAnimStatus: HeartBreakAnimStatus.NOANIM,
    heartTwoAnimStatus: HeartBreakAnimStatus.NOANIM,
  },
};

export const snlStateSlice = createSlice({
  name: 'snlState',
  initialState,
  reducers: {
    setGameResult: (state, action: PayloadAction<GameResultType | null>) => {
      state.gameResult = action.payload;
    },
    setWaitForWinResult: (state, action) => {
      state.waitForWinResult = action.payload;
    },
    setCurrentGameStatus: (state, action: PayloadAction<GameStatus | string>) => {
      state.currentStatus = action.payload;
    },
    setCurrentBonusGame: (state, action: PayloadAction<CurrentBonusGameType | null>) => {
      state.currentBonusGame = action.payload;
    },
    resetForNewGame: (state) => {
      state.gameResult = null;
      state.waitForWinResult = true;
      state.currentBonusGame = null;
      state.globalMultiplier = false;
      state.globalMulValue = undefined;
      state.globalMulSpot = undefined;
      state.bonusDiceInfo = 0;
      state.totemLivesRemaining = 0;
      state.bonusMultiplier = '';
      state.gameRefresh = false;
      state.boardRollsRemaining = 0;
      state.bonusWinAmount = null;
      state.spotMultiplier = false;
      state.isBonusTransit = false;
      state.isBonusRound = false;
      state.isBonusMultiplierTransit = false;
      state.isBonusPanelsVisible = false;
      state.multiplierRefresh = false;
      state.wheelRefresh = false;
      state.bonusUndo = false;
      state.betOnAllHover = false;
      state.extraRollInfoFinish = false;
      state.spotOnHover = false;
      state.rollAnim = false;
      state.rollsLeftState = {
        diceAnimationCompleted: false,
        heartOneAnimStatus: HeartBreakAnimStatus.NOANIM,
        heartTwoAnimStatus: HeartBreakAnimStatus.NOANIM,
      };
    },
    resetAfterReconnection: (state) => {
      state.gameResult = null;
      state.waitForWinResult = true;
    },
    setGlobalMultiplier: (state, action: PayloadAction<GlobalMulType>) => {
      state.globalMultiplier = true;
      state.globalMulValue = Number(action.payload.multiplier);
      state.globalMulSpot = Number(action.payload.betSpot);
      state.multiplierRefresh = action.payload.r === 1;
      state.isBonusTransit = false;
    },
    setSpotMultiplier: (state, action: PayloadAction<boolean>) => {
      state.spotMultiplier = action.payload;
    },
    setBonusTransition: (state, action: PayloadAction<boolean>) => {
      state.isBonusTransit = action.payload;
    },
    setBonusRound: (state, action: PayloadAction<boolean>) => {
      state.isBonusRound = action.payload;
    },
    setIsBonusMultiplierTransit: (state, action: PayloadAction<boolean>) => {
      state.isBonusMultiplierTransit = action.payload;
    },
    setTotemBonusInfo: (state, action: PayloadAction<TotemBonusInfoType>) => {
      state.bonusDiceInfo = action.payload.diceInfo;
      state.bonusMultiplier = action.payload.totalTotemMul;
      state.playerPosition = action.payload.playerPosition;
      state.gameRefresh = action.payload.r === 1;
      state.bonusUndo = action.payload.isUndo;
      state.rollsLeftState.diceAnimationCompleted = state.gameRefresh;
    },
    setTotemLivesInfo: (state, action: PayloadAction<number>) => {
      state.totemLivesRemaining = action.payload;
    },
    setTotemResultInfo: (state, action: PayloadAction<TotemResultType>) => {
      state.bonusMultiplier = action.payload.totalTotemMul;
      state.gameRefresh = action.payload.r === 1;
    },
    setBoardBonusInfo: (state, action: PayloadAction<BoardBonusInfoType>) => {
      state.bonusDiceInfo = action.payload.diceInfo;
      state.bonusMultiplier = action.payload.multiplier;
      state.playerPosition = action.payload.playerPosition;
      state.gameRefresh = action.payload.r === 1;
      state.bonusUndo = action.payload.isUndo;
      state.rollsLeftState.diceAnimationCompleted = state.gameRefresh;
    },
    setBoardRollsRemainingInfo: (state, action: PayloadAction<number>) => {
      state.boardRollsRemaining = action.payload;
    },
    setBoardResultInfo: (state, action: PayloadAction<BoardResultType>) => {
      state.bonusMultiplier = action.payload.totalBoardMul;
      state.gameRefresh = action.payload.r === 1;
    },
    setBonusWinAmount: (state, action: PayloadAction<number>) => {
      state.bonusWinAmount = action.payload;
    },
    setBonusPanelVisible: (state, action: PayloadAction<boolean>) => {
      state.isBonusPanelsVisible = action.payload;
    },
    setGameRefresh: (state, action: PayloadAction<number>) => {
      state.gameRefresh = action.payload === 1;
    },
    setWheelRefresh: (state, action: PayloadAction<number>) => {
      state.wheelRefresh = action.payload === 1;
    },
    setPlusOne: (state, action: PayloadAction<boolean>) => {
      state.plusOne = action.payload;
    },
    setWheelUndo: (state) => {
      state.gameResult = null;
      state.currentBonusGame = null;
      state.totemLivesRemaining = 0;
      state.bonusDiceInfo = 0;
      state.bonusMultiplier = '';
      state.boardRollsRemaining = 0;
      state.isBonusTransit = false;
    },
    setBetOnAllHover: (state, action: PayloadAction<boolean>) => {
      state.betOnAllHover = action.payload;
    },
    setExtraRollInfoFinish: (state, action: PayloadAction<boolean>) => {
      state.extraRollInfoFinish = action.payload;
    },
    setSpotOnHover: (state, action: PayloadAction<boolean>) => {
      state.spotOnHover = action.payload;
    },
    setStartTime: (state, action: PayloadAction<number>) => {
      state.startTime = action.payload;
    },
    setRollAnim: (state, action: PayloadAction<boolean>) => {
      state.rollAnim = action.payload;
    },
    updateRollsLeftState: (state, action: PayloadAction<Partial<RollsLeftState>>) => {
      state.rollsLeftState = { ...state.rollsLeftState, ...action.payload };
    },
  },
});

export const snlStateActions = snlStateSlice.actions;
