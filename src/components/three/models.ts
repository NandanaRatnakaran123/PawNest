import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { type Kit, makePet, type PetColors, type Vec3 } from "./kit";
import type { ModelName } from "@/types";

type Builder = (kit: Kit, group: THREE.Group) => void;

const torus = (radius: number, tube: number, arc = Math.PI * 2) =>
  new THREE.TorusGeometry(radius, tube, 20, 64, arc);
const cylinder = (top: number, bottom: number, height: number, segments = 32) =>
  new THREE.CylinderGeometry(top, bottom, height, segments);
const box = (width: number, height: number, depth: number, radius = 0.08) =>
  new RoundedBoxGeometry(width, height, depth, 4, radius);
const tube = (points: Vec3[], radius: number) =>
  new THREE.TubeGeometry(
    new THREE.CatmullRomCurve3(points.map((point) => new THREE.Vector3(...point))),
    48,
    radius,
    12,
  );

const head =
  (kind: "dog" | "cat", colors: PetColors): Builder =>
  (kit, group) => {
    const { head } = makePet(kit, kind, colors);
    head.position.set(0, 0, 0);
    group.add(head);
  };

const bowl =
  (color: number, filling: "kibble" | "water"): Builder =>
  ({ mesh, blob }, group) => {
    const profile = [
      [0, -0.35], [0.95, -0.35], [1, -0.28], [0.8, 0.28], [0.7, 0.3], [0.62, 0.05], [0, 0],
    ].map(([x, y]) => new THREE.Vector2(x, y));
    mesh(group, new THREE.LatheGeometry(profile, 48), color);
    if (filling === "water") {
      mesh(group, cylinder(0.64, 0.62, 0.12), 0x7cc8e8, [0, 0.07, 0]);
    } else {
      for (let i = 0; i < 28; i++) {
        const angle = i * 2.4;
        const radius = 0.55 * Math.sqrt(i / 28);
        blob(group, i % 2 ? 0x9a5a2c : 0xb9763c, [Math.cos(angle) * radius, 0.34 - radius * 0.35, Math.sin(angle) * radius], [0.15, 0.11, 0.15]);
      }
    }
    group.rotation.x = 0.25;
  };

const bone: Builder = ({ mesh, blob }, group) => {
  mesh(group, cylinder(0.2, 0.2, 1.4), 0xfff1da).rotation.z = Math.PI / 2;
  for (const x of [-0.75, 0.75]) {
    for (const y of [-0.22, 0.22]) blob(group, 0xfff1da, [x, y, 0], [0.3, 0.3, 0.3]);
  }
  group.rotation.z = 0.5;
};

