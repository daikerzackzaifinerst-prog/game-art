import { HUD } from './components/HUD.js';
import { MenuManager } from './components/MenuManager.js';
import { ToastManager } from './components/ToastManager.js';
import { InputManager } from './components/InputManager.js';
import { FeedbackManager } from './components/FeedbackManager.js';

const appRoot = document.getElementById('app');

const hud = new HUD();
const feedback = new FeedbackManager();
const menuManager = new MenuManager({ feedback });
const toastManager = new ToastManager({ feedback });

const shell = document.createElement('div');
shell.className = 'game-shell';

const quickMenu = document.createElement('nav');
quickMenu.className = 'quick-menu';
quickMenu.setAttribute('aria-label', 'Game overlays');
quickMenu.innerHTML = `
  <button type="button" class="btn" data-menu="settings">⚙️ Settings</button>
  <button type="button" class="btn" data-menu="help">❔ Help</button>
  <button type="button" class="btn" data-menu="character">🧙 Character</button>
`;

const scene = document.createElement('section');
scene.className = 'scene';
scene.id = 'scene-root';
scene.setAttribute('aria-label', 'Gameplay area overview');
scene.innerHTML = `
  <header class="scene__header">
    <h1 class="scene__title">Verdant Plains</h1>
    <p class="scene__objective">
      Follow the luminous trail to the Verdant Beacon while monitoring your stamina and status effects.
    </p>
  </header>
  <div class="scene__world">
    <article class="scene__avatar" tabindex="0" aria-describedby="avatar-desc">
      <h2 class="scene__avatar-name">Aris Solari</h2>
      <div class="scene__avatar-stats">
        <span>Role: Wayfarer Mystic</span>
        <span>Companion: Lumen Sprite</span>
        <span id="avatar-desc">Press arrow keys to simulate health and energy changes for Aris.</span>
      </div>
    </article>
    <div class="scene__points">
      <article class="scene__poi" tabindex="0">
        <h3>Beacon trail</h3>
        <p>Shimmering guides lead north through the verdant canopy.</p>
      </article>
      <article class="scene__poi" tabindex="0">
        <h3>Resting camp</h3>
        <p>Recover vitality and set a fast travel point.</p>
        <button type="button" class="btn" data-action="rest">Take a short rest</button>
      </article>
      <article class="scene__poi" tabindex="0">
        <h3>Arcane vault</h3>
        <p>Requires an Astral Glyph or tactical ability to phase through.</p>
        <button type="button" class="btn" data-action="use-ability">Channel Astral Step</button>
      </article>
    </div>
  </div>
  <div class="scene__actions">
    <button type="button" class="btn" data-action="collect">Collect nearby loot</button>
    <button type="button" class="btn" data-variant="danger" data-action="level-up">Trigger level up</button>
    <button type="button" class="btn" data-action="quest">Update quest tracker</button>
  </div>
  <p class="scene__footnote">Tip: Keyboard shortcuts appear in the HUD. Navigate with Tab to focus interactive elements.</p>
`;

shell.append(quickMenu, scene);

const inputManager = new InputManager({ hud, menuManager, toastManager, feedback });
inputManager.bindScene(scene);
inputManager.bindQuickMenu(quickMenu);

appRoot.append(hud.element, shell, menuManager.container, toastManager.container);

// Provide an initial toast to welcome the player after a short delay for effect.
window.setTimeout(() => {
  toastManager.show({
    title: 'Session synced',
    message: 'HUD calibrated. Press H for help or S for settings.',
    icon: '🌟',
    type: 'info',
  });
  feedback.announce?.('Session synced. Press H for help or S for settings.');
}, 800);
