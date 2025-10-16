import tkinter as tk

class PlayerUI:
    def __init__(self, master, player):
        self.master = master
        self.player = player
        
        self.master.title("Player Stats")

        self.name_label = tk.Label(master, text=f"Name: {self.player.name}")
        self.name_label.pack()

        self.level_label = tk.Label(master, text=f"Level: {self.player.level}")
        self.level_label.pack()

        self.hp_label = tk.Label(master, text=f"HP: {self.player.get_hp()}")
        self.hp_label.pack()

        self.mp_label = tk.Label(master, text=f"MP: {self.player.get_mp()}")
        self.mp_label.pack()

        self.attack_label = tk.Label(master, text=f"Attack: {self.player.get_attack()}")
        self.attack_label.pack()

        self.defense_label = tk.Label(master, text=f"Defense: {self.player.get_defense()}")
        self.defense_label.pack()

        self.speed_label = tk.Label(master, text=f"Speed: {self.player.get_speed()}")
        self.speed_label.pack()

        self.experience_label = tk.Label(master, text=f"Experience: {self.player.experience}/{self.player.experience_to_next_level}")
        self.experience_label.pack()

        self.gold_label = tk.Label(master, text=f"Gold: {self.player.gold}")
        self.gold_label.pack()

    def update_stats(self):
        self.level_label.config(text=f"Level: {self.player.level}")
        self.hp_label.config(text=f"HP: {self.player.get_hp()}")
        self.mp_label.config(text=f"MP: {self.player.get_mp()}")
        self.attack_label.config(text=f"Attack: {self.player.get_attack()}")
        self.defense_label.config(text=f"Defense: {self.player.get_defense()}")
        self.speed_label.config(text=f"Speed: {self.player.get_speed()}")
        self.experience_label.config(text=f"Experience: {self.player.experience}/{self.player.experience_to_next_level}")
        self.gold_label.config(text=f"Gold: {self.player.gold}")
