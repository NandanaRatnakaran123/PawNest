import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export type Vec3 = [number, number, number];

/** Small helpers shared by every 3D model. Materials are reused per kit. */
export function createKit() {
  const materials = new Map<number, THREE.MeshStandardMaterial>();
  const sphere = new THREE.SphereGeometry(1, 40, 32);

  const material = (color: number) => {
    let found = materials.get(color);
    if (!found) {
      found = new THREE.MeshStandardMaterial({ color, roughness: 0.5 });
      materials.set(color, found);
    }
    return found;
  };

  function mesh(
    parent: THREE.Object3D,
    geometry: THREE.BufferGeometry,
    color: number,
    position: Vec3 = [0, 0, 0],
    scale: Vec3 = [1, 1, 1],
  ) {
    const part = new THREE.Mesh(geometry, material(color));
    part.position.set(...position);
    part.scale.set(...scale);
    part.castShadow = true;
    part.receiveShadow = true;
    parent.add(part);
    return part;
  }

  const blob = (parent: THREE.Object3D, color: number, position: Vec3, scale: Vec3) =>
    mesh(parent, sphere, color, position, scale);

  return { mesh, blob };
}

export type Kit = ReturnType<typeof createKit>;

/** Soft studio reflections and a key light, so surfaces read as solid. */
export function lightScene(renderer: THREE.WebGLRenderer, scene: THREE.Scene) {
  const generator = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = generator.fromScene(room, 0.04);
  scene.environment = environment.texture;
  scene.environmentIntensity = 0.55;
  room.dispose();
  generator.dispose();

  scene.add(new THREE.HemisphereLight(0xfff4e8, 0xc98a5e, 0.9));
  const sun = new THREE.DirectionalLight(0xffffff, 2);
  sun.position.set(4, 7, 5);
  scene.add(sun);

  return { sun, dispose: () => environment.dispose() };
}

export type PetColors = { fur: number; light: number; ear: number };

export function makePet(kit: Kit, kind: "dog" | "cat", colors: PetColors) {
  const { mesh, blob } = kit;
  const pet = new THREE.Group();

  blob(pet, colors.fur, [0, -0.45, 0], [0.68, 0.74, 0.6]);
  blob(pet, colors.light, [0, -0.45, 0.34], [0.42, 0.52, 0.32]);
  for (const side of [-1, 1]) {
    blob(pet, colors.light, [side * 0.3, -0.98, 0.52], [0.2, 0.16, 0.28]);
    blob(pet, colors.fur, [side * 0.52, -0.8, 0.05], [0.3, 0.36, 0.42]);
  }

  const head = new THREE.Group();
  head.position.y = 0.52;
  pet.add(head);
  blob(head, colors.fur, [0, 0, 0], [0.68, 0.62, 0.58]);

  const eyes: THREE.Mesh[] = [];
  for (const side of [-1, 1]) {
    const eye = blob(head, 0x2b211b, [side * 0.25, 0.08, 0.53], [0.09, 0.11, 0.06]);
    blob(eye, 0xffffff, [0.3, 0.35, 0.85], [0.28, 0.25, 0.3]);
    eyes.push(eye);
    blob(head, 0xf4a09a, [side * 0.43, -0.12, 0.43], [0.1, 0.06, 0.04]);
  }

  const ears: { object: THREE.Group; rest: number; side: number }[] = [];
  for (const side of [-1, 1]) {
    const ear = new THREE.Group();
    head.add(ear);
    let rest: number;
    if (kind === "dog") {
      ear.position.set(side * 0.56, 0.36, 0);
      blob(ear, colors.ear, [side * 0.1, -0.3, 0.04], [0.2, 0.44, 0.14]);
      rest = side * 0.25;
    } else {
      ear.position.set(side * 0.4, 0.44, 0);
      mesh(ear, new THREE.ConeGeometry(0.24, 0.46, 24), colors.ear, [0, 0.12, 0]);
      mesh(ear, new THREE.ConeGeometry(0.13, 0.28, 24), 0xf4a09a, [0, 0.08, 0.13]);
      rest = -side * 0.35;
    }
    ear.rotation.z = rest;
    ears.push({ object: ear, rest, side });
  }

  const muzzleZ = kind === "dog" ? 0.55 : 0.52;
  for (const side of [-1, 1]) {
    blob(head, colors.light, [side * 0.11, -0.17, muzzleZ], [0.17, 0.13, 0.14]);
  }
  blob(head, kind === "dog" ? 0x2b211b : 0xd9606a, [0, -0.07, muzzleZ + 0.15], [0.09, 0.065, 0.06]);

  if (kind === "dog") {
    blob(head, 0xf27a86, [0, -0.31, muzzleZ + 0.05], [0.09, 0.13, 0.05]);
  } else {
    const whisker = new THREE.CylinderGeometry(0.008, 0.008, 0.45, 6);
    for (const side of [-1, 1]) {
      for (const tilt of [-0.15, 0.15]) {
        const hair = mesh(head, whisker, 0xffffff, [side * 0.45, -0.17 + tilt * 0.35, 0.55]);
        hair.rotation.z = Math.PI / 2 + side * tilt;
      }
    }
  }

  // Collar and tag.
  const collarColor = kind === "dog" ? 0x2f8f83 : 0xe5533d;
  const collar = mesh(pet, new THREE.TorusGeometry(0.42, 0.07, 16, 48), collarColor, [0, 0.06, 0.02]);
  collar.rotation.x = Math.PI / 2;
  blob(pet, 0xf6c445, [0, -0.07, 0.5], [0.1, 0.1, 0.05]);

  const tail = new THREE.Group();
  tail.position.set(0, -0.65, -0.5);
  pet.add(tail);
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0.45, 0.1, -0.2),
    new THREE.Vector3(0.75, 0.55, -0.15),
    new THREE.Vector3(0.65, kind === "dog" ? 0.9 : 1.2, 0),
  ]);
  mesh(tail, new THREE.TubeGeometry(curve, 32, 0.12, 12), colors.fur);
  blob(tail, colors.light, curve.getPoint(1).toArray(), [0.13, 0.13, 0.13]);

  return { pet, head, eyes, ears, tail };
}
