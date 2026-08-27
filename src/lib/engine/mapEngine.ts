import * as THREE from 'three';

export interface MatchConfig {
  mode: string;
  mapWidth: number;
  lanes: number[];
  jungle: boolean;
  allyCount: number;
  enemyCount: number;
}

export function getMatchConfig(modeName: string): MatchConfig {
  if (modeName === 'brawl') {
    return { mode: 'brawl', mapWidth: 28, lanes: [0], jungle: true, allyCount: 2, enemyCount: 3 };
  } else if (modeName === '5v5') {
    return { mode: '5v5', mapWidth: 96, lanes: [-28, 0, 28], jungle: true, allyCount: 4, enemyCount: 5 };
  }
  return { mode: '1v1', mapWidth: 28, lanes: [0], jungle: false, allyCount: 0, enemyCount: 1 };
}

export function buildGround(cfg: MatchConfig, dynamicGroup: THREE.Group): THREE.Mesh {
  const LANE_LEN = 150;
  const gMat = new THREE.MeshStandardMaterial({ color: 0x090c15, roughness: 0.5, metalness: 0.6 });
  const gMesh = new THREE.Mesh(new THREE.PlaneGeometry(cfg.mapWidth + 32, LANE_LEN + 32), gMat);
  gMesh.rotation.x = -Math.PI / 2;
  gMesh.receiveShadow = true;
  dynamicGroup.add(gMesh);

  cfg.lanes.forEach(x => {
    const lane = new THREE.Mesh(new THREE.PlaneGeometry(8.5, LANE_LEN), new THREE.MeshStandardMaterial({ color: 0x1b132c, roughness: 0.8 }));
    lane.rotation.x = -Math.PI / 2;
    lane.position.set(x, 0.02, 0);
    dynamicGroup.add(lane);
  });

  return gMesh;
}

export function makeBase(colorHex: number): THREE.Group {
  const g = new THREE.Group();
  const emColor = colorHex === 0x3aa0e0 ? 0x00ffff : 0xff1744;

  const altarMat = new THREE.MeshStandardMaterial({ color: 0x121624, metalness: 0.9, roughness: 0.2 });
  const altar1 = new THREE.Mesh(new THREE.CylinderGeometry(5.8, 6.6, 1.0, 8), altarMat);
  altar1.position.y = 0.5; g.add(altar1);
  const altar2 = new THREE.Mesh(new THREE.CylinderGeometry(4.6, 5.2, 0.8, 8), altarMat);
  altar2.position.y = 1.4; g.add(altar2);

  const nexusMat = new THREE.MeshStandardMaterial({ color: emColor, emissive: emColor, emissiveIntensity: 1.3, metalness: 0.9, roughness: 0.1 });
  const nexusCore = new THREE.Mesh(new THREE.IcosahedronGeometry(2.2, 1), nexusMat);
  nexusCore.position.y = 5.2; g.add(nexusCore);

  const ringMat = new THREE.MeshStandardMaterial({ color: emColor, emissive: emColor, emissiveIntensity: 0.95 });
  const nRing1 = new THREE.Mesh(new THREE.TorusGeometry(3.5, 0.18, 8, 32), ringMat);
  nRing1.rotation.x = Math.PI / 2.5; nRing1.position.y = 5.2; g.add(nRing1);

  return g;
}

export function makeTower(colorHex: number): THREE.Group {
  const g = new THREE.Group();
  const emColor = colorHex === 0x3aa0e0 ? 0x00ffff : 0xff1744;

  const baseMat = new THREE.MeshStandardMaterial({ color: 0x121722, metalness: 0.9, roughness: 0.2 });
  const b1 = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.7, 0.8, 8), baseMat);
  b1.position.y = 0.4; g.add(b1);

  const shaftMat = new THREE.MeshStandardMaterial({ color: 0x1b202e, metalness: 0.85, roughness: 0.3 });
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.4, 6.8, 8), shaftMat);
  shaft.position.y = 4.8; g.add(shaft);

  const gemMat = new THREE.MeshStandardMaterial({ color: emColor, emissive: emColor, emissiveIntensity: 1.2, metalness: 0.9, roughness: 0.1 });
  const gem = new THREE.Mesh(new THREE.OctahedronGeometry(1.1), gemMat);
  gem.position.y = 9.2; g.add(gem);

  return g;
}
