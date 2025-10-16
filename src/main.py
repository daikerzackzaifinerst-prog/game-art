import tkinter as tk
from player.player import Player
from player.ui import PlayerUI

class Application(tk.Frame):
    def __init__(self, master=None):
        super().__init__(master)
        self.master = master
        self.pack()
        self.create_widgets()

    def create_widgets(self):
        self.player = Player("Hero")
        self.player_ui = PlayerUI(self.master, self.player)

        self.gain_exp_button = tk.Button(self.master, text="Gain 50 EXP", command=self.gain_experience)
        self.gain_exp_button.pack()
        
        self.reset_button = tk.Button(self.master, text="Reset", command=self.reset_character)
        self.reset_button.pack()

    def gain_experience(self):
        self.player.gain_experience(50)
        self.player_ui.update_stats()
        
    def reset_character(self):
        self.player = Player("Hero")
        self.player_ui.player = self.player
        self.player_ui.update_stats()

if __name__ == "__main__":
    root = tk.Tk()
    app = Application(master=root)
    app.mainloop()
