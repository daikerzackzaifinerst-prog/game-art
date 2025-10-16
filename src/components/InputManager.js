const clamp = (value, min = 0, max = 100) => Math.min(Math.max(value, min), max);

const menuLabels = {
  settings: 'Settings',
  help: 'Help & tutorial',
  character: 'Character summary',
};

export class InputManager {
  constructor({ hud, menuManager, toastManager, feedback }) {
    this.hud = hud;
    this.menuManager = menuManager;
    this.toastManager = toastManager;
    this.feedback = feedback;

    this.stats = {
      health: 82,
      energy: 65,
    };

    this.mapFocusIndex = 0;
    this.mapPoints = [
      {
        playerPosition: [2, 3],
        legend: '🧭 Keep north toward the Verdant Beacon',
      },
      {
        playerPosition: [1, 2],
        legend: '⚠️ Scout reports hostiles west of the ridge',
      },
      {
        playerPosition: [3, 1],
        legend: '🌱 Energy spring detected south-east',
      },
    ];

    this.statusEffects = new Map([
      [
        'shielded',
        {
          id: 'shielded',
          label: 'Shielded',
          description: 'Runic ward absorbs 20% incoming damage.',
          symbol: '🛡️',
          active: true,
        },
      ],
      [
        'trailblazer',
        {
          id: 'trailblazer',
          label: 'Trailblazer',
          description: 'Follow the light trail to stay on mission.',
          symbol: '✨',
          active: true,
        },
      ],
    ]);

    this.defaultPrompts = [
      { key: 'S', action: 'Open settings overlay' },
      { key: 'H', action: 'View help & tutorial' },
      { key: 'C', action: 'Inspect character summary' },
      { key: 'P', action: 'Collect nearby item' },
      { key: 'L', action: 'Celebrate level up' },
    ];

    this.menuPrompts = [{ key: 'Esc', action: 'Close open menu' }];

    this.hud.updateStat('health', this.stats.health);
    this.hud.updateStat('energy', this.stats.energy);
    this.#updateStatusEffects();
    this.hud.setActionPrompts(this.defaultPrompts);
    this.hud.setAreaName('Verdant Plains');
    this.hud.setMiniMapLegend(this.mapPoints[0].legend);
    this.hud.updateMiniMap({
      rows: 5,
      columns: 5,
      obstacles: [
        [0, 3],
        [1, 1],
        [3, 2],
        [4, 4],
      ],
      playerPosition: this.mapPoints[0].playerPosition,
    });

    this.menuManager.setOnStateChange((state, menuId) => {
      if (state === 'opened') {
        this.hud.setActionPrompts(this.menuPrompts);
        this.#announce(`${menuLabels[menuId] || 'Menu'} opened. Press Escape to close.`);
      } else if (state === 'closed') {
        this.hud.setActionPrompts(this.defaultPrompts);
        this.#announce('Back to exploration controls.');
      }
    });

    this.handleKeydown = this.handleKeydown.bind(this);
    this.handleSceneClick = this.handleSceneClick.bind(this);
    this.handleQuickMenuClick = this.handleQuickMenuClick.bind(this);

    document.addEventListener('keydown', this.handleKeydown);
  }

  bindScene(sceneElement) {
    this.sceneElement = sceneElement;
    this.sceneElement.addEventListener('click', this.handleSceneClick);
  }

  bindQuickMenu(container) {
    this.quickMenu = container;
    this.quickMenu.addEventListener('click', this.handleQuickMenuClick);
  }

  destroy() {
    document.removeEventListener('keydown', this.handleKeydown);
    this.sceneElement?.removeEventListener('click', this.handleSceneClick);
    this.quickMenu?.removeEventListener('click', this.handleQuickMenuClick);
  }

  handleKeydown(event) {
    const isMenuOpen = this.menuManager.isOpen();

    if (isMenuOpen) {
      if (event.key === 'Escape') {
        event.preventDefault();
        this.menuManager.closeActiveMenu();
      }
      return;
    }

    switch (event.key) {
      case 's':
      case 'S':
        event.preventDefault();
        this.openMenu('settings');
        break;
      case 'h':
      case 'H':
      case '?':
        event.preventDefault();
        this.openMenu('help');
        break;
      case 'c':
      case 'C':
        event.preventDefault();
        this.openMenu('character');
        break;
      case 'p':
      case 'P':
        event.preventDefault();
        this.#handleAction('collect');
        break;
      case 'l':
      case 'L':
        event.preventDefault();
        this.#handleAction('level-up');
        break;
      case 'q':
      case 'Q':
        event.preventDefault();
        this.#handleAction('quest');
        break;
      case 'm':
      case 'M':
        event.preventDefault();
        this.#cycleMapFocus();
        break;
      case 'ArrowUp':
        event.preventDefault();
        this.#modifyStat('health', 6);
        break;
      case 'ArrowDown':
        event.preventDefault();
        this.#modifyStat('health', -8);
        break;
      case 'ArrowRight':
        event.preventDefault();
        this.#modifyStat('energy', 7);
        break;
      case 'ArrowLeft':
        event.preventDefault();
        this.#modifyStat('energy', -10);
        break;
      default:
        break;
    }
  }

  openMenu(menuId) {
    this.menuManager.openMenu(menuId);
  }

  handleSceneClick(event) {
    const button = event.target.closest('button[data-action]');
    if (button) {
      event.preventDefault();
      this.#handleAction(button.dataset.action);
    }
  }

