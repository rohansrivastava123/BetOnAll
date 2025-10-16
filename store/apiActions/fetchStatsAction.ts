import { createAsyncThunk } from '@reduxjs/toolkit';

import { fetchStats, FetchStatsParams } from '../../api/stats/fetcher';

export const fetchStatsAction = createAsyncThunk('recentResults/fetchStatsAction', (params: FetchStatsParams) =>
  fetchStats(params)
);
