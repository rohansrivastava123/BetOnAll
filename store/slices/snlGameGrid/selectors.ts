import { useGameSelector } from '../../GameStore';

import type { DimensionsType, OriginType } from './slice';

export const useSNLGameGridSlice = {
  getDimension: (dimension: DimensionsType): number | null => {
    return useGameSelector((state) => state.snlGameGrid.dimensions[dimension]);
  },
  getStreamOrigin: (): OriginType | null => {
    return useGameSelector((state) => state.snlGameGrid.origins.streamOrigin);
  },
};
