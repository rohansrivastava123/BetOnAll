export interface DiceOccurrenceStat {
  [key: string]: number;
}

export interface RollDetailsType {
  diceInfo: null | number;
  multiplier: number;
  symbol: null | string;
  position: number;
  nextPosition: null | RollDetailsType;
}

export interface SnlBonusGamesType {
  gameId: string;
  bonusType: string;
  playerPositions: RollDetailsType[];
  bonusMultiplier: null | number;
  bonusGameMultiplier?: null | number;
  noOfSLBRolls?: null | number;
}

export interface StatsType {
  errorCode: string;
  description: string;
  winningBetOccurrenceStat: null | DiceOccurrenceStat;
  snlBoardDiceOccurrenceStat: null | DiceOccurrenceStat;
  totemDiceOccurrenceStat: null | DiceOccurrenceStat;
  snlBonusGames: SnlBonusGamesType[];
}
