import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export interface Fence3DConfig {
  heightM: number;
  bays: number;
  variant: '3510' | '358' | '356' | 'double-skin';
  postSizeMm: 60 | 80 | 100;
  foundation: 'embedded' | 'flange' | 'curb';
  hardware: 'spider' | 'clamp' | 'heavy';
  topping: 'none' | 'cranked' | 'y-concertina';
  colorHex: string;
  isGalv: boolean;
}

/** Create realistic stamped comb-tooth U-channel Spider Clip group matching factory sample:
 *  - Raised center bridge with vertical bolt slot
 *  - 3 bent comb-like gripping teeth on each side (12.7 mm pitch) clamping horizontal 358 wires against post face
 */
function buildRealSpiderClip(
  fenceMat: THREE.Material,
  slotMat: THREE.Material
): THREE.Group {
  const g = new THREE.Group();

  // Raised center bridge plate (22 mm W x 42 mm H x 3.2 mm T, offset forward 5.5 mm from post face)
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.042, 0.0035), fenceMat);
  bridge.position.set(0, 0, 0.0055);
  bridge.castShadow = true;
  g.add(bridge);

  // Dark vertical slotted hole detail behind the nut
  const slotHole = new THREE.Mesh(new THREE.BoxGeometry(0.007, 0.018, 0.0042), slotMat);
  slotHole.position.set(0, -0.003, 0.0056);
  g.add(slotHole);

  // 3 bent comb-teeth on left & right sides (spaced at 12.7 mm vertical pitch to grip the 358 wires!)
  const toothDepthGeo = new THREE.BoxGeometry(0.009, 0.0068, 0.0095);
  const toothFlangeGeo = new THREE.BoxGeometry(0.0045, 0.0068, 0.0035);
  const yOffsets = [-0.0145, 0, 0.0145];
  for (const sx of [-1, 1]) {
    for (const ty of yOffsets) {
      // Sidewall tooth extending back to post face
      const tooth = new THREE.Mesh(toothDepthGeo, fenceMat);
      tooth.position.set(sx * 0.0145, ty, 0.0022);
      tooth.castShadow = true;
      g.add(tooth);

      // Outer lip gripping the wire
      const lip = new THREE.Mesh(toothFlangeGeo, fenceMat);
      lip.position.set(sx * 0.0195, ty, -0.0012);
      g.add(lip);
    }
  }

  return g;
}

/** Create realistic BTO-22 double-pointed razor blade geometry (22mm x 15mm) */
function createBto22BladeGeometry(): THREE.BufferGeometry {
  const s = new THREE.Shape();
  // Classic sharp BTO-22 twin-barb profile (symmetric along X)
  s.moveTo(-0.011, 0.0085); // Top-left sharp needle tip
  s.lineTo(-0.004, 0.0042);
  s.lineTo(0.004, 0.0042);
  s.lineTo(0.011, 0.0085);  // Top-right sharp needle tip
  s.lineTo(0.0072, 0.0018);
  s.lineTo(0.0072, -0.0018);
  s.lineTo(0.011, -0.0085); // Bottom-right sharp needle tip
  s.lineTo(0.004, -0.0042);
  s.lineTo(-0.004, -0.0042);
  s.lineTo(-0.011, -0.0085);// Bottom-left sharp needle tip
  s.lineTo(-0.0072, -0.0018);
  s.lineTo(-0.0072, 0.0018);
  s.closePath();

  const geo = new THREE.ExtrudeGeometry(s, {
    depth: 0.0009,
    bevelEnabled: false,
  });
  geo.center();
  return geo;
}

/** Create a 4x-supersampled, mipmapped, anisotropic 358 mesh tile texture (76.2 x 12.7 mm exact 6:1 ratio).
 *  GPU trilinear mipmapping + 16x anisotropy completely eliminates Moiré interference waves at far/isometric distances!
 */
