import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CORE_SKILLS, SKILLS } from '../data/portfolio';
import { Reveal } from '../shared/reveal';

@Component({
  selector: 'app-skills',
  imports: [Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
})
export class Skills {
  protected readonly core = CORE_SKILLS;
  protected readonly skills = SKILLS;
}