  handleQuickMenuClick(event) {
    const button = event.target.closest('button[data-menu]');
    if (!button) {
      return;
    }
    event.preventDefault();
    this.openMenu(button.dataset.menu);
  }

  #handleAction(action) {
    switch (action) {
      case 'collect':
        this.#simulateItemPickup();
        break;
      case 'level-up':
        this.#simulateLevelUp();
        break;
      case 'quest':
        this.#simulateQuestUpdate();
        break;
      case 'rest':
        this.#simulateRest();
        break;
      case 'use-ability':
        this.#simulateAbilityUse();
        break;
      default:
        break;
    }
  }

  #modifyStat(stat, delta) {
    const next = clamp(this.stats[stat] + delta, 0, 100);
    this.stats[stat] = next;
    this.hud.updateStat(stat, next);

    if (stat === 'health') {
      if (next <= 30) {
        this.#setEffect('wounded', true, {
          label: 'Wounded',
          description: 'Find cover or a healing draught soon.',
          symbol: '💔',
        });
        this.toastManager.show({
          title: 'Critical health',
          message: 'Health has dropped below 30%.',
          icon: '⚠️',
          type: 'warning',
        });
        this.#announce('Warning: health is critical. Find healing.');
      } else {
        this.#setEffect('wounded', false);
      }
    }

    if (stat === 'energy') {
      if (next <= 25) {
        this.#setEffect('fatigued', true, {
          label: 'Fatigued',
          description: 'Sprint speed reduced until you recover energy.',
          symbol: '😮‍💨',
        });
      } else if (next >= 70) {
        this.#setEffect('fatigued', false);
      }
    }
  }

  #simulateItemPickup() {
    const drops = [
      {
        title: 'Aether shard collected',
        message: 'Energy restored by 15%.',
        icon: '💎',
        type: 'success',
        stat: { energy: 15 },
      },
      {
        title: 'Foraged healing herbs',
        message: 'Restored 10% health over time.',
        icon: '🌿',
        type: 'success',
        stat: { health: 10 },
      },
      {
        title: 'Encrypted lore tablet',
        message: 'New codex entry unlocked.',
        icon: '📜',
        type: 'info',
      },
    ];

    const drop = drops[Math.floor(Math.random() * drops.length)];
    this.toastManager.show(drop);

    if (drop.stat) {
      Object.entries(drop.stat).forEach(([stat, delta]) => {
        this.#modifyStat(stat, delta);
      });
    }

    this.#announce(`${drop.title}. ${drop.message}`);
    this.feedback?.play('action');
  }

  #simulateLevelUp() {
    this.toastManager.show({
      title: 'Level up!',
      message: 'Resolve increased and new talent unlocked.',
      icon: '⬆️',
      type: 'success',
    });
    this.#setEffect('empowered', true, {
      label: 'Empowered',
      description: 'You glow with renewed strength and clarity.',
      symbol: '💥',
    });
    this.#modifyStat('health', 12);
    this.#modifyStat('energy', 18);
    this.#announce('Level up achieved. Resolve increased.');
    this.feedback?.play('action');
  }

  #simulateQuestUpdate() {
    this.toastManager.show({
      title: 'Quest updated',
      message: 'Track down the Verdant Beacon guardian.',
      icon: '📍',
      type: 'info',
    });
    this.mapFocusIndex = 1;
    this.#cycleMapFocus(true);
    this.#announce('Quest objective refreshed. Guardian sighted to the west.');
  }

  #simulateRest() {
    this.toastManager.show({
      title: 'Short rest',
      message: 'Recovered 20% health and energy.',
      icon: '🛌',
      type: 'success',
    });
    this.#modifyStat('health', 20);
    this.#modifyStat('energy', 20);
    this.#announce('Short rest taken. Vitality restored.');
  }

  #simulateAbilityUse() {
    this.toastManager.show({
      title: 'Ability: Astral Step',
      message: 'Phase through the next attack within 5 seconds.',
      icon: '⚡',
      type: 'info',
    });
    this.#modifyStat('energy', -18);
    this.#announce('Astral Step primed. Energy cost applied.');
  }

  #cycleMapFocus(force = false) {
    if (!force) {
      this.mapFocusIndex = (this.mapFocusIndex + 1) % this.mapPoints.length;
    }
    const focus = this.mapPoints[this.mapFocusIndex];
    this.hud.updateMiniMap({
      ...this.hud.currentMiniMap,
      playerPosition: focus.playerPosition,
    });
    this.hud.setMiniMapLegend(focus.legend);
    this.#announce(focus.legend.replace('🧭 ', '').replace('⚠️ ', '').replace('🌱 ', ''));
    this.feedback?.play('action');
  }

  #setEffect(id, active, meta) {
    if (!this.statusEffects.has(id)) {
      if (!active) return;
      this.statusEffects.set(id, {
        id,
        label: meta?.label || id,
        description: meta?.description || '',
        symbol: meta?.symbol || '',
        active: true,
      });
    } else {
      const effect = this.statusEffects.get(id);
      if (meta) {
        Object.assign(effect, meta);
      }
      effect.active = active;
      this.statusEffects.set(id, effect);
    }

    if (!active) {
      this.statusEffects.delete(id);
    }

    this.#updateStatusEffects();
  }

  #updateStatusEffects() {
    const effects = Array.from(this.statusEffects.values());
    this.hud.setStatusEffects(effects);
  }

  #announce(message) {
    this.feedback?.announce?.(message);
  }
}
