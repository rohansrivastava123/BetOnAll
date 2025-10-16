import { GameGridObserver } from '@pp/core/src/components/gameGrid/GameGridObserver';

import { GameStore } from '../../store/GameStore';
import { DimensionsType, snlGameGridActions } from '../../store/slices/snlGameGrid/slice';

export const SNLGameGridObserver = new GameGridObserver<DimensionsType>((newDimensions) =>
  GameStore.dispatch(snlGameGridActions.setDimensions(newDimensions))
);
