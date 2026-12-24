import { ChangeDetectionStrategy, Component } from '@angular/core';
import { JOBS } from '../data/portfolio';
import { Reveal } from '../shared/reveal';
import { careerScale } from './career-scale';

@Component({
  selector: 'app-experience',
  imports: [Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
})
export class Experience {
  protected readonly scale = careerScale(JOBS, new Date());
}
