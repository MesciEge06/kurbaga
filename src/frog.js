// Cute procedural low-poly Frog using THREE.Group
export class Frog {
  constructor(scene) {
    this.scene = scene;
    this.group = new THREE.Group();
    this.isJumping = false;

    // Movement animation state
    this.startX = 0;
    this.startZ = 0;
    this.targetX = 0;
    this.targetZ = 0;
    this.jumpProgress = 0;
    this.jumpDuration = 0.25; // seconds
    this.jumpHeight = 1.2;

    this.createModel();
    this.scene.add(this.group);
  }

  createModel() {
    // Materials
    const greenMat = new THREE.MeshLambertMaterial({ color: 0x56ab2f, flatShading: true });
    const bellyMat = new THREE.MeshLambertMaterial({ color: 0xa8e063, flatShading: true });
    const whiteMat = new THREE.MeshLambertMaterial({ color: 0xffffff });
    const blackMat = new THREE.MeshBasicMaterial({ color: 0x111111 });
    const pinkMat = new THREE.MeshLambertMaterial({ color: 0xff8fa3 });

    // Main Body (Slightly squished green sphere)
    const bodyGeo = new THREE.SphereGeometry(0.5, 12, 12);
    bodyGeo.scale(1, 0.75, 1.1);
    const body = new THREE.Mesh(bodyGeo, greenMat);
    body.position.y = 0.35;
    body.castShadow = true;
    body.receiveShadow = true;
    this.group.add(body);

    // Belly (Light green bottom)
    const bellyGeo = new THREE.SphereGeometry(0.42, 10, 10);
    bellyGeo.scale(0.85, 0.6, 0.9);
    const belly = new THREE.Mesh(bellyGeo, bellyMat);
    belly.position.set(0, 0.25, 0.05);
    this.group.add(belly);

    // Cute Cheeks
    const cheekGeo = new THREE.SphereGeometry(0.08, 8, 8);
    const leftCheek = new THREE.Mesh(cheekGeo, pinkMat);
    leftCheek.position.set(0.28, 0.38, 0.42);
    const rightCheek = new THREE.Mesh(cheekGeo, pinkMat);
    rightCheek.position.set(-0.28, 0.38, 0.42);
    this.group.add(leftCheek);
    this.group.add(rightCheek);

    // Big Cute Eyes
    const eyeWhiteGeo = new THREE.SphereGeometry(0.16, 10, 10);
    const eyePupilGeo = new THREE.SphereGeometry(0.08, 8, 8);

    // Left Eye
    const leftEye = new THREE.Mesh(eyeWhiteGeo, whiteMat);
    leftEye.position.set(0.25, 0.65, 0.25);
    const leftPupil = new THREE.Mesh(eyePupilGeo, blackMat);
    leftPupil.position.set(0.25, 0.67, 0.38);

    // Right Eye
    const rightEye = new THREE.Mesh(eyeWhiteGeo, whiteMat);
    rightEye.position.set(-0.25, 0.65, 0.25);
    const rightPupil = new THREE.Mesh(eyePupilGeo, blackMat);
    rightPupil.position.set(-0.25, 0.67, 0.38);

    this.group.add(leftEye, leftPupil, rightEye, rightPupil);

    // Legs
    const legGeo = new THREE.SphereGeometry(0.18, 8, 8);
    legGeo.scale(1.2, 0.6, 1.4);

    // Front Left Leg
    const fLLeg = new THREE.Mesh(legGeo, greenMat);
    fLLeg.position.set(0.4, 0.15, 0.3);
    // Front Right Leg
    const fRLeg = new THREE.Mesh(legGeo, greenMat);
    fRLeg.position.set(-0.4, 0.15, 0.3);

    // Back Left Leg (Bigger)
    const bLLeg = new THREE.Mesh(legGeo, greenMat);
    bLLeg.scale.set(1.4, 0.8, 1.6);
    bLLeg.position.set(0.42, 0.18, -0.3);

    // Back Right Leg
    const bRLeg = new THREE.Mesh(legGeo, greenMat);
    bRLeg.scale.set(1.4, 0.8, 1.6);
    bRLeg.position.set(-0.42, 0.18, -0.3);

    this.group.add(fLLeg, fRLeg, bLLeg, bRLeg);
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

    // Face move direction
    switch (direction) {
      case 'UP':
        this.group.rotation.y = Math.PI; // Face forward (+Z or -Z depending on camera)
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
      // Linear interpolation for X & Z
      this.group.position.x = THREE.MathUtils.lerp(this.startX, this.targetX, this.jumpProgress);
      this.group.position.z = THREE.MathUtils.lerp(this.startZ, this.targetZ, this.jumpProgress);

      // Arc curve for Y height
      const arc = Math.sin(this.jumpProgress * Math.PI);
      this.group.position.y = arc * this.jumpHeight;

      // Subtle squash & stretch during jump
      const stretch = 1 + arc * 0.2;
      const squash = 1 - arc * 0.15;
      this.group.scale.set(squash, stretch, squash);
    }
  }

  playSinkAnimation(onComplete) {
    // Water fall/sink effect when falling into water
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
