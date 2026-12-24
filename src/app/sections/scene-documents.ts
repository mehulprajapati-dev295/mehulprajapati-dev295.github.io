import { ChangeDetectionStrategy, Component } from '@angular/core';

/** Fixed, untidy angles for the starting pile. */
const TILT = [-14, 9, -5, 17, 6, -11, 13, -3, -18, 4, 11, -8];
const PILE = { x: 223, y: 120 };

/** A pile of mixed paperwork that sorts itself into three sets when scrolled into view. */
@Component({
  selector: 'app-scene-documents',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './scene-documents.html',
  styleUrl: './scene-documents.scss',
})
export class SceneDocuments {
  protected readonly trays = [40, 214, 388];
  protected readonly pages = ['teal', 'amber', 'navy'].flatMap((tone, tray) =>
    [0, 1, 2, 3].map((position) => {
      const index = tray * 4 + position;
      const x = this.trays[tray] + position * 6;
      const y = 40 + position * 46;
      return {
        tone,
        x,
        y,
        // Deal the pages out one tray at a time, like a person would.
        order: position * 3 + tray,
        dx: PILE.x - x + (index % 3) * 9 - 9,
        dy: PILE.y - y + (index % 4) * 7 - 10,
        tilt: TILT[index],
      };
    }),
  );
}
