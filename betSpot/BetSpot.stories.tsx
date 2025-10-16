import { useArgs } from 'storybook/preview-api';
import type { Meta, StoryFn } from '@storybook/react';
import { useRef, useState } from 'react';

import { BetIds, Bets } from '../../../config/bets';

import type { BetSpotProps } from './BetSpot';
import { BetSpot } from './BetSpot';

// @ts-ignore
import styles from '../bettingGrid/BettingGrid.module.css';

import '../../../styles/main.css';

const SpotMultipliers = {
  [Bets.ONE]: 1,
  [Bets.TWO]: 2,
  [Bets.FIVE]: 5,
  [Bets.TEN]: 10,
};

const args: BetSpotProps = {
  bet: Bets.ONE,
  disabled: false,
  globalMultiplier: 5,
  isBonusTransition: false,
  isMultiplierAnimated: true,
  isMultiplierPlanted: true,
  locale: 'en',
  multiplier: false,
  onBet: () => {},
  value: 0,
  weight: 1,
  winning: false,
};

const excludeArgs: (keyof BetSpotProps)[] = [
  'betSpotRef',
  'chipColor',
  'chipRef',
  'clickSound',
  'fromHelp',
  'hasChip',
  'isBonusIndicator',
  'isBonusTransition',
  'isDraggedFrom',
  'isHovered',
  'isMultiplierAnimated',
  'isMultiplierRefresh',
  'isRectangularBonusIndicator',
  'locale',
  'onBet',
  'spotMultiplier',
  'value',
  'weight',
];

const chipValue = 0.1;
const getNewChipValue = (value: number): number => {
  return (value * 10 + chipValue * 10) / 10;
};

const betSpotMeta: Meta<BetSpotProps> = {
  title: 'BetSpot',
  component: BetSpot,
  args,
  parameters: {
    controls: {
      exclude: excludeArgs,
    },
    layout: 'centered',
  },
};

export default betSpotMeta;

export const Single: StoryFn<BetSpotProps> = (args, context) => {
  const { locale } = context.globals;

  const [{ value }, updateArgs] = useArgs();

  const betSpotRef = useRef<HTMLDivElement>(null);

  return (
    <div
      data-testid="bet-spot-wrapper"
      className={styles.bettingGrid}
      style={{ justifyContent: 'center', gridTemplateColumns: '168px' }}
    >
      <BetSpot
        {...args}
        betSpotRef={betSpotRef}
        locale={locale}
        value={value}
        onBet={() => {
          updateArgs({ value: getNewChipValue(value) });
        }}
        spotMultiplier={SpotMultipliers[args.bet]}
      />
    </div>
  );
};

export const All: StoryFn<BetSpotProps> = (args, context) => {
  const { locale } = context.globals;

  const betSpotRefs = {
    [Bets.ONE]: useRef<HTMLDivElement>(null),
    [Bets.TWO]: useRef<HTMLDivElement>(null),
    [Bets.FIVE]: useRef<HTMLDivElement>(null),
    [Bets.TEN]: useRef<HTMLDivElement>(null),
    [Bets.TOTEM_ONE]: useRef<HTMLDivElement>(null),
    [Bets.TOTEM_TWO]: useRef<HTMLDivElement>(null),
    [Bets.BOARD_THREE]: useRef<HTMLDivElement>(null),
    [Bets.BOARD_FIVE]: useRef<HTMLDivElement>(null),
  };

  const [value, setValue] = useState({
    [Bets.ONE]: 0,
    [Bets.TWO]: 0,
    [Bets.FIVE]: 0,
    [Bets.TEN]: 0,
    [Bets.TOTEM_ONE]: 0,
    [Bets.TOTEM_TWO]: 0,
    [Bets.BOARD_THREE]: 0,
    [Bets.BOARD_FIVE]: 0,
  });

  return (
    <div data-testid="bet-spot-wrapper" className={styles.bettingGrid}>
      {BetIds.map((bet) => (
        <BetSpot
          {...args}
          bet={bet}
          betSpotRef={betSpotRefs[bet]}
          locale={locale}
          value={value[bet]}
          onBet={() => setValue({ ...value, [bet]: getNewChipValue(value[bet]) })}
          spotMultiplier={SpotMultipliers[bet]}
        />
      ))}
    </div>
  );
};

All.parameters = {
  ...All.parameters,
  controls: {
    exclude: [...excludeArgs, 'bet', 'multiplier', 'isMultiplierPlanted', 'globalMultiplier'],
  },
};
