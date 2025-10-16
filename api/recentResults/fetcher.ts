import { Fetcher } from '@pp/core/src/api/Fetcher';
import { Logger } from '@pp/core/src/logger/Logger';

import type { RecentResultsType } from './types';

export interface FetchRecentResultsParams {
  JSESSIONID: string;
  tableId: string;
  numberOfGames: number;
  url: string;
  force?: boolean;
}

export const fetchRecentResults = ({
  JSESSIONID,
  tableId,
  numberOfGames,
  url,
  force = false,
}: FetchRecentResultsParams): Promise<RecentResultsType> => {
  return Fetcher.fetch<RecentResultsType>(url, {
    params: {
      JSESSIONID,
      tableId,
      numberOfGames,
    },
    force,
  }).then((response: RecentResultsType) => {
    if (response.errorCode != '0') {
      Logger.logFailure('errors', 'fetch', 'RecentResults-' + response.errorCode, Date.now(), 1, url, false);
      return {
        errorCode: response.errorCode,
        description: response.description,
        history: [],
        numberOfGames: 0,
      };
    }
    return response;
  });
};
