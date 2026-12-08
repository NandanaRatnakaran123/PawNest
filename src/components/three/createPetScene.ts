import * as THREE from "three";
import { createKit, lightScene, makePet } from "./kit";

/**
 * Builds the hero scene: a puppy and a kitten resting in a nest, with toys circling
 * them. Everything is made from primitives, so there are no model files to load.
 * Returns a cleanup function.
 */
export function createPetScene(container: HTMLElement) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.domElement.style.display = "block";
  renderer.domElement.style.position = "absolute";
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);

  const lights = lightScene(renderer, scene);
  const { sun } = lights;
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5 });
  sun.shadow.radius = 4;

  const kit = createKit();
  const { mesh, blob } = kit;

  const world = new THREE.Group();
  scene.add(world);

  // Nest: stacked rings and a cushion.
  const ring = (radius: number, tube: number, color: number, y: number) => {
    const part = mesh(world, new THREE.TorusGeometry(radius, tube, 24, 80), color, [0, y, 0]);
    part.rotation.x = Math.PI / 2;
  };
  ring(2.05, 0.36, 0xb04a12, -1.05);
  ring(2.12, 0.2, 0xd9722f, -0.7);
  blob(world, 0xffe3c7, [0, -1.15, 0], [2, 0.32, 2]);

  const shadowFloor = new THREE.Mesh(
    new THREE.CircleGeometry(3.4, 48),
    new THREE.ShadowMaterial({ opacity: 0.12 }),
  );
  shadowFloor.rotation.x = -Math.PI / 2;
  shadowFloor.position.y = -1.45;
  shadowFloor.receiveShadow = true;
  world.add(shadowFloor);

  const dog = makePet(kit, "dog", { fur: 0xe8a05a, light: 0xfff1de, ear: 0x9a5a2c });
  dog.pet.position.set(-0.72, 0, 0.1);
  dog.pet.rotation.y = 0.22;
  const cat = makePet(kit, "cat", { fur: 0x8f93a6, light: 0xf4f2f7, ear: 0x767a8f });
  cat.pet.position.set(0.85, -0.06, 0);
  cat.pet.scale.setScalar(0.88);
  cat.pet.rotation.y = -0.25;
  world.add(dog.pet, cat.pet);
  const pets = [
    { ...dog, baseY: 0, wagSpeed: 9, wagSize: 0.3 },
    { ...cat, baseY: -0.06, wagSpeed: 2.2, wagSize: 0.18 },
  ];

  // Floating toys and treats.
  // They pass high above or low in front, so they never cover the faces.
  const floaters: { object: THREE.Group; angle: number; height: number; radius: number }[] = [];
  const addFloater = (angle: number, height: number, scale = 1, radius = 2.75) => {
    const object = new THREE.Group();
    object.scale.setScalar(scale);
    world.add(object);
    floaters.push({ object, angle, height, radius });
    return object;
  };

  const ball = addFloater(0, 1.6);
  blob(ball, 0xcfe84a, [0, 0, 0], [0.34, 0.34, 0.34]);
  const seam = mesh(ball, new THREE.TorusGeometry(0.345, 0.025, 8, 48), 0xffffff, [0, 0, 0]);
  seam.rotation.x = 1.1;

  const bone = addFloater(1.05, -0.65, 0.9, 2.95);
  const shaft = mesh(bone, new THREE.CylinderGeometry(0.1, 0.1, 0.95, 20), 0xfff6e9, [0, 0, 0]);
  shaft.rotation.z = Math.PI / 2;
  for (const x of [-0.5, 0.5]) {
    for (const y of [-0.11, 0.11]) blob(bone, 0xfff6e9, [x, y, 0], [0.15, 0.15, 0.15]);
  }

  const heartShape = new THREE.Shape();
  heartShape.moveTo(0, -0.35);
  heartShape.bezierCurveTo(-0.6, 0.05, -0.35, 0.5, 0, 0.2);
  heartShape.bezierCurveTo(0.35, 0.5, 0.6, 0.05, 0, -0.35);
  const heartGeometry = new THREE.ExtrudeGeometry(heartShape, {
    depth: 0.1,
    bevelThickness: 0.07,
    bevelSize: 0.06,
    bevelSegments: 6,
  });
  mesh(addFloater(2.1, 1.95, 0.8), heartGeometry, 0xe5533d, [0, 0, 0]);
  mesh(addFloater(3.15, -0.55, 0.55, 2.95), heartGeometry, 0xf4a09a, [0, 0, 0]);

  const fish = addFloater(4.2, 1.75, 0.85);
  blob(fish, 0x4ab0c9, [0, 0, 0], [0.36, 0.22, 0.12]);
  const fin = mesh(fish, new THREE.ConeGeometry(0.22, 0.3, 3), 0x2f8fa8, [-0.42, 0, 0], [1, 1, 0.4]);
  fin.rotation.z = -Math.PI / 2;
  blob(fish, 0x2b211b, [0.2, 0.05, 0.11], [0.035, 0.035, 0.02]);

  // Pointer tracking, drag to rotate, and click to hop.
  const target = new THREE.Vector2();
  const look = new THREE.Vector2();
  let time = 0;
  let previous: number | undefined;
  let hopStart = -10;
  let spin = 0;
  let velocity = 0;
  let releasedAt = -10;
  let drag: { x: number; moved: number } | undefined;

  const onPointerMove = (event: PointerEvent) => {
    const box = container.getBoundingClientRect();
    const x = (event.clientX - box.left - box.width / 2) / (window.innerWidth / 2);
    const y = (event.clientY - box.top - box.height / 2) / (window.innerHeight / 2);
    target.set(THREE.MathUtils.clamp(x, -1, 1), THREE.MathUtils.clamp(y, -1, 1));

    if (drag) {
      const delta = event.clientX - drag.x;
      drag.x = event.clientX;
      drag.moved += Math.abs(delta);
      velocity = delta * 0.01;
      spin += velocity;
    }
  };
  const onPointerDown = (event: PointerEvent) => {
    drag = { x: event.clientX, moved: 0 };
    velocity = 0;
  };
  const onPointerUp = () => {
    if (!drag) return;
    if (drag.moved < 6) hopStart = time;
    drag = undefined;
    releasedAt = time;
  };
  const onPointerCancel = () => {
    drag = undefined;
    releasedAt = time;
  };

  function draw() {
    look.lerp(target, 0.07);

    if (!drag) {
      spin += velocity;
      velocity *= 0.94;
      // After a pause, turn back to face the visitor.
      if (time - releasedAt > 2.5) {
        const front = Math.round(spin / (Math.PI * 2)) * Math.PI * 2;
        spin += (front - spin) * 0.03;
      }
    }
    world.rotation.y = spin + look.x * 0.35 + Math.sin(time * 0.45) * 0.28;
    camera.position.y = camera.position.z * (0.2 - look.y * 0.08);
    camera.lookAt(0, 0.25, 0);

    pets.forEach(({ pet, head, eyes, ears, tail, baseY, wagSpeed, wagSize }, index) => {
      const sinceHop = time - hopStart - index * 0.14;
      const hop = sinceHop > 0 && sinceHop < 0.6 ? Math.sin((sinceHop / 0.6) * Math.PI) * 0.55 : 0;
      pet.position.y = baseY + hop + Math.sin(time * 2 + index * 2) * 0.02;

      head.rotation.set(look.y * 0.25, look.x * 0.45, Math.sin(time * 0.9 + index * 3) * 0.07);

      const blinking = (time + index * 1.3) % 3.6 < 0.13;
      for (const eye of eyes) eye.scale.y = blinking ? 0.015 : 0.11;

      for (const { object, rest, side } of ears) {
        object.rotation.z = rest + Math.sin(time * 2.4 + index) * 0.05 + hop * 0.3 * side;
      }
      tail.rotation.z = Math.sin(time * wagSpeed) * wagSize;
    });

    floaters.forEach(({ object, angle, height, radius }, index) => {
      const orbit = angle + time * 0.45;
      object.position.set(
        Math.sin(orbit) * radius,
        height + Math.sin(time * 1.3 + index * 1.7) * 0.14,
        Math.cos(orbit) * radius,
      );
      object.rotation.y = time * 0.9 + index;
      object.rotation.z = Math.sin(time * 0.8 + index) * 0.25;
    });

    renderer.render(scene, camera);
  }

  const frame = (now: number) => {
    // Capped, so the animation does not jump after being paused.
    time += previous === undefined ? 0 : Math.min((now - previous) / 1000, 0.05);
    previous = now;
    draw();
  };

  const resize = () => {
    const { clientWidth: width, clientHeight: height } = container;
    if (!width || !height) return;
    renderer.setSize(width, height);
    camera.aspect = width / height;
    // Pull the camera back on narrow screens so the floating toys stay in view.
    const distance = 9.4 * Math.max(1, 1.05 / camera.aspect);
    camera.position.set(0, distance * 0.2, distance);
    camera.lookAt(0, 0.25, 0);
    camera.updateProjectionMatrix();
    draw();
  };

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);
  resize();

  // Animate only while the scene is on screen.
  const visibility = new IntersectionObserver(([entry]) => {
    previous = undefined;
    renderer.setAnimationLoop(entry.isIntersecting ? frame : null);
  });
  if (!reducedMotion) {
    visibility.observe(container);
    window.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerCancel);
  }

  return () => {
    renderer.setAnimationLoop(null);
    resizeObserver.disconnect();
    visibility.disconnect();
    window.removeEventListener("pointermove", onPointerMove);
    container.removeEventListener("pointerdown", onPointerDown);
    window.removeEventListener("pointerup", onPointerUp);
    window.removeEventListener("pointercancel", onPointerCancel);
    lights.dispose();
    scene.traverse((object) => {
      if (object instanceof THREE.Mesh) {
        object.geometry.dispose();
        (object.material as THREE.Material).dispose();
      }
    });
    renderer.dispose();
    renderer.forceContextLoss();
    renderer.domElement.remove();
  };
}
