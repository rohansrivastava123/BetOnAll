import type { StateFromReducersMapObject } from '@reduxjs/toolkit';
import { type TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';

import { CoreRootState, createGameStore } from '@pp/core/src/store/CoreStore';

import { snlBonusTotalWinSlice } from './slices/snlBonusTotalWin/slice';
import { snlGameStateSlice } from './slices/snlGame/slice';
import { snlGameGridMiddleware } from './slices/snlGameGrid/middleware';
import { snlGameGridSlice } from './slices/snlGameGrid/slice';
import { snlStateSlice } from './slices/snlState/slice';

const gameReducer = {
  [snlStateSlice.name]: snlStateSlice.reducer,
  [snlGameGridSlice.name]: snlGameGridSlice.reducer,
  [snlGameStateSlice.name]: snlGameStateSlice.reducer,
  [snlBonusTotalWinSlice.name]: snlBonusTotalWinSlice.reducer,
};

export const GameStore = createGameStore(gameReducer, { middleware: [snlGameGridMiddleware.middleware] });
export type GameStore = typeof GameStore;

export interface GameRootState extends StateFromReducersMapObject<typeof gameReducer>, CoreRootState {}
export const useGameSelector: TypedUseSelectorHook<GameRootState> = useSelector;

export type GameDispatch = GameStore['dispatch'];
export const useGameDispatch: () => GameDispatch = useDispatch;
