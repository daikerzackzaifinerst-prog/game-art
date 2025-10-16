
import random

class Entity:
    def __init__(self, name, hp, strength, defense):
        self.name = name
        self.hp = hp
        self.max_hp = hp
        self.strength = strength
        self.defense = defense
        self.status_effects = {}

    def is_alive(self):
        return self.hp > 0

    def take_damage(self, damage):
        self.hp -= damage
        if self.hp < 0:
            self.hp = 0

class Player(Entity):
    def __init__(self, name, hp, strength, defense):
        super().__init__(name, hp, strength, defense)
        self.energy = 100
        self.max_energy = 100
        self.inventory = []

class Enemy(Entity):
    def __init__(self, name, hp, strength, defense, attack_style, rewards):
        super().__init__(name, hp, strength, defense)
        self.attack_style = attack_style
        self.rewards = rewards
