const AudioContextClass = typeof window !== 'undefined' ? window.AudioContext || window.webkitAudioContext : null;

export class FeedbackManager {
  constructor() {
    this.context = null;
    this.isUnlocked = false;
    this.screenReaderRegion = document.getElementById('sr-updates') || null;

    this.handleFirstInteraction = () => {
      if (!this.isUnlocked) {
        this.#ensureContext();
        this.context?.resume?.();
        this.isUnlocked = true;
      }
    };

    document.addEventListener('pointerdown', this.handleFirstInteraction, { once: true });
    document.addEventListener('keydown', this.handleFirstInteraction, { once: true });
  }

  #ensureContext() {
    if (!this.context && AudioContextClass) {
      this.context = new AudioContextClass();
    }
  }

  play(type) {
    this.#ensureContext();
    if (!this.context) {
      return;
    }

    if (this.context.state === 'suspended' && this.isUnlocked) {
      this.context.resume();
    }

    const profiles = this.#soundProfiles();
    const profile = profiles[type] || profiles.default;
    const now = this.context.currentTime;

    const oscillator = this.context.createOscillator();
    oscillator.type = profile.type;
    oscillator.frequency.setValueAtTime(profile.frequency, now);
    if (profile.frequencyEnd) {
      oscillator.frequency.linearRampToValueAtTime(profile.frequencyEnd, now + profile.duration);
    }

    const gain = this.context.createGain();
    gain.gain.setValueAtTime(profile.gain, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + profile.duration);

    oscillator.connect(gain);
    gain.connect(this.context.destination);

    oscillator.start(now);
    oscillator.stop(now + profile.duration + 0.05);

    if (profile.vibrate && navigator.vibrate) {
      navigator.vibrate(profile.vibrate);
    }
  }

  announce(message) {
    if (!this.screenReaderRegion) {
      this.screenReaderRegion = document.getElementById('sr-updates');
    }

    if (!this.screenReaderRegion) {
      return;
    }

    this.screenReaderRegion.textContent = '';
    window.requestAnimationFrame(() => {
      this.screenReaderRegion.textContent = message;
    });
  }

  #soundProfiles() {
    return {
      'menu-open': {
        type: 'triangle',
        frequency: 640,
        frequencyEnd: 760,
        duration: 0.18,
        gain: 0.15,
        vibrate: [5, 8],
      },
      'menu-close': {
        type: 'triangle',
        frequency: 520,
        frequencyEnd: 260,
        duration: 0.22,
        gain: 0.13,
      },
      toast: {
        type: 'sine',
        frequency: 860,
        frequencyEnd: 620,
        duration: 0.28,
        gain: 0.18,
      },
      action: {
        type: 'square',
        frequency: 540,
        frequencyEnd: 480,
        duration: 0.14,
        gain: 0.2,
      },
      default: {
        type: 'sine',
        frequency: 440,
        duration: 0.2,
        gain: 0.12,
      },
    };
  }
}
