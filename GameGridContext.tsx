import type { FC, MutableRefObject, PropsWithChildren, ReactElement, RefObject } from 'react';
import { createContext, useContext, useMemo, useRef, useState } from 'react';

import type { BonusBetCodes } from '../../config/bets';
import { Bets } from '../../config/bets';

interface GameGridContextType {
  refs: {
    bonusSpotsRefState: Record<BonusBetCodes, RefObject<HTMLDivElement>>;
    gameGridWrapperRef: RefObject<HTMLDivElement>;
    gameMultiplierRef: RefObject<HTMLDivElement>;
    plusOneRollRef: RefObject<HTMLDivElement>;
  };
  flagRefs: {
    bonusGameIndicatorTriggeredRef: MutableRefObject<boolean>;
    bonusPanelsIndicatorTriggerRef: MutableRefObject<boolean>;
    bonusElementsIndicatorTriggerRef: MutableRefObject<boolean>;
  };
  setters: {
    setBonusSpotsRefState?: (refs: Record<BonusBetCodes, RefObject<HTMLDivElement>>) => void;
    setGameGridWrapperRefState?: (ref: RefObject<HTMLDivElement>) => void;
    setGameMultiplierRefState?: (ref: RefObject<HTMLDivElement>) => void;
    setPlusOneRollRef?: (ref: RefObject<HTMLDivElement>) => void;
  };
}

const GameGridContext = createContext<GameGridContextType>({
  refs: {
    bonusSpotsRefState: {
      [Bets.TOTEM_ONE]: { current: null },
      [Bets.TOTEM_TWO]: { current: null },
      [Bets.BOARD_THREE]: { current: null },
      [Bets.BOARD_FIVE]: { current: null },
    },
    gameGridWrapperRef: { current: null },
    gameMultiplierRef: { current: null },
    plusOneRollRef: { current: null },
  },
  flagRefs: {
    bonusGameIndicatorTriggeredRef: { current: false },
    bonusPanelsIndicatorTriggerRef: { current: false },
    bonusElementsIndicatorTriggerRef: { current: false },
  },
  setters: {},
});

export const GameGridContextProvider: FC<PropsWithChildren> = ({ children }): ReactElement => {
  const [bonusSpotsRefState, setBonusSpotsRefState] = useState<Record<BonusBetCodes, RefObject<HTMLDivElement>>>({
    [Bets.TOTEM_ONE]: { current: null },
    [Bets.TOTEM_TWO]: { current: null },
    [Bets.BOARD_THREE]: { current: null },
    [Bets.BOARD_FIVE]: { current: null },
  });
  const [gameGridWrapperRefState, setGameGridWrapperRefState] = useState<RefObject<HTMLDivElement>>({
    current: null,
  });
  const [gameMultiplierRefState, setGameMultiplierRefState] = useState<RefObject<HTMLDivElement>>({
    current: null,
  });
  const [plusOneRollRef, setPlusOneRollRef] = useState<RefObject<HTMLDivElement>>({
    current: null,
  });

  const bonusGameIndicatorTriggeredRef = useRef(false);
  const bonusPanelsIndicatorTriggerRef = useRef(false);
  const bonusElementsIndicatorTriggerRef = useRef(false);

  const contextValue = useMemo<GameGridContextType>(
    () => ({
      refs: {
        bonusSpotsRefState: bonusSpotsRefState,
        gameGridWrapperRef: gameGridWrapperRefState,
        gameMultiplierRef: gameMultiplierRefState,
        plusOneRollRef: plusOneRollRef,
      },
      flagRefs: {
        bonusGameIndicatorTriggeredRef,
        bonusPanelsIndicatorTriggerRef,
        bonusElementsIndicatorTriggerRef,
      },
      setters: {
        setBonusSpotsRefState,
        setGameGridWrapperRefState,
        setGameMultiplierRefState,
        setPlusOneRollRef,
      },
    }),
    [bonusSpotsRefState, gameGridWrapperRefState, gameMultiplierRefState, plusOneRollRef]
  );

  return <GameGridContext.Provider value={contextValue}>{children}</GameGridContext.Provider>;
};

export const useGameGridContext = (): GameGridContextType => {
  return useContext(GameGridContext);
};
