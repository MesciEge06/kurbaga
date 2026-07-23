// Fly collectibles and animated elements
export class CollectiblesManager {
  constructor(scene) {
    this.scene = scene;
    this.flies = [];
    this.createFlyMaterial();
  }

  createFlyMaterial() {
    this.flyBodyMat = new THREE.MeshBasicMaterial({ color: 0x1a1a1a });
    this.flyEyeMat = new THREE.MeshBasicMaterial({ color: 0xff3333 });
    this.wingMat = new THREE.MeshBasicMaterial({ 
      color: 0xe0f7fa, 
      transparent: true, 
      opacity: 0.7 
    });
    this.sparkleMat = new THREE.MeshBasicMaterial({ color: 0xffd700 });
  }

  createFly(x, z, gridRow, gridCol) {
    const flyGroup = new THREE.Group();

    // Body
    const bodyGeo = new THREE.SphereGeometry(0.12, 8, 8);
    const body = new THREE.Mesh(bodyGeo, this.flyBodyMat);
    flyGroup.add(body);

    // Eyes
    const eyeGeo = new THREE.SphereGeometry(0.04, 6, 6);
    const leftEye = new THREE.Mesh(eyeGeo, this.flyEyeMat);
    leftEye.position.set(0.06, 0.05, 0.08);
    const rightEye = new THREE.Mesh(eyeGeo, this.flyEyeMat);
    rightEye.position.set(-0.06, 0.05, 0.08);
    flyGroup.add(leftEye, rightEye);

    // Wings
    const wingGeo = new THREE.PlaneGeometry(0.18, 0.1);
    const leftWing = new THREE.Mesh(wingGeo, this.wingMat);
    leftWing.position.set(0.12, 0.08, 0);
    leftWing.rotation.x = Math.PI / 2;

    const rightWing = new THREE.Mesh(wingGeo, this.wingMat);
    rightWing.position.set(-0.12, 0.08, 0);
    rightWing.rotation.x = Math.PI / 2;

    flyGroup.add(leftWing, rightWing);

    // Sparkle halo ring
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
      // Gentle floating sine wave motion
      fly.group.position.y = fly.baseY + Math.sin(time * 4 + fly.timeOffset) * 0.15;
      fly.group.rotation.y = time * 2 + fly.timeOffset;

      // Wing flapping animation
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
      return true; // Collected!
    }
    return false;
  }

  clear() {
    this.flies.forEach(fly => this.scene.remove(fly.group));
    this.flies = [];
  }
}
