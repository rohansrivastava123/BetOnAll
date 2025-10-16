import { useGameSelector } from '../../GameStore';

export const usesnlBonusTotalWinSlice = {
  totalWin: (): number => useGameSelector(({ snlBonusTotalWin }) => snlBonusTotalWin.totalWin),
};
