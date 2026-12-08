import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { makeWalkingDog } from "./figures";
import { createKit, lightScene } from "./kit";
import { buildModel } from "./models";

const RADIUS = 2.4;
const CENTRE_Y = -2.3;

/**
 * The booking page scene: a puppy trots around a tiny planet towards the PawNest house.
 * Tap to make it jump. Returns a cleanup function.
 */
export function createWalkScene(container: HTMLElement) {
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
  lights.sun.castShadow = true;
  lights.sun.shadow.mapSize.set(1024, 1024);
  Object.assign(lights.sun.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4 });

  const kit = createKit();
  const { mesh, blob } = kit;

  // ---- The planet and everything standing on it ----
  const planet = new THREE.Group();
  planet.position.y = CENTRE_Y;
  scene.add(planet);
  blob(planet, 0x8cc76a, [0, 0, 0], [RADIUS, RADIUS, RADIUS]);

  /** A group standing on the surface at `angle`, `depth` in front of or behind the path. */
  const plant = (angle: number, depth: number) => {
    const spot = new THREE.Group();
    const radius = Math.sqrt(RADIUS ** 2 - depth ** 2) - 0.03;
    spot.position.set(Math.sin(angle) * radius, Math.cos(angle) * radius, depth);
    spot.rotation.z = -angle;
    planet.add(spot);
    return spot;
  };

  const house = buildModel(kit, "house");
  house.scale.setScalar(0.75);
  house.position.y = 0.65;
  plant(Math.PI * 0.55, -0.75).add(house);

  const trunk = new THREE.CylinderGeometry(0.07, 0.1, 0.5, 12);
  for (const [angle, depth, size] of [
    [-0.7, -0.9, 1], [1.1, -1.1, 0.8], [2.6, -0.7, 1.1], [3.5, -0.9, 0.9], [4.5, -0.6, 1], [5.2, -1.1, 0.8],
  ]) {
    const tree = plant(angle, depth);
    tree.scale.setScalar(size);
    mesh(tree, trunk, 0x9a5a2c, [0, 0.25, 0]);
    blob(tree, 0x4c9a52, [0, 0.72, 0], [0.38, 0.42, 0.38]);
    blob(tree, 0x5fae5c, [0.18, 0.55, 0.1], [0.24, 0.24, 0.24]);
  }

  const petal = [0xffffff, 0xf4a09a, 0xf6c445];
  for (let i = 0; i < 26; i++) {
    const flower = plant(i * 0.97, i % 2 ? 0.55 + (i % 3) * 0.25 : -0.45);
    blob(flower, petal[i % 3], [0, 0.06, 0], [0.07, 0.05, 0.07]);
  }

  const toy = buildModel(kit, "bone");
  toy.scale.setScalar(0.28);
  toy.position.y = 0.2;
  plant(1.9, 0.55).add(toy);
  const ball = buildModel(kit, "ball");
  ball.scale.setScalar(0.22);
  ball.position.y = 0.2;
  plant(4, 0.6).add(ball);

  // ---- The walking puppy, facing right ----
  const { dog: puppy, walk } = makeWalkingDog(kit, { fur: 0xfff1de, light: 0xffffff, ear: 0xc9803f });
  puppy.position.set(-0.15, CENTRE_Y + RADIUS, 0.15);
  scene.add(puppy);

  // ---- Sky: a calendar, clouds and hearts ----
  const calendar = new THREE.Group();
  calendar.position.set(-2.2, 1.55, 0);
  scene.add(calendar);
  mesh(calendar, new RoundedBoxGeometry(1, 0.95, 0.18, 4, 0.08), 0xffffff);
  mesh(calendar, new RoundedBoxGeometry(1.02, 0.26, 0.22, 4, 0.08), 0xc4561b, [0, 0.36, 0]);
  for (const x of [-0.25, 0.25]) {
    mesh(calendar, new THREE.TorusGeometry(0.09, 0.03, 10, 24), 0x6b7280, [x, 0.52, 0]).rotation.y = Math.PI / 2;
  }
  // A paw print marks the day.
  blob(calendar, 0x2f8f83, [0, -0.18, 0.1], [0.17, 0.14, 0.05]);
  for (const [x, y] of [[-0.19, 0], [-0.07, 0.09], [0.07, 0.09], [0.19, 0]]) {
    blob(calendar, 0x2f8f83, [x, y, 0.1], [0.06, 0.07, 0.04]);
  }

  const clouds = [[-0.4, 2.1, -1.5], [2.3, 1.7, -0.8]].map(([x, y, z]) => {
    const cloud = new THREE.Group();
    cloud.position.set(x, y, z);
    for (const [dx, dy, size] of [[0, 0, 0.34], [0.34, -0.06, 0.25], [-0.34, -0.08, 0.22]]) {
      blob(cloud, 0xffffff, [dx, dy, 0], [size, size * 0.8, size * 0.7]).castShadow = false;
    }
    scene.add(cloud);
    return cloud;
  });

  const heartShape = new THREE.Shape();
  heartShape.moveTo(0, -0.35);
  heartShape.bezierCurveTo(-0.6, 0.05, -0.35, 0.5, 0, 0.2);
  heartShape.bezierCurveTo(0.35, 0.5, 0.6, 0.05, 0, -0.35);
  const heartGeometry = new THREE.ExtrudeGeometry(heartShape, {
    depth: 0.1,
    bevelThickness: 0.06,
    bevelSize: 0.05,
    bevelSegments: 5,
  });
  const hearts = [0, 1, 2].map(() => mesh(scene, heartGeometry, 0xe5533d));

  // ---- Animation ----
  let time = 0;
  let previous: number | undefined;
  let jumpStart = -10;

  function draw() {
    planet.rotation.z = time * 0.35;

    const sinceJump = time - jumpStart;
    const jump = sinceJump >= 0 && sinceJump < 0.7 ? Math.sin((sinceJump / 0.7) * Math.PI) * 0.7 : 0;
    puppy.position.y = CENTRE_Y + RADIUS + jump;
    walk(time);

    // Hearts drift up from the puppy, one after another.
    hearts.forEach((heart, index) => {
      const life = (time * 0.4 + index / 3) % 1;
      heart.position.set(0.7 + Math.sin(life * 6 + index) * 0.2, 0.9 + life * 1.5, 0.3);
      heart.scale.setScalar(Math.sin(life * Math.PI) * 0.32);
      heart.rotation.y = Math.sin(time * 2 + index) * 0.6;
    });

    calendar.rotation.y = Math.sin(time * 0.9) * 0.5;
    calendar.rotation.z = Math.sin(time * 1.4) * 0.08;
    calendar.position.y = 1.55 + Math.sin(time * 1.6) * 0.12;
    clouds.forEach((cloud, index) => {
      // Drift left, then come back in from the right.
      const start = index === 0 ? 3.6 : 6.3;
      cloud.position.x = ((((start - time * (0.25 + index * 0.1)) % 8) + 8) % 8) - 4;
    });

    renderer.render(scene, camera);
  }

  const frame = (now: number) => {
    time += previous === undefined ? 0 : Math.min((now - previous) / 1000, 0.05);
    previous = now;
    draw();
  };

  const resize = () => {
    const { clientWidth: width, clientHeight: height } = container;
    if (!width || !height) return;
    renderer.setSize(width, height);
    camera.aspect = width / height;
    const distance = 8.2 * Math.max(1, 1.2 / camera.aspect);
    camera.position.set(0, 1.4, distance);
    camera.lookAt(0, 0.2, 0);
    camera.updateProjectionMatrix();
    draw();
  };

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);
  resize();

  const onClick = () => {
    jumpStart = time;
  };
  // Animate only while the scene is on screen.
  const visibility = new IntersectionObserver(([entry]) => {
    previous = undefined;
    renderer.setAnimationLoop(entry.isIntersecting ? frame : null);
  });
  if (!reducedMotion) {
    visibility.observe(container);
    container.addEventListener("click", onClick);
  }

  return () => {
    renderer.setAnimationLoop(null);
    resizeObserver.disconnect();
    visibility.disconnect();
    container.removeEventListener("click", onClick);
    scene.traverse((object) => {
      if (object instanceof THREE.Mesh) {
        object.geometry.dispose();
        (object.material as THREE.Material).dispose();
      }
    });
    lights.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    renderer.domElement.remove();
  };
}
