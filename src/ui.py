
import pygame
from config import WHITE, RED, GREEN, BLACK

def draw_health_bar(surface, x, y, width, height, entity):
    ratio = entity.hp / entity.max_hp
    pygame.draw.rect(surface, RED, (x, y, width, height))
    pygame.draw.rect(surface, GREEN, (x, y, width * ratio, height))

def draw_action_menu(surface, font, x, y):
    actions = ["Attack", "Defend", "Item", "Flee"]
    for i, action in enumerate(actions):
        text = font.render(action, True, WHITE)
        surface.blit(text, (x, y + i * 40))

def draw_combat_log(surface, font, log, x, y):
    for i, message in enumerate(log):
        text = font.render(message, True, WHITE)
        surface.blit(text, (x, y + i * 20))

def draw_combat_ui(surface, font, combat_manager, combat_log):
    # Draw health bars
    draw_health_bar(surface, 50, 50, 200, 20, combat_manager.player)
    draw_health_bar(surface, 550, 50, 200, 20, combat_manager.enemy)

    # Draw action menu
    draw_action_menu(surface, font, 50, 400)

    # Draw combat log
    draw_combat_log(surface, font, combat_log, 300, 400)
