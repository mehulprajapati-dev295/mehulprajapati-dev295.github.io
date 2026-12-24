import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PROFILE } from '../data/portfolio';

@Component({
  selector: 'app-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './footer.html',
  styles: `
    footer {
      border-top: 1px solid var(--line);
      padding-block: 1.75rem;
      font-size: 0.9375rem;
    }
    p {
      margin-block: 0;
    }
  `,
})
export class Footer {
  protected readonly year = new Date().getFullYear();
  protected readonly name = PROFILE.name;
}
