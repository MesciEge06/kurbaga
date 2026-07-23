export class InputHandler {
  constructor(onMove) {
    this.onMove = onMove;
    this.enabled = true;

    this.initKeyboard();
    this.initTouch();
  }

  setEnabled(state) {
    this.enabled = state;
  }

  initKeyboard() {
    window.addEventListener('keydown', (e) => {
      if (!this.enabled) return;

      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          this.onMove('UP');
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          this.onMove('DOWN');
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          this.onMove('LEFT');
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          this.onMove('RIGHT');
          break;
      }
    });
  }

  initTouch() {
    const bindBtn = (id, direction) => {
      const btn = document.getElementById(id);
      if (!btn) return;

      let lastPressTime = 0;
      const handlePress = (e) => {
        e.preventDefault();
        const now = Date.now();
        if (now - lastPressTime < 150) return; // Debounce rapid double trigger
        lastPressTime = now;

        if (this.enabled) {
          this.onMove(direction);
        }
      };

      if ('PointerEvent' in window) {
        btn.addEventListener('pointerdown', handlePress);
      } else {
        btn.addEventListener('touchstart', handlePress, { passive: false });
        btn.addEventListener('click', handlePress);
      }
    };

    bindBtn('btn-up', 'UP');
    bindBtn('btn-down', 'DOWN');
    bindBtn('btn-left', 'LEFT');
    bindBtn('btn-right', 'RIGHT');
  }
}
