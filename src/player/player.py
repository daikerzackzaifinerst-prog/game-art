class Player:
    def __init__(self, name):
        self.name = name
        self.level = 1
        self.experience = 0
        self.gold = 0

        self.base_hp = 100
        self.base_mp = 50
        self.base_attack = 10
        self.base_defense = 5
        self.base_speed = 5

        self.equipment = {}
        self.buffs = []

        self.experience_to_next_level = 100

    def get_hp(self):
        hp_bonus = 0
        for item in self.equipment.values():
            hp_bonus += item.get('hp', 0)
        return self.base_hp + hp_bonus

    def get_mp(self):
        mp_bonus = 0
        for item in self.equipment.values():
            mp_bonus += item.get('mp', 0)
        return self.base_mp + mp_bonus

    def get_attack(self):
        attack_bonus = 0
        for item in self.equipment.values():
            attack_bonus += item.get('attack', 0)
        return self.base_attack + attack_bonus

    def get_defense(self):
        defense_bonus = 0
        for item in self.equipment.values():
            defense_bonus += item.get('defense', 0)
        return self.base_defense + defense_bonus

    def get_speed(self):
        speed_bonus = 0
        for item in self.equipment.values():
            speed_bonus += item.get('speed', 0)
        return self.base_speed + speed_bonus

    def equip(self, item_name, stats):
        self.equipment[item_name] = stats

    def unequip(self, item_name):
        if item_name in self.equipment:
            del self.equipment[item_name]

    def gain_experience(self, amount):
        self.experience += amount
        if self.experience >= self.experience_to_next_level:
            self.level_up()

    def level_up(self):
        self.level += 1
        self.experience = 0
        self.experience_to_next_level = int(self.experience_to_next_level * 1.5)

        # Stat growth
        self.base_hp += 20
        self.base_mp += 10
        self.base_attack += 2
        self.base_defense += 1
        self.base_speed += 1
