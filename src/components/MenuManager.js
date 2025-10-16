export class MenuManager {
  constructor({ feedback } = {}) {
    this.feedback = feedback;
    this.container = document.createElement('div');
    this.container.className = 'menu-layer';
    this.container.setAttribute('aria-hidden', 'true');

    this.activeMenu = null;
    this.focusableElements = [];
    this.previouslyFocused = null;
    this.stateChangeCallback = null;

    this.container.addEventListener('mousedown', (event) => {
      if (event.target === this.container) {
        this.closeActiveMenu();
      }
    });

    this.boundHandleKeyDown = (event) => this.#handleKeyDown(event);
    document.addEventListener('keydown', this.boundHandleKeyDown);
  }

  destroy() {
    document.removeEventListener('keydown', this.boundHandleKeyDown);
  }

  setOnStateChange(callback) {
    this.stateChangeCallback = callback;
  }

  openMenu(id) {
    const definitions = this.#menuDefinitions();
    const definition = definitions[id];
    if (!definition) return;

    if (this.activeMenu === id) {
      return;
    }

    const returnFocusTarget =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    if (this.activeMenu) {
      this.closeActiveMenu({ restoreFocus: false });
    }

    this.previouslyFocused = returnFocusTarget;

    const menu = this.#buildMenu(definition, id);
    this.container.innerHTML = '';
    this.container.appendChild(menu);

    this.container.classList.add('menu-layer--visible');
    this.container.removeAttribute('aria-hidden');

    this.focusableElements = this.#getFocusableElements(menu);
    this.activeMenu = id;
    window.requestAnimationFrame(() => {
      const target = this.focusableElements[0] || menu;
      target.focus({ preventScroll: true });
    });

    this.feedback?.play('menu-open');
    this.stateChangeCallback?.('opened', id);
  }

  closeActiveMenu({ restoreFocus = true } = {}) {
    if (!this.activeMenu) {
      return;
    }

    const closedMenu = this.activeMenu;
    this.activeMenu = null;
    this.focusableElements = [];

    this.container.classList.remove('menu-layer--visible');
    this.container.setAttribute('aria-hidden', 'true');
    this.container.innerHTML = '';

    if (restoreFocus) {
      window.setTimeout(() => {
        if (this.previouslyFocused && typeof this.previouslyFocused.focus === 'function') {
          this.previouslyFocused.focus({ preventScroll: true });
        }
        this.previouslyFocused = null;
      }, 0);
    }

    this.feedback?.play('menu-close');
    this.stateChangeCallback?.('closed', closedMenu);
  }

  isOpen() {
    return Boolean(this.activeMenu);
  }

  #buildMenu(definition, id) {
    const menu = document.createElement('section');
    menu.className = 'menu';
    menu.setAttribute('role', 'dialog');
    menu.setAttribute('aria-modal', 'true');
    menu.setAttribute('aria-label', definition.title);
    menu.dataset.menuId = id;
    menu.tabIndex = -1;

    const header = document.createElement('header');
    header.className = 'menu__header';

    const title = document.createElement('h2');
    title.className = 'menu__title';
    title.textContent = definition.title;

    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'menu__close';
    close.textContent = 'Close';
    close.setAttribute('aria-label', `Close ${definition.title}`);
    close.addEventListener('click', () => this.closeActiveMenu());

    header.append(title, close);
    menu.appendChild(header);

    if (definition.description) {
      const description = document.createElement('p');
      description.className = 'menu__description';
      description.textContent = definition.description;
      menu.appendChild(description);
    }

    definition.sections.forEach((sectionDefinition) => {
      const section = this.#createSection(sectionDefinition);
      menu.appendChild(section);
    });

    if (definition.footer) {
      const footer = document.createElement('footer');
      footer.className = 'menu__footer';
      definition.footer.forEach((element) => footer.appendChild(element));
      menu.appendChild(footer);
    }

    return menu;
  }

  #createSection(sectionDefinition) {
    const section = document.createElement('section');
    section.className = 'menu__section';

    if (sectionDefinition.title) {
      const heading = document.createElement('h3');
      heading.textContent = sectionDefinition.title;
      section.appendChild(heading);
    }

    if (sectionDefinition.description) {
      const description = document.createElement('p');
      description.textContent = sectionDefinition.description;
      section.appendChild(description);
    }

    const content = sectionDefinition.render();
    if (Array.isArray(content)) {
      content.forEach((node) => section.appendChild(node));
    } else if (content) {
      section.appendChild(content);
    }

    return section;
  }

  #handleKeyDown(event) {
    if (!this.activeMenu) {
      return;
    }

    if (event.key === 'Escape') {
      event.preventDefault();
      this.closeActiveMenu();
      return;
    }

    if (event.key === 'Tab') {
      if (!this.focusableElements.length) {
        event.preventDefault();
        return;
      }

      const currentIndex = this.focusableElements.indexOf(document.activeElement);
      let nextIndex = currentIndex;

      if (event.shiftKey) {
        nextIndex = currentIndex <= 0 ? this.focusableElements.length - 1 : currentIndex - 1;
      } else {
        nextIndex = currentIndex === this.focusableElements.length - 1 ? 0 : currentIndex + 1;
      }

      event.preventDefault();
      const target = this.focusableElements[nextIndex] || this.focusableElements[0];
      target?.focus();
    }
  }

  #getFocusableElements(container) {
    const focusableSelectors = [
      'a[href]',
      'button:not([disabled])',
      'input:not([disabled])',
      'select:not([disabled])',
      'textarea:not([disabled])',
      '[tabindex]:not([tabindex="-1"])',
    ];
    return Array.from(container.querySelectorAll(focusableSelectors.join(',')));
  }

  #menuDefinitions() {
    const createRangeOption = (label, value, min = 0, max = 100, step = 5) => {
      const wrapper = document.createElement('label');
      wrapper.className = 'menu__option';
      wrapper.setAttribute('aria-label', `${label} slider currently at ${value}`);

      const text = document.createElement('span');
      text.textContent = label;

      const input = document.createElement('input');
      input.type = 'range';
      input.min = String(min);
      input.max = String(max);
      input.value = String(value);
      input.step = String(step);
      input.setAttribute('aria-valuemin', String(min));
      input.setAttribute('aria-valuemax', String(max));
      input.setAttribute('aria-valuenow', String(value));
      input.addEventListener('input', () => {
        input.setAttribute('aria-valuenow', input.value);
      });

      wrapper.append(text, input);
      return wrapper;
    };

    const createToggle = (label, checked = false, description = '') => {
      const wrapper = document.createElement('label');
      wrapper.className = 'menu__option';

      const textWrapper = document.createElement('div');
      textWrapper.style.display = 'flex';
      textWrapper.style.flexDirection = 'column';
      textWrapper.style.gap = '0.25rem';

      const text = document.createElement('span');
      text.textContent = label;

      if (description) {
        const hint = document.createElement('small');
        hint.textContent = description;
        hint.style.color = 'rgba(222, 235, 255, 0.65)';
        textWrapper.append(text, hint);
      } else {
        textWrapper.appendChild(text);
      }

      const toggle = document.createElement('input');
      toggle.type = 'checkbox';
      toggle.checked = checked;

      wrapper.append(textWrapper, toggle);
      return wrapper;
    };

    const createSelect = (label, options) => {
      const wrapper = document.createElement('label');
      wrapper.className = 'menu__option';

      const text = document.createElement('span');
      text.textContent = label;

      const select = document.createElement('select');
      options.forEach((option) => {
        const optionEl = document.createElement('option');
        optionEl.textContent = option.label;
        optionEl.value = option.value;
        if (option.selected) optionEl.selected = true;
        select.appendChild(optionEl);
      });

      wrapper.append(text, select);
      return wrapper;
    };

    const createChips = (items) => {
      const container = document.createElement('div');
      container.className = 'menu__chips';
      items.forEach((item) => {
        const chip = document.createElement('span');
        chip.className = 'menu__chip';
        chip.textContent = item;
        container.appendChild(chip);
      });
      return container;
    };

    const settingsFooterButton = document.createElement('button');
    settingsFooterButton.type = 'button';
    settingsFooterButton.className = 'btn';
    settingsFooterButton.textContent = 'Restore defaults';
    settingsFooterButton.addEventListener('click', () => {
      this.feedback?.play('action');
    });

    return {
      settings: {
        title: 'Settings',
        description: 'Fine-tune audio, accessibility, and gameplay assists to match your play style.',
        sections: [
          {
            title: 'Audio mix',
            description: 'Balance music, dialogue, and effect cues for your preferred soundscape.',
            render: () => {
              const container = document.createElement('div');
              container.className = 'menu__options';
              container.append(
                createRangeOption('Master volume', 70),
                createRangeOption('Music volume', 55),
                createRangeOption('Effects volume', 80)
              );
              return container;
            },
          },
          {
            title: 'Accessibility & guidance',
            description: 'Enhance readability and focus for a comfortable experience.',
            render: () => {
              const container = document.createElement('div');
              container.className = 'menu__options';
              container.append(
                createToggle('High contrast HUD', true, 'Uses brighter outlines for critical UI elements.'),
                createToggle('Screen shake', false, 'Adds cinematic camera vibration to major events.'),
                createToggle('Contextual tooltips', true, 'Show tips when aiming at interactive objects.'),
                createSelect('Text size', [
                  { label: 'Small', value: 'sm' },
                  { label: 'Medium', value: 'md', selected: true },
                  { label: 'Large', value: 'lg' },
                ])
              );
              return container;
            },
          },
          {
            title: 'Combat assists',
            description: 'Optional helpers for timing windows and defensive cues.',
            render: () => {
              const container = document.createElement('div');
              container.className = 'menu__options';
              container.append(
                createToggle('Parry timing indicator', true),
                createToggle('Auto-use healing draught below 25% health', false),
                createSelect('Target locking', [
                  { label: 'Manual', value: 'manual' },
                  { label: 'Smart assist', value: 'assist', selected: true },
                  { label: 'Always on', value: 'always' },
                ])
              );
              return container;
            },
          },
        ],
        footer: [settingsFooterButton],
      },
      help: {
        title: 'Help & tutorial',
        description: 'Quick reminders for movement, exploration, and combat flow.',
        sections: [
          {
            title: 'Movement basics',
            render: () => {
              const list = document.createElement('ul');
              list.className = 'menu__list';
              list.style.display = 'grid';
              list.style.gap = '0.75rem';
              list.style.margin = '0';
              list.style.padding = '0 0 0 1.25rem';

              ['WASD to move and strafe', 'Hold Shift to sprint', 'Press Space to dodge roll', 'Tap M to expand the area map'].forEach((tip) => {
                const item = document.createElement('li');
                item.textContent = tip;
                list.appendChild(item);
              });

              return list;
            },
          },
          {
            title: 'Interaction flow',
            render: () => {
              const grid = document.createElement('div');
              grid.className = 'menu__options';
              grid.append(
                createToggle('Auto-pickup nearby loot', true),
                createToggle('Prompt when new lore is nearby', true),
                createToggle('Hold to interact', false)
              );
              return grid;
            },
          },
          {
            title: 'Combat primer',
            render: () => {
              const content = document.createElement('div');
              content.className = 'menu__options';

              const text = document.createElement('p');
              text.textContent = 'Watch the enemy glow for parry timing. Heavy attacks break guard, while light strings keep your agility high.';

              const chips = createChips(['Light ⟶ Light ⟶ Heavy combo', 'Hold R to guard', 'Q for tactical ability', '1-3 to swap loadout']);

              content.append(text, chips);
              return content;
            },
          },
        ],
      },
      character: {
        title: 'Character summary',
        description: 'Track your build, gear, and quest progression at a glance.',
        sections: [
          {
            title: 'Core attributes',
            render: () => {
              const stats = [
                { label: 'Agility', value: 18 },
                { label: 'Focus', value: 14 },
                { label: 'Resolve', value: 21 },
                { label: 'Attunement', value: 17 },
              ];

              const list = document.createElement('ul');
              list.style.listStyle = 'none';
              list.style.margin = '0';
              list.style.padding = '0';
              list.style.display = 'grid';
              list.style.gap = '0.65rem';

              stats.forEach((stat) => {
                const item = document.createElement('li');
                item.textContent = `${stat.label}: ${stat.value}`;
                list.appendChild(item);
              });

              return list;
            },
          },
          {
            title: 'Equipped gear',
            render: () => {
              const container = document.createElement('div');
              container.className = 'menu__options';
              ['Radiant Edgeblade', 'Woven Starlight Cloak', 'Aether Resonance Gauntlet'].forEach((gear) => {
                const card = document.createElement('div');
                card.className = 'scene__poi';
                card.textContent = gear;
                container.appendChild(card);
              });
              return container;
            },
          },
          {
            title: 'Quest progression',
            render: () => {
              const wrapper = document.createElement('div');
              wrapper.className = 'menu__options';
              const current = document.createElement('p');
              current.textContent = 'Main quest: Follow the light trail to the Verdant Beacon.';
              const progress = document.createElement('progress');
              progress.max = 100;
              progress.value = 45;
              progress.setAttribute('aria-label', 'Main quest progress');
              wrapper.append(current, progress);
              return wrapper;
            },
          },
        ],
      },
    };
  }
}
