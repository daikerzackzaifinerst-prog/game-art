
export class Player {
  health: number;
  maxHealth: number;
  attack: number;
  defense: number;

  constructor(maxHealth: number, attack: number, defense: number) {
    this.maxHealth = maxHealth;
    this.health = maxHealth;
    this.attack = attack;
    this.defense = defense;
  }

  takeDamage(damage: number) {
    this.health -= Math.max(0, damage - this.defense);
  }

  heal(amount: number) {
    this.health = Math.min(this.maxHealth, this.health + amount);
  }
}
