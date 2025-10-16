
import { Equipment, EquipmentSlot } from '../types/items';
import { InventorySystem } from './InventorySystem';

export class EquipmentSystem {
  private slots: Map<EquipmentSlot, Equipment | null> = new Map();
  private inventory: InventorySystem;

  constructor(inventory: InventorySystem) {
    this.inventory = inventory;
    this.slots.set(EquipmentSlot.Weapon, null);
    this.slots.set(EquipmentSlot.Armor, null);
    this.slots.set(EquipmentSlot.Accessory, null);
  }

  equipItem(item: Equipment): boolean {
    if (!this.inventory.hasItem(item.id)) {
      return false;
    }

    if (this.slots.get(item.slot)) {
      this.unequipItem(item.slot);
    }

    this.slots.set(item.slot, item);
    this.inventory.removeItem(item.id);
    return true;
  }

  unequipItem(slot: EquipmentSlot): boolean {
    const item = this.slots.get(slot);
    if (!item) {
      return false;
    }

    this.inventory.addItem(item);
    this.slots.set(slot, null);
    return true;
  }

  getEquippedItem(slot: EquipmentSlot): Equipment | null {
    return this.slots.get(slot) || null;
  }

  getStats(): { attack: number; defense: number; health: number } {
    let attack = 0;
    let defense = 0;
    let health = 0;

    for (const item of this.slots.values()) {
      if (item) {
        attack += item.stats.attack || 0;
        defense += item.stats.defense || 0;
        health += item.stats.health || 0;
      }
    }

    return { attack, defense, health };
  }
}
