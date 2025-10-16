import { Fetcher } from '@pp/core/src/api/Fetcher';
import { Logger } from '@pp/core/src/logger/Logger';

import type { StatsType } from './types';

export interface FetchStatsParams {
  JSESSIONID: string;
  tableId: string;
  noOfGames: number;
  url: string;
  force?: boolean;
}

export const fetchStats = ({
  JSESSIONID,
  tableId,
  noOfGames,
  url,
  force = false,
}: FetchStatsParams): Promise<StatsType> => {
  return Fetcher.fetch<StatsType>(url, {
    params: {
      JSESSIONID,
      tableId,
      noOfGames,
    },
    force,
  }).then((response: StatsType) => {
    if (response.errorCode != '0') {
      Logger.logFailure('errors', 'fetch', 'stats-' + response.errorCode, Date.now(), 1, url, false);
      return {
        errorCode: response.errorCode,
        description: response.description,
        winningBetOccurrenceStat: {},
        snlBoardDiceOccurrenceStat: {},
        totemDiceOccurrenceStat: {},
        snlBonusGames: [],
      };
    }
    return response;
  });
};
