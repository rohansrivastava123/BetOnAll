import type { RecentResultsType } from '../../../api/recentResults/types';
import type { StatsType } from '../../../api/stats/types';
import { useGameSelector } from '../../GameStore';

export const useSNLGameStateSlice = {
  recentResults: (): RecentResultsType | null => {
    return useGameSelector(({ snlGameState }) => snlGameState.recentResults);
  },
  recentResultsCount: (): number => {
    return useGameSelector(({ snlGameState }) => snlGameState.recentResultsCount);
  },
  stats: (): StatsType | null => {
    return useGameSelector(({ snlGameState }) => snlGameState.stats);
  },
  statsCount: (): number => {
    return useGameSelector(({ snlGameState }) => snlGameState.statsCount);
  },
};
