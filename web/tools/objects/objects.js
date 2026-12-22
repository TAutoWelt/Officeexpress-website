// Stationery models built from simple geometry. Every object is modelled lying in the XY plane,
// facing +Z, so an un-rotated render is a tidy top-down view and a rotated one is a hero pose.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export const C = {
  red: "#ed1c24",
  ink: "#202124",
  paper: "#fbf8f1",
  steel: "#c9ced6",
  blue: "#2f6bff",
  sky: "#8fc0ff",
  yellow: "#ffc72e",
  orange: "#ff8a3d",
  purple: "#8a5cf6",
  green: "#2fb573",
  mint: "#8fdcc0",
  pink: "#ff9db0",
  wood: "#e9bf8b",
};

const mat = (color, o = {}) =>
  new THREE.MeshPhysicalMaterial({ color, roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.35, ...o });
const metal = (color = C.steel, o = {}) =>
  new THREE.MeshPhysicalMaterial({ color, metalness: 1, roughness: 0.24, ...o });
const matte = (color, o = {}) => mat(color, { roughness: 0.85, clearcoat: 0, ...o });

const mesh = (geo, m, p = [0, 0, 0], r = [0, 0, 0]) => {
  const x = new THREE.Mesh(geo, m);
  x.position.set(...p);
  x.rotation.set(...r);
  x.castShadow = x.receiveShadow = true;
  return x;
};
const rbox = (w, h, d, r = 0.08) => new RoundedBoxGeometry(w, h, d, 6, Math.min(r, w / 2.01, h / 2.01, d / 2.01));
const cyl = (r1, r2, h, s = 64) => new THREE.CylinderGeometry(r1, r2, h, s);
const lathe = (pts, s = 72) => new THREE.LatheGeometry(pts.map((p) => new THREE.Vector2(...p)), s);
const group = (...c) => {
  const g = new THREE.Group();
  g.add(...c);
  return g;
};
const tube = (pts, r, m, closed = false, seg = 260) =>
  mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), closed, "centripetal"), seg, r, 20, closed), m);
const extrude = (shape, depth, bevel = 0.03) => {
  const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 5, curveSegments: 48 });
  g.translate(0, 0, -depth / 2);
  return g;
};
const roundRect = (w, h, r) => {
  const s = new THREE.Shape();
  const x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y).lineTo(x + w - r, y).quadraticCurveTo(x + w, y, x + w, y + r).lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h).lineTo(x + r, y + h).quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r).quadraticCurveTo(x, y, x + r, y);
  return s;
};
const canvasTex = (w, h, draw) => {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
};

export function ring() {
  return group(mesh(new THREE.TorusGeometry(2.6, 0.5, 64, 200), mat(C.red, { roughness: 0.3, clearcoat: 0.7 })));
}

export function notebook(color = C.red) {
  const cover = mat(color, { roughness: 0.55 });
  return group(
    mesh(rbox(2.9, 4, 0.07, 0.035), cover, [0, 0, 0.27]),
    mesh(rbox(2.9, 4, 0.07, 0.035), cover, [0, 0, -0.27]),
    mesh(rbox(0.12, 4, 0.61, 0.05), cover, [-1.42, 0, 0]),
    mesh(rbox(2.74, 3.86, 0.48, 0.03), matte(C.paper), [-0.02, 0, 0]),
    ...Array.from({ length: 9 }, (_, i) => mesh(new THREE.BoxGeometry(2.76, 3.88, 0.006), matte("#d9d2c2"), [-0.02, 0, -0.2 + i * 0.05])),
    mesh(rbox(0.13, 4.04, 0.68, 0.03), matte(C.ink), [1.08, 0, 0]),
    mesh(new THREE.BoxGeometry(0.14, 0.7, 0.012), matte(C.ink), [-0.7, -2.2, 0.02], [0.1, 0, 0.06]),
  );
}

