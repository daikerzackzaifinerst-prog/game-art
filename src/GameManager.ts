
import { Player } from './components/Player';
import { InventorySystem } from './systems/InventorySystem';
import { EquipmentSystem } from './systems/EquipmentSystem';
import { ItemUsageSystem } from './systems/ItemUsageSystem';
import { Item, Equipment, Consumable } from './types/items';

export class GameManager {
  public player: Player;
  public inventorySystem: InventorySystem;
  public equipmentSystem: EquipmentSystem;
  public itemUsageSystem: ItemUsageSystem;

  constructor() {
    this.player = new Player(100, 10, 5);
    this.inventorySystem = new InventorySystem(20);
    this.equipmentSystem = new EquipmentSystem(this.inventorySystem);
    this.itemUsageSystem = new ItemUsageSystem(this.inventorySystem);
  }

  getPlayerStats() {
    const baseStats = {
      health: this.player.health,
      attack: this.player.attack,
      defense: this.player.defense,
    };
    const equipmentStats = this.equipmentSystem.getStats();

    return {
      health: baseStats.health + equipmentStats.health,
      attack: baseStats.attack + equipmentStats.attack,
      defense: baseStats.defense + equipmentStats.defense,
    };
  }
}
