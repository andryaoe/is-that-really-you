import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

function createCharacter({ sitting = false, shirtColor = 0x0f766e, hairColor = 0x2c221e }) {
  const group = new THREE.Group();

  const skinMat = new THREE.MeshStandardMaterial({ color: 0xf1c29b, roughness: 0.7 });
  const shirtMat = new THREE.MeshStandardMaterial({ color: shirtColor, roughness: 0.75 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.85 });
  const hairMat = new THREE.MeshStandardMaterial({ color: hairColor, roughness: 0.85 });

  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.62, 18), shirtMat);
  torso.position.y = sitting ? 0.72 : 1.05;
  torso.castShadow = true;
  group.add(torso);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.22, 20, 20), skinMat);
  head.position.y = sitting ? 1.22 : 1.55;
  head.castShadow = true;
  group.add(head);

  const hair = new THREE.Mesh(
    new THREE.SphereGeometry(0.23, 18, 18, 0, Math.PI * 2, 0, Math.PI * 0.58),
    hairMat
  );
  hair.position.set(0, sitting ? 1.24 : 1.57, -0.02);
  hair.rotation.x = -0.25;
  group.add(hair);

  const legGeo = new THREE.CylinderGeometry(0.085, 0.075, sitting ? 0.45 : 0.68, 12);
  const legL = new THREE.Mesh(legGeo, pantsMat);
  const legR = new THREE.Mesh(legGeo, pantsMat);
  if (sitting) {
    legL.rotation.x = Math.PI / 2.2;
    legR.rotation.x = Math.PI / 2.2;
    legL.position.set(-0.11, 0.44, 0.22);
    legR.position.set(0.11, 0.44, 0.22);
  } else {
    legL.position.set(-0.11, 0.36, 0);
    legR.position.set(0.11, 0.36, 0);
  }
  legL.castShadow = true;
  legR.castShadow = true;
  group.add(legL, legR);

  const armGeo = new THREE.CylinderGeometry(0.065, 0.055, 0.44, 12);
  const armL = new THREE.Mesh(armGeo, shirtMat);
  const armR = new THREE.Mesh(armGeo, shirtMat);
  const armY = sitting ? 0.78 : 1.1;
  armL.position.set(-0.22, armY, 0.16);
  armR.position.set(0.22, armY, 0.16);
  armL.rotation.set(Math.PI / 3, 0, -0.22);
  armR.rotation.set(Math.PI / 3, 0, 0.22);
  group.add(armL, armR);

  const handPhoneGroup = new THREE.Group();
  handPhoneGroup.position.set(0, sitting ? 0.84 : 1.16, 0.38);

  const phoneBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, 0.26, 0.03),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3 })
  );
  phoneBody.rotation.x = -0.35;
  handPhoneGroup.add(phoneBody);

  const phoneGlowMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x2dd4bf,
    emissiveIntensity: 0.8,
    roughness: 0.2,
  });
  const phoneScreen = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.22, 0.034), phoneGlowMat);
  phoneScreen.rotation.x = -0.35;
  handPhoneGroup.add(phoneScreen);

  const alertRingMat = new THREE.MeshBasicMaterial({
    color: 0xf59e0b,
    transparent: true,
    opacity: 0.8,
    side: THREE.DoubleSide,
  });
  const alertRing = new THREE.Mesh(new THREE.RingGeometry(0.14, 0.18, 24), alertRingMat);
  alertRing.position.set(0, 0.12, 0.04);
  handPhoneGroup.add(alertRing);

  // Floating 3D Notification Ping Bubble above phone
  const pingBubble = new THREE.Mesh(
    new THREE.SphereGeometry(0.09, 16, 16),
    new THREE.MeshStandardMaterial({
      color: 0xf43f5e,
      emissive: 0xf43f5e,
      emissiveIntensity: 0.45,
      roughness: 0.3,
    })
  );
  pingBubble.position.set(0.14, 0.26, 0.06);
  handPhoneGroup.add(pingBubble);

  group.add(handPhoneGroup);
  group.userData = { handPhoneGroup, phoneGlowMat, alertRing, alertRingMat, pingBubble, head };
  return group;
}