export function pencil(color = C.yellow) {
  const hex = cyl(0.24, 0.24, 3.4, 6);
  const facet = mat(color, { flatShading: true });
  const lead = mesh(new THREE.ConeGeometry(0.075, 0.24, 32), matte("#2b2b2e"), [0, -2.36, 0], [Math.PI, 0, 0]);
  return group(
    mesh(hex, facet),
    mesh(cyl(0.235, 0.07, 0.56, 48), matte(C.wood), [0, -1.98, 0]),
    lead,
    mesh(cyl(0.25, 0.25, 0.4), metal(), [0, 1.86, 0]),
    ...[-0.1, 0, 0.1].map((y) => mesh(new THREE.TorusGeometry(0.25, 0.018, 12, 48), metal("#a9afb8"), [0, 1.86 + y, 0], [Math.PI / 2, 0, 0])),
    mesh(lathe([[0, 0.42], [0.14, 0.4], [0.22, 0.31], [0.24, 0.2], [0.24, 0]]), matte(C.pink), [0, 2.05, 0]),
  );
}

export function pen(color = C.ink) {
  return group(
    mesh(lathe([[0, 1.95], [0.15, 1.94], [0.2, 1.88], [0.22, 1.7], [0.22, 0.1]]), mat(color, { clearcoat: 1, roughness: 0.2 })),
    mesh(cyl(0.232, 0.232, 0.12), metal(), [0, 0.05, 0]),
    mesh(lathe([[0.22, 0], [0.21, -1.1], [0.17, -1.6]]), mat(color, { clearcoat: 1, roughness: 0.2 })),
    mesh(lathe([[0.175, -1.58], [0.14, -1.8], [0.05, -2.1], [0.03, -2.2], [0, -2.21]]), metal()),
    mesh(rbox(0.1, 1.35, 0.05, 0.024), metal(), [0, 1.1, 0.33]),
    mesh(rbox(0.1, 0.08, 0.2, 0.03), metal(), [0, 1.74, 0.25]),
    mesh(new THREE.SphereGeometry(0.07, 24, 24), metal(), [0, 0.47, 0.29]),
    mesh(cyl(0.09, 0.09, 0.22), metal(), [0, 2.02, 0]),
  );
}

export function marker(color = C.green) {
  const body = mat(color, { roughness: 0.35, clearcoat: 0.6 });
  return group(
    mesh(rbox(0.86, 2.3, 0.46, 0.2), body, [0, 0.5, 0]),
    mesh(rbox(0.88, 0.95, 0.3, 0.02), matte(C.paper), [0, 0.65, 0.09]),
    mesh(rbox(0.7, 0.5, 0.38, 0.14), mat(C.ink), [0, -0.78, 0]),
    mesh(rbox(0.44, 0.44, 0.28, 0.08), mat(C.ink), [0, -1.1, 0]),
    mesh(extrude(new THREE.Shape([[-0.15, 0], [0.15, 0], [0.15, -0.3], [-0.15, -0.48]].map((p) => new THREE.Vector2(...p))), 0.12, 0.02), matte(color), [0, -1.28, 0]),
  );
}

export function clip(color) {
  const m = color ? mat(color, { clearcoat: 1, roughness: 0.25 }) : metal();
  const arc = (cx, cy, r, a0, a1, z, n = 10) =>
    Array.from({ length: n + 1 }, (_, i) => {
      const a = a0 + ((a1 - a0) * i) / n;
      return [cx + r * Math.cos(a), cy + r * Math.sin(a), z];
    });
  const P = Math.PI;
  return group(
    tube(
      [[-0.42, -0.7, 0.05], [-0.42, 0, 0.05], ...arc(0, 0.85, 0.42, P, 0, 0.04), [0.42, 0, 0], ...arc(-0.09, -1.15, 0.51, 0, -P, 0), [-0.6, 0, 0], ...arc(0, 1.15, 0.6, P, 0, 0), [0.6, 0.2, 0.0], [0.6, -0.75, 0.05]],
      0.065, m, false, 500,
    ),
  );
}

