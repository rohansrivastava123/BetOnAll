import type { StoryFn, StoryObj } from '@storybook/react';
import type { ReactElement } from 'react';

import { TrafficLight } from '@pp/core/src/components/game/trafficLight/TrafficLight';

import type { TrafficLightConfigType } from '@pp/core/src/components/game/trafficLight/types';

import { SNLTrafficLightConfig } from '../../config/SNLTrafficLight';

export default {
  title: 'TrafficLight',
  component: TrafficLight,
  decorators: [
    (Story: StoryFn): ReactElement => (
      <div
        style={{
          transform: 'translate3d(0, 0, 0)',
          height: '35px',
        }}
      >
        <Story />
      </div>
    ),
  ],
};

const Template: StoryObj<typeof TrafficLight> = {
  args: {},
  render: (args) => (
    <div data-testid="traffic-light-wrapper">
      <TrafficLight {...args} />
    </div>
  ),
};

const config: Record<string, TrafficLightConfigType> = {
  ...SNLTrafficLightConfig,
};

const SNLTrafficLightLabels = [
  'SPINNING_CAPS',
  'RESULT_WITH_VALUE',
  'SNL_1_LIFE_TOTEM',
  'SNL_2_LIVES_TOTEM',
  'SNL_3_ROLLS_BOARD',
  'SNL_5_ROLLS_BOARD',
  'MULTIPLIER_FULL',
];

export const Spinning: StoryObj<typeof TrafficLight> = {
  ...Template,
  args: {
    status: config.SPINNING,
  },
};

export const RESULT_1: StoryObj<typeof TrafficLight> = {
  ...Template,
  args: {
    status: config.RESULT_1,
  },
};

export const RESULT_2: StoryObj<typeof TrafficLight> = {
  ...Template,
  args: {
    status: config.RESULT_2,
  },
};

export const RESULT_5: StoryObj<typeof TrafficLight> = {
  ...Template,
  args: {
    status: config.RESULT_5,
  },
};

export const RESULT_10: StoryObj<typeof TrafficLight> = {
  ...Template,
  args: {
    status: config.RESULT_10,
  },
};

export const RESULT_TOTEM_ONE: StoryObj<typeof TrafficLight> = {
  ...Template,
  args: {
    status: config.RESULT_TOTEM_ONE,
  },
};

export const RESULT_TOTEM_TWO: StoryObj<typeof TrafficLight> = {
  ...Template,
  args: {
    status: config.RESULT_TOTEM_TWO,
  },
};

export const RESULT_BOARD_THREE: StoryObj<typeof TrafficLight> = {
  ...Template,
  args: {
    status: config.RESULT_BOARD_THREE,
  },
};

export const RESULT_BOARD_FIVE: StoryObj<typeof TrafficLight> = {
  ...Template,
  args: {
    status: config.RESULT_BOARD_FIVE,
  },
};

export const MULTIPLIER: StoryObj<typeof TrafficLight> = {
  ...Template,
  args: {
    status: config.MULTIPLIER,
  },
};

export const Collage: StoryObj<typeof TrafficLight> = {
  args: {
    ...Template.args,
  },
  render: (args) => (
    <div
      data-testid="traffic-light-collage"
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        rowGap: 5,
        columnGap: 5,
        padding: 5,
        width: 800,
      }}
    >
      {Object.keys(config)
        .filter((statusKey) => SNLTrafficLightLabels.includes(config[statusKey]?.label || ''))
        .map((statusKey) => (
          <TrafficLight
            key={statusKey}
            {...Template.args}
            status={config[statusKey]}
            timerStartTime={new Date().getTime()}
            onScheduledStatusChange={() => {}}
          />
        ))}
    </div>
  ),
};
