// World setup, lighting, map grid generator, animated water and foliage
export class World {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.scene = new THREE.Scene();
    
    // Grid settings
    this.tileSize = 1.6;
    this.gridWidth = 5;
    this.gridHeight = 5;

    // Animated objects registry
    this.waterMesh = null;
    this.lilyPads = [];
    this.reeds = [];

    // Theme state
    this.isNight = false;

    // Dedicated Group for map tiles
    this.mapGroup = new THREE.Group();
    this.scene.add(this.mapGroup);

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
    this.renderer.outputEncoding = THREE.sRGBEncoding;
    this.container.appendChild(this.renderer.domElement);
  }

  initCamera() {
    this.camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
    // Isometric-like diagonal top-down perspective
    this.camera.position.set(0, 9.5, 9.5);
    this.camera.lookAt(0, 0, 0);
  }

  initLighting() {
    // Ambient light
    this.ambientLight = new THREE.AmbientLight(0xdff0ff, 0.7);
    this.scene.add(this.ambientLight);

    // Directional main sun light
    this.sunLight = new THREE.DirectionalLight(0xfff5e6, 0.9);
    this.sunLight.position.set(6, 12, 8);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.width = 1024;
    this.sunLight.shadow.mapSize.height = 1024;
    this.sunLight.shadow.camera.near = 0.5;
    this.sunLight.shadow.camera.far = 25;
    this.sunLight.shadow.camera.left = -6;
    this.sunLight.shadow.camera.right = 6;
    this.sunLight.shadow.camera.top = 6;
    this.sunLight.shadow.camera.bottom = -6;
    this.scene.add(this.sunLight);

    // Subtle blue fill light
    this.fillLight = new THREE.DirectionalLight(0x70a1ff, 0.3);
    this.fillLight.position.set(-6, 8, -6);
    this.scene.add(this.fillLight);

    this.scene.background = new THREE.Color(0x87ceeb);
    this.scene.fog = new THREE.FogExp2(0x87ceeb, 0.035);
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

  buildMap(mapLayout) {
    // Clear old map meshes from mapGroup safely
    while (this.mapGroup.children.length > 0) {
      const child = this.mapGroup.children[this.mapGroup.children.length - 1];
      this.mapGroup.remove(child);
    }
    this.lilyPads = [];
    this.reeds = [];

    this.gridHeight = mapLayout.length;
    this.gridWidth = mapLayout[0].length;

    const offsetX = (this.gridWidth - 1) * this.tileSize / 2;
    const offsetZ = (this.gridHeight - 1) * this.tileSize / 2;

    // Common materials
    const grassMat = new THREE.MeshLambertMaterial({ color: 0x52b788, flatShading: true });
    const homeMat = new THREE.MeshLambertMaterial({ color: 0xffd166, flatShading: true });
    const lilyMat = new THREE.MeshLambertMaterial({ color: 0x2a9d8f, flatShading: true });

    // Water Plane underneath
    const waterGeo = new THREE.BoxGeometry(
      this.gridWidth * this.tileSize + 2, 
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

    // Map tiles creation
    for (let r = 0; r < this.gridHeight; r++) {
      for (let c = 0; c < this.gridWidth; c++) {
        const type = mapLayout[r][c];
        const posX = c * this.tileSize - offsetX;
        const posZ = r * this.tileSize - offsetZ;

        if (type === 'G') {
          // Grass tile block
          const grassGeo = new THREE.BoxGeometry(this.tileSize * 0.96, 0.4, this.tileSize * 0.96);
          const grass = new THREE.Mesh(grassGeo, grassMat);
          grass.position.set(posX, -0.15, posZ);
          grass.receiveShadow = true;
          grass.castShadow = true;
          this.mapGroup.add(grass);

          // Add cute grass blades / decorative flowers randomly
          this.addFoliage(posX, posZ);
        } else if (type === 'H') {
          // Home / Goal tile
          const homeGeo = new THREE.BoxGeometry(this.tileSize * 0.96, 0.42, this.tileSize * 0.96);
          const homeTile = new THREE.Mesh(homeGeo, homeMat);
          homeTile.position.set(posX, -0.14, posZ);
          homeTile.receiveShadow = true;
          homeTile.castShadow = true;
          this.mapGroup.add(homeTile);

          // Star on Home tile
          this.addHomeStar(posX, posZ);
        } else if (type === 'L') {
          // Lily pad disc floating on water
          const lilyGroup = new THREE.Group();
          const padGeo = new THREE.CylinderGeometry(this.tileSize * 0.4, this.tileSize * 0.4, 0.06, 12);
          const pad = new THREE.Mesh(padGeo, lilyMat);
          pad.position.y = 0.02;
          pad.receiveShadow = true;
          pad.castShadow = true;
          lilyGroup.add(pad);

          // Optional flower on lily pad
          if ((r + c) % 2 === 0) {
            const flowerGeo = new THREE.DodecahedronGeometry(0.12);
            const flowerMat = new THREE.MeshLambertMaterial({ color: 0xff8fa3 });
            const flower = new THREE.Mesh(flowerGeo, flowerMat);
            flower.position.set(0.2, 0.08, -0.1);
            lilyGroup.add(flower);
          }

          lilyGroup.position.set(posX, 0, posZ);
          this.mapGroup.add(lilyGroup);

          this.lilyPads.push({
            group: lilyGroup,
            baseY: 0,
            seed: Math.random() * Math.PI * 2
          });
        }
      }
    }

    // Adjust camera position based on map bounds
    this.camera.position.set(0, this.gridHeight * 1.8, this.gridHeight * 1.9);
    this.camera.lookAt(0, -0.5, 0);
  }

  addFoliage(posX, posZ) {
    // Small grass blades
    const reedGeo = new THREE.CylinderGeometry(0.02, 0.04, 0.25, 5);
    const reedMat = new THREE.MeshLambertMaterial({ color: 0x2d6a4f });
    for (let i = 0; i < 3; i++) {
      const reed = new THREE.Mesh(reedGeo, reedMat);
      reed.position.set(
        posX + (Math.random() - 0.5) * 1.1,
        0.15,
        posZ + (Math.random() - 0.5) * 1.1
      );
      reed.rotation.z = (Math.random() - 0.5) * 0.3;
      this.mapGroup.add(reed);
    }
  }

  addHomeStar(posX, posZ) {
    const starGeo = new THREE.OctahedronGeometry(0.28);
    const starMat = new THREE.MeshLambertMaterial({ color: 0xffb703, emissive: 0xffb703, emissiveIntensity: 0.3 });
    const star = new THREE.Mesh(starGeo, starMat);
    star.position.set(posX, 0.45, posZ);
    star.castShadow = true;
    this.mapGroup.add(star);

    this.homeStar = star;
  }

  gridToWorld(r, c) {
    const offsetX = (this.gridWidth - 1) * this.tileSize / 2;
    const offsetZ = (this.gridHeight - 1) * this.tileSize / 2;
    return {
      x: c * this.tileSize - offsetX,
      z: r * this.tileSize - offsetZ
    };
  }

  update(time) {
    // Water wave oscillation animation
    if (this.waterMesh) {
      this.waterMesh.position.y = -0.25 + Math.sin(time * 2) * 0.03;
    }

    // Lily pad floating wave animation
    this.lilyPads.forEach(lp => {
      lp.group.position.y = Math.sin(time * 3 + lp.seed) * 0.04;
      lp.group.rotation.z = Math.sin(time * 2 + lp.seed) * 0.03;
    });

    // Home star spin
    if (this.homeStar) {
      this.homeStar.rotation.y = time * 2;
      this.homeStar.position.y = 0.45 + Math.sin(time * 4) * 0.05;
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
