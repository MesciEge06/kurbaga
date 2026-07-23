// ==========================================
// Kurbağanın Eve Dönüşü - Complete 3D Game Engine
// Vertical Up/Down Sharks Every 1.5s, 100% Pure Cardinal Forward Hops (Zero Diagonal Offset), UVYZ Water Walking Cheat Code
// ==========================================

// 1. WEB AUDIO API SYNTHESIZER
class AudioSystem {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }

  init() {
    if (!this.ctx) {
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        this.ctx = new AudioCtx();
      } catch (e) {
        console.warn('AudioContext not supported', e);
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  toggleSound() {
    this.enabled = !this.enabled;
    return this.enabled;
  }

  playJump() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(150, now);
      osc.frequency.exponentialRampToValueAtTime(380, now + 0.15);

      gain.gain.setValueAtTime(0.3, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.15);
    } catch (e) {}
  }

  playSplash() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const bufferSize = this.ctx.sampleRate * 0.3;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);

      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(400, now);
      filter.frequency.exponentialRampToValueAtTime(150, now + 0.3);
      filter.Q.value = 3;

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.4, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      noise.start(now);
      noise.stop(now + 0.3);
    } catch (e) {}
  }

  playFlyCollect() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.08);
      osc.frequency.setValueAtTime(783.99, now + 0.16);

      gain.gain.setValueAtTime(0.25, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.3);
    } catch (e) {}
  }

  playWin() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    try {
      const notes = [440, 554.37, 659.25, 880];
      notes.forEach((freq, idx) => {
        const now = this.ctx.currentTime + idx * 0.1;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);

        gain.gain.setValueAtTime(0.3, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now);
        osc.stop(now + 0.25);
      });
    } catch (e) {}
  }

  playGameOver() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    try {
      const notes = [300, 260, 220, 180];
      notes.forEach((freq, idx) => {
        const now = this.ctx.currentTime + idx * 0.12;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, now);

        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now);
        osc.stop(now + 0.2);
      });
    } catch (e) {}
  }
}

const audio = new AudioSystem();

// 2. INPUT HANDLER (Keyboard, Touch & UVYZ Cheat Code)
class InputHandler {
  constructor(onMove, onCheat) {
    this.onMove = onMove;
    this.onCheat = onCheat;
    this.enabled = true;
    this.cheatBuffer = '';

    this.initKeyboard();
    this.initTouch();
  }

  setEnabled(state) {
    this.enabled = state;
  }

