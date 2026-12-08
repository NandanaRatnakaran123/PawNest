import * as THREE from "three";
import { createKit, lightScene } from "./kit";
import { scenes } from "./scenes";
import type { SceneName } from "@/types";

type Diorama = {
  canvas: HTMLCanvasElement;
  context: CanvasRenderingContext2D;
  root: THREE.Group;
  update: (time: number) => void;
  camera: THREE.PerspectiveCamera;
  visible: boolean;
};

/** One renderer for every animated scene, because browsers limit WebGL contexts. */
function createStudio() {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  const scene = new THREE.Scene();
  lightScene(renderer, scene);
  return { renderer, scene, width: 0, height: 0 };
}

let studio: ReturnType<typeof createStudio> | undefined;
const dioramas = new Set<Diorama>();
let frameId = 0;
let previous = 0;

function draw(item: Diorama, seconds: number) {
  const current = (studio ??= createStudio());
  const { canvas, context, root, update, camera } = item;
  const { width, height } = canvas;
  if (!width || !height) return;

  if (current.width !== width || current.height !== height) {
    current.renderer.setSize(width, height, false);
    current.width = width;
    current.height = height;
  }
  update(seconds);
  current.scene.add(root);
  current.renderer.render(current.scene, camera);
  current.scene.remove(root);
  context.clearRect(0, 0, width, height);
  context.drawImage(current.renderer.domElement, 0, 0);
}

function loop(now: number) {
  frameId = requestAnimationFrame(loop);
  if (now - previous < 32) return; // about 30 frames a second
  previous = now;
  for (const item of dioramas) {
    if (item.visible) draw(item, now / 1000);
  }
}

/** Plays the named scene in the canvas. Returns a cleanup function. */
export function addDiorama(canvas: HTMLCanvasElement, name: SceneName) {
  const context = canvas.getContext("2d");
  if (!context) throw new Error("2D canvas unavailable");

  const { halfWidth, centre, build } = scenes[name];
  const root = new THREE.Group();
  const update = build(createKit(), root);
  const camera = new THREE.PerspectiveCamera(30, 4 / 3, 0.1, 60);
  const item: Diorama = { canvas, context, root, update, camera, visible: false };

  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio, 2);
    canvas.width = Math.round(canvas.clientWidth * ratio);
    canvas.height = Math.round(canvas.clientHeight * ratio);
    if (!canvas.height) return;
    camera.aspect = canvas.width / canvas.height;
    const distance = halfWidth / (Math.tan(THREE.MathUtils.degToRad(15)) * camera.aspect);
    camera.position.set(0, centre + distance * 0.16, distance);
    camera.lookAt(0, centre, 0);
    camera.updateProjectionMatrix();
    draw(item, performance.now() / 1000);
  };
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);
  resize();

  const visibility = new IntersectionObserver(([entry]) => {
    item.visible = entry.isIntersecting;
  });
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    dioramas.add(item);
    visibility.observe(canvas);
    if (!frameId) frameId = requestAnimationFrame(loop);
  }

  return () => {
    resizeObserver.disconnect();
    visibility.disconnect();
    dioramas.delete(item);
    if (dioramas.size === 0) {
      cancelAnimationFrame(frameId);
      frameId = 0;
    }
    root.traverse((object) => {
      if (object instanceof THREE.Mesh) {
        object.geometry.dispose();
        (object.material as THREE.Material).dispose();
      }
    });
  };
}
