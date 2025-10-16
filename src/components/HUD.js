const clamp = (value, min = 0, max = 100) => Math.min(Math.max(value, min), max);

export class HUD {
  constructor() {
    this.element = document.createElement('section');
    this.element.className = 'hud';
    this.element.setAttribute('role', 'complementary');
    this.element.setAttribute('aria-label', 'Heads-up display with player status');

    this.barsContainer = document.createElement('div');
    this.barsContainer.className = 'hud__bars';

    const healthBar = this.#createBar('Health', 'health', 82);
    const energyBar = this.#createBar('Energy', 'energy', 65);

    this.barsContainer.append(healthBar.wrapper, energyBar.wrapper);
    this.element.appendChild(this.barsContainer);

    this.statusContainer = document.createElement('div');
    this.statusContainer.className = 'hud__status';
    const statusHeading = document.createElement('span');
    statusHeading.className = 'hud__status-heading';
    statusHeading.textContent = 'Status effects';
    this.statusIcons = document.createElement('div');
    this.statusIcons.className = 'hud__status-icons';
    this.statusIcons.setAttribute(
      'aria-label',
      'Current temporary effects impacting the character'
    );
    this.statusContainer.append(statusHeading, this.statusIcons);
    this.element.appendChild(this.statusContainer);

    this.miniMapContainer = document.createElement('div');
    this.miniMapContainer.className = 'hud__mini-map';
    this.miniMapContainer.setAttribute('aria-label', 'Nearby area overview');

    this.areaName = document.createElement('span');
    this.areaName.className = 'hud__mini-map-name';
    this.areaName.textContent = 'Uncharted Sector';

    this.miniMapGrid = document.createElement('div');
    this.miniMapGrid.className = 'mini-map__grid';
    this.miniMapGrid.setAttribute('aria-hidden', 'true');

    this.miniMapLegend = document.createElement('span');
    this.miniMapLegend.className = 'mini-map__legend';
    this.miniMapLegend.textContent = '🧭 Scout the area';

    this.miniMapContainer.append(this.areaName, this.miniMapGrid, this.miniMapLegend);
    this.element.appendChild(this.miniMapContainer);

    this.actionsContainer = document.createElement('div');
    this.actionsContainer.className = 'hud__actions';
    const actionsHeading = document.createElement('span');
    actionsHeading.className = 'hud__actions-title';
    actionsHeading.textContent = 'Action prompts';
    this.actionList = document.createElement('div');
    this.actionList.className = 'hud__action-list';
    this.actionsContainer.append(actionsHeading, this.actionList);
    this.element.appendChild(this.actionsContainer);

    this.barRefs = {
      health: healthBar,
      energy: energyBar,
    };

    this.currentMiniMap = {
      rows: 5,
      columns: 5,
      obstacles: [],
      playerPosition: [2, 3],
    };

    this.updateMiniMap(this.currentMiniMap);
  }

  #createBar(label, type, value) {
    const wrapper = document.createElement('div');
    wrapper.className = 'hud__bar';

    const textLabel = document.createElement('span');
    textLabel.className = 'hud__bar-label';
    textLabel.textContent = label;

    const track = document.createElement('div');
    track.className = 'hud__bar-track';
    track.setAttribute('role', 'progressbar');
    track.setAttribute('aria-label', label);
    track.setAttribute('aria-valuemin', '0');
    track.setAttribute('aria-valuemax', '100');
    track.setAttribute('aria-valuenow', String(value));

    const fill = document.createElement('div');
    fill.className = 'hud__bar-fill';
    fill.dataset.type = type;
    fill.style.transform = `scaleX(${clamp(value) / 100})`;
    track.appendChild(fill);

    const valueLabel = document.createElement('span');
    valueLabel.className = 'hud__bar-value';
    valueLabel.textContent = `${Math.round(value)}%`;

    wrapper.append(textLabel, track, valueLabel);

    return {
      wrapper,
      track,
      fill,
      valueLabel,
    };
  }

  updateStat(type, value) {
    const bar = this.barRefs[type];
    if (!bar) return;

    const safeValue = clamp(value);
    bar.fill.style.transform = `scaleX(${safeValue / 100})`;
    bar.track.setAttribute('aria-valuenow', String(Math.round(safeValue)));
    bar.valueLabel.textContent = `${Math.round(safeValue)}%`;

    if (type === 'health') {
      bar.fill.dataset.state = safeValue < 30 ? 'critical' : safeValue < 60 ? 'caution' : 'stable';
    }
  }

  setStatusEffects(effects) {
    this.statusIcons.replaceChildren();
    effects.forEach((effect) => {
      const icon = document.createElement('button');
      icon.type = 'button';
      icon.className = 'hud__status-icon';
      icon.textContent = `${effect.symbol || ''} ${effect.label}`.trim();
      icon.title = effect.description || effect.label;
      icon.setAttribute('aria-pressed', effect.active ? 'true' : 'false');
      icon.setAttribute('aria-label', `${effect.label}: ${effect.description || 'Active effect'}`);
      this.statusIcons.appendChild(icon);
    });
  }

  setActionPrompts(prompts) {
    this.actionList.replaceChildren();
    prompts.forEach((prompt) => {
      const item = document.createElement('div');
      item.className = 'hud__action-item';

      const key = document.createElement('span');
      key.className = 'hud__action-key';
      key.textContent = prompt.key.toUpperCase();

      const action = document.createElement('span');
      action.className = 'hud__action-label';
      action.textContent = prompt.action;

      item.append(key, action);
      this.actionList.appendChild(item);
    });
  }

  setAreaName(name) {
    this.areaName.textContent = name;
  }

  setMiniMapLegend(text) {
    this.miniMapLegend.textContent = text;
  }

  updateMiniMap({ rows = 5, columns = 5, obstacles = [], playerPosition = [0, 0] }) {
    this.currentMiniMap = { rows, columns, obstacles, playerPosition };
    const obstacleSet = new Set(obstacles.map((entry) => entry.join(',')));
    const playerKey = playerPosition.join(',');

    this.miniMapGrid.replaceChildren();
    for (let row = 0; row < rows; row += 1) {
      for (let column = 0; column < columns; column += 1) {
        const cell = document.createElement('div');
        cell.className = 'mini-map__cell';
        const key = `${row},${column}`;
        if (obstacleSet.has(key)) {
          cell.dataset.type = 'obstacle';
        }
        if (key === playerKey) {
          cell.dataset.player = 'true';
        }
        this.miniMapGrid.appendChild(cell);
      }
    }
  }
}
