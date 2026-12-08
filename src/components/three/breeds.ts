import * as THREE from "three";
import type { Kit, makePet, Vec3 } from "./kit";

/** Markings and ear shapes that turn the basic dog and cat into different breeds. */
type Pet = ReturnType<typeof makePet>;

export const coats = {
  spotted: { fur: 0xf7f4ef, light: 0xffffff, ear: 0x2b2420 },
  white: { fur: 0xf7f5f2, light: 0xffffff, ear: 0xe9e4e0 },
  husky: { fur: 0x6f7788, light: 0xffffff, ear: 0x4d5464 },
  siamese: { fur: 0xf0dfc2, light: 0xfbf0dc, ear: 0x5a3d2e },
  fawn: { fur: 0xdcb47c, light: 0xf2dcb4, ear: 0x3f2f27 },
  ginger: { fur: 0xe8943f, light: 0xfbe5c4, ear: 0xc96f24 },
};

// Centre and size of the two shapes in `makePet` that markings are painted on.
const HEAD = { centre: [0, 0, 0] as Vec3, radii: [0.68, 0.62, 0.58] as Vec3 };
const BODY = { centre: [0, -0.45, 0] as Vec3, radii: [0.68, 0.74, 0.6] as Vec3 };

/** A round marking that follows the curve of the head or body, facing `towards`. */
function patch(kit: Kit, parent: THREE.Object3D, on: typeof HEAD, color: number, towards: Vec3, size: number) {
  const cap = new THREE.SphereGeometry(1, 32, 12, 0, Math.PI * 2, 0, size);
  const direction = new THREE.Vector3(...towards).normalize();
  cap.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction));
  kit.mesh(parent, cap, color, on.centre, on.radii.map((r) => r * 1.015) as Vec3);
}

/** Coloured irises with a dark pupil. */
function iris(kit: Kit, pet: Pet, color: number) {
  for (const eye of pet.eyes) {
    eye.material = new THREE.MeshStandardMaterial({ color, roughness: 0.25 });
    kit.blob(eye, 0x1a1210, [0, 0, 0.7], [0.4, 0.65, 0.45]);
  }
}

/** Colours the nose-and-mouth area. */
function muzzle(kit: Kit, pet: Pet, color: number, z: number) {
  for (const side of [-1, 1]) kit.blob(pet.head, color, [side * 0.11, -0.17, z], [0.18, 0.14, 0.15]);
}

export function dalmatian(kit: Kit, pet: Pet) {
  const spot = 0x2b2420;
  patch(kit, pet.head, HEAD, spot, [0.4, 0.15, 0.85], 0.4); // eye patch
  for (const [towards, size] of [[[-0.5, 0.7, 0.5], 0.17], [[0.05, 0.9, 0.45], 0.11], [[-0.9, -0.2, 0.4], 0.14]] as const) {
    patch(kit, pet.head, HEAD, spot, [...towards], size);
  }
  for (const [towards, size] of [
    [[-0.75, 0.3, 0.6], 0.2], [[0.8, 0, 0.6], 0.17], [[0.55, 0.45, 0.7], 0.12], [[-0.9, -0.3, 0.35], 0.14], [[0.95, 0.35, 0.1], 0.2],
  ] as const) {
    patch(kit, pet.pet, BODY, spot, [...towards], size);
  }
}

export function calico(kit: Kit, pet: Pet) {
  const orange = 0xe08a3c;
  const black = 0x3a302c;
  patch(kit, pet.head, HEAD, orange, [-0.65, 0.65, 0.45], 0.72);
  patch(kit, pet.head, HEAD, black, [0.7, 0.6, 0.35], 0.6);
  patch(kit, pet.pet, BODY, orange, [0.85, 0.2, 0.45], 0.55);
  patch(kit, pet.pet, BODY, black, [-0.9, -0.15, 0.4], 0.45);
  pet.ears.forEach(({ object }, index) => {
    (object.children[0] as THREE.Mesh).material = new THREE.MeshStandardMaterial({ color: index ? black : orange });
  });
  (pet.tail.children[0] as THREE.Mesh).material = new THREE.MeshStandardMaterial({ color: orange });
}

export function husky(kit: Kit, pet: Pet) {
  const white = 0xffffff;
  patch(kit, pet.head, HEAD, white, [0, -0.45, 0.9], 0.72);
  patch(kit, pet.head, HEAD, white, [0, 0.35, 0.93], 0.17); // blaze
  for (const side of [-1, 1]) patch(kit, pet.head, HEAD, white, [side * 0.36, 0.45, 0.82], 0.13); // brows
  iris(kit, pet, 0x58b7ea);

  // Upright pointed ears instead of floppy ones.
  for (const ear of pet.ears) {
    const { object, side } = ear;
    object.clear();
    object.position.set(side * 0.4, 0.44, 0);
    kit.mesh(object, new THREE.ConeGeometry(0.23, 0.5, 24), 0x4d5464, [0, 0.14, 0]);
    kit.mesh(object, new THREE.ConeGeometry(0.12, 0.3, 24), 0xf6e3dc, [0, 0.09, 0.13]);
    ear.rest = -side * 0.3;
  }
}

export function siamese(kit: Kit, pet: Pet) {
  const points = 0x5a3d2e;
  patch(kit, pet.head, HEAD, 0x8a644c, [0, -0.15, 1], 0.62);
  patch(kit, pet.head, HEAD, points, [0, -0.28, 0.96], 0.4);
  muzzle(kit, pet, points, 0.53);
  for (const side of [-1, 1]) kit.blob(pet.pet, points, [side * 0.3, -0.98, 0.52], [0.21, 0.17, 0.29]);
  for (const part of pet.tail.children) (part as THREE.Mesh).material = new THREE.MeshStandardMaterial({ color: points });
  iris(kit, pet, 0x4f9fe0);
}

export function pug(kit: Kit, pet: Pet) {
  const mask = 0x57443a;
  patch(kit, pet.head, HEAD, mask, [0, -0.4, 0.92], 0.55);
  muzzle(kit, pet, mask, 0.56);
  kit.blob(pet.head, 0xb8926a, [0, 0.3, 0.52], [0.2, 0.025, 0.05]); // wrinkle

  // Small folded ears.
  for (const ear of pet.ears) {
    ear.object.clear();
    ear.object.position.set(ear.side * 0.52, 0.38, 0.08);
    kit.blob(ear.object, 0x3f2f27, [ear.side * 0.06, -0.1, 0.04], [0.17, 0.24, 0.09]);
    ear.rest = ear.side * 0.55;
  }
}

export function gingerStripes(kit: Kit, pet: Pet) {
  const stripe = 0xb5611f;
  for (const x of [-0.17, 0, 0.17]) {
    kit.blob(pet.head, stripe, [x, 0.42, 0.42], [0.035, 0.14, 0.05]).rotation.set(-0.75, 0, -x * 0.9);
  }
  for (const side of [-1, 1]) {
    for (const y of [0.05, -0.13]) kit.blob(pet.head, stripe, [side * 0.61, y, 0.22], [0.1, 0.028, 0.08]).rotation.y = side * 0.9;
  }
}