export function binder(color = C.blue) {
  const m = mat(color, { roughness: 0.5 });
  const board = roundRect(0.95, 4.1, 0.06);
  const hole = new THREE.Path();
  hole.absarc(0, -1.35, 0.2, 0, Math.PI * 2);
  board.holes.push(hole);
  const label = canvasTex(256, 640, (c, w, h) => {
    c.fillStyle = "#fffdf7"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#d6d2c8"; for (let i = 0; i < 5; i++) c.fillRect(36, 330 + i * 52, w - 72, 5);
    c.fillStyle = C.red; c.fillRect(36, 60, w - 72, 90);
  });
  // spine faces +Z, boards run back along -Z
  return group(
    mesh(extrude(board, 0.06, 0.02), m, [0, 0, 1.5]),
    mesh(new THREE.TorusGeometry(0.2, 0.035, 20, 64), metal(), [0, -1.35, 1.56]),
    mesh(rbox(0.08, 4.1, 3, 0.03), m, [-0.47, 0, 0]),
    mesh(rbox(0.08, 4.1, 3, 0.03), m, [0.47, 0, 0]),
    mesh(new THREE.PlaneGeometry(0.62, 1.55), matte("#ffffff", { map: label }), [0, 0.85, 1.556]),
    mesh(rbox(0.72, 3.8, 2.7, 0.02), matte(C.paper), [0, 0, 0]),
    ...Array.from({ length: 12 }, (_, i) => mesh(new THREE.BoxGeometry(0.008, 3.82, 2.72), matte("#d5cfc0"), [-0.33 + i * 0.06, 0, 0])),
  );
}

export function plane() {
  const m = matte("#e3ecfb", { side: THREE.DoubleSide, flatShading: true, roughness: 0.7 });
  const tri = (...p) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(p.flat(), 3));
    g.computeVertexNormals();
    return mesh(g, m);
  };
  const nose = [0, 2.4, 0], keel = [0, -1.6, -0.75], L = [-0.16, -1.6, 0.05], R = [0.16, -1.6, 0.05], wl = [-1.75, -1.6, 0.32], wr = [1.75, -1.6, 0.32];
  const fl = [-0.95, -1.6, 0.26], fr = [0.95, -1.6, 0.26];
  const up = (p, d) => [p[0], p[1], p[2] + d];
  return group(
    tri(nose, wl, L), tri(nose, R, wr), tri(nose, L, keel), tri(nose, keel, R),
    tri(up(nose, 0.02), up(fl, 0.03), up(L, 0.03)), tri(up(nose, 0.02), up(R, 0.03), up(fr, 0.03)),
  );
}

export function sticky(color = C.yellow) {
  const top = new THREE.PlaneGeometry(2.3, 2.3, 40, 40);
  const p = top.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const t = Math.max(0, (p.getX(i) - p.getY(i)) / 2.3 - 0.25) / 0.75;
    p.setZ(i, 0.62 * t * t);
    p.setX(i, p.getX(i) - 0.12 * t * t);
    p.setY(i, p.getY(i) + 0.12 * t * t);
  }
  top.computeVertexNormals();
  return group(
    mesh(rbox(2.3, 2.3, 0.42, 0.015), matte(color), [0, 0, -0.22]),
    ...Array.from({ length: 6 }, (_, i) => mesh(new THREE.BoxGeometry(2.312, 2.312, 0.008), matte("#d99b12"), [0, 0, -0.38 + i * 0.06])),
    mesh(top, matte(color, { side: THREE.DoubleSide }), [0, 0, 0.01]),
  );
}

export function ruler(color = C.orange) {
  const t = canvasTex(256, 1600, (c, w, h) => {
    c.fillStyle = color; c.fillRect(0, 0, w, h);
    c.fillStyle = "#fff"; c.font = "700 44px sans-serif"; c.textAlign = "right";
    for (let i = 0; i <= 150; i++) {
      const y = 50 + i * 10;
      c.fillRect(0, y - 2, i % 10 === 0 ? 92 : i % 5 === 0 ? 66 : 42, 4);
      if (i % 10 === 0 && i) c.fillText(String(i / 10), 160, y + 16);
    }
  });
  return group(
    mesh(rbox(0.74, 4.7, 0.09, 0.03), mat(color)),
    mesh(new THREE.PlaneGeometry(0.72, 4.62), mat("#ffffff", { map: t }), [0, 0, 0.047]),
  );
}

