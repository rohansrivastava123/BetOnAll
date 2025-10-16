import { createListenerMiddleware } from '@reduxjs/toolkit';

import { DeviceInfo } from '@pp/core/src/deviceInfo/deviceInfo';
import { configActions } from '@pp/core/src/store/slices/config/slice';

import type { GameRootState } from '../../GameStore';

import type { DimensionsType } from './slice';
import { snlGameGridActions } from './slice';

export const snlGameGridMiddleware = createListenerMiddleware();

const portraitMedia = window.matchMedia('(orientation: portrait) and (max-width: 1023px)');
const landscapeMedia = window.matchMedia('(orientation: landscape) and (max-width: 1023px)');

const defaultBettingGridScale = 0.78;

function calculateControlsOffset(
  isWide: boolean,
  leftControlsBottom: number | null,
  wideChipStackControlWingBottom: number | null,
  contentOffsetTop: number | null
): number {
  const isIOS = DeviceInfo.getPlatform().IS_IOS;
  const viewportHeight = isIOS ? document.documentElement.clientHeight : window.innerHeight;
  if (isWide && wideChipStackControlWingBottom) {
    return viewportHeight - wideChipStackControlWingBottom;
  } else if (!isWide && portraitMedia.matches && leftControlsBottom) {
    return viewportHeight - leftControlsBottom;
  } else {
    return contentOffsetTop ? 41 : 0;
  }
}

function calculateGridOffset(
  isWide: boolean,
  bettingGridBottom: number | null,
  wideChipStackControlWingBottom: number | null,
  contentOffsetTop: number | null
): number {
  const isIOS = DeviceInfo.getPlatform().IS_IOS;
  const viewportHeight = isIOS ? document.documentElement.clientHeight : window.innerHeight;
  if (isWide && wideChipStackControlWingBottom) {
    return viewportHeight - wideChipStackControlWingBottom;
  } else if (!isWide && portraitMedia.matches && bettingGridBottom) {
    return viewportHeight - bettingGridBottom;
  } else {
    return contentOffsetTop ? 41 : 0;
  }
}

interface BreakPointType {
  deskBP1: number;
  deskBP2: number;
  deskBP3: number;
  deskBP4: number;
  portBp1: number;
  portBp2: number;
}

const breakPoint: BreakPointType = {
  deskBP1: 1024,
  deskBP2: 1366,
  deskBP3: 1512,
  deskBP4: 1800,
  portBp1: 320,
  portBp2: 362,
};

function getBettingGridScale(): number {
  const windowWidth = window.innerWidth >= 1800 ? 1800 : window.innerWidth;
  let minGridWidth = 1048;
  let maxGridWidth = 1208;
  let minResolution = 1512;
  let dimRatio = 1;
  let minBp = breakPoint.deskBP1;
  let maxBp = breakPoint.deskBP2;
  //TO-DO dim for 1024 and less res
  if (windowWidth >= breakPoint.deskBP1 && windowWidth < breakPoint.deskBP2) {
    minGridWidth = 572;
    maxGridWidth = 700;
    minResolution = 1024;
    minBp = breakPoint.deskBP1;
    maxBp = breakPoint.deskBP2;
  } else if (windowWidth >= breakPoint.deskBP2 && windowWidth < breakPoint.deskBP3) {
    minGridWidth = 700;
    maxGridWidth = 1048;
    minResolution = 1366;
    minBp = breakPoint.deskBP2;
    maxBp = breakPoint.deskBP3;
  } else if (windowWidth >= breakPoint.deskBP3 && windowWidth < breakPoint.deskBP4) {
    minBp = breakPoint.deskBP3;
    maxBp = breakPoint.deskBP4;
  } else if (windowWidth >= breakPoint.deskBP4) {
    minGridWidth = 1208;
    minResolution = 1800;
    minBp = 1800;
  } else if (windowWidth >= breakPoint.portBp1 && windowWidth < breakPoint.portBp2) {
    minGridWidth = Math.min(300, window.innerHeight * 0.53);
    maxGridWidth = Math.min(350, window.innerHeight * 0.57);
    minResolution = 320;
    minBp = breakPoint.portBp1;
    maxBp = breakPoint.portBp2;
  }

  if (windowWidth !== minBp) {
    dimRatio = (maxGridWidth - minGridWidth) / (maxBp - minBp);
  }

  const scaledWidth = minGridWidth + (windowWidth - minResolution) * dimRatio;
  console.log('Scalewidth: ', scaledWidth, 'wWidth: ', windowWidth, 'scaleratio: ', dimRatio);

  return scaledWidth;
}

snlGameGridMiddleware.startListening({
  actionCreator: snlGameGridActions.setDimensions,
  effect: (action, { dispatch, getState }) => {
    const state = getState() as GameRootState;
    const {
      contentOffsetTop,
      gameGridWrapperHeight,
      bettingGridWidth,
      bettingGridHeight,
      wideChipStackWidth,
      wideChipStackHeight,
      wideChipStackControlWingBottom,
      wideChipStackControlWingHeight,
      leftControlsBottom,
      bettingGridBottom,
    } = state.snlGameGrid.dimensions;

    const updatedDimensions: Partial<Record<DimensionsType, number | null>> = {};
    const isWide = !portraitMedia.matches && !landscapeMedia.matches;

    if (contentOffsetTop && gameGridWrapperHeight) {
      updatedDimensions.playAreaHeight = gameGridWrapperHeight - contentOffsetTop;
      dispatch(configActions.setPlayAreaSize(updatedDimensions.playAreaHeight));
    }

    if (bettingGridWidth && bettingGridHeight) {
      const scale =
        (wideChipStackWidth && isWide) || portraitMedia.matches ? getBettingGridScale() : defaultBettingGridScale;
      updatedDimensions.bettingGridScale = scale;
      updatedDimensions.bettingGridShift = calculateBettingGridShift(
        isWide,
        scale,
        bettingGridHeight,
        wideChipStackWidth,
        wideChipStackHeight
      );
    }

    updatedDimensions.controlsOffsetBottom = calculateControlsOffset(
      isWide,
      leftControlsBottom,
      wideChipStackControlWingBottom,
      contentOffsetTop
    );

    updatedDimensions.gridOffsetBottom = calculateGridOffset(
      isWide,
      bettingGridBottom,
      wideChipStackControlWingBottom,
      contentOffsetTop
    );

    if (wideChipStackHeight && wideChipStackControlWingHeight) {
      updatedDimensions.wideChipStackStep = (wideChipStackHeight - wideChipStackControlWingHeight) / 2;
    }

    dispatch(snlGameGridActions.updateDimensions(updatedDimensions));
  },
});

const calculateBettingGridShift = (
  isWide: boolean,
  scale: number,
  bettingGridHeight: number,
  wideChipStackWidth: number | null,
  wideChipStackHeight: number | null
): number => {
  const bettingGridVerticalDefault = bettingGridHeight * (1 - defaultBettingGridScale);
  const bettingGridVerticalChange = scale < 1 ? bettingGridHeight * (1 - scale) : bettingGridVerticalDefault;

  return isWide && wideChipStackWidth && wideChipStackHeight
    ? wideChipStackHeight / 4 + bettingGridVerticalChange
    : bettingGridVerticalDefault;
};
