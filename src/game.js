import { World } from './world.js';
import { Frog } from './frog.js';
import { CollectiblesManager } from './collectibles.js';
import { InputHandler } from './input.js';
import { UIController } from './ui.js';
import { audio } from './audio.js';

function generateLevelMap(levelIdx) {
  const effectiveLevel = Math.min(levelIdx, 63);
  const gridHeight = 5 + (effectiveLevel * 2);
  const gridWidth = levelIdx >= 2 ? 7 : 5;
  const homeCol = Math.floor(gridWidth / 2);

  const map = [];
  const flies = [];

  for (let r = 0; r < gridHeight; r++) {
    const row = [];
    if (r === gridHeight - 1) {
      for (let c = 0; c < gridWidth; c++) row.push('G');
    } else if (r === 0) {
      for (let c = 0; c < gridWidth; c++) {
        row.push(c === homeCol ? 'H' : 'G');
      }
    } else if (r === Math.floor(gridHeight / 2) && gridHeight >= 7) {
      for (let c = 0; c < gridWidth; c++) row.push('G');
    } else {
      for (let c = 0; c < gridWidth; c++) row.push('W');
      
      if (Math.random() < 0.6) {
        const flyCol = Math.floor(Math.random() * gridWidth);
        flies.push({ r, c: flyCol });
      }
    }
    map.push(row);
  }

  return { map, flies };
}

export class Game {
  constructor() {
    this.world = new World('game-container');
    this.frog = new Frog(this.world.scene);
    this.collectibles = new CollectiblesManager(this.world.scene);
    this.ui = new UIController();

    this.state = 'START';
    this.currentLevelIdx = 0;
    this.lives = 3;
    this.score = 0;
    this.highScore = parseInt(localStorage.getItem('frogger_highscore') || '0', 10);
    this.godMode = false;

    this.ui.updateHighScore(this.highScore);

    this.frogRow = 0;
    this.frogCol = 0;
    this.startRow = 0;
    this.startCol = 0;

    this.input = new InputHandler(
      (dir) => this.handleMove(dir),
      (cheat) => this.handleCheat(cheat)
    );
    this.setupUIBindings();

    this.loadLevel(this.currentLevelIdx);
  }

  handleCheat(code) {
    if (code === 'UVYZ') {
      this.godMode = !this.godMode;
      audio.playWin();
      this.frog.setGodModeVisual(this.godMode);
      this.ui.updateLives(this.lives, this.godMode);
    }
  }

  setupUIBindings() {
    this.ui.bindStart(() => this.startGame());
    this.ui.bindRestart(() => this.restartGame());
    this.ui.bindNextLevel(() => this.nextLevel());

    this.ui.bindSoundToggle(() => audio.toggleSound());
    this.ui.bindThemeToggle(() => this.world.toggleTheme());
  }

  loadLevel(levelIdx) {
    const levelData = generateLevelMap(levelIdx);
    this.currentMap = levelData.map;
    this.world.buildMap(this.currentMap, levelIdx);

    const maxRow = this.currentMap.length - 1;
    this.startRow = maxRow;
    this.startCol = Math.floor(this.currentMap[0].length / 2);

    this.frogRow = this.startRow;
    this.frogCol = this.startCol;

    const startPos = this.world.gridToWorld(this.frogRow, this.frogCol);
    this.frog.setGridPosition(startPos.x, startPos.z);

    this.collectibles.clear();
    levelData.flies.forEach(f => {
      const flyPos = this.world.gridToWorld(f.r, f.c);
      this.collectibles.createFly(flyPos.x, flyPos.z, f.r, f.c);
    });

    this.ui.updateLevel(levelIdx + 1);
  }

  startGame() {
    audio.init();
    this.lives = 3;
    this.score = 0;
    this.currentLevelIdx = 0;
    this.ui.updateLives(this.lives, this.godMode);
    this.ui.updateScore(this.score);

    this.loadLevel(this.currentLevelIdx);
    this.state = 'PLAYING';
    this.input.setEnabled(true);
  }

  restartGame() {
    this.startGame();
  }

  nextLevel() {
    this.currentLevelIdx++;
    this.loadLevel(this.currentLevelIdx);
    this.state = 'PLAYING';
    this.input.setEnabled(true);
  }

