import { baseTrafficLightConfig, TrafficLightConfigType } from '@pp/core/src/components/game/trafficLight/types';

const TrafficLightExtension: Record<string, TrafficLightConfigType> = {
  TEST: {
    label: 'Test',
    rendersTimer: false,
  },
};

export const snlTrafficLightConfig: Record<string, TrafficLightConfigType> = {
  ...TrafficLightExtension,
  ...baseTrafficLightConfig,
};