  initKeyboard() {
    window.addEventListener('keydown', (e) => {
      const key = e.key.toUpperCase();
      if (['U', 'V', 'Y', 'Z'].includes(key)) {
        this.cheatBuffer += key;
        if (this.cheatBuffer.length > 4) {
          this.cheatBuffer = this.cheatBuffer.slice(-4);
        }
        if (this.cheatBuffer === 'UVYZ') {
          this.cheatBuffer = '';
          if (this.onCheat) this.onCheat('UVYZ');
        }
      } else {
        this.cheatBuffer = '';
      }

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
        if (now - lastPressTime < 150) return;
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

// 3. UI CONTROLLER
class UIController {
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
    if (this.btnSound) {
      this.btnSound.addEventListener('click', () => {
        const enabled = handler();
        this.btnSound.textContent = enabled ? '🔊' : '🔇';
      });
    }
  }

  bindThemeToggle(handler) {
    if (this.btnTheme) {
      this.btnTheme.addEventListener('click', () => {
        const isNight = handler();
        this.btnTheme.textContent = isNight ? '🌙' : '☀️';
      });
    }
  }

  updateLives(lives, isGodMode = false) {
    if (!this.livesContainer) return;
    if (isGodMode) {
      this.livesContainer.textContent = '🛡️ SUDA YÜRÜME';
      return;
    }
    let hearts = '';
    for (let i = 0; i < lives; i++) {
      hearts += '❤️';
    }
    this.livesContainer.textContent = hearts || '💀';
  }

  updateScore(score) {
    if (this.scoreVal) this.scoreVal.textContent = score;
  }

  updateHighScore(highScore) {
    if (this.highScoreVal) this.highScoreVal.textContent = highScore;
  }

  updateLevel(level) {
    if (this.levelVal) this.levelVal.textContent = level;
  }

  showGameOver(finalScore) {
    if (this.finalLossScore) this.finalLossScore.textContent = finalScore;
    this.showModal(this.modalGameOver);
  }

  showWin(levelScore, livesBonus, totalScore) {
    if (this.finalWinScore) this.finalWinScore.textContent = levelScore;
    if (this.finalLivesBonus) this.finalLivesBonus.textContent = livesBonus;
    if (this.finalTotalScore) this.finalTotalScore.textContent = totalScore;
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

// 4. SHARK HAZARD MANAGER (Straight Up/Down Vertical Leaps Every 1.5s)
class SharkManager {
  constructor(world) {
    this.world = world;
    this.sharks = [];
    this.createMaterials();
  }

  createMaterials() {
    this.sharkMat = new THREE.MeshLambertMaterial({ color: 0x37474f, flatShading: true });
    this.bellyMat = new THREE.MeshLambertMaterial({ color: 0xcfdddf, flatShading: true });
    this.eyeMat = new THREE.MeshBasicMaterial({ color: 0xff1744 });
  }

  spawnSharks(mapLayout, levelIdx) {
    this.clear();
    if (levelIdx < 1) return;

    const waterTiles = [];
    for (let r = 1; r < mapLayout.length - 1; r++) {
      for (let c = 0; c < mapLayout[0].length; c++) {
        if (mapLayout[r][c] === 'W') {
          waterTiles.push({ r, c });
        }
      }
    }

    if (waterTiles.length === 0) return;

    const count = Math.min(levelIdx * 2, waterTiles.length);
    const shuffled = waterTiles.sort(() => Math.random() - 0.5);

    for (let i = 0; i < count; i++) {
      const tile = shuffled[i];
      this.createShark(tile.r, tile.c);
    }
  }

  createShark(r, c) {
    const sharkGroup = new THREE.Group();

    // Shark Body pointing straight UP
    const bodyGeo = new THREE.ConeGeometry(0.35, 1.4, 8);
    const body = new THREE.Mesh(bodyGeo, this.sharkMat);
    body.position.y = 0.5;
    body.castShadow = true;
    sharkGroup.add(body);

    // Belly
    const bellyGeo = new THREE.ConeGeometry(0.32, 1.2, 8);
    const belly = new THREE.Mesh(bellyGeo, this.bellyMat);
    belly.position.set(0, 0.45, 0);
    sharkGroup.add(belly);

    // Dorsal Fin
    const finGeo = new THREE.ConeGeometry(0.2, 0.55, 4);
    const fin = new THREE.Mesh(finGeo, this.sharkMat);
    fin.position.set(0, 0.4, 0.25);
    fin.castShadow = true;
    sharkGroup.add(fin);

    // Red Eyes
    const eyeGeo = new THREE.SphereGeometry(0.06, 6, 6);
    const leftEye = new THREE.Mesh(eyeGeo, this.eyeMat);
    leftEye.position.set(0.15, 0.9, 0.15);
    const rightEye = new THREE.Mesh(eyeGeo, this.eyeMat);
    rightEye.position.set(-0.15, 0.9, 0.15);
    sharkGroup.add(leftEye, rightEye);

    const pos = this.world.gridToWorld(r, c);
    sharkGroup.position.set(pos.x, -0.4, pos.z);
    this.world.mapGroup.add(sharkGroup);

    this.sharks.push({
      group: sharkGroup,
      rowIdx: r,
      colIdx: c,
      baseX: pos.x,
      baseZ: pos.z,
      timer: 1.5, // 1.5 SECONDS INTERVAL!
      isJumping: false,
      jumpProgress: 0
    });
  }

  update(delta, time) {
    this.sharks.forEach(shark => {
      if (!shark.isJumping) {
        shark.timer -= delta;
        if (shark.timer <= 0) {
          shark.isJumping = true;
          shark.jumpProgress = 0;
          shark.timer = 1.5;
        }
      }

      if (shark.isJumping) {
        shark.jumpProgress += delta / 0.45;

        if (shark.jumpProgress >= 1) {
          shark.jumpProgress = 1;
          shark.isJumping = false;
          shark.group.position.y = -0.4;
        } else {
          const arc = Math.sin(shark.jumpProgress * Math.PI);
          shark.group.position.y = -0.4 + arc * 1.5;
        }
      } else {
        shark.group.position.y = -0.4 + Math.sin(time * 3 + shark.baseX) * 0.03;
      }
    });
  }

  checkCollision(frogRow, frogX) {
    for (const shark of this.sharks) {
      if (shark.rowIdx === frogRow && shark.isJumping) {
        if (Math.abs(frogX - shark.baseX) < 0.8) {
          return true;
        }
      }
    }
    return false;
  }

  clear() {
    this.sharks.forEach(s => this.world.mapGroup.remove(s.group));
    this.sharks = [];
  }
}

// 5. MOVING ROW MANAGER (Floating Lily Pads & Logs)
class MovingRow {
  constructor(world, rowIdx, gridWidth, tileSize, speed, direction, type) {
    this.world = world;
    this.rowIdx = rowIdx;
    this.gridWidth = gridWidth;
    this.tileSize = tileSize;
    this.speed = speed;
    this.direction = direction;
    this.type = type;
    this.pads = [];

    this.span = (gridWidth + 3) * tileSize;
    this.minX = -this.span / 2;
    this.maxX = this.span / 2;

    this.posZ = world.rowToZ(rowIdx);
    this.createPads();
  }

  createPads() {
    const count = this.gridWidth >= 7 ? 3 : 2;
    const spacing = this.span / count;

    const lilyMat = new THREE.MeshLambertMaterial({ color: 0x2a9d8f, flatShading: true });
    const logMat = new THREE.MeshLambertMaterial({ color: 0x8b5a2b, flatShading: true });
    const flowerMat = new THREE.MeshLambertMaterial({ color: 0xff8fa3 });

    for (let i = 0; i < count; i++) {
      const padGroup = new THREE.Group();
      let padWidth = this.tileSize * 0.9;

      if (this.type === 'LOG') {
        padWidth = this.tileSize * 1.5;
        const logGeo = new THREE.CylinderGeometry(0.32, 0.32, padWidth, 10);
        logGeo.rotateZ(Math.PI / 2);
        const logMesh = new THREE.Mesh(logGeo, logMat);
        logMesh.position.y = 0.04;
        logMesh.castShadow = true;
        logMesh.receiveShadow = true;
        padGroup.add(logMesh);
      } else {
        padWidth = this.tileSize * 0.95;
        const padGeo = new THREE.CylinderGeometry(padWidth * 0.48, padWidth * 0.48, 0.08, 12);
        const padMesh = new THREE.Mesh(padGeo, lilyMat);
        padMesh.position.y = 0.03;
        padMesh.castShadow = true;
        padMesh.receiveShadow = true;
        padGroup.add(padMesh);

        if (i % 2 === 0) {
          const flowerGeo = new THREE.DodecahedronGeometry(0.12);
          const flower = new THREE.Mesh(flowerGeo, flowerMat);
          flower.position.set(0.18, 0.1, -0.1);
          padGroup.add(flower);
        }
      }

      const startX = this.minX + i * spacing + (Math.random() * 0.3);
      padGroup.position.set(startX, 0, this.posZ);
      this.world.mapGroup.add(padGroup);

      this.pads.push({
        group: padGroup,
        width: padWidth,
        seed: Math.random() * Math.PI * 2
      });
    }
  }

  update(delta, time) {
    this.pads.forEach(pad => {
      pad.group.position.x += this.speed * this.direction * delta;

      if (this.direction > 0 && pad.group.position.x > this.maxX) {
        pad.group.position.x = this.minX;
      } else if (this.direction < 0 && pad.group.position.x < this.minX) {
        pad.group.position.x = this.maxX;
      }

      pad.group.position.y = Math.sin(time * 3 + pad.seed) * 0.03;
    });
  }

  getOverlappingPad(frogX) {
    for (const pad of this.pads) {
      const tolerance = pad.width / 2 + 0.3;
      if (Math.abs(frogX - pad.group.position.x) <= tolerance) {
        return pad;
      }
    }
    return null;
  }
}

// 6. WORLD (SCENE, MAP & LIGHTING)
class World {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.scene = new THREE.Scene();
    
    this.tileSize = 1.6;
    this.gridWidth = 5;
    this.gridHeight = 5;

    this.waterMesh = null;
    this.movingRows = [];
    this.isNight = false;

    this.mapGroup = new THREE.Group();
    this.scene.add(this.mapGroup);

    this.sharkManager = new SharkManager(this);

    this.initRenderer();
    this.initCamera();
    this.initLighting();
    this.handleResize();

    window.addEventListener('resize', () => this.handleResize());
  }

  initRenderer() {
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    if ('outputEncoding' in this.renderer) {
      this.renderer.outputEncoding = THREE.sRGBEncoding;
    }
    this.container.appendChild(this.renderer.domElement);
  }

  initCamera() {
    this.camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 180);
    this.camera.position.set(0, 11, 11);
    this.camera.lookAt(0, 0, 0);
  }

  initLighting() {
    this.ambientLight = new THREE.AmbientLight(0xdff0ff, 0.7);
    this.scene.add(this.ambientLight);

    this.sunLight = new THREE.DirectionalLight(0xfff5e6, 0.9);
    this.sunLight.position.set(8, 16, 12);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.width = 1024;
    this.sunLight.shadow.mapSize.height = 1024;
    this.sunLight.shadow.camera.near = 0.5;
    this.sunLight.shadow.camera.far = 60;
    this.sunLight.shadow.camera.left = -15;
    this.sunLight.shadow.camera.right = 15;
    this.sunLight.shadow.camera.top = 15;
    this.sunLight.shadow.camera.bottom = -15;
    this.scene.add(this.sunLight);

    this.fillLight = new THREE.DirectionalLight(0x70a1ff, 0.3);
    this.fillLight.position.set(-8, 10, -8);
    this.scene.add(this.fillLight);

    this.scene.background = new THREE.Color(0x87ceeb);
    this.scene.fog = new THREE.FogExp2(0x87ceeb, 0.025);
  }

  toggleTheme() {
    this.isNight = !this.isNight;
    if (this.isNight) {
      this.scene.background.setHex(0x0a1128);
      this.scene.fog.color.setHex(0x0a1128);
      this.ambientLight.color.setHex(0x3a4f7c);
      this.ambientLight.intensity = 0.4;
      this.sunLight.color.setHex(0x6c7a9c);
      this.sunLight.intensity = 0.4;
    } else {
      this.scene.background.setHex(0x87ceeb);
      this.scene.fog.color.setHex(0x87ceeb);
      this.ambientLight.color.setHex(0xdff0ff);
      this.ambientLight.intensity = 0.7;
      this.sunLight.color.setHex(0xfff5e6);
      this.sunLight.intensity = 0.9;
    }
    return this.isNight;
  }

  rowToZ(r) {
    const offsetZ = (this.gridHeight - 1) * this.tileSize / 2;
    return r * this.tileSize - offsetZ;
  }

  colToX(c) {
    const offsetX = (this.gridWidth - 1) * this.tileSize / 2;
    return c * this.tileSize - offsetX;
  }

  buildMap(mapLayout, levelIdx) {
    while (this.mapGroup.children.length > 0) {
      const child = this.mapGroup.children[this.mapGroup.children.length - 1];
      this.mapGroup.remove(child);
    }
    this.movingRows = [];

    this.gridHeight = mapLayout.length;
    this.gridWidth = mapLayout[0].length;

    const grassMat = new THREE.MeshLambertMaterial({ color: 0x52b788, flatShading: true });
    const homeMat = new THREE.MeshLambertMaterial({ color: 0xffd166, flatShading: true });

    const waterGeo = new THREE.BoxGeometry(
      this.gridWidth * this.tileSize + 4, 
      0.4, 
      this.gridHeight * this.tileSize + 2
    );
    const waterMat = new THREE.MeshPhongMaterial({ 
      color: 0x0077b6, 
      shininess: 90, 
      transparent: true, 
      opacity: 0.85 
    });
    this.waterMesh = new THREE.Mesh(waterGeo, waterMat);
    this.waterMesh.position.set(0, -0.25, 0);
    this.waterMesh.receiveShadow = true;
    this.mapGroup.add(this.waterMesh);

    const baseSpeed = 1.0 + (levelIdx * 0.2);

    for (let r = 0; r < this.gridHeight; r++) {
      const posZ = this.rowToZ(r);
      const isWaterRow = mapLayout[r].every(tile => tile === 'W');

      if (isWaterRow) {
        const direction = (r % 2 === 0) ? 1 : -1;
        const rowSpeed = baseSpeed * (0.85 + (r % 3) * 0.2);
        const type = (r % 2 === 0) ? 'LILY' : 'LOG';

        const movingRow = new MovingRow(this, r, this.gridWidth, this.tileSize, rowSpeed, direction, type);
        this.movingRows.push(movingRow);
      } else {
        for (let c = 0; c < this.gridWidth; c++) {
          const type = mapLayout[r][c];
          const posX = this.colToX(c);

          if (type === 'G') {
            const grassGeo = new THREE.BoxGeometry(this.tileSize * 0.96, 0.4, this.tileSize * 0.96);
            const grass = new THREE.Mesh(grassGeo, grassMat);
            grass.position.set(posX, -0.15, posZ);
            grass.receiveShadow = true;
            grass.castShadow = true;
            this.mapGroup.add(grass);
            this.addFoliage(posX, posZ);
          } else if (type === 'H') {
            const homeGeo = new THREE.BoxGeometry(this.tileSize * 0.96, 0.42, this.tileSize * 0.96);
            const homeTile = new THREE.Mesh(homeGeo, homeMat);
            homeTile.position.set(posX, -0.14, posZ);
            homeTile.receiveShadow = true;
            homeTile.castShadow = true;
            this.mapGroup.add(homeTile);
            this.addHomeStar(posX, posZ);
          }
        }
      }
    }

    this.sharkManager.spawnSharks(mapLayout, levelIdx);

    const camDistY = Math.max(9.5, this.gridHeight * 1.5);
    const camDistZ = Math.max(9.5, this.gridHeight * 1.4);
    this.camera.position.set(0, camDistY, camDistZ);
    this.camera.lookAt(0, -0.5, 0);
  }

  addFoliage(posX, posZ) {
    const reedGeo = new THREE.CylinderGeometry(0.02, 0.04, 0.25, 5);
    const reedMat = new THREE.MeshLambertMaterial({ color: 0x2d6a4f });
    for (let i = 0; i < 2; i++) {
      const reed = new THREE.Mesh(reedGeo, reedMat);
      reed.position.set(
        posX + (Math.random() - 0.5) * 1.0,
        0.15,
        posZ + (Math.random() - 0.5) * 1.0
      );
      reed.rotation.z = (Math.random() - 0.5) * 0.3;
      this.mapGroup.add(reed);
    }
  }

  addHomeStar(posX, posZ) {
    const starGeo = new THREE.OctahedronGeometry(0.32);
    const starMat = new THREE.MeshLambertMaterial({ color: 0xffb703, emissive: 0xffb703, emissiveIntensity: 0.4 });
    const star = new THREE.Mesh(starGeo, starMat);
    star.position.set(posX, 0.48, posZ);
    star.castShadow = true;
    this.mapGroup.add(star);
    this.homeStar = star;
  }

  gridToWorld(r, c) {
    return {
      x: this.colToX(c),
      z: this.rowToZ(r)
    };
  }

  getMovingRow(r) {
    return this.movingRows.find(mr => mr.rowIdx === r);
  }

  update(time, delta) {
    if (this.waterMesh) {
      this.waterMesh.position.y = -0.25 + Math.sin(time * 2) * 0.03;
    }

    this.movingRows.forEach(mr => mr.update(delta, time));
    this.sharkManager.update(delta, time);

    if (this.homeStar) {
      this.homeStar.rotation.y = time * 2.5;
      this.homeStar.position.y = 0.48 + Math.sin(time * 4) * 0.06;
    }
  }

  handleResize() {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
  }

  render() {
    this.renderer.render(this.scene, this.camera);
  }
}

// 7. FROG CHARACTER MODEL & PERFECT STRAIGHT 1-TILE HOP
class Frog {
  constructor(scene) {
    this.scene = scene;
    this.group = new THREE.Group();
    this.isJumping = false;

    this.startX = 0;
    this.startZ = 0;
    this.targetX = 0;
    this.targetZ = 0;
    this.jumpProgress = 0;
    this.jumpDuration = 0.15;
    this.jumpHeight = 0.75;

    this.createModel();
    this.scene.add(this.group);
  }

  createModel() {
    this.greenMat = new THREE.MeshLambertMaterial({ color: 0x56ab2f, flatShading: true });
    this.bellyMat = new THREE.MeshLambertMaterial({ color: 0xa8e063, flatShading: true });
    this.goldMat = new THREE.MeshLambertMaterial({ color: 0xffd700, flatShading: true, emissive: 0xffb703, emissiveIntensity: 0.3 });
    const whiteMat = new THREE.MeshLambertMaterial({ color: 0xffffff });
    const blackMat = new THREE.MeshBasicMaterial({ color: 0x111111 });
    const pinkMat = new THREE.MeshLambertMaterial({ color: 0xff8fa3 });

    const bodyGeo = new THREE.SphereGeometry(0.5, 12, 12);
    bodyGeo.scale(1, 0.75, 1.1);
    this.bodyMesh = new THREE.Mesh(bodyGeo, this.greenMat);
    this.bodyMesh.position.y = 0.35;
    this.bodyMesh.castShadow = true;
    this.bodyMesh.receiveShadow = true;
    this.group.add(this.bodyMesh);

    const bellyGeo = new THREE.SphereGeometry(0.42, 10, 10);
    bellyGeo.scale(0.85, 0.6, 0.9);
    const belly = new THREE.Mesh(bellyGeo, this.bellyMat);
    belly.position.set(0, 0.25, 0.05);
    this.group.add(belly);

    const cheekGeo = new THREE.SphereGeometry(0.08, 8, 8);
    const leftCheek = new THREE.Mesh(cheekGeo, pinkMat);
    leftCheek.position.set(0.28, 0.38, 0.42);
    const rightCheek = new THREE.Mesh(cheekGeo, pinkMat);
    rightCheek.position.set(-0.28, 0.38, 0.42);
    this.group.add(leftCheek, rightCheek);

    const eyeWhiteGeo = new THREE.SphereGeometry(0.16, 10, 10);
    const eyePupilGeo = new THREE.SphereGeometry(0.08, 8, 8);

    const leftEye = new THREE.Mesh(eyeWhiteGeo, whiteMat);
    leftEye.position.set(0.25, 0.65, 0.25);
    const leftPupil = new THREE.Mesh(eyePupilGeo, blackMat);
    leftPupil.position.set(0.25, 0.67, 0.38);

    const rightEye = new THREE.Mesh(eyeWhiteGeo, whiteMat);
    rightEye.position.set(-0.25, 0.65, 0.25);
    const rightPupil = new THREE.Mesh(eyePupilGeo, blackMat);
    rightPupil.position.set(-0.25, 0.67, 0.38);

    this.group.add(leftEye, leftPupil, rightEye, rightPupil);

    const legGeo = new THREE.SphereGeometry(0.18, 8, 8);
    legGeo.scale(1.2, 0.6, 1.4);

    const fLLeg = new THREE.Mesh(legGeo, this.greenMat);
    fLLeg.position.set(0.4, 0.15, 0.3);
    const fRLeg = new THREE.Mesh(legGeo, this.greenMat);
    fRLeg.position.set(-0.4, 0.15, 0.3);

    const bLLeg = new THREE.Mesh(legGeo, this.greenMat);
    bLLeg.scale.set(1.4, 0.8, 1.6);
    bLLeg.position.set(0.42, 0.18, -0.3);

    const bRLeg = new THREE.Mesh(legGeo, this.greenMat);
    bRLeg.scale.set(1.4, 0.8, 1.6);
    bRLeg.position.set(-0.42, 0.18, -0.3);

    this.group.add(fLLeg, fRLeg, bLLeg, bRLeg);
  }

  setGodModeVisual(isGodMode) {
    if (this.bodyMesh) {
      this.bodyMesh.material = isGodMode ? this.goldMat : this.greenMat;
    }
  }

  setGridPosition(x, z) {
    this.group.position.set(x, 0, z);
    this.startX = x;
    this.startZ = z;
    this.targetX = x;
    this.targetZ = z;
    this.isJumping = false;
  }

  jumpTo(targetX, targetZ, direction) {
    if (this.isJumping) return false;

    this.startX = this.group.position.x;
    this.startZ = this.group.position.z;
    this.targetX = targetX;
    this.targetZ = targetZ;
    this.jumpProgress = 0;
    this.isJumping = true;

    switch (direction) {
      case 'UP':
        this.group.rotation.y = Math.PI;
        break;
      case 'DOWN':
        this.group.rotation.y = 0;
        break;
      case 'LEFT':
        this.group.rotation.y = -Math.PI / 2;
        break;
      case 'RIGHT':
        this.group.rotation.y = Math.PI / 2;
        break;
    }

    return true;
  }

  update(delta) {
    if (!this.isJumping) return;

    this.jumpProgress += delta / this.jumpDuration;

    if (this.jumpProgress >= 1) {
      this.jumpProgress = 1;
      this.isJumping = false;
      this.group.position.x = this.targetX;
      this.group.position.z = this.targetZ;
      this.group.position.y = 0;
      this.group.scale.set(1, 1, 1);
    } else {
      this.group.position.x = THREE.MathUtils.lerp(this.startX, this.targetX, this.jumpProgress);
      this.group.position.z = THREE.MathUtils.lerp(this.startZ, this.targetZ, this.jumpProgress);

      const arc = Math.sin(this.jumpProgress * Math.PI);
      this.group.position.y = arc * this.jumpHeight;

      const stretch = 1 + arc * 0.15;
      const squash = 1 - arc * 0.1;
      this.group.scale.set(squash, stretch, squash);
    }
  }

  playSinkAnimation(onComplete) {
    let time = 0;
    const interval = setInterval(() => {
      time += 0.05;
      this.group.position.y -= 0.08;
      this.group.rotation.x += 0.1;
      this.group.rotation.z += 0.1;
      this.group.scale.multiplyScalar(0.92);

      if (time >= 0.4) {
        clearInterval(interval);
        this.group.scale.set(1, 1, 1);
        this.group.rotation.set(0, this.group.rotation.y, 0);
        if (onComplete) onComplete();
      }
    }, 30);
  }
}

// 8. COLLECTIBLES MANAGER (FLIES)
class CollectiblesManager {
  constructor(scene) {
    this.scene = scene;
    this.flies = [];
    this.createFlyMaterial();
  }

  createFlyMaterial() {
    this.flyBodyMat = new THREE.MeshBasicMaterial({ color: 0x1a1a1a });
    this.flyEyeMat = new THREE.MeshBasicMaterial({ color: 0xff3333 });
    this.wingMat = new THREE.MeshBasicMaterial({ color: 0xe0f7fa, transparent: true, opacity: 0.7 });
    this.sparkleMat = new THREE.MeshBasicMaterial({ color: 0xffd700 });
  }

  createFly(x, z, gridRow, gridCol) {
    const flyGroup = new THREE.Group();

    const bodyGeo = new THREE.SphereGeometry(0.12, 8, 8);
    const body = new THREE.Mesh(bodyGeo, this.flyBodyMat);
    flyGroup.add(body);

    const eyeGeo = new THREE.SphereGeometry(0.04, 6, 6);
    const leftEye = new THREE.Mesh(eyeGeo, this.flyEyeMat);
    leftEye.position.set(0.06, 0.05, 0.08);
    const rightEye = new THREE.Mesh(eyeGeo, this.flyEyeMat);
    rightEye.position.set(-0.06, 0.05, 0.08);
    flyGroup.add(leftEye, rightEye);

    const wingGeo = new THREE.PlaneGeometry(0.18, 0.1);
    const leftWing = new THREE.Mesh(wingGeo, this.wingMat);
    leftWing.position.set(0.12, 0.08, 0);
    leftWing.rotation.x = Math.PI / 2;

    const rightWing = new THREE.Mesh(wingGeo, this.wingMat);
    rightWing.position.set(-0.12, 0.08, 0);
    rightWing.rotation.x = Math.PI / 2;

    flyGroup.add(leftWing, rightWing);

    const ringGeo = new THREE.RingGeometry(0.2, 0.25, 12);
    const ring = new THREE.Mesh(ringGeo, this.sparkleMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = -0.1;
    flyGroup.add(ring);

    flyGroup.position.set(x, 0.6, z);
    this.scene.add(flyGroup);

    const flyData = {
      group: flyGroup,
      leftWing,
      rightWing,
      gridRow,
      gridCol,
      baseY: 0.6,
      timeOffset: Math.random() * Math.PI * 2
    };

    this.flies.push(flyData);
    return flyData;
  }

  update(time) {
    this.flies.forEach(fly => {
      fly.group.position.y = fly.baseY + Math.sin(time * 4 + fly.timeOffset) * 0.15;
      fly.group.rotation.y = time * 2 + fly.timeOffset;

      const wingFlap = Math.sin(time * 30) * 0.4;
      fly.leftWing.rotation.z = wingFlap;
      fly.rightWing.rotation.z = -wingFlap;
    });
  }

  checkCollision(gridRow, gridCol) {
    const idx = this.flies.findIndex(f => f.gridRow === gridRow && f.gridCol === gridCol);
    if (idx !== -1) {
      const fly = this.flies[idx];
      this.scene.remove(fly.group);
      this.flies.splice(idx, 1);
      return true;
    }
    return false;
  }

  clear() {
    this.flies.forEach(fly => this.scene.remove(fly.group));
    this.flies = [];
  }
}

// 9. DYNAMIC LEVEL GENERATOR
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

// 10. GAME CONTROLLER
class Game {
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
        targetZ = startZ - this.world.tileSize; // 1-TILE FORWARD
        targetX = startX; // ZERO X DISPLACEMENT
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

// 11. LAUNCHER & ANIMATION LOOP
let game = null;
let lastTime = 0;

function init() {
  if (game) return;
  game = new Game();
  requestAnimationFrame(gameLoop);
}

function gameLoop(time) {
  const timeInSeconds = time * 0.001;
  const delta = Math.min(timeInSeconds - lastTime, 0.1);
  lastTime = timeInSeconds;

  if (game) {
    game.update(timeInSeconds, delta);
  }

  requestAnimationFrame(gameLoop);
}

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
