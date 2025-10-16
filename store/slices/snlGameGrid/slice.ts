import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';

export interface OriginType {
  x: number;
  y: number;
}

const dimensionsInitialState = {
  bettingGridScale: null,
  bettingGridHeight: null,
  bettingGridWidth: null,
  bettingGridLeft: null,
  bettingGridTop: null,
  bettingGridBottom: null,
  bettingGridShift: null,
  trafficLightHeight: null,
  betSpotSize: null,
  leftControlsBottom: null,
  gameGridHeight: null,
  gridOffsetBottom: null,
  controlsOffsetBottom: null,
  contentOffsetTop: null,
  wideChipStackHeight: null,
  wideChipStackWidth: null,
  wideChipStackControlWingHeight: null,
  wideChipStackControlsWidth: null,
  wideChipStackControlWingBottom: null,
  wideChipStackStep: null,
  streamHeight: null,
  streamWidth: null,
  streamViewableHeight: null,
  playAreaHeight: null,
  gameGridWrapperHeight: null,
} as const;

export type DimensionsType = keyof typeof dimensionsInitialState;

const initialState: {
  dimensions: Record<DimensionsType, number | null>;
  flags: {
    isBonusGameAnimationDone: boolean;
  };
  origins: {
    streamOrigin: OriginType | null;
  };
} = {
  dimensions: dimensionsInitialState,
  flags: {
    isBonusGameAnimationDone: false,
  },
  origins: {
    streamOrigin: null,
  },
};

export const snlGameGridSlice = createSlice({
  name: 'snlGameGrid',
  initialState,
  reducers: {
    setDimensions: (state, action: PayloadAction<{ [x in DimensionsType]?: number | null }>) => {
      state.dimensions = { ...state.dimensions, ...action.payload };
    },
    updateDimensions: (state, action: PayloadAction<{ [x in DimensionsType]?: number | null }>) => {
      state.dimensions = { ...state.dimensions, ...action.payload };
    },
    handleStreamResize: (state, action: PayloadAction<{ height: number; width: number; origin: OriginType }>) => {
      state.origins.streamOrigin = action.payload.origin;
      state.dimensions.streamHeight = action.payload.height;
      state.dimensions.streamWidth = action.payload.width;
    },
    setStreamViewableHeight: (state, action: PayloadAction<number>) => {
      state.dimensions.streamViewableHeight = action.payload;
    },
    setGridOffsetBottom: (state, action: PayloadAction<number | null>) => {
      state.dimensions.gridOffsetBottom = action.payload;
    },
  },
});

export const snlGameGridActions = snlGameGridSlice.actions;
