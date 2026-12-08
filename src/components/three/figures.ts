import * as THREE from "three";
import { type Kit, makePet, type PetColors } from "./kit";

/** A puppy on four legs, facing right (+x), with its paws at y = 0. */
export function makeWalkingDog(kit: Kit, colors: PetColors) {
  const { mesh, blob } = kit;
  const dog = new THREE.Group();

  const body = new THREE.Group();
  dog.add(body);
  blob(body, colors.fur, [0, 0.62, 0], [0.6, 0.4, 0.38]);
  blob(body, colors.ear, [-0.18, 0.82, 0.05], [0.28, 0.2, 0.34]);

  const head = makePet(kit, "dog", colors).head;
  head.scale.setScalar(0.68);
  head.position.set(0.52, 1.07, 0.05);
  head.rotation.y = 0.75;
  body.add(head);
  const collar = mesh(body, new THREE.TorusGeometry(0.24, 0.05, 12, 40), 0xc4561b, [0.45, 0.78, 0.02]);
  collar.rotation.set(Math.PI / 2, 0.5, 0);

  const legShape = new THREE.CapsuleGeometry(0.1, 0.3, 6, 12);
  const legs = [
    [0.34, 0.22, 0], [0.34, -0.22, Math.PI], [-0.34, 0.22, Math.PI], [-0.34, -0.22, 0],
  ].map(([x, z, phase]) => {
    const leg = new THREE.Group();
    leg.position.set(x, 0.48, z);
    mesh(leg, legShape, colors.fur, [0, -0.22, 0]);
    blob(leg, colors.ear, [0.05, -0.42, 0], [0.14, 0.08, 0.12]);
    dog.add(leg);
    return { leg, phase };
  });

  const tail = new THREE.Group();
  tail.position.set(-0.55, 0.75, 0);
  body.add(tail);
  mesh(tail, new THREE.CapsuleGeometry(0.08, 0.35, 6, 12), colors.ear, [-0.1, 0.2, 0]).rotation.z = 0.5;

  function walk(time: number) {
    body.position.y = Math.abs(Math.sin(time * 7)) * 0.07;
    body.rotation.z = Math.sin(time * 7) * 0.025;
    for (const { leg, phase } of legs) leg.rotation.z = Math.sin(time * 7 + phase) * 0.55;
    head.rotation.z = Math.sin(time * 3.5) * 0.08;
    tail.rotation.z = Math.sin(time * 11) * 0.35;
  }

  return { dog, walk };
}
