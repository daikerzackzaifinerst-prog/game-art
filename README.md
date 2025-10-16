# Game Art & Content Design

This document outlines the content design, progression systems, and overall game balance for our new title.

## 1. World Structure

The world is divided into distinct areas, each with a unique theme, set of enemies, and potential rewards. Progression is structured linearly, with players unlocking new areas by completing major quests.

-   **Starting Zone (Level 1-5):** A peaceful forest introducing basic mechanics.
    -   *Enemies:* Slime, Goblin
    -   *Resources:* Potions, Basic Gear
-   **Dark Caves (Level 5-10):** A network of caves with tougher enemies.
    -   *Enemies:* Bat, Orc, Troll
    -   *Resources:* Health Potions, Magic Scrolls

## 2. Enemies and Bosses

Enemies are designed to increase in difficulty and complexity. Each enemy type has unique stats and abilities, requiring players to adapt their strategies.

| Name         | HP  | Attack | Abilities                     |
| :----------- | :-- | :----- | :---------------------------- |
| Slime        | 10  | 2      | None                          |
| Goblin       | 15  | 4      | Quick Attack                  |
| Bat          | 8   | 6      | Lifesteal                     |
| Orc          | 30  | 8      | Stun                          |
| Troll        | 50  | 10     | Regenerate                    |
| **Boss:** Dragon | 200 | 25     | Fire Breath, Wing Flap        |

## 3. Quest System

A main quest line guides the player through the world, unlocking new areas and game features. Side quests offer additional rewards and challenges.

-   **Main Quest 1: Clear the Forest**
    -   *Objective:* Defeat 10 slimes and 5 goblins.
    -   *Rewards:* 100 XP, 50 Gold

## 4. Loot and Economy

Loot tables are assigned to each enemy, with chances to drop currency, consumables, or equipment. Shopkeepers and rest points are available in safe zones.

-   **Slime:** Slime Gel (50% drop rate)
-   **Goblin:** Gold (80% drop rate, 5-10 amount), Leather Armor (10% drop rate)

## 5. Player Progression and Pacing

Player progression is balanced around XP gains from quests and combat. The level-up curve is designed to provide a steady sense of advancement without excessive grinding.

-   **XP to Next Level:** `100 * (1.5 ^ (currentLevel - 1))`
-   **Level Up Rewards:** +20 HP, +5 Attack

This structure provides a solid foundation for player progression, but will be subject to playtesting and balancing during development.
