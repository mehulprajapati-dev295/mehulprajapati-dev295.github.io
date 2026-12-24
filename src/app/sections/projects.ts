import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PROJECTS } from '../data/portfolio';
import { Reveal } from '../shared/reveal';
import { ProjectVisual } from './project-visual';
import { SceneDocuments } from './scene-documents';
import { SceneWarehouse } from './scene-warehouse';

@Component({
  selector: 'app-projects',
  imports: [NgTemplateOutlet, ProjectVisual, Reveal, SceneDocuments, SceneWarehouse],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  /** The first two get a full-width scene each; the rest are cards. */
  protected readonly featured = PROJECTS.slice(0, 2);
  protected readonly others = PROJECTS.slice(2);
}
