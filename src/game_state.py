
class GameState:
    def __init__(self):
        self.current_state = "exploration"

    def change_state(self, new_state):
        self.current_state = new_state
