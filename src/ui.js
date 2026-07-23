export class UIController {
  constructor() {
    this.livesContainer = document.getElementById('lives-container');
    this.scoreVal = document.getElementById('score-val');
    this.highScoreVal = document.getElementById('highscore-val');
    this.levelVal = document.getElementById('level-val');

    this.modalStart = document.getElementById('modal-start');
    this.modalGameOver = document.getElementById('modal-gameover');
    this.modalWin = document.getElementById('modal-win');

    this.finalLossScore = document.getElementById('final-loss-score');
    this.finalWinScore = document.getElementById('final-win-score');
    this.finalLivesBonus = document.getElementById('final-lives-bonus');
    this.finalTotalScore = document.getElementById('final-total-score');

    this.btnSound = document.getElementById('btn-sound');
    this.btnTheme = document.getElementById('btn-theme');
  }

  bindStart(handler) {
    const btn = document.getElementById('btn-start');
    if (btn) {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.hideModal(this.modalStart);
        handler();
      });
    }
  }

  bindRestart(handler) {
    const btn = document.getElementById('btn-restart-loss');
    if (btn) {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.hideModal(this.modalGameOver);
        handler();
      });
    }
  }

  bindNextLevel(handler) {
    const btn = document.getElementById('btn-next-level');
    if (btn) {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.hideModal(this.modalWin);
        handler();
      });
    }
  }

  bindSoundToggle(handler) {
    this.btnSound.addEventListener('click', () => {
      const enabled = handler();
      this.btnSound.textContent = enabled ? '🔊' : '🔇';
    });
  }

  bindThemeToggle(handler) {
    this.btnTheme.addEventListener('click', () => {
      const isNight = handler();
      this.btnTheme.textContent = isNight ? '🌙' : '☀️';
    });
  }

  updateLives(lives) {
    let hearts = '';
    for (let i = 0; i < lives; i++) {
      hearts += '❤️';
    }
    this.livesContainer.textContent = hearts || '💀';
  }

  updateScore(score) {
    this.scoreVal.textContent = score;
  }

  updateHighScore(highScore) {
    this.highScoreVal.textContent = highScore;
  }

  updateLevel(level) {
    this.levelVal.textContent = level;
  }

  showGameOver(finalScore) {
    this.finalLossScore.textContent = finalScore;
    this.showModal(this.modalGameOver);
  }

  showWin(levelScore, livesBonus, totalScore) {
    this.finalWinScore.textContent = levelScore;
    this.finalLivesBonus.textContent = livesBonus;
    this.finalTotalScore.textContent = totalScore;
    this.showModal(this.modalWin);
  }

  showModal(modal) {
    if (!modal) return;
    modal.style.display = 'flex';
    modal.classList.add('active');
  }

  hideModal(modal) {
    if (!modal) return;
    modal.classList.remove('active');
    modal.style.display = 'none';
  }
}
