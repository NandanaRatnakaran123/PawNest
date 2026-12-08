import * as THREE from "three";
import { calico, coats, dalmatian, gingerStripes, husky, pug, siamese } from "./breeds";
import { type Kit, makePet, type PetColors, type Vec3 } from "./kit";
import type { SceneName } from "@/types";

type Update = (time: number) => void;
type Scene = {
  /** Half the width, in scene units, that the camera must show. */
  halfWidth: number;
  /** Height the camera looks at. */
  centre: number;
  build: (kit: Kit, root: THREE.Group) => Update;
};

/** A sitting pet standing on `y`, with a ready-made idle animation. */
function sitter(
  kit: Kit,
  parent: THREE.Object3D,
  kind: "dog" | "cat",
  coat: PetColors,
  [x, y, z]: Vec3,
  scale: number,
  phase = 0,
) {
  const pet = makePet(kit, kind, coat);
  pet.pet.scale.setScalar(scale);
  pet.pet.position.set(x, y + 1.12 * scale, z);
  parent.add(pet.pet);

  const idle = (time: number) => {
    pet.pet.scale.y = scale * (1 + Math.sin(time * 2.2 + phase) * 0.012); // breathing
    pet.head.rotation.z = Math.sin(time * 0.9 + phase) * 0.12;
    const blinking = (time + 1 + phase) % 3.4 < 0.14;
    for (const eye of pet.eyes) eye.scale.y = blinking ? 0.015 : 0.11;
    for (const { object, rest } of pet.ears) object.rotation.z = rest + Math.sin(time * 2.4 + phase) * 0.06;
    pet.tail.rotation.z = Math.sin(time * (kind === "dog" ? 8 : 2) + phase) * (kind === "dog" ? 0.3 : 0.25);
  };

  return { ...pet, idle };
}

/** A round floor that the scene stands on. */
function floor(kit: Kit, root: THREE.Group, color: number, radius = 2) {
  kit.mesh(root, new THREE.CylinderGeometry(radius, radius, 0.1, 64), color, [0, -0.05, 0]);
}