function create358MeshTileTexture(
  wireColorHex: string,
  wireDiaMm: number,
  maxAnisotropy: number
): THREE.CanvasTexture {
  // Exact 6:1 tile ratio: 1 horizontal pitch (76.2 mm) x 6 vertical pitches (76.2 mm) = 512 x 512 px square tile!
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, size, size);

  const wirePx = Math.max(12, (wireDiaMm / 76.2) * size * 1.15);
  ctx.fillStyle = wireColorHex;

  // 1 vertical wire centered at x = 0 (split half on left & right edges for seamless tiling)
  ctx.fillRect(0, 0, wirePx / 2, size);
  ctx.fillRect(size - wirePx / 2, 0, wirePx / 2, size);

  // 6 horizontal wires at exact 12.7 mm pitch (size / 6 spacing)
  const stepY = size / 6;
  for (let i = 0; i < 6; i++) {
    const cy = i * stepY;
    ctx.fillRect(0, cy - wirePx / 2, size, wirePx);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = Math.min(16, maxAnisotropy);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Generate a clean procedural architectural concrete pavement texture (matte grain + slab joints) */
function createConcreteGroundTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  // Clean bright architectural concrete white-gray (bright, crisp, never muddy)
  ctx.fillStyle = '#edf1f6';
  ctx.fillRect(0, 0, size, size);

  // Ultra-subtle matte concrete texture
  for (let i = 0; i < 6000; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const shade = Math.random() > 0.5 ? 'rgba(255,255,255,0.22)' : 'rgba(148,163,184,0.08)';
    ctx.fillStyle = shade;
    ctx.fillRect(x, y, 2, 2);
  }

  // Subtle clean slab expansion joints
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.28)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(1, 1, size - 2, size - 2);
  ctx.beginPath();
  ctx.moveTo(size / 2, 0);
  ctx.lineTo(size / 2, size);
  ctx.moveTo(0, size / 2);
  ctx.lineTo(size, size / 2);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(14, 14);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function initFence3DViewer(canvasWrap: HTMLElement, initialConfig: Fence3DConfig) {
  let config: Fence3DConfig = { ...initialConfig };

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#ffffff');

  const width = canvasWrap.clientWidth || 900;
  const height = canvasWrap.clientHeight || 600;

  const camera = new THREE.PerspectiveCamera(40, width / height, 0.02, 80);
  camera.position.set(3.8, 2.3, 4.6);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    preserveDrawingBuffer: true,
  });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = false;
  renderer.toneMapping = THREE.NoToneMapping;
  canvasWrap.innerHTML = '';
  canvasWrap.appendChild(renderer.domElement);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.maxPolarAngle = Math.PI * 0.62;
  controls.minDistance = 0.22;
  controls.maxDistance = 18;
  controls.target.set(0, 1.25, 0);
  controls.update();

  // Pure CAD Shaded Lighting: 100% glare-free, crystal clear faces, zero harsh shadows
  const ambient = new THREE.AmbientLight('#ffffff', 1.35);
  scene.add(ambient);

  const hemi = new THREE.HemisphereLight('#ffffff', '#e2e8f0', 0.65);
  scene.add(hemi);

  const keyDiff = new THREE.DirectionalLight('#ffffff', 0.55);
  keyDiff.position.set(5, 10, 8);
  scene.add(keyDiff);

  const backDiff = new THREE.DirectionalLight('#ffffff', 0.35);
  backDiff.position.set(-6, 6, -6);
  scene.add(backDiff);

  // Ultra-clean solid white-tinted CAD floor (zero glare, zero muddy shadows)
  const groundMat = new THREE.MeshBasicMaterial({
    color: '#f5f7fa',
    transparent: true,
    opacity: 0.92,
  });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(44, 44), groundMat);
  ground.rotation.x = -Math.PI / 2;
  scene.add(ground);

  const fenceGroup = new THREE.Group();
  scene.add(fenceGroup);

  // Exploded view state (0 = assembled, 1 = fully exploded along Z/Y assembly axes)
  let explodeCurrent = 0;
  let explodeTarget = 0;
  interface ExplodeEntry {
    obj: THREE.Object3D;
    basePos: THREE.Vector3;
    offset: THREE.Vector3;
  }
  let explodeEntries: ExplodeEntry[] = [];
  let guideLinesGroup: THREE.Group | null = null;
  let mesh3DGroups: THREE.Object3D[] = [];
  let meshLodGroups: THREE.Object3D[] = [];
  const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

  function registerExplode(obj: THREE.Object3D, dx: number, dy: number, dz: number) {
    explodeEntries.push({
      obj,
      basePos: obj.position.clone(),
      offset: new THREE.Vector3(dx, dy, dz),
    });
  }

  function applyExplodeFactor(t: number) {
    for (const entry of explodeEntries) {
      entry.obj.position.set(
        entry.basePos.x + entry.offset.x * t,
        entry.basePos.y + entry.offset.y * t,
        entry.basePos.z + entry.offset.z * t
      );
    }
    if (guideLinesGroup) {
      guideLinesGroup.visible = t > 0.04;
      guideLinesGroup.scale.set(1, 1, Math.max(0.01, t));
    }
  }

  function clearGroup(group: THREE.Group) {
    while (group.children.length > 0) {
      const child = group.children[0];
      group.remove(child);
      child.traverse((obj) => {
        if ((obj as THREE.Mesh).geometry) (obj as THREE.Mesh).geometry.dispose();
        const mat = (obj as THREE.Mesh).material;
        if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
        else if (mat) mat.dispose();
      });
    }
  }

  function buildFence() {
    clearGroup(fenceGroup);
    explodeEntries = [];
    mesh3DGroups = [];
    meshLodGroups = [];
    guideLinesGroup = new THREE.Group();
    guideLinesGroup.visible = false;
    fenceGroup.add(guideLinesGroup);

    const guideMat = new THREE.LineDashedMaterial({
      color: '#155eef',
      dashSize: 0.03,
      gapSize: 0.02,
      transparent: true,
      opacity: 0.72,
    });

    const H = config.heightM;
    const bays = config.bays;
    const panelW = 2.518; // Exact panel width: 2,518 mm [99.1"] per YC-358-PANEL-01
    const bayCenter = 2.54; // Exact line post center-to-center: 2,540 mm [100.0"] per YC-358-INSTALL-01 -> real 22 mm seam between adjacent panels!
    const seamHalf = (bayCenter - panelW) / 2; // 11 mm each side of post centerline
    const clearance = 0.051; // 51 mm [2.0"] per YC-358-INSTALL-01
    const postW = config.postSizeMm / 1000;
    const totalW = bays * bayCenter;
    const startX = -totalW / 2;

    const wireDia =
      config.variant === '3510' ? 0.003 : config.variant === '356' ? 0.005 : 0.004;
    const wireR = wireDia * 0.58;
    const isDoubleSkin = config.variant === 'double-skin';

    // Pure Lambert CAD materials — mathematically ZERO specular glare at any angle!
    const fenceMat = new THREE.MeshLambertMaterial({
      color: new THREE.Color(config.isGalv ? '#aebbc9' : config.colorHex),
    });

    const steelMat = new THREE.MeshLambertMaterial({
      color: '#cbd5e1',
    });

    const galvWireMat = new THREE.MeshLambertMaterial({
      color: '#94a3b8',
    });

    const capMat = new THREE.MeshLambertMaterial({
      color: '#1e293b',
    });

    const concreteMat = new THREE.MeshLambertMaterial({
      color: '#cbd5e1',
    });

    // Reusable high-detail hardware geometries
    const washerGeo = new THREE.CylinderGeometry(0.0095, 0.0095, 0.0022, 16);
    washerGeo.rotateX(Math.PI / 2);
    const domeHeadGeo = new THREE.SphereGeometry(0.0072, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55);
    domeHeadGeo.rotateX(Math.PI / 2);
    const hexBaseGeo = new THREE.CylinderGeometry(0.0088, 0.0088, 0.0055, 6);
    hexBaseGeo.rotateX(Math.PI / 2);
    const coneCollarGeo = new THREE.CylinderGeometry(0.0058, 0.0082, 0.007, 16);
    coneCollarGeo.rotateX(Math.PI / 2);
    const boltTipGeo = new THREE.CylinderGeometry(0.0038, 0.0038, 0.002, 12);
    boltTipGeo.rotateX(Math.PI / 2);
    const shaftGeo = new THREE.CylinderGeometry(0.004, 0.004, postW + 0.032, 10);
    shaftGeo.rotateX(Math.PI / 2);
    const shearNutGeo = new THREE.CylinderGeometry(0.0048, 0.0082, 0.009, 6);
    shearNutGeo.rotateX(Math.PI / 2);

    // 1. SHS Posts, Foundations & Realistic Fasteners
    const postTopY = clearance + H + 0.04;
    const embedDepth = config.foundation === 'flange' ? 0 : 0.65;
    const postTotalH = postTopY + embedDepth;

    const postGeo = new THREE.BoxGeometry(postW, postTotalH, postW);
    const capGeo = new THREE.BoxGeometry(postW + 0.008, 0.02, postW + 0.008);
    const footingGeo = new THREE.BoxGeometry(0.3, 0.7, 0.3); // Square 300x300x700 mm concrete footing
    const flangeGeo = new THREE.BoxGeometry(0.152, 0.008, 0.152);
    const anchorHexGeo = new THREE.CylinderGeometry(0.011, 0.011, 0.01, 6);
    const anchorStudGeo = new THREE.CylinderGeometry(0.0065, 0.0065, 0.024, 10);

    // Keep ground clean & prevent transparency sorting from hiding the square concrete footing below grade
    groundMat.opacity = config.foundation === 'embedded' ? 0.55 : 0.96;
    groundMat.depthWrite = config.foundation !== 'embedded';
    ground.renderOrder = config.foundation === 'embedded' ? 2 : 0;
    groundMat.needsUpdate = true;

    const concreteFootingMat = new THREE.MeshLambertMaterial({
      color: '#b6c2cf',
    });
    const footingEdgeMat = new THREE.LineBasicMaterial({ color: '#64748b' });

    // Concrete slab strip under Flange Baseplate posts
    if (config.foundation === 'flange') {
      const slab = new THREE.Mesh(
        new THREE.BoxGeometry(totalW + 0.8, 0.14, 0.52),
        concreteMat
      );
      slab.position.set(0, -0.07, 0);
      slab.receiveShadow = true;
      fenceGroup.add(slab);
    }

    for (let i = 0; i <= bays; i++) {
      const px = startX + i * bayCenter;
      const postMesh = new THREE.Mesh(postGeo, fenceMat);
      postMesh.position.set(px, postTopY - postTotalH / 2, 0);
      postMesh.castShadow = true;
      postMesh.receiveShadow = true;
      fenceGroup.add(postMesh);

      const cap = new THREE.Mesh(capGeo, capMat);
      cap.position.set(px, postTopY + 0.01, 0);
      fenceGroup.add(cap);
      registerExplode(cap, 0, 0.2, 0);

      // Foundation per post
      if (config.foundation === 'embedded') {
        // Solid square concrete footing (300x300x700 mm) with crisp edges so it never disappears behind the floor
        const ft = new THREE.Mesh(footingGeo, concreteFootingMat);
        ft.position.set(px, -0.35, 0);
        const ftEdges = new THREE.LineSegments(new THREE.EdgesGeometry(footingGeo), footingEdgeMat);
        ft.add(ftEdges);
        fenceGroup.add(ft);
        // Ground-level square concrete collar
        const collar = new THREE.Mesh(
          new THREE.BoxGeometry(0.31, 0.018, 0.31),
          concreteMat
        );
        collar.position.set(px, 0.009, 0);
        fenceGroup.add(collar);
      } else if (config.foundation === 'flange') {
        // Welded Steel Flange Base Plate (152 x 152 x 6 mm) + 4 M14 Expansion Anchors
        const plate = new THREE.Mesh(flangeGeo, fenceMat);
        plate.position.set(px, 0.004, 0);
        plate.castShadow = true;
        plate.receiveShadow = true;
        fenceGroup.add(plate);

        const offs = [
          [-0.057, -0.057],
          [0.057, -0.057],
          [-0.057, 0.057],
          [0.057, 0.057],
        ];
        for (const [ox, oz] of offs) {
          const stud = new THREE.Mesh(anchorStudGeo, steelMat);
          stud.position.set(px + ox, 0.016, oz);
          fenceGroup.add(stud);
          const nut = new THREE.Mesh(anchorHexGeo, steelMat);
          nut.position.set(px + ox, 0.013, oz);
          fenceGroup.add(nut);
        }
      }

      // Realistic Fixing Hardware (Spider Clips + M8 One-Way / Carriage Bolt + Breakaway Shear Nut)
      const sides = isDoubleSkin ? [1, -1] : [1];
      const clipCount = Math.max(6, Math.round(H * 3.8));
      for (const side of sides) {
        const zFace = side * (postW / 2 + wireDia * 2.2);

        if (config.hardware !== 'spider') {
          const barW = config.hardware === 'heavy' ? Math.max(postW + 0.022, 0.092) : Math.max(postW * 0.85, 0.058);
          const barT = config.hardware === 'heavy' ? 0.008 : 0.005;
          const barGeo = new THREE.BoxGeometry(barW, H, barT);
          const bar = new THREE.Mesh(barGeo, fenceMat);
          bar.position.set(px, clearance + H / 2, zFace);
          bar.castShadow = true;
          fenceGroup.add(bar);
          registerExplode(bar, 0, 0, side * 0.46);
        }

        for (let c = 0; c < clipCount; c++) {
          const cy = clearance + 0.12 + (c / Math.max(1, clipCount - 1)) * (H - 0.24);

          if (config.hardware === 'spider') {
            // Exact stamped comb-tooth U-channel spider clip matching factory sample
            const clip = buildRealSpiderClip(fenceMat, capMat);
            if (side < 0) clip.rotation.y = Math.PI;
            clip.position.set(px, cy, side * (postW / 2 + 0.003));
            fenceGroup.add(clip);
            registerExplode(clip, 0, 0, side * 0.46);

            // Bright stainless steel M8 security shear nut / flanged hex + conical collar on front
            const zNutBase = side * (postW / 2 + 0.011);
            const hexBase = new THREE.Mesh(hexBaseGeo, steelMat);
            hexBase.position.set(px, cy, zNutBase);
            fenceGroup.add(hexBase);
            registerExplode(hexBase, 0, 0, side * 0.64);

            const coneCollar = new THREE.Mesh(coneCollarGeo, steelMat);
            if (side < 0) coneCollar.rotation.y = Math.PI;
            coneCollar.position.set(px, cy, zNutBase + side * 0.006);
            fenceGroup.add(coneCollar);
            registerExplode(coneCollar, 0, 0, side * 0.64);

            const tip = new THREE.Mesh(boltTipGeo, galvWireMat);
            tip.position.set(px, cy, zNutBase + side * 0.0098);
            fenceGroup.add(tip);
            registerExplode(tip, 0, 0, side * 0.64);
          } else {
            // Front M8 Stainless Washer + Domed Carriage Bolt Head on Clamp Bar
            const zBoltHead = zFace + side * (config.hardware === 'heavy' ? 0.0055 : 0.0045);
            const washer = new THREE.Mesh(washerGeo, steelMat);
            washer.position.set(px, cy, zBoltHead);
            fenceGroup.add(washer);
            registerExplode(washer, 0, 0, side * 0.62);

            const head = new THREE.Mesh(domeHeadGeo, steelMat);
            if (side < 0) head.rotation.y = Math.PI;
            head.position.set(px, cy, zBoltHead + side * 0.001);
            fenceGroup.add(head);
            registerExplode(head, 0, 0, side * 0.62);
          }

          // Through-bolt shaft + Rear Breakaway Cone Shear Nut (visible on back of post!)
          if (!isDoubleSkin) {
            const shaft = new THREE.Mesh(shaftGeo, steelMat);
            shaft.position.set(px, cy, 0);
            fenceGroup.add(shaft);
            registerExplode(shaft, 0, 0, -0.14);

            const zRear = -postW / 2 - 0.003;
            const rWasher = new THREE.Mesh(washerGeo, steelMat);
            rWasher.position.set(px, cy, zRear);
            fenceGroup.add(rWasher);
            registerExplode(rWasher, 0, 0, -0.26);

            const sNut = new THREE.Mesh(shearNutGeo, steelMat);
            sNut.position.set(px, cy, zRear - 0.006);
            fenceGroup.add(sNut);
            registerExplode(sNut, 0, 0, -0.32);

            // Add CAD dashed assembly axis line at top, middle & bottom bolts
            if (c === 0 || c === Math.floor(clipCount / 2) || c === clipCount - 1) {
              const lineGeo = new THREE.BufferGeometry().setFromPoints([
                new THREE.Vector3(px, cy, -0.34),
                new THREE.Vector3(px, cy, 0.68),
              ]);
              const guideLine = new THREE.Line(lineGeo, guideMat);
              guideLine.computeLineDistances();
              guideLinesGroup?.add(guideLine);
            }
          }
        }
      }

      // Toppings welded directly onto post top (px, postTopY, 0)
      if (config.topping === 'cranked') {
        const armLen = 0.48;
        const theta = Math.PI / 4;
        const armGeo = new THREE.BoxGeometry(0.042, armLen, 0.042);
        const arm = new THREE.Mesh(armGeo, fenceMat);
        arm.rotation.x = theta;
        arm.position.set(
          px,
          postTopY + (armLen / 2) * Math.cos(theta),
          (armLen / 2) * Math.sin(theta)
        );
        arm.castShadow = true;
        fenceGroup.add(arm);
        registerExplode(arm, 0, 0.34, 0);
      } else if (config.topping === 'y-concertina') {
        const armLen = 0.48;
        const theta = Math.PI / 4.2;
        const armGeo = new THREE.BoxGeometry(0.038, armLen, 0.038);

        const armF = new THREE.Mesh(armGeo, fenceMat);
        armF.rotation.x = theta;
        armF.position.set(
          px,
          postTopY + (armLen / 2) * Math.cos(theta),
          (armLen / 2) * Math.sin(theta)
        );
        armF.castShadow = true;
        fenceGroup.add(armF);
        registerExplode(armF, 0, 0.34, 0);

        const armB = new THREE.Mesh(armGeo, fenceMat);
        armB.rotation.x = -theta;
        armB.position.set(
          px,
          postTopY + (armLen / 2) * Math.cos(theta),
          -(armLen / 2) * Math.sin(theta)
        );
        armB.castShadow = true;
        fenceGroup.add(armB);
        registerExplode(armB, 0, 0.34, 0);
      }
    }

    // Continuous Anti-Dig Concrete Curb Beam if selected
    if (config.foundation === 'curb') {
      const curb = new THREE.Mesh(
        new THREE.BoxGeometry(totalW + 0.6, 0.45, 0.3),
        concreteMat
      );
      curb.position.set(0, -0.12, 0);
      curb.receiveShadow = true;
      curb.castShadow = true;
      fenceGroup.add(curb);
    }

    // 2. 358 Welded Mesh Panels — Dual LOD:
    //    - Close-up (< 2.3 m): real 3D cylindrical InstancedMesh wires
    //    - Isometric / Far (>= 2.3 m): mipmapped 16x-anisotropic alpha texture (ZERO Moiré swirls!)
    const hPitch = 0.0762;
    const vPitch = 0.0127;
    const vWiresPerBay = Math.floor(panelW / hPitch) + 1;
    const hWiresPerBay = Math.floor(H / vPitch) + 1;
    const layerOffsets = isDoubleSkin
      ? [postW / 2 + wireR * 1.5, -(postW / 2 + wireR * 1.5)]
      : [postW / 2 + wireR * 1.5];

    const vWireGeo = new THREE.CylinderGeometry(wireR, wireR, H, 6);
    const hWireGeo = new THREE.CylinderGeometry(wireR, wireR, panelW, 6);
    hWireGeo.rotateZ(Math.PI / 2);
    const dummy = new THREE.Object3D();

    const wireDiaMm = config.variant === '3510' ? 3.0 : config.variant === '356' ? 5.0 : 4.0;
    const tileHex = config.isGalv ? '#aebbc9' : config.colorHex;
    const lodTex = create358MeshTileTexture(tileHex, wireDiaMm, maxAnisotropy);
    lodTex.repeat.set(panelW / 0.0762, H / 0.0762);
    const lodMat = new THREE.MeshBasicMaterial({
      map: lodTex,
      transparent: true,
      alphaTest: 0.02,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const lodPlaneGeo = new THREE.PlaneGeometry(panelW, H);

    for (const zLayer of layerOffsets) {
      const layerGroup = new THREE.Group();

      // Close-up 3D cylinder group
      const detailGroup = new THREE.Group();
      const vInst = new THREE.InstancedMesh(vWireGeo, fenceMat, bays * vWiresPerBay);
      const hInst = new THREE.InstancedMesh(hWireGeo, fenceMat, bays * hWiresPerBay);

      // Far / Isometric Moiré-free mipmapped LOD group
      const farGroup = new THREE.Group();

      let vIdx = 0;
      let hIdx = 0;
      const zV = zLayer;
      const zH = zLayer + (zLayer > 0 ? wireR * 1.7 : -wireR * 1.7);

      for (let b = 0; b < bays; b++) {
        const bayStartX = startX + b * bayCenter + seamHalf;
        const bayCenterX = bayStartX + panelW / 2;

        // Mipmapped LOD panel plane
        const lodPlane = new THREE.Mesh(lodPlaneGeo, lodMat);
        lodPlane.position.set(bayCenterX, clearance + H / 2, zV);
        farGroup.add(lodPlane);

        // Real 3D wires for close-up inspection
        for (let vi = 0; vi < vWiresPerBay; vi++) {
          const vx = vi === vWiresPerBay - 1 ? bayStartX + panelW : bayStartX + vi * hPitch;
          dummy.position.set(vx, clearance + H / 2, zV);
          dummy.rotation.set(0, 0, 0);
          dummy.updateMatrix();
          vInst.setMatrixAt(vIdx++, dummy.matrix);
        }

        for (let hi = 0; hi < hWiresPerBay; hi++) {
          dummy.position.set(bayCenterX, clearance + hi * vPitch, zH);
          dummy.rotation.set(0, 0, 0);
          dummy.updateMatrix();
          hInst.setMatrixAt(hIdx++, dummy.matrix);
        }
      }

      vInst.instanceMatrix.needsUpdate = true;
      hInst.instanceMatrix.needsUpdate = true;
      detailGroup.add(vInst);
      detailGroup.add(hInst);

      layerGroup.add(detailGroup);
      layerGroup.add(farGroup);
      mesh3DGroups.push(detailGroup);
      meshLodGroups.push(farGroup);

      fenceGroup.add(layerGroup);
      registerExplode(layerGroup, 0, 0, zLayer > 0 ? 0.24 : -0.24);
    }

    // 3. Realistic 4-Point Barbed Wire OR BTO-22 Stamped-Blade Concertina Razor Wire
    const toppingGroup = new THREE.Group();
    fenceGroup.add(toppingGroup);
    registerExplode(toppingGroup, 0, 0.34, 0);

    if (config.topping === 'cranked') {
      const armLen = 0.48;
      const theta = Math.PI / 4;
      const strandLen = totalW + 0.06;
      const strandGeo = new THREE.CylinderGeometry(0.0024, 0.0024, strandLen, 6);
      strandGeo.rotateZ(Math.PI / 2);

      const barbSpacing = 0.1;
      const clustersPerStrand = Math.floor(totalW / barbSpacing);
      const totalBarbs = 3 * clustersPerStrand * 2;
      const spikeGeo = new THREE.CylinderGeometry(0.0005, 0.0014, 0.026, 5);
      const barbInst = new THREE.InstancedMesh(spikeGeo, steelMat, totalBarbs);

      let bIdx = 0;
      const uList = [0.35, 0.65, 0.94];
      for (const u of uList) {
        const sy = postTopY + u * armLen * Math.cos(theta);
        const sz = u * armLen * Math.sin(theta);

        const s1 = new THREE.Mesh(strandGeo, galvWireMat);
        s1.position.set(0, sy, sz);
        toppingGroup.add(s1);
        const s2 = new THREE.Mesh(strandGeo, galvWireMat);
        s2.position.set(0, sy + 0.0028, sz + 0.0018);
        toppingGroup.add(s2);

        for (let k = 0; k < clustersPerStrand; k++) {
          const bx = startX + 0.05 + k * barbSpacing;
          dummy.position.set(bx, sy, sz);
          dummy.rotation.set(Math.PI / 4, 0.3, Math.PI / 5);
          dummy.updateMatrix();
          barbInst.setMatrixAt(bIdx++, dummy.matrix);

          dummy.position.set(bx + 0.004, sy, sz);
          dummy.rotation.set(-Math.PI / 4, -0.3, -Math.PI / 5);
          dummy.updateMatrix();
          barbInst.setMatrixAt(bIdx++, dummy.matrix);
        }
      }
      barbInst.instanceMatrix.needsUpdate = true;
      toppingGroup.add(barbInst);
    } else if (config.topping === 'y-concertina') {
      const armLen = 0.48;
      const theta = Math.PI / 4.2;
      const strandGeo = new THREE.CylinderGeometry(0.0022, 0.0022, totalW + 0.06, 6);
      strandGeo.rotateZ(Math.PI / 2);
      for (const dir of [1, -1]) {
        const strand = new THREE.Mesh(strandGeo, galvWireMat);
        strand.position.set(
          0,
          postTopY + 0.9 * armLen * Math.cos(theta),
          dir * 0.9 * armLen * Math.sin(theta)
        );
        toppingGroup.add(strand);
      }

      const coilR = 0.21;
      const turns = bays * 11;
      const pts: THREE.Vector3[] = [];
      const samples = turns * 20;
      for (let k = 0; k <= samples; k++) {
        const u = k / samples;
        const angle = u * turns * Math.PI * 2;
        const x = startX + u * totalW;
        const y = postTopY + 0.26 + Math.sin(angle) * coilR;
        const z = Math.cos(angle) * coilR;
        pts.push(new THREE.Vector3(x, y, z));
      }
      const curve = new THREE.CatmullRomCurve3(pts);
      const coilGeo = new THREE.TubeGeometry(curve, samples, 0.0032, 5, false);
      const coilMesh = new THREE.Mesh(coilGeo, galvWireMat);
      coilMesh.castShadow = true;
      toppingGroup.add(coilMesh);

      const bladeGeo = createBto22BladeGeometry();
      const totalBlades = turns * 24;
      const bladeInst = new THREE.InstancedMesh(bladeGeo, steelMat, totalBlades);
      const upVec = new THREE.Vector3(0, 1, 0);
      const quat = new THREE.Quaternion();
      const mat4 = new THREE.Matrix4();
      const scaleOne = new THREE.Vector3(1, 1, 1);

      for (let b = 0; b < totalBlades; b++) {
        const u = b / totalBlades;
        const pos = curve.getPointAt(u);
        const tangent = curve.getTangentAt(u).normalize();
        const radial = new THREE.Vector3(0, pos.y - (postTopY + 0.26), pos.z).normalize();
        const binormal = new THREE.Vector3().crossVectors(tangent, radial).normalize();
        const rotMat = new THREE.Matrix4().makeBasis(tangent, radial.lengthSq() > 0.01 ? radial : upVec, binormal);
        quat.setFromRotationMatrix(rotMat);
        mat4.compose(pos, quat, scaleOne);
        bladeInst.setMatrixAt(b, mat4);
      }
      bladeInst.instanceMatrix.needsUpdate = true;
      toppingGroup.add(bladeInst);
    }

    applyExplodeFactor(explodeCurrent);
  }

  function setCameraPreset(preset: 'iso' | 'front' | 'closeup' | 'base' | 'exploded' | 'top') {
    const midY = config.heightM * 0.52;
    const span = config.bays * 2.54;
    if (preset === 'iso') {
      camera.position.set(span * 0.72, midY + 1.1, span * 0.88);
      controls.target.set(0, midY, 0);
    } else if (preset === 'front') {
      camera.position.set(0, midY, Math.max(4.2, span * 1.15));
      controls.target.set(0, midY, 0);
    } else if (preset === 'closeup') {
      camera.position.set(0.16, Math.min(1.4, config.heightM * 0.6), 0.58);
      controls.target.set(0, Math.min(1.38, config.heightM * 0.58), 0);
    } else if (preset === 'base') {
      const targetX = config.bays === 2 ? 0 : -span / 2;
      camera.position.set(targetX + 0.68, 0.42, 0.76);
      controls.target.set(targetX, config.foundation === 'embedded' ? -0.15 : 0.08, 0);
    } else if (preset === 'exploded') {
      const targetX = config.bays === 2 ? 0 : -span / 2;
      camera.position.set(targetX + 1.35, midY + 0.35, 1.35);
      controls.target.set(targetX, midY, 0.18);
    } else if (preset === 'top') {
      camera.position.set(0, Math.max(5.5, span * 1.2), 0.01);
      controls.target.set(0, 0, 0);
    }
    controls.update();
  }

  function setExplode(value: number) {
    explodeTarget = Math.max(0, Math.min(1, value));
  }

  function updateConfig(partial: Partial<Fence3DConfig>) {
    config = { ...config, ...partial };
    buildFence();
  }

  function exportSnapshot(): string {
    renderer.render(scene, camera);
    return renderer.domElement.toDataURL('image/png');
  }

  const onResize = () => {
    const w = canvasWrap.clientWidth || 800;
    const h = canvasWrap.clientHeight || 540;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  };
  window.addEventListener('resize', onResize);

  buildFence();
  setCameraPreset('iso');

  let rafId = 0;
  function updateMeshLod() {
    // Always show real 3D cylindrical wires for maximum crispness
    for (const g of mesh3DGroups) g.visible = true;
    for (const g of meshLodGroups) g.visible = false;
  }

  function animate() {
    rafId = requestAnimationFrame(animate);
    if (Math.abs(explodeTarget - explodeCurrent) > 0.001) {
      explodeCurrent += (explodeTarget - explodeCurrent) * 0.12;
      if (Math.abs(explodeTarget - explodeCurrent) <= 0.001) explodeCurrent = explodeTarget;
      applyExplodeFactor(explodeCurrent);
    }
    controls.update();
    updateMeshLod();
    renderer.render(scene, camera);
  }
  animate();

  return {
    updateConfig,
    setCameraPreset,
    setExplode,
    exportSnapshot,
    destroy: () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
    },
  };
}
