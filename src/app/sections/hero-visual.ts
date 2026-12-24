import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { PROJECTS } from '../data/portfolio';

type Point = [x: number, y: number];

/** Projects plate coordinates (0–10 on each axis, z in pixels) to an isometric view. */
const iso = (x: number, y: number, z: number): Point => [
  +((x - y) * 15.6).toFixed(1),
  +((x + y) * 9 - z).toFixed(1),
];
const join = (...points: Point[]) => points.map((p) => p.join(',')).join(' ');

/** A flat rectangle lying on a plate. */
const tile = (x: number, y: number, w: number, d: number, z: number) =>
  join(iso(x, y, z), iso(x + w, y, z), iso(x + w, y + d, z), iso(x, y + d, z));

/** A box with its three visible faces. */
const box = (x: number, y: number, w: number, d: number, h: number, z: number, accent = false) => ({
  accent,
  top: tile(x, y, w, d, z + h),
  left: join(
    iso(x, y + d, z + h),
    iso(x + w, y + d, z + h),
    iso(x + w, y + d, z),
    iso(x, y + d, z),
  ),
  right: join(
    iso(x + w, y, z + h),
    iso(x + w, y + d, z + h),
    iso(x + w, y + d, z),
    iso(x + w, y, z),
  ),
});

const PLATE = 7;
const Z = { data: 0, api: 128, ui: 256 };

const STORE_HEIGHTS = [
  [30, 14, 22, 10],
  [18, 34, 12, 26],
  [12, 20, 28, 14],
  [24, 10, 16, 20],
];
const stores = STORE_HEIGHTS.flatMap((row, i) =>
  row.map((h, j) => box(0.9 + i * 2.2, 0.9 + j * 2.2, 1.6, 1.6, h, PLATE, h >= 28)),
);

const services: Point[] = [
  [1.8, 5],
  [5, 1.8],
  [5, 5],
  [8.2, 5],
  [5, 8.2],
];
const route = (...points: Point[]) => join(...points.map(([x, y]) => iso(x, y, Z.api + PLATE)));

/** Top and height of the SVG viewBox, used to line the HTML labels up with the plates. */
const VIEW_TOP = -284;
const VIEW_HEIGHT = 476;

const usedIn = (...tech: string[]) =>
  PROJECTS.filter((project) => project.stack.some((item) => tech.includes(item))).map(
    ({ id, name, shortName }) => ({ id, name: shortName ?? name }),
  );

/**
 * Three stacked layers (interface, services, data) standing in for full stack work.
 * Picking a layer lifts it and lists the projects that used it.
 */
@Component({
  selector: 'app-hero-visual',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero-visual.html',
  styleUrl: './hero-visual.scss',
})
export class HeroVisual {
  protected readonly viewBox = `-160 ${VIEW_TOP} 320 ${VIEW_HEIGHT}`;
  protected readonly selected = signal<string | null>(null);
  protected readonly selectedLayer = computed(() =>
    this.layers.find((layer) => layer.label === this.selected()),
  );

  protected hover(event: PointerEvent, label: string): void {
    if (event.pointerType === 'mouse') this.selected.set(label);
  }

  protected readonly layers = [
    {
      label: 'PostgreSQL, MongoDB',
      projects: usedIn('PostgreSQL', 'MongoDB'),
      z: Z.data,
      routes: [] as string[],
      tiles: [] as { kind: string; points: string }[],
      boxes: stores,
    },
    {
      label: 'Node.js, NestJS',
      projects: usedIn('Node.js', 'NestJS'),
      z: Z.api,
      routes: [
        route([1.8, 5], [8.2, 5]),
        route([5, 1.8], [5, 8.2]),
        route([1.8, 5], [1.8, 1.8], [5, 1.8]),
        route([8.2, 5], [8.2, 8.2], [5, 8.2]),
      ],
      tiles: [],
      boxes: services.map(([x, y]) => {
        const hub = x === 5 && y === 5;
        const size = hub ? 2.2 : 1.3;
        return box(x - size / 2, y - size / 2, size, size, hub ? 20 : 11, Z.api + PLATE, hub);
      }),
    },
    {
      label: 'Angular',
      projects: usedIn('Angular'),
      z: Z.ui,
      routes: [],
      tiles: [
        { kind: 'ui-strong', points: tile(0.7, 0.7, 8.6, 1, Z.ui + PLATE) },
        { kind: 'ui-soft', points: tile(0.7, 2.2, 1.9, 7.1, Z.ui + PLATE) },
        { kind: 'ui-accent', points: tile(3.1, 2.2, 2.9, 2.6, Z.ui + PLATE) },
        { kind: 'ui-soft', points: tile(6.4, 2.2, 2.9, 2.6, Z.ui + PLATE) },
        ...[0, 1, 2, 3].map((row) => ({
          kind: 'ui-soft',
          points: tile(3.1, 5.3 + row * 1.05, 6.2, 0.7, Z.ui + PLATE),
        })),
      ],
      boxes: [],
    },
  ].map((layer) => ({
    ...layer,
    plate: box(0, 0, 10, 10, PLATE, layer.z),
    labelTop: ((90 - layer.z - PLATE / 2 - VIEW_TOP) / VIEW_HEIGHT) * 100,
    // How far the plate drops when the stack is closed, before the opening animation.
    drop: layer.z * 0.75,
    // Dashed uprights joining this plate to the one below it.
    risers:
      layer.z === 0
        ? []
        : [iso(0, 10, layer.z), iso(10, 0, layer.z)].map(([x, y]) => ({
            x,
            y1: y,
            y2: y + 128 - PLATE,
          })),
  }));

  /** Top layer first, so keyboard order matches what is on screen. */
  protected readonly labels = [...this.layers].reverse();
}
