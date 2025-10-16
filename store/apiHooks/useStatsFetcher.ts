import { useCallback } from 'react';

import { useCoreDispatch } from '@pp/core/src/store/CoreStore';
import { useConfigSlice } from '@pp/core/src/store/slices/config/selectors';

import { fetchStatsAction } from '../apiActions/fetchStatsAction';
import { useSNLGameStateSlice } from '../slices/snlGame/selectors';

export const useStatsFetcher = (force: boolean): (() => void) => {
  const dispatch = useCoreDispatch();
  const statsCount = useSNLGameStateSlice.statsCount();
  const JSESSIONID = useConfigSlice.JSESSIONID();
  const tableId = useConfigSlice.tableId();
  const baseUrl = useConfigSlice.baseUrl();

  return useCallback(() => {
    if (JSESSIONID && baseUrl && tableId) {
      dispatch(
        fetchStatsAction({
          JSESSIONID,
          tableId,
          noOfGames: statsCount,
          url: `${baseUrl}/api/ui/stats`,
          force,
        })
      );
    }
  }, [JSESSIONID, baseUrl, tableId, dispatch, statsCount, force]);
};
