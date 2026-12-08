import * as THREE from "three";
import { createKit, lightScene } from "./kit";
import { buildModel } from "./models";
import type { ModelName } from "@/types";

const SIZE = 256;

/**
 * Browsers allow only a few WebGL contexts per page, so every icon shares one renderer:
 * each model is drawn offscreen, then copied into that icon's own 2D canvas.
 */
function createStudio() {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(SIZE, SIZE, false);
  const scene = new THREE.Scene();
  lightScene(renderer, scene);
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 20);
  camera.position.set(0, 1.1, 4.5);
  camera.lookAt(0, 0, 0);
  return { renderer, scene, camera, kit: createKit(), models: new Map<ModelName, THREE.Group>() };
}

type Icon = {
  name: ModelName;
  context: CanvasRenderingContext2D;
  phase: number;
  spin: number;
  visible: boolean;
  hovered: boolean;
};

let studio: ReturnType<typeof createStudio> | undefined;
const icons = new Set<Icon>();
let frameId = 0;
let previous = 0;
let count = 0;

function draw(icon: Icon, seconds: number) {
  const { renderer, scene, camera, kit, models } = (studio ??= createStudio());
  let model = models.get(icon.name);
  if (!model) {
    model = buildModel(kit, icon.name);
    models.set(icon.name, model);
  }
  model.rotation.y = Math.sin(seconds * 1.1 + icon.phase) * 0.6 + icon.spin;
  model.position.y = Math.sin(seconds * 1.8 + icon.phase) * 0.06;

  scene.add(model);
  renderer.render(scene, camera);
  scene.remove(model);
  icon.context.clearRect(0, 0, SIZE, SIZE);
  icon.context.drawImage(renderer.domElement, 0, 0);
}

function loop(now: number) {
  frameId = requestAnimationFrame(loop);
  if (now - previous < 32) return; // about 30 frames a second is enough for icons
  previous = now;
  for (const icon of icons) {
    if (!icon.visible) continue;
    // A full turn while hovered, then it finishes the turn and rests.
    const turn = Math.PI * 2;
    if (icon.hovered || icon.spin % turn !== 0) {
      const next = icon.spin + 0.05; // about 4 seconds a turn
      icon.spin = !icon.hovered && Math.floor(next / turn) > Math.floor(icon.spin / turn) ? 0 : next;
    }
    draw(icon, now / 1000);
  }
}

/** Draws the model into the canvas, moving unless `animated` is false. Returns a cleanup function. */
export function addIcon(canvas: HTMLCanvasElement, name: ModelName, animated = true) {
  const context = canvas.getContext("2d");
  if (!context) throw new Error("2D canvas unavailable");
  canvas.width = canvas.height = SIZE;

  // Still icons all face the same way.
  const icon: Icon = { name, context, phase: animated ? count++ * 1.3 : 0.5, spin: 0, visible: false, hovered: false };
  draw(icon, 0);

  if (!animated || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};

  icons.add(icon);
  const observer = new IntersectionObserver(([entry]) => {
    icon.visible = entry.isIntersecting;
  });
  observer.observe(canvas);

  // Spin when the card or link around the icon is hovered.
  const target = canvas.closest(".tilt, a") ?? canvas;
  const enter = () => (icon.hovered = true);
  const leave = () => (icon.hovered = false);
  target.addEventListener("pointerenter", enter);
  target.addEventListener("pointerleave", leave);

  if (!frameId) frameId = requestAnimationFrame(loop);

  return () => {
    icons.delete(icon);
    observer.disconnect();
    target.removeEventListener("pointerenter", enter);
    target.removeEventListener("pointerleave", leave);
    if (icons.size === 0) {
      cancelAnimationFrame(frameId);
      frameId = 0;
    }
  };
}
