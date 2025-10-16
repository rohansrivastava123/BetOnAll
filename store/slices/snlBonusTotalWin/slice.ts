import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';

const initialState: {
  totalWin: number;
} = {
  totalWin: 0,
};

export const snlBonusTotalWinSlice = createSlice({
  name: 'snlBonusTotalWin',
  initialState,
  reducers: {
    setTotalWin: (state, action: PayloadAction<number>) => {
      state.totalWin = action.payload;
    },
  },
});

export const sbzSweetSpinsActions = snlBonusTotalWinSlice.actions;
