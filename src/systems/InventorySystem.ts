
import { Item, Consumable } from '../types/items';

export class InventorySystem {
  private items: Map<string, Item[]> = new Map();
  private capacity: number;

  constructor(capacity: number) {
    this.capacity = capacity;
  }

  addItem(item: Item): boolean {
    if (this.items.size >= this.capacity && !this.hasItem(item.id)) {
      return false;
    }

    const stack = this.items.get(item.id) || [];
    if (stack.length > 0 && 'charges' in item) {
      const consumable = item as Consumable;
      const existing = stack[0] as Consumable;
      if (existing.charges && consumable.charges) {
        existing.charges += consumable.charges;
      }
    } else {
      stack.push(item);
    }

    this.items.set(item.id, stack);
    return true;
  }

  removeItem(itemId: string): boolean {
    if (!this.hasItem(itemId)) {
      return false;
    }

    const stack = this.items.get(itemId)!;
    stack.pop();

    if (stack.length === 0) {
      this.items.delete(itemId);
    }
    
    return true;
  }

  hasItem(itemId: string): boolean {
    return this.items.has(itemId);
  }

  getItem(itemId: string): Item | undefined {
    const stack = this.items.get(itemId);
    return stack ? stack[0] : undefined;
  }

  getStackCount(itemId: string): number {
    const stack = this.items.get(itemId);
    return stack ? stack.length : 0;
  }

  getInventory(): Item[] {
    return Array.from(this.items.values()).flat();
  }
}
