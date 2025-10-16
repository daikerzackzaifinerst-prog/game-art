
import pygame
import sys
from config import SCREEN_WIDTH, SCREEN_HEIGHT, WHITE, COMBAT_STATE, EXPLORATION_STATE
from entities import Player, Enemy
from combat import CombatManager
from ui import draw_combat_ui
from game_state import GameState

def main():
    pygame.init()
    screen = pygame.display.set_mode((SCREEN_WIDTH, SCREEN_HEIGHT))
    pygame.display.set_caption("Turn-Based RPG")
    font = pygame.font.Font(None, 36)
    clock = pygame.time.Clock()

    game_state = GameState()

    player = Player("Hero", 100, 15, 5)
    enemy = Enemy("Goblin", 50, 10, 2, "simple_attack", {"exp": 50})
    combat_manager = CombatManager(player, enemy)
    combat_log = []

    game_state.change_state(COMBAT_STATE)

    running = True
    while running:
        for event in pygame.event.get():
            if event.type == pygame.QUIT:
                running = False
            if event.type == pygame.KEYDOWN:
                if game_state.current_state == COMBAT_STATE:
                    if event.key == pygame.K_a:
                        combat_manager.resolve_action("attack")
                        combat_log.append(f"{combat_manager.get_current_actor().name} attacks!")
                        if combat_manager.is_combat_over():
                            outcome = combat_manager.get_combat_outcome()
                            if outcome == "victory":
                                combat_log.append(f"{player.name} wins!")
                                # Distribute rewards
                                player.inventory.append(enemy.rewards)
                                combat_log.append(f"Received {enemy.rewards['exp']} EXP!")
                            else:
                                combat_log.append(f"{enemy.name} wins!")
                            game_state.change_state(EXPLORATION_STATE)
                        else:
                            # Enemy action
                            if isinstance(combat_manager.get_current_actor(), Enemy):
                                combat_manager.enemy_action()
                                combat_log.append(f"{combat_manager.get_current_actor().name} attacks!")
                                if combat_manager.is_combat_over():
                                    outcome = combat_manager.get_combat_outcome()
                                    if outcome == "victory":
                                        combat_log.append(f"{player.name} wins!")
                                        # Distribute rewards
                                        player.inventory.append(enemy.rewards)
                                        combat_log.append(f"Received {enemy.rewards['exp']} EXP!")
                                    else:
                                        combat_log.append(f"{enemy.name} wins!")
                                    game_state.change_state(EXPLORATION_STATE)

        screen.fill((0, 0, 0))

        if game_state.current_state == COMBAT_STATE:
            draw_combat_ui(screen, font, combat_manager, combat_log)
        elif game_state.current_state == EXPLORATION_STATE:
            # Render exploration UI
            pass

        pygame.display.flip()
        clock.tick(60)

    pygame.quit()
    sys.exit()

if __name__ == "__main__":
    main()
