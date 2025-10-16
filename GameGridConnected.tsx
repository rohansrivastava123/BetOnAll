import type { FC, ReactElement } from 'react';

import { StreamConnected } from '../stream/StreamConnected';
import { WinResultLayerConnected } from '../winResultLayer/WinResultLayerConnected';

import { BalanceCellConnected } from './cells/balanceCell/BalanceCellConnected';
import { BettingGridCellConnected } from './cells/bettingGridCell/BettingGridCellConnected';
import { BonusBoardCellConnected } from './cells/bonusBoardCell/BonusBoardCellConnected';
import { BonusGameCellConnected } from './cells/bonusGameCell/BonusGameCellConnected';
import { ChipStackCellConnected } from './cells/chipStackCell/ChipStackCellConnected';
import { LeftControlsCellConnected } from './cells/leftControlsCell/LeftControlsCellConnected';
import { LeftDrawerCellConnected } from './cells/leftDrawerCell/LeftDrawerCellConnected';
import { QuickGuideCellConnected } from './cells/quickGuideCell/QuickGuideCellConnected';
import { RightControlsCellConnected } from './cells/rightControlsCell/RightControlsCellConnected';
import { RightDrawerCellConnected } from './cells/rightDrawerCell/RightDrawerCellConnected';
import { TotalBetCellConnected } from './cells/totalBetCell/TotalBetCellConnected';
import { TrafficLightCellConnected } from './cells/trafficLightCell/TrafficLightCellConnected';
import { GameGridContextProvider } from './GameGridContext';
import { GameMultiplierIndicatorConnected } from './gameMultiplierIndicator/GameMultiplierIndicatorConnected';
import { PlusOneRollIndicator } from './plusOneRollIndicator/PlusOneRollIndicator';
import { PortraitBonusBoardContainer } from './portraitBonusBoardContainer/PortraitBonusBoardContainer';
import { PortraitRollsLeftIndicator } from './portraitRollsLeftIndicator/PortraitRollsLeftIndicator';
import { GameGridWrapperConnected } from './wrapper/GameGridWrapperConnected';

export const GameGridConnected: FC = (): ReactElement => {
  return (
    <GameGridContextProvider>
      <WinResultLayerConnected />
      <StreamConnected />
      <GameMultiplierIndicatorConnected />
      <PlusOneRollIndicator />
      <GameGridWrapperConnected>
        <TrafficLightCellConnected />

        <LeftDrawerCellConnected />
        <RightDrawerCellConnected />
        <QuickGuideCellConnected />

        <BonusGameCellConnected />
        <BettingGridCellConnected />

        <LeftControlsCellConnected />
        <ChipStackCellConnected />
        <RightControlsCellConnected />
        <BonusBoardCellConnected />
        <BalanceCellConnected />
        <TotalBetCellConnected />
      </GameGridWrapperConnected>
      <PortraitRollsLeftIndicator />
      <PortraitBonusBoardContainer />
    </GameGridContextProvider>
  );
};