export default function Scene3D({ screen, stepIndex, enabled = true }) {
  const canvasRef = useRef(null);
  const stateRef = useRef({ screen, stepIndex });

  useEffect(() => {
    stateRef.current = { screen, stepIndex };
  }, [screen, stepIndex]);

  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer;
    let animId;

    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    const bgColors = [
      new THREE.Color('#f5ebd9'), // 0 Morning Door
      new THREE.Color('#f4ead5'), // 1 Morning Desk
      new THREE.Color('#f2dfc2'), // 2 Afternoon Sofa
      new THREE.Color('#eed4b4'), // 3 Late Afternoon Groceries
      new THREE.Color('#393752'), // 4 Evening Lounge
      new THREE.Color('#191f33'), // 5 Night Bedside
    ];
    const currentBg = bgColors[0].clone();
    scene.background = currentBg;
    scene.fog = new THREE.Fog(currentBg.getHex(), 10, 22);

    const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 50);
    camera.position.set(0, 2.7, 5.5);

    const hemiLight = new THREE.HemisphereLight(0xfff7e6, 0xb8a38a, 1.15);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xfff4df, 1.3);
    sunLight.position.set(4, 7, 5);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(1024, 1024);
    scene.add(sunLight);

    const warmLampLight = new THREE.PointLight(0xffb454, 0, 8, 1.5);
    warmLampLight.position.set(-1.3, 1.8, -0.3);
    scene.add(warmLampLight);

    const stageMat = new THREE.MeshStandardMaterial({ color: 0xdec49e, roughness: 0.85 });
    const stage = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.4, 0.2, 48), stageMat);
    stage.position.y = -0.1;
    stage.receiveShadow = true;
    scene.add(stage);

    const dioramas = [];

    // SCENE 0: MORNING FRONT DOOR
    const s0 = new THREE.Group();
    const doorFrame = new THREE.Mesh(
      new THREE.BoxGeometry(1.7, 2.7, 0.18),
      new THREE.MeshStandardMaterial({ color: 0xfaf7f2, roughness: 0.7 })
    );
    doorFrame.position.set(0, 1.35, -1.25);
    const doorPanel = new THREE.Mesh(
      new THREE.BoxGeometry(1.4, 2.5, 0.22),
      new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.6 })
    );
    doorPanel.position.set(0, 1.28, -1.22);
    doorPanel.castShadow = true;
    const knob = new THREE.Mesh(
      new THREE.SphereGeometry(0.07, 12, 12),
      new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.6, roughness: 0.3 })
    );
    knob.position.set(0.5, 1.15, -1.08);
    const welcomeMat = new THREE.Mesh(
      new THREE.BoxGeometry(1.3, 0.04, 0.75),
      new THREE.MeshStandardMaterial({ color: 0xc27849, roughness: 0.95 })
    );
    welcomeMat.position.set(0, 0.02, -0.45);
    welcomeMat.receiveShadow = true;
    const char0 = createCharacter({ sitting: false, shirtColor: 0xe07a5f });
    char0.position.set(0.1, 0, 0.25);
    char0.rotation.y = -0.15;
    s0.add(doorFrame, doorPanel, knob, welcomeMat, char0);
    s0.userData = { char: char0, alertColor: 0x38bdf8 };
    scene.add(s0);
    dioramas.push(s0);

    // SCENE 1: MORNING WORK DESK + STEAMING COFFEE
    const s1 = new THREE.Group();
    const desk1 = new THREE.Mesh(
      new THREE.BoxGeometry(2.3, 0.12, 1.1),
      new THREE.MeshStandardMaterial({ color: 0xc89968, roughness: 0.75 })
    );
    desk1.position.set(0, 0.78, -0.55);
    desk1.castShadow = true;
    s1.add(desk1);
    const legGeo1 = new THREE.CylinderGeometry(0.05, 0.05, 0.76, 10);
    const legMat1 = new THREE.MeshStandardMaterial({ color: 0x334155 });
    [
      [-1.0, 0.38, -0.95],
      [1.0, 0.38, -0.95],
      [-1.0, 0.38, -0.15],
      [1.0, 0.38, -0.15],
    ].forEach(([x, y, z]) => {
      const l = new THREE.Mesh(legGeo1, legMat1);
      l.position.set(x, y, z);
      s1.add(l);
    });
    const laptopBase = new THREE.Mesh(
      new THREE.BoxGeometry(0.65, 0.04, 0.45),
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.4 })
    );
    laptopBase.position.set(-0.25, 0.86, -0.55);
    const laptopLid = new THREE.Mesh(
      new THREE.BoxGeometry(0.65, 0.42, 0.04),
      new THREE.MeshStandardMaterial({ color: 0x64748b, emissive: 0x38bdf8, emissiveIntensity: 0.15 })
    );
    laptopLid.position.set(-0.25, 1.06, -0.76);
    laptopLid.rotation.x = 0.2;
    const mug1 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.1, 0.09, 0.2, 16),
      new THREE.MeshStandardMaterial({ color: 0xfef3c7 })
    );
    mug1.position.set(0.65, 0.94, -0.5);
    const steamMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.6,
      roughness: 1,
    });
    const steamPuffs = [];
    for (let i = 0; i < 3; i++) {
      const puff = new THREE.Mesh(new THREE.SphereGeometry(0.045 + i * 0.012, 10, 10), steamMat);
      puff.position.set(0.65, 1.12 + i * 0.14, -0.5);
      s1.add(puff);
      steamPuffs.push(puff);
    }
    const chair1 = new THREE.Mesh(
      new THREE.BoxGeometry(0.65, 0.1, 0.6),
      new THREE.MeshStandardMaterial({ color: 0x475569 })
    );
    chair1.position.set(0.05, 0.4, 0.35);
    const char1 = createCharacter({ sitting: true, shirtColor: 0x0f766e });
    char1.position.set(0.05, 0.04, 0.32);
    char1.rotation.y = Math.PI;
    s1.add(laptopBase, laptopLid, mug1, chair1, char1);
    s1.userData = { char: char1, alertColor: 0x10b981, steamPuffs };
    scene.add(s1);
    dioramas.push(s1);

    // SCENE 2: LIVING ROOM SOFA
    const s2 = new THREE.Group();
    const sofaMat = new THREE.MeshStandardMaterial({ color: 0x3d7a74, roughness: 0.85 });
    const sofaSeat = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.42, 0.95), sofaMat);
    sofaSeat.position.set(0, 0.25, -0.2);
    sofaSeat.castShadow = true;
    const sofaBack = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.7, 0.25), sofaMat);
    sofaBack.position.set(0, 0.65, -0.58);
    sofaBack.castShadow = true;
    const armRestL = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.6, 0.95), sofaMat);
    armRestL.position.set(-1.12, 0.45, -0.2);
    const armRestR = armRestL.clone();
    armRestR.position.x = 1.12;
    const pillow = new THREE.Mesh(
      new THREE.BoxGeometry(0.38, 0.35, 0.15),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.9 })
    );
    pillow.position.set(-0.72, 0.6, -0.35);
    pillow.rotation.set(-0.2, 0.2, 0.15);
    const pot2 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.18, 0.38, 16),
      new THREE.MeshStandardMaterial({ color: 0xc96f4b })
    );
    pot2.position.set(1.6, 0.19, -0.2);
    const bush2 = new THREE.Mesh(
      new THREE.SphereGeometry(0.32, 16, 16),
      new THREE.MeshStandardMaterial({ color: 0x4c8c5c })
    );
    bush2.position.set(1.6, 0.56, -0.2);
    const char2 = createCharacter({ sitting: true, shirtColor: 0x7c3aed });
    char2.position.set(0.12, 0.08, -0.15);
    s2.add(sofaSeat, sofaBack, armRestL, armRestR, pillow, pot2, bush2, char2);
    s2.userData = { char: char2, alertColor: 0xa855f7 };
    scene.add(s2);
    dioramas.push(s2);

    // SCENE 3: KITCHEN COUNTER & GROCERIES
    const s3 = new THREE.Group();
    const counter = new THREE.Mesh(
      new THREE.BoxGeometry(2.3, 0.95, 0.95),
      new THREE.MeshStandardMaterial({ color: 0xf1ece1, roughness: 0.6 })
    );
    counter.position.set(-0.2, 0.48, -0.55);
    counter.castShadow = true;
    const counterTop = new THREE.Mesh(
      new THREE.BoxGeometry(2.4, 0.08, 1.05),
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.4 })
    );
    counterTop.position.set(-0.2, 0.98, -0.55);
    const bag = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.52, 0.32),
      new THREE.MeshStandardMaterial({ color: 0xb48453, roughness: 0.95 })
    );
    bag.position.set(-0.65, 1.26, -0.5);
    bag.castShadow = true;
    const greens = new THREE.Mesh(
      new THREE.SphereGeometry(0.18, 12, 12),
      new THREE.MeshStandardMaterial({ color: 0x16a34a })
    );
    greens.position.set(-0.65, 1.56, -0.5);
    const char3 = createCharacter({ sitting: false, shirtColor: 0xd97706 });
    char3.position.set(0.45, 0, 0.25);
    char3.rotation.y = -0.25;
    s3.add(counter, counterTop, bag, greens, char3);
    s3.userData = { char: char3, alertColor: 0xf43f5e };
    scene.add(s3);
    dioramas.push(s3);

    // SCENE 4: EVENING LOUNGE & FLOOR LAMP
    const s4 = new THREE.Group();
    const chairSeat4 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.48, 0.44, 0.45, 24),
      new THREE.MeshStandardMaterial({ color: 0x9f4a3c, roughness: 0.8 })
    );
    chairSeat4.position.set(0.15, 0.23, 0);
    const fBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.35, 0.08, 20),
      new THREE.MeshStandardMaterial({ color: 0x1e293b })
    );
    fBase.position.set(-1.3, 0.04, -0.4);
    const fPole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.05, 0.05, 1.85, 12),
      new THREE.MeshStandardMaterial({ color: 0x1e293b })
    );
    fPole.position.set(-1.3, 0.95, -0.4);
    const fShade = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.38, 0.42, 20),
      new THREE.MeshStandardMaterial({ color: 0xfde68a, emissive: 0xf59e0b, emissiveIntensity: 0.85 })
    );
    fShade.position.set(-1.3, 1.9, -0.4);
    const char4 = createCharacter({ sitting: true, shirtColor: 0x0284c7 });
    char4.position.set(0.15, 0.08, 0);
    s4.add(chairSeat4, fBase, fPole, fShade, char4);
    s4.userData = { char: char4, alertColor: 0xef4444 };
    scene.add(s4);
    dioramas.push(s4);

    // SCENE 5: NIGHT BEDSIDE + STARRY WINDOW
    const s5 = new THREE.Group();
    const bedFrame = new THREE.Mesh(
      new THREE.BoxGeometry(1.9, 0.38, 2.3),
      new THREE.MeshStandardMaterial({ color: 0x7c5836, roughness: 0.8 })
    );
    bedFrame.position.set(0.35, 0.2, -0.35);
    bedFrame.castShadow = true;
    const blanket = new THREE.Mesh(
      new THREE.BoxGeometry(1.85, 0.24, 1.55),
      new THREE.MeshStandardMaterial({ color: 0x3b82f6, roughness: 0.9 })
    );
    blanket.position.set(0.35, 0.44, 0.02);
    const bedPillow = new THREE.Mesh(
      new THREE.BoxGeometry(1.2, 0.18, 0.48),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.85 })
    );
    bedPillow.position.set(0.35, 0.48, -1.05);
    const nightstand = new THREE.Mesh(
      new THREE.BoxGeometry(0.65, 0.62, 0.65),
      new THREE.MeshStandardMaterial({ color: 0x6b4b2e })
    );
    nightstand.position.set(-1.15, 0.31, -0.8);
    const nightLamp = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.24, 0.3, 18),
      new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xfbbf24, emissiveIntensity: 1.3 })
    );
    nightLamp.position.set(-1.15, 0.88, -0.8);
    // Starry Window Panel behind bed
    const windowFrame = new THREE.Mesh(
      new THREE.BoxGeometry(1.4, 1.1, 0.06),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, emissive: 0x1e293b, emissiveIntensity: 0.5 })
    );
    windowFrame.position.set(0.35, 1.75, -1.65);
    s5.add(windowFrame);
    const starMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
    [
      [0.05, 1.95, -1.6],
      [0.55, 1.85, -1.6],
      [0.25, 1.6, -1.6],
      [0.75, 2.0, -1.6],
    ].forEach(([sx, sy, sz]) => {
      const star = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 8), starMat);
      star.position.set(sx, sy, sz);
      s5.add(star);
    });
    const char5 = createCharacter({ sitting: true, shirtColor: 0x4f46e5 });
    char5.position.set(-0.05, 0.22, 0.2);
    char5.rotation.y = -0.2;
    s5.add(bedFrame, blanket, bedPillow, nightstand, nightLamp, char5);
    s5.userData = { char: char5, alertColor: 0xf43f5e };
    scene.add(s5);
    dioramas.push(s5);

    // Interactive Drag-to-Orbit + Gentle Parallax
    let dragRotY = 0;
    let targetDragRotY = 0;
    let isDragging = false;
    let lastX = 0;
    let ptrX = 0;
    let ptrY = 0;

    const onPointerDown = (e) => {
      if (stateRef.current.screen !== 'story') return;
      isDragging = true;
      lastX = e.clientX;
    };
    const onPointerMove = (e) => {
      ptrX = ((e.clientX / window.innerWidth) * 2 - 1) * 0.45;
      ptrY = ((e.clientY / window.innerHeight) * 2 - 1) * 0.2;
      if (isDragging && stateRef.current.screen === 'story') {
        const dx = e.clientX - lastX;
        lastX = e.clientX;
        targetDragRotY = Math.max(-0.95, Math.min(0.95, targetDragRotY + dx * 0.008));
      }
    };
    const onPointerUp = () => {
      isDragging = false;
    };

    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let prevActiveIdx = -1;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const { screen: curScreen, stepIndex: curStep } = stateRef.current;

      const activeIdx =
        curScreen === 'home' ? 1 : curScreen === 'result' ? 2 : Math.min(5, Math.max(0, curStep));

      if (activeIdx !== prevActiveIdx) {
        prevActiveIdx = activeIdx;
        targetDragRotY = 0;
        dioramas.forEach((grp, idx) => {
          grp.visible = idx === activeIdx;
          if (idx === activeIdx) grp.scale.setScalar(0.82);
        });
      }

      const activeGroup = dioramas[activeIdx];
      activeGroup.scale.lerp(new THREE.Vector3(1, 1, 1), 0.12);

      const targetColor = bgColors[activeIdx];
      currentBg.lerp(targetColor, 0.04);
      scene.fog.color.copy(currentBg);

      const isNight = activeIdx >= 4;
      const targetSun = activeIdx === 5 ? 0.32 : activeIdx === 4 ? 0.55 : 1.3;
      const targetHemi = activeIdx === 5 ? 0.42 : activeIdx === 4 ? 0.62 : 1.15;
      const targetLamp = isNight ? 3.8 : 0.0;

      sunLight.intensity += (targetSun - sunLight.intensity) * 0.05;
      hemiLight.intensity += (targetHemi - hemiLight.intensity) * 0.05;
      warmLampLight.intensity += (targetLamp - warmLampLight.intensity) * 0.05;

      const isStory = curScreen === 'story';
      const camZ = isStory ? 4.35 : curScreen === 'play' ? 5.6 : 5.4;
      const camY = isStory ? 2.2 : 2.85;
      camera.position.x += (ptrX - camera.position.x) * 0.04;
      camera.position.y += (camY - ptrY - camera.position.y) * 0.04;
      camera.position.z += (camZ - camera.position.z) * 0.04;
      camera.lookAt(0, isStory ? 0.85 : 0.65, 0);

      if (activeGroup && activeGroup.userData.char) {
        const ch = activeGroup.userData.char;
        const { handPhoneGroup, phoneGlowMat, alertRing, alertRingMat, pingBubble, head } =
          ch.userData;
        const ringColor = activeGroup.userData.alertColor || 0xf59e0b;

        head.rotation.x = 0.14 + Math.sin(t * 1.6) * 0.04;
        head.rotation.y = Math.sin(t * 0.9) * 0.08;

        const buzz = isStory ? Math.sin(t * 28) * 0.035 : Math.sin(t * 3) * 0.008;
        handPhoneGroup.rotation.z = buzz;
        phoneGlowMat.emissive.setHex(ringColor);
        phoneGlowMat.emissiveIntensity = isStory ? 0.85 + Math.sin(t * 8) * 0.45 : 0.45;

        const ringPulse = (t * (isStory ? 1.8 : 0.8)) % 1;
        alertRing.scale.setScalar(0.8 + ringPulse * 1.1);
        alertRingMat.color.setHex(ringColor);
        alertRingMat.opacity = (isStory ? 0.9 : 0.4) * (1 - ringPulse);

        if (pingBubble) {
          pingBubble.visible = isStory;
          pingBubble.position.y = 0.25 + Math.abs(Math.sin(t * 4)) * 0.07;
        }
      }

      if (activeGroup && activeGroup.userData.steamPuffs) {
        activeGroup.userData.steamPuffs.forEach((puff, idx) => {
          const cycle = (t * 0.45 + idx * 0.33) % 1;
          puff.position.y = 1.06 + cycle * 0.45;
          puff.position.x = 0.65 + Math.sin(t * 1.5 + idx) * 0.03;
          puff.scale.setScalar(0.8 + cycle * 0.5);
        });
      }

      if (!isDragging && !isStory) {
        targetDragRotY *= 0.92;
      }
      dragRotY += (targetDragRotY - dragRotY) * 0.1;
      activeGroup.rotation.y = dragRotY + Math.sin(t * 0.25) * 0.05;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-label="3D story illustration"
      className="fixed inset-0 w-full h-full z-0 pointer-events-none"
    />
  );
}
