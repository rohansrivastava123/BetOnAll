import { useCallback } from 'react';

import { useCoreDispatch } from '@pp/core/src/store/CoreStore';
import { useConfigSlice } from '@pp/core/src/store/slices/config/selectors';

import { fetchRecentResultsAction } from '../apiActions/fetchRecentResultsAction';
import { useSNLGameStateSlice } from '../slices/snlGame/selectors';

export const useRecentResultFetcher = (): (() => void) => {
  const dispatch = useCoreDispatch();
  const recentResultsCount = useSNLGameStateSlice.recentResultsCount();
  const JSESSIONID = useConfigSlice.JSESSIONID();
  const tableId = useConfigSlice.tableId();
  const baseUrl = useConfigSlice.baseUrl();

  return useCallback(() => {
    if (recentResultsCount && JSESSIONID && baseUrl && tableId) {
      dispatch(
        fetchRecentResultsAction({
          JSESSIONID,
          tableId,
          numberOfGames: recentResultsCount,
          url: `${baseUrl}/api/ui/statisticHistory`,
        })
      );
    }
  }, [dispatch, recentResultsCount, JSESSIONID, baseUrl, tableId]);
};
