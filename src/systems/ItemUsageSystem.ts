
import { Consumable, EffectType } from '../types/items';
import { Player } from '../components/Player';
import { InventorySystem } from './InventorySystem';

export class ItemUsageSystem {
  private inventory: InventorySystem;
  private cooldowns: Map<string, number> = new Map();

  constructor(inventory: InventorySystem) {
    this.inventory = inventory;
  }

  useItem(itemId: string, player: Player): boolean {
    const item = this.inventory.getItem(itemId);

    if (!item || !('effects' in item)) {
      return false;
    }

    const consumable = item as Consumable;

    if (this.isOnCooldown(consumable.id)) {
      return false;
    }

    if (consumable.charges && consumable.charges <= 0) {
      return false;
    }

    consumable.effects.forEach((effect) => {
      switch (effect.type) {
        case EffectType.Heal:
          player.heal(effect.value);
          break;
        case EffectType.Damage:
          player.takeDamage(effect.value);
          break;
        case EffectType.StatBuff:
          // Implement stat buffs
          break;
      }
    });

    if (consumable.charges) {
      consumable.charges -= 1;
      if (consumable.charges === 0) {
        this.inventory.removeItem(consumable.id);
      }
    } else {
      this.inventory.removeItem(consumable.id);
    }

    if (consumable.cooldown) {
      this.setCooldown(consumable.id, consumable.cooldown);
    }

    return true;
  }

  private setCooldown(itemId: string, duration: number) {
    this.cooldowns.set(itemId, Date.now() + duration * 1000);
  }

  private isOnCooldown(itemId: string): boolean {
    const cooldown = this.cooldowns.get(itemId);
    return cooldown ? cooldown > Date.now() : false;
  }
}
