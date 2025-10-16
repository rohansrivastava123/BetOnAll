export interface RecentResultsType {
  errorCode: string;
  description: string;
  history: RecentResultsItemType[];
  numberOfGames: number;
}

export interface WinResultBetSpot {
  rc: string;
  bonusMultiplier: number;
}

export interface RecentResultsItemType {
  betCount?: number;
  gameId?: string;
  gameResult: string;
  gameType?: string;
  multiplier?: number;
  payout?: number[];
  playerCount?: number;
  playerWinCount?: number;
  resultCode?: string;
  bonusMultiplier?: number;
  bonusGameMultiplier?: number;
  winBetSpot: WinResultBetSpot;
}
