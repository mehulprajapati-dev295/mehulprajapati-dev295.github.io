import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { PROFILE } from '../data/portfolio';
import { Icon } from '../shared/icon';

@Component({
  selector: 'app-contact',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  protected readonly profile = PROFILE;
  protected readonly copyState = signal<'idle' | 'copied' | 'failed'>('idle');

  protected async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      this.copyState.set('copied');
    } catch {
      this.copyState.set('failed');
    }
    setTimeout(() => this.copyState.set('idle'), 2500);
  }
}
