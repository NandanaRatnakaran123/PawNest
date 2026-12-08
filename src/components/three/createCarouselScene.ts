import * as THREE from "three";
import { calico, coats, dalmatian, husky, pug, siamese } from "./breeds";
import { createKit, lightScene, makePet } from "./kit";

/**
 * Builds the hero scene: a pet carousel carrying five breeds, with balloons floating
 * around it. Everything is made from primitives. Returns a cleanup function.
 */
export function createCarouselScene(container: HTMLElement) {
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
  sun.position.set(4, 5, 8); // low enough to reach under the roof
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5 });
  sun.shadow.radius = 4;

  const kit = createKit();
  const { mesh, blob } = kit;

  const carousel = new THREE.Group();
  scene.add(carousel);

  // Platform, centre pole and a striped roof.
  const round = (top: number, bottom: number, height: number, color: number, y: number) =>
    mesh(carousel, new THREE.CylinderGeometry(top, bottom, height, 64), color, [0, y, 0]);
  round(2.55, 2.55, 0.2, 0xffe3c7, -1.15);
  round(2.62, 2.45, 0.28, 0xd9722f, -1.38);
  round(0.22, 0.22, 2.6, 0xf6c445, 0.2);

  const stripes = 12;
  for (let i = 0; i < stripes; i++) {
    const start = (i / stripes) * Math.PI * 2;
    const color = i % 2 ? 0xfff1de : 0xe5533d;
    mesh(carousel, new THREE.ConeGeometry(2.75, 0.95, 6, 1, true, start, (Math.PI * 2) / stripes), color, [0, 1.93, 0]);
    const middle = start + Math.PI / stripes;
    blob(carousel, color, [Math.sin(middle) * 2.68, 1.42, Math.cos(middle) * 2.68], [0.3, 0.2, 0.3]); // scalloped edge
    blob(carousel, 0xf6c445, [Math.sin(start) * 2.74, 1.5, Math.cos(start) * 2.74], [0.09, 0.09, 0.09]); // bulb
  }
  blob(carousel, 0xf6c445, [0, 2.5, 0], [0.18, 0.18, 0.18]);

  const shadowFloor = new THREE.Mesh(new THREE.CircleGeometry(3.5, 48), new THREE.ShadowMaterial({ opacity: 0.12 }));
  shadowFloor.rotation.x = -Math.PI / 2;
  shadowFloor.position.y = -1.55;
  shadowFloor.receiveShadow = true;
  scene.add(shadowFloor);

  const riders = [
    { kind: "dog", coat: coats.husky, dress: husky },
    { kind: "cat", coat: coats.white, dress: calico },
    { kind: "dog", coat: coats.spotted, dress: dalmatian },
    { kind: "cat", coat: coats.siamese, dress: siamese },
    { kind: "dog", coat: coats.fawn, dress: pug },
  ] as const;

  const pets = riders.map(({ kind, coat, dress }, index) => {
    const pet = makePet(kit, kind, coat);
    dress(kit, pet);
    const angle = (index / riders.length) * Math.PI * 2;
    pet.pet.scale.setScalar(0.68);
    pet.pet.position.set(Math.sin(angle) * 1.8, 0, Math.cos(angle) * 1.8);
    pet.pet.rotation.y = angle; // facing outwards
    carousel.add(pet.pet);
    mesh(carousel, new THREE.CylinderGeometry(0.045, 0.045, 2.6, 12), 0xf6c445, [
      Math.sin(angle + Math.PI / 5) * 2.4, 0.2, Math.cos(angle + Math.PI / 5) * 2.4, // between riders, clear of faces
    ]);
    return { ...pet, angle, kind };
  });

  const balloons = [
    { color: 0x4ab0c9, x: -3.5, y: 0.9 },
    { color: 0xf28bb0, x: 3.5, y: 1.5 },
    { color: 0xcfe84a, x: 3.4, y: -0.4 },
  ].map(({ color, x, y }) => {
    const balloon = new THREE.Group();
    blob(balloon, color, [0, 0, 0], [0.32, 0.4, 0.32]);
    mesh(balloon, new THREE.ConeGeometry(0.09, 0.12, 12), color, [0, -0.43, 0]);
    mesh(balloon, new THREE.CylinderGeometry(0.008, 0.008, 0.7, 6), 0xb09a8a, [0, -0.82, 0]);
    scene.add(balloon);
    return { balloon, x, y };
  });

  // Drag to turn the carousel, click to make the riders hop.
  let time = 0;
  let previous: number | undefined;
  let hopStart = -10;
  let spin = 0;
  let velocity = 0;
  let drag: { x: number; moved: number } | undefined;

  const onPointerMove = (event: PointerEvent) => {
    if (!drag) return;
    const delta = event.clientX - drag.x;
    drag.x = event.clientX;
    drag.moved += Math.abs(delta);
    velocity = delta * 0.01;
    spin += velocity;
  };
  const onPointerDown = (event: PointerEvent) => {
    drag = { x: event.clientX, moved: 0 };
    velocity = 0;
  };
  const onPointerUp = () => {
    if (drag && drag.moved < 6) hopStart = time;
    drag = undefined;
  };
  const onPointerCancel = () => {
    drag = undefined;
  };

  function draw() {
    if (!drag) {
      spin += velocity;
      velocity *= 0.94;
    }
    const turn = spin + time * 0.35;
    carousel.rotation.y = turn;

    pets.forEach(({ pet, head, eyes, ears, tail, angle, kind }, index) => {
      const sinceHop = time - hopStart - index * 0.08;
      const hop = sinceHop > 0 && sinceHop < 0.6 ? Math.sin((sinceHop / 0.6) * Math.PI) * 0.35 : 0;
      pet.position.y = -0.2 + Math.sin(time * 2.4 + index * 2) * 0.13 + hop;

      // Riders look towards the visitor as they pass.
      head.rotation.set(0, -Math.sin(angle + turn) * 0.6, Math.sin(time * 0.9 + index * 3) * 0.08);
      const blinking = (time + index * 0.8) % 3.6 < 0.13;
      for (const eye of eyes) eye.scale.y = blinking ? 0.015 : 0.11;
      for (const { object, rest, side } of ears) {
        object.rotation.z = rest + Math.sin(time * 2.4 + index) * 0.06 + hop * 0.4 * side;
      }
      tail.rotation.z = Math.sin(time * (kind === "dog" ? 8 : 2) + index) * 0.25;
    });

    balloons.forEach(({ balloon, x, y }, index) => {
      balloon.position.set(x, y + Math.sin(time * 1.1 + index * 2) * 0.22, 0);
      balloon.rotation.z = Math.sin(time * 0.8 + index) * 0.12;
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
    // Pull the camera back on narrow screens so the balloons stay in view.
    const distance = 10.6 * Math.max(1, 1.25 / camera.aspect);
    camera.position.set(0, distance * 0.14, distance);
    camera.lookAt(0, 0.45, 0);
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
