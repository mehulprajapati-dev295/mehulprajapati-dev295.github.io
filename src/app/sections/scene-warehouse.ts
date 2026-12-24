import { ChangeDetectionStrategy, Component } from '@angular/core';

const SHELVES = [124, 244, 364];

/** Each box as [x, width, height, tone], shelf by shelf from the bottom up. */
const ROWS: [number, number, number, string][][] = [
  [
    [44, 62, 70, 'mid'],
    [112, 72, 48, 'light'],
    [214, 54, 40, 'light'],
    [274, 78, 76, 'mid'],
    [380, 88, 58, 'light'],
    [474, 48, 82, 'mid'],
  ],
  [
    [48, 84, 62, 'light'],
    [140, 46, 44, 'mid'],
    [232, 104, 88, 'printed'],
    [378, 58, 52, 'mid'],
    [444, 76, 70, 'light'],
  ],
  [
    [46, 50, 52, 'mid'],
    [102, 82, 36, 'light'],
    [216, 70, 64, 'mid'],
    [292, 58, 40, 'light'],
    [396, 96, 72, 'mid'],
  ],
];

/** Racking that fills up box by box, ending with one carrying a printed logo. */
@Component({
  selector: 'app-scene-warehouse',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './scene-warehouse.html',
  styleUrl: './scene-warehouse.scss',
})
export class SceneWarehouse {
  protected readonly shelves = SHELVES;
  protected readonly uprights = [28, 196, 362, 528];
  protected readonly boxes = ROWS.flatMap((row, i) =>
    row.map(([x, width, height, tone]) => ({
      x,
      y: SHELVES[SHELVES.length - 1 - i] - height,
      width,
      height,
      tone,
    })),
  ).map((box, index, all) => ({ ...box, order: box.tone === 'printed' ? all.length + 2 : index }));
}