export function scissors(color = C.red) {
  const blade = (s) => {
    const sh = new THREE.Shape([[-0.13, -0.25], [0.17, -0.25], [0.2, 0.4], [0.02, 2.35], [-0.05, 2.35], [-0.16, 0.4]].map((p) => new THREE.Vector2(...p)));
    const h = new THREE.Shape();
    h.absellipse(0, 0, 0.55, 0.75, 0, Math.PI * 2);
    const o = new THREE.Path();
    o.absellipse(0, 0, 0.33, 0.52, 0, Math.PI * 2);
    h.holes.push(o);
    const g = group(
      mesh(extrude(sh, 0.05, 0.015), metal("#dfe3e8")),
      mesh(rbox(0.36, 0.95, 0.2, 0.1), mat(color), [0.09, -0.55, 0], [0, 0, 0.18]),
      mesh(extrude(h, 0.1, 0.07), mat(color, { clearcoat: 0.8 }), [0.42, -1.52, 0], [0, 0, 0.28]),
    );
    const out = group(g);
    g.scale.x = s;
    out.rotation.z = s * 0.2;
    out.position.z = s * 0.04;
    return out;
  };
  return group(blade(1), blade(-1), mesh(cyl(0.11, 0.11, 0.26), metal(), [0, 0, 0], [Math.PI / 2, 0, 0]));
}

export function calculator(color = C.ink) {
  const keys = [];
  for (let r = 0; r < 5; r++)
    for (let c = 0; c < 4; c++) {
      if (r === 4 && c === 3) continue;
      const tall = r === 3 && c === 3;
      const k = c === 3 ? C.red : r === 0 ? "#8b9099" : "#f4f2ec";
      keys.push(mesh(rbox(0.5, tall ? 0.92 : 0.4, 0.2, 0.09), mat(k), [-0.93 + c * 0.62, 0.42 - r * 0.52 - (tall ? 0.26 : 0), 0.24]));
    }
  const lcd = canvasTex(512, 160, (c, w, h) => {
    c.fillStyle = "#c4d6c3"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#26352a"; c.font = "700 104px monospace"; c.textAlign = "right"; c.fillText("2027", w - 26, 116);
  });
  return group(
    mesh(rbox(2.8, 4, 0.4, 0.18), mat(color, { roughness: 0.5 })),
    mesh(rbox(2.4, 0.82, 0.06, 0.03), mat("#0f1012"), [0, 1.34, 0.2]),
    mesh(new THREE.PlaneGeometry(2.2, 0.66), matte("#ffffff", { map: lcd }), [0, 1.34, 0.236]),
    ...keys,
  );
}

export function eraser() {
  return group(
    mesh(rbox(1.1, 1.9, 0.5, 0.14), matte("#ffffff"), [0, 0, 0]),
    mesh(rbox(1.13, 1.2, 0.53, 0.04), mat(C.blue), [0, 0.38, 0]),
    mesh(rbox(1.135, 0.16, 0.535, 0.02), mat(C.red), [0, 0.0, 0]),
  );
}

export function pushpin(color = C.red) {
  return group(
    mesh(lathe([[0, 1], [0.42, 1], [0.5, 0.93], [0.46, 0.84], [0.28, 0.76], [0.22, 0.4], [0.27, 0.1], [0.5, -0.05], [0.58, -0.14], [0.55, -0.24], [0, -0.26]]), mat(color, { clearcoat: 1, roughness: 0.25 })),
    mesh(cyl(0.045, 0.01, 1.1, 24), metal(), [0, -0.8, 0]),
  );
}

