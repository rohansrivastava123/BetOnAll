import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';

import type { RecentResultsItemType, RecentResultsType } from '../../../api/recentResults/types';
import type { StatsType } from '../../../api/stats/types';
import { fetchRecentResultsAction } from '../../apiActions/fetchRecentResultsAction';
import { fetchStatsAction } from '../../apiActions/fetchStatsAction';

interface SNLGameStateSlice {
  recentResultsCount: number;
  recentResults: RecentResultsType | null;
  stats: null | StatsType;
  statsCount: number;
  loadingStats: boolean;
}

const initialState: SNLGameStateSlice = {
  recentResultsCount: 500,
  recentResults: null,
  stats: null,
  statsCount: 500,
  loadingStats: false,
};

export const snlGameStateSlice = createSlice({
  name: 'snlGameState',
  initialState,
  reducers: {
    setRecentResults: (state, action: PayloadAction<RecentResultsType>) => {
      state.recentResultsCount = action.payload.history.length;
      state.recentResults = action.payload;
    },
    setRecentResultsCount: (state, action: PayloadAction<number>) => {
      state.recentResultsCount = action.payload;
    },
    prependRecentResult: (state, action: PayloadAction<RecentResultsItemType>): void => {
      const history = state.recentResults?.history;
      if (history && history[0]?.gameId !== action.payload.gameId) {
        history.unshift(action.payload);
        history.length > state.recentResultsCount && history.pop();
      }
      console.log(history, 'history');
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchRecentResultsAction.fulfilled, (state, action) => {
      state.recentResults = action.payload;
    });
    builder.addCase(fetchStatsAction.fulfilled, (state, action) => {
      state.stats = action.payload;
      state.loadingStats = false;
    });
    builder.addCase(fetchStatsAction.pending, (state) => {
      state.loadingStats = true;
    });
    builder.addCase(fetchStatsAction.rejected, (state) => {
      state.loadingStats = false;
      state.stats = {
        errorCode: '1',
        description: '',
        winningBetOccurrenceStat: {},
        snlBoardDiceOccurrenceStat: {},
        totemDiceOccurrenceStat: {},
        snlBonusGames: [],
      };
    });
  },
});

export const snlGameStateActions = snlGameStateSlice.actions;
