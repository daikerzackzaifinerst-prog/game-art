
import random
from entities import Player, Enemy

class CombatManager:
    def __init__(self, player, enemy):
        self.player = player
        self.enemy = enemy
        self.turn_order = [player, enemy]
        self.current_turn = 0

    def next_turn(self):
        self.current_turn = (self.current_turn + 1) % len(self.turn_order)

    def get_current_actor(self):
        return self.turn_order[self.current_turn]

    def resolve_action(self, action):
        actor = self.get_current_actor()
        if action == "attack":
            if isinstance(actor, Player):
                self.attack(actor, self.enemy)
            else:
                self.attack(actor, self.player)
        elif action == "defend":
            # Implement defense logic
            pass
        elif action == "use_item":
            # Implement item usage logic
            pass
        elif action == "flee":
            # Implement flee logic
            pass
        self.next_turn()

    def enemy_action(self):
        # Simple AI: always attack
        self.resolve_action("attack")

    def attack(self, attacker, defender):
        damage = self.calculate_damage(attacker, defender)
        defender.take_damage(damage)

    def calculate_damage(self, attacker, defender):
        base_damage = attacker.strength - defender.defense
        variance = random.uniform(0.8, 1.2)
        damage = int(base_damage * variance)

        # Critical hit chance
        if random.random() < 0.2:  # 20% chance
            damage *= 2

        return max(0, damage)

    def is_combat_over(self):
        return not self.player.is_alive() or not self.enemy.is_alive()

    def get_combat_outcome(self):
        if not self.player.is_alive():
            return "defeat"
        elif not self.enemy.is_alive():
            return "victory"
        return None
