
export enum Rarity {
  Common,
  Uncommon,
  Rare,
  Epic,
  Legendary,
}

export enum EquipmentSlot {
  Weapon,
  Armor,
  Accessory,
}

export enum EffectType {
  Heal,
  Damage,
  StatBuff,
}

export interface Effect {
  type: EffectType;
  value: number;
  duration?: number;
}

export interface Item {
  id: string;
  name: string;
  description: string;
  rarity: Rarity;
}

export interface Equipment extends Item {
  slot: EquipmentSlot;
  stats: {
    attack?: number;
    defense?: number;
    health?: number;
  };
}

export interface Consumable extends Item {
  effects: Effect[];
  charges?: number;
  cooldown?: number;
}

export interface QuestItem extends Item {
  questId: string;
}