export function stapler(color = C.red) {
  // side view: long axis along X
  const arm = new THREE.Shape();
  arm.moveTo(-2, 0.25).lineTo(-2, 0.62).quadraticCurveTo(-1.9, 1.02, -1.3, 1.02).lineTo(1.2, 0.82).quadraticCurveTo(1.95, 0.75, 2, 0.45).lineTo(2, 0.32).closePath();
  return group(
    mesh(rbox(4.3, 0.24, 1, 0.11), mat(C.ink), [0, -0.62, 0]),
    mesh(rbox(0.9, 0.9, 0.86, 0.12), mat(C.ink), [-1.6, -0.2, 0]),
    mesh(extrude(arm, 0.62, 0.1), mat(color, { clearcoat: 0.8 }), [0, 0, 0], [0, 0, 0.05]),
    mesh(rbox(3.7, 0.24, 0.5, 0.04), metal(), [0.2, 0.2, 0], [0, 0, 0.05]),
    mesh(rbox(0.6, 0.06, 0.6, 0.02), metal(), [1.6, -0.48, 0]),
  );
}

export function chair(color = C.red) {
  const f = mat(color, { roughness: 0.7, clearcoat: 0.1 });
  const k = mat(C.ink);
  const back = new RoundedBoxGeometry(2.05, 2.3, 0.34, 10, 0.17);
  const p = back.attributes.position;
  for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) + 0.16 * p.getX(i) ** 2 - 0.05 * p.getY(i) ** 2);
  back.computeVertexNormals();
  const legs = Array.from({ length: 5 }, (_, i) => {
    const a = (i / 5) * Math.PI * 2 + 0.35;
    const l = group(
      mesh(rbox(1.4, 0.14, 0.22, 0.06), metal("#d6dae0"), [0.72, 0.06, 0], [0, 0, -0.08]),
      mesh(cyl(0.17, 0.17, 0.2), k, [1.38, -0.2, 0], [Math.PI / 2, 0, 0]),
    );
    l.rotation.y = a;
    l.position.y = -2.1;
    return l;
  });
  const armrest = (s) =>
    group(
      mesh(rbox(0.12, 0.9, 0.2, 0.05), k, [s * 1.2, 0.1, 0.05]),
      mesh(rbox(0.28, 0.13, 1.1, 0.06), k, [s * 1.2, 0.58, 0.12]),
      mesh(rbox(0.5, 0.1, 0.2, 0.04), k, [s * 1.0, -0.36, 0.05]),
    );
  return group(
    mesh(rbox(2.2, 0.42, 2.05, 0.2), f, [0, -0.15, 0.1]),
    mesh(back, f, [0, 1.65, -0.95], [-0.12, 0, 0]),
    mesh(rbox(0.3, 1.5, 0.1, 0.04), k, [0, 0.45, -1.12], [-0.1, 0, 0]),
    mesh(rbox(0.3, 0.1, 1.1, 0.04), k, [0, -0.38, -0.65]),
    mesh(cyl(0.13, 0.13, 1.3), metal(), [0, -1.1, 0]),
    mesh(cyl(0.2, 0.22, 0.8), k, [0, -1.55, 0]),
    armrest(1), armrest(-1), ...legs,
  );
}

export function lamp(color = C.yellow) {
  const m = mat(color, { clearcoat: 0.8, side: THREE.DoubleSide });
  const rod = (a, b) => tube([a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0], b], 0.06, metal(), false, 20);
  return group(
    mesh(lathe([[0, 0.18], [0.75, 0.16], [0.88, 0.06], [0.88, 0], [0, 0]]), m, [-0.6, -2.4, 0]),
    rod([-0.6, -2.3, 0], [-1.25, -0.1, 0]),
    rod([-1.25, -0.1, 0], [0.55, 1.55, 0]),
    mesh(new THREE.SphereGeometry(0.15, 32, 32), mat(C.ink), [-1.25, -0.1, 0]),
    group(
      mesh(lathe([[0.16, 0.55], [0.26, 0.5], [0.34, 0.2], [0.82, -0.5], [0.8, -0.5], [0.3, 0.18], [0.16, 0.5]]), m),
      mesh(new THREE.SphereGeometry(0.3, 32, 32), new THREE.MeshBasicMaterial({ color: "#fff6d8" }), [0, -0.22, 0]),
      mesh(cyl(0.12, 0.16, 0.26), mat(C.ink), [0, 0.62, 0]),
    ).translateX(0.72).translateY(1.28).rotateZ(0.55),
  );
}