const builders: Record<ModelName, Builder> = {
  scissors: ({ mesh, blob }, group) => {
    for (const side of [-1, 1]) {
      const half = new THREE.Group();
      half.rotation.z = side * 0.35;
      half.position.z = side * 0.06;
      mesh(half, new THREE.ConeGeometry(0.17, 1.3, 24), 0xc9d1dc, [0, 0.65, 0], [1, 1, 0.4]);
      mesh(half, cylinder(0.09, 0.09, 0.5), 0xc9d1dc, [0, -0.2, 0]);
      mesh(half, torus(0.3, 0.12), side < 0 ? 0xe5533d : 0xd9722f, [0, -0.7, 0]);
      group.add(half);
    }
    blob(group, 0x6b7280, [0, 0, 0.14], [0.1, 0.1, 0.08]);
  },

  house: ({ mesh, blob }, group) => {
    mesh(group, box(1.5, 1.1, 1.2), 0xffe3c7);
    mesh(group, new THREE.ConeGeometry(1.25, 0.85, 4), 0xc4561b, [0, 0.95, 0]).rotation.y = Math.PI / 4;
    mesh(group, box(0.22, 0.55, 0.22, 0.04), 0x8c390c, [0.5, 1.05, 0]);
    mesh(group, box(0.46, 0.6, 0.08), 0x2f8f83, [-0.28, -0.25, 0.6]);
    blob(group, 0xf6c445, [-0.14, -0.26, 0.67], [0.045, 0.045, 0.045]);
    mesh(group, box(0.38, 0.38, 0.08), 0x7cc8e8, [0.38, 0.05, 0.6]);
  },

  ball: ({ mesh, blob }, group) => {
    blob(group, 0xcfe84a, [0, 0, 0], [1, 1, 1]);
    for (const tilt of [-1, 1]) {
      const seam = mesh(group, torus(0.8, 0.045), 0xffffff, [0, tilt * 0.6, 0]);
      seam.rotation.x = Math.PI / 2 + tilt * 0.22;
    }
  },

  leash: ({ mesh, blob }, group) => {
    mesh(group, torus(0.42, 0.13), 0xc4561b, [-0.55, 0.65, 0]);
    mesh(group, tube([[-0.35, 0.28, 0], [0.1, -0.2, 0.35], [0.1, -0.75, 0], [0.65, -0.8, -0.2], [0.8, -0.1, 0]], 0.11), 0x2f8f83);
    mesh(group, torus(0.18, 0.07), 0xf6c445, [0.8, 0.1, 0]);
    blob(group, 0xf6c445, [0.8, 0.36, 0], [0.11, 0.16, 0.11]);
  },

  stethoscope: ({ mesh, blob }, group) => {
    mesh(group, tube([[-0.6, 0.9, 0], [-0.55, 0.15, 0.1], [0, -0.25, 0.15], [0.55, 0.15, 0.1], [0.6, 0.9, 0]], 0.09), 0x2f8f83);
    mesh(group, tube([[0, -0.25, 0.15], [0.05, -0.8, 0.1], [0.5, -0.95, 0], [0.85, -0.6, 0]], 0.09), 0x2f8f83);
    for (const x of [-0.6, 0.6]) blob(group, 0x2b211b, [x, 0.98, 0], [0.13, 0.13, 0.13]);
    mesh(group, cylinder(0.36, 0.36, 0.2), 0xc9d1dc, [0.85, -0.38, 0]).rotation.x = Math.PI / 2;
    mesh(group, cylinder(0.23, 0.23, 0.24), 0xe5533d, [0.85, -0.38, 0]).rotation.x = Math.PI / 2;
  },

  foodBowl: bowl(0xc4561b, "kibble"),
  waterBowl: bowl(0x2f8f83, "water"),
  bone,

  teddy: ({ blob }, group) => {
    const fur = 0xc98a4b;
    blob(group, fur, [0, -0.45, 0], [0.55, 0.6, 0.45]);
    blob(group, 0xffe3c7, [0, -0.45, 0.28], [0.32, 0.38, 0.22]);
    blob(group, fur, [0, 0.4, 0], [0.52, 0.48, 0.45]);
    blob(group, 0xffe3c7, [0, 0.28, 0.4], [0.22, 0.17, 0.15]);
    blob(group, 0x2b211b, [0, 0.34, 0.55], [0.07, 0.05, 0.04]);
    for (const side of [-1, 1]) {
      blob(group, fur, [side * 0.42, 0.8, 0], [0.2, 0.2, 0.12]);
      blob(group, 0x2b211b, [side * 0.18, 0.5, 0.41], [0.06, 0.07, 0.04]);
      blob(group, fur, [side * 0.58, -0.3, 0.08], [0.2, 0.32, 0.2]);
      blob(group, fur, [side * 0.35, -0.95, 0.2], [0.25, 0.22, 0.32]);
    }
  },

  bed: ({ mesh, blob }, group) => {
    mesh(group, torus(0.85, 0.3), 0x2f8f83).rotation.x = Math.PI / 2;
    blob(group, 0xffe3c7, [0, -0.08, 0], [0.8, 0.2, 0.8]);
    blob(group, 0xf4a09a, [0.15, 0.14, -0.15], [0.35, 0.13, 0.25]);
    group.rotation.x = 0.4;
  },

  collar: ({ mesh, blob }, group) => {
    const band = mesh(group, torus(0.85, 0.16), 0xe5533d, [0, 0.2, 0]);
    band.rotation.x = -1.15;
    mesh(group, torus(0.12, 0.04), 0xf6c445, [0, -0.2, 0.8]);
    mesh(group, cylinder(0.3, 0.3, 0.12), 0xf6c445, [0, -0.55, 0.85]).rotation.x = Math.PI / 2;
    blob(group, 0x8c390c, [0, -0.55, 0.93], [0.09, 0.09, 0.03]);
  },

  bottle: ({ mesh, blob }, group) => {
    mesh(group, box(0.95, 1.4, 0.6, 0.28), 0x4ab0c9, [0, -0.2, 0]);
    mesh(group, box(0.75, 0.6, 0.64, 0.05), 0xffffff, [0, -0.3, 0]);
    blob(group, 0xc4561b, [0, -0.3, 0.33], [0.16, 0.13, 0.03]);
    mesh(group, cylinder(0.17, 0.2, 0.28), 0xffffff, [0, 0.62, 0]);
    mesh(group, cylinder(0.06, 0.06, 0.25), 0x2b211b, [0, 0.86, 0]);
    mesh(group, box(0.5, 0.15, 0.22, 0.06), 0x2b211b, [0.12, 1.03, 0]);
  },

  puppy: head("dog", { fur: 0xf2bd7a, light: 0xfff1de, ear: 0xc9803f }),
  kitten: head("cat", { fur: 0xf0a35e, light: 0xfff1de, ear: 0xd9822f }),
  dog: head("dog", { fur: 0xa86a3d, light: 0xf6dfc2, ear: 0x6f4122 }),
  cat: head("cat", { fur: 0x8f93a6, light: 0xf4f2f7, ear: 0x767a8f }),
};

/** Builds a model, centred and scaled to fit the same frame as every other one. */
export function buildModel(kit: Kit, name: ModelName) {
  const model = new THREE.Group();
  builders[name](kit, model);

  const bounds = new THREE.Box3().setFromObject(model);
  const size = bounds.getSize(new THREE.Vector3());
  // The second limit stops round models (like the ball) from looking oversized.
  const scale = Math.min(1.85 / Math.max(size.x, size.y, size.z), 2.7 / size.length());
  model.scale.setScalar(scale);
  model.position.copy(bounds.getCenter(new THREE.Vector3()).multiplyScalar(-scale));

  const frame = new THREE.Group();
  frame.add(model);
  return frame;
}