  handleMove(direction) {
    if (this.state !== 'PLAYING' || this.frog.isJumping) return;

    let targetRow = this.frogRow;
    let targetCol = this.frogCol;

    const startX = this.frog.group.position.x;
    const startZ = this.frog.group.position.z;

    let targetX = startX;
    let targetZ = startZ;

    switch (direction) {
      case 'UP':
        if (this.frogRow <= 0) return;
        targetRow = this.frogRow - 1;
        targetZ = startZ - this.world.tileSize;
        targetX = startX;
        break;
      case 'DOWN':
        if (this.frogRow >= this.currentMap.length - 1) return;
        targetRow = this.frogRow + 1;
        targetZ = startZ + this.world.tileSize;
        targetX = startX;
        break;
      case 'LEFT':
        if (this.frogCol <= 0) return;
        targetCol = this.frogCol - 1;
        targetX = startX - this.world.tileSize;
        targetZ = startZ;
        break;
      case 'RIGHT':
        if (this.frogCol >= this.currentMap[0].length - 1) return;
        targetCol = this.frogCol + 1;
        targetX = startX + this.world.tileSize;
        targetZ = startZ;
        break;
    }

    this.frogRow = targetRow;
    this.frogCol = targetCol;

    const jumped = this.frog.jumpTo(targetX, targetZ, direction);

    if (jumped) {
      audio.playJump();
    }
  }

  onJumpComplete() {
    const tileType = this.currentMap[this.frogRow][this.frogCol];

    if (this.collectibles.checkCollision(this.frogRow, this.frogCol)) {
      this.score += 100;
      this.ui.updateScore(this.score);
      audio.playFlyCollect();
      this.checkHighScore();
    }

    if (tileType === 'H') {
      this.handleWin();
    }
  }

  handleWaterFall() {
    if (this.state !== 'PLAYING') return;

    if (this.godMode) {
      this.frog.group.position.y = 0;
      return;
    }

    this.state = 'ANIMATING_LOSS';
    this.input.setEnabled(false);
    audio.playSplash();

    this.frog.playSinkAnimation(() => {
      this.lives -= 1;
      this.ui.updateLives(this.lives, this.godMode);

      if (this.lives <= 0) {
        this.handleGameOver();
      } else {
        this.frogRow = this.startRow;
        this.frogCol = this.startCol;
        const startPos = this.world.gridToWorld(this.frogRow, this.frogCol);
        this.frog.setGridPosition(startPos.x, startPos.z);
        this.state = 'PLAYING';
        this.input.setEnabled(true);
      }
    });
  }

  handleGameOver() {
    this.state = 'GAMEOVER';
    audio.playGameOver();
    this.ui.showGameOver(this.score);
  }

  handleWin() {
    this.state = 'WIN';
    this.input.setEnabled(false);

    const levelBonus = 500 * (this.currentLevelIdx + 1);
    const livesBonus = this.lives * 100;
    this.score += levelBonus + livesBonus;
    this.ui.updateScore(this.score);
    this.checkHighScore();

    audio.playWin();
    this.ui.showWin(levelBonus, livesBonus, this.score);
  }

  checkHighScore() {
    if (this.score > this.highScore) {
      this.highScore = this.score;
      localStorage.setItem('frogger_highscore', this.highScore.toString());
      this.ui.updateHighScore(this.highScore);
    }
  }

  update(time, delta) {
    const wasJumping = this.frog.isJumping;
    
    this.world.update(time, delta);
    this.frog.update(delta);
    this.collectibles.update(time);

    if (wasJumping && !this.frog.isJumping && this.state === 'PLAYING') {
      this.onJumpComplete();
    }

    if (this.state === 'PLAYING' && !this.frog.isJumping) {
      if (this.godMode) {
        this.frog.group.position.y = 0;
        return;
      }

      if (this.world.sharkManager && this.world.sharkManager.checkCollision(this.frogRow, this.frog.group.position.x)) {
        this.handleWaterFall();
        return;
      }

      const movingRow = this.world.getMovingRow(this.frogRow);
      if (movingRow) {
        const ridingPad = movingRow.getOverlappingPad(this.frog.group.position.x);
        if (ridingPad) {
          const moveAmount = movingRow.speed * movingRow.direction * delta;
          this.frog.group.position.x += moveAmount;

          const gridHalfWidth = (this.world.gridWidth * this.world.tileSize) / 2 + 0.4;
          if (Math.abs(this.frog.group.position.x) > gridHalfWidth) {
            this.handleWaterFall();
          }
        } else {
          this.handleWaterFall();
        }
      }
    }

    this.world.render();
  }
}