export const scenes: Record<SceneName, Scene> = {
  puppy: {
    halfWidth: 1.6,
    centre: 1.05,
    build(kit, root) {
      floor(kit, root, 0xd9b98f, 1.7);
      const puppy = sitter(kit, root, "dog", coats.spotted, [-0.25, 0, 0], 0.85);
      dalmatian(kit, puppy);
      const ball = kit.blob(root, 0xe5533d, [0.95, 0.25, 0.6], [0.25, 0.25, 0.25]);
      return (time) => {
        puppy.idle(time);
        ball.position.y = 0.25 + Math.abs(Math.sin(time * 3)) * 0.8;
        puppy.head.rotation.y = 0.45;
        puppy.head.rotation.x = 0.2 - Math.abs(Math.sin(time * 3)) * 0.4; // follows the bounce
      };
    },
  },

  kitten: {
    halfWidth: 1.6,
    centre: 1.05,
    build(kit, root) {
      floor(kit, root, 0xf1d3d8, 1.7);
      const kitten = sitter(kit, root, "cat", coats.white, [-0.25, 0, 0], 0.82);
      calico(kit, kitten);
      // Pink bow at the collar.
      const wing = new THREE.ConeGeometry(0.17, 0.34, 20);
      for (const side of [-1, 1]) {
        kit.mesh(kitten.pet, wing, 0xf28bb0, [0.2 + side * 0.18, 0.02, 0.55], [1, 1, 0.5]).rotation.z = (side * Math.PI) / 2;
      }
      kit.blob(kitten.pet, 0xd9608c, [0.2, 0.02, 0.58], [0.09, 0.09, 0.07]);

      const yarn = new THREE.Group();
      kit.blob(yarn, 0x4ab0c9, [0, 0, 0], [0.3, 0.3, 0.3]);
      for (const tilt of [0, 1, 2]) {
        kit.mesh(yarn, new THREE.TorusGeometry(0.3, 0.02, 8, 40), 0x2f8fa8).rotation.set(tilt, tilt * 0.7, 0);
      }
      root.add(yarn);

      return (time) => {
        kitten.idle(time);
        const roll = Math.sin(time * 1.8);
        yarn.position.set(0.65 + roll * 0.45, 0.3, 0.8);
        yarn.rotation.z = -roll * 1.6;
        kitten.head.rotation.y = 0.35 + roll * 0.25;
        kitten.head.rotation.x = 0.2;
      };
    },
  },

  "adult-dog": {
    halfWidth: 1.8,
    centre: 1.18,
    build(kit, root) {
      floor(kit, root, 0x86bd68, 1.8);
      const dog = sitter(kit, root, "dog", coats.husky, [0, 0, 0], 0.9);
      husky(kit, dog);
      const petals = [0xffffff, 0xf4a09a, 0xf6c445, 0xb69be0];
      for (let i = 0; i < 18; i++) {
        const angle = i * 2.4;
        const radius = 1 + (i % 3) * 0.3;
        kit.blob(root, petals[i % 4], [Math.cos(angle) * radius, 0.12, Math.sin(angle) * radius * 0.8], [0.1, 0.08, 0.1]);
      }
      const butterfly = new THREE.Group();
      const wings = [-1, 1].map((side) => {
        const wing = new THREE.Group();
        kit.blob(wing, 0xe9822f, [side * 0.14, 0, 0], [0.15, 0.2, 0.025]);
        butterfly.add(wing);
        return { wing, side };
      });
      root.add(butterfly);

      return (time) => {
        dog.idle(time);
        butterfly.position.set(Math.sin(time * 0.9) * 1.2, 1.8 + Math.sin(time * 2.3) * 0.2, 0.7);
        for (const { wing, side } of wings) wing.rotation.y = side * (0.3 + Math.abs(Math.sin(time * 12)) * 1);
        dog.head.rotation.y = Math.sin(time * 0.9) * 0.45;
      };
    },
  },

  "adult-cat": {
    halfWidth: 1.9,
    centre: 1.28,
    build(kit, root) {
      kit.blob(root, 0xa6566b, [0, 0.12, 0], [1.4, 0.24, 1.1]);
      const cat = sitter(kit, root, "cat", coats.siamese, [0, 0.3, 0], 0.88);
      siamese(kit, cat);
      return (time) => {
        cat.idle(time);
        cat.head.rotation.y = Math.sin(time * 0.55) * 0.5;
        cat.tail.rotation.z = Math.sin(time * 1.6) * 0.45;
      };
    },
  },

  "senior-pet": {
    halfWidth: 1.9,
    centre: 1.05,
    build(kit, root) {
      floor(kit, root, 0xe2c9a4, 2);
      const dog = sitter(kit, root, "dog", coats.fawn, [-0.65, 0, 0], 0.82);
      pug(kit, dog);
      const cat = sitter(kit, root, "cat", coats.ginger, [0.65, 0, 0.35], 0.66, 1.8);
      gingerStripes(kit, cat);
      const hearts = [0, 1, 2].map(() => kit.blob(root, 0xf4a09a, [0, 0, 0], [0.1, 0.1, 0.06]));

      return (time) => {
        dog.idle(time * 0.6); // slower, calmer movements
        cat.idle(time * 0.6);
        dog.head.rotation.z = -0.14 + Math.sin(time * 0.7) * 0.05;
        cat.head.rotation.z = 0.28 + Math.sin(time * 0.7) * 0.05; // leaning on the dog
        hearts.forEach((heart, index) => {
          const life = (time * 0.25 + index / 3) % 1;
          heart.position.set(0.1 + Math.sin(life * 5) * 0.2, 1.6 + life * 0.9, 0.3);
          heart.scale.setScalar(Math.sin(life * Math.PI) * 0.12);
        });
      };
    },
  },
};
