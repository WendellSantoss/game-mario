export const SCORE_VALUES = Object.freeze({ coin: 100, enemy: 200 });

export class ScoreSystem {
  constructor(gameState, onChange = () => {}) {
    this.gameState = gameState;
    this.onChange = onChange;
  }

  collectCoin() {
    this.award(SCORE_VALUES.coin);
  }

  defeatEnemy() {
    this.award(SCORE_VALUES.enemy);
  }

  award(points) {
    this.gameState.addScore(points);
    this.onChange(this.gameState.score);
  }
}