export function palette() {
  const s = new THREE.Shape();
  s.moveTo(-1.9, 0.1).bezierCurveTo(-1.9, 1.6, -0.3, 1.8, 0.7, 1.55).bezierCurveTo(2.2, 1.2, 2.3, -0.2, 1.5, -0.45);
  s.bezierCurveTo(0.9, -0.62, 0.55, -0.4, 0.55, -0.95).bezierCurveTo(0.55, -1.6, -1.9, -1.7, -1.9, 0.1);
  const h = new THREE.Path();
  h.absellipse(-0.25, -0.85, 0.27, 0.22, 0, Math.PI * 2);
  s.holes.push(h);
  const blob = (c, x, y, r) => {
    const b = mesh(new THREE.SphereGeometry(r, 48, 32), mat(c, { clearcoat: 1, roughness: 0.18 }), [x, y, 0.13]);
    b.scale.set(1, 0.88, 0.42);
    return b;
  };
  return group(
    mesh(extrude(s, 0.12, 0.05), mat("#eec894", { roughness: 0.6 })),
    blob(C.red, -1.25, 0.35, 0.34), blob(C.yellow, -0.62, 1.0, 0.32), blob(C.blue, 0.25, 1.12, 0.33), blob(C.green, 1.1, 0.8, 0.3), blob(C.purple, 1.45, 0.08, 0.27),
  );
}

export function brush(color = C.blue) {
  return group(
    mesh(lathe([[0, 2.3], [0.07, 2.27], [0.1, 2.1], [0.17, 0.6], [0.13, -0.7]]), mat(color, { clearcoat: 1 })),
    mesh(lathe([[0.135, -0.65], [0.19, -1.1], [0.19, -1.4]]), metal("#e2c48a")),
    mesh(lathe([[0.185, -1.38], [0.24, -1.65], [0.17, -2.05], [0, -2.5]]), matte(C.red)),
  );
}

export function gift(color = C.purple) {
  const rib = mat(C.yellow, { roughness: 0.35 });
  const loop = (s) => {
    const curve = new THREE.CatmullRomCurve3([[0, 0, 0], [s * 0.5, 0.62, 0.06], [s * 1.08, 0.6, 0], [s * 0.95, 0.12, -0.02], [0, 0, 0]].map((p) => new THREE.Vector3(...p)), false, "centripetal");
    const flat = roundRect(0.07, 0.5, 0.03);
    return mesh(new THREE.ExtrudeGeometry(flat, { steps: 90, extrudePath: curve, curveSegments: 6 }), rib, [0, 1.42, 0]);
  };
  return group(
    mesh(rbox(2.5, 2.1, 2.5, 0.07), mat(color), [0, -0.35, 0]),
    mesh(rbox(2.74, 0.6, 2.74, 0.07), mat(color), [0, 1.02, 0]),
    mesh(rbox(0.5, 2.12, 2.54, 0.02), rib, [0, -0.35, 0]), mesh(rbox(2.54, 2.12, 0.5, 0.02), rib, [0, -0.35, 0]),
    mesh(rbox(0.5, 0.63, 2.78, 0.02), rib, [0, 1.02, 0]), mesh(rbox(2.78, 0.63, 0.5, 0.02), rib, [0, 1.02, 0]),
    loop(1), loop(-1), mesh(new THREE.SphereGeometry(0.25, 32, 32), rib, [0, 1.5, 0]),
  );
}

export function sharpener(color = C.green) {
  return group(
    mesh(rbox(1.5, 0.95, 0.75, 0.12), mat(color)),
    mesh(rbox(1.0, 0.5, 0.05, 0.02), metal(), [0.05, 0, 0.385], [0, 0, 0.12]),
    mesh(cyl(0.09, 0.09, 0.08), metal("#8d939c"), [0.05, 0, 0.42], [Math.PI / 2, 0, 0]),
    mesh(cyl(0.24, 0.24, 0.04), matte("#14532d"), [-0.745, 0, 0], [0, 0, Math.PI / 2]),
  );
}

export function sphere(color = C.sky) {
  return group(mesh(new THREE.SphereGeometry(1.4, 96, 96), mat(color, { roughness: 0.3, clearcoat: 0.7 })));
}
