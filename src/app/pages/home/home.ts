import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Nav } from '../../components/nav/nav';
import { Hero } from '../../components/hero/hero';
import { Projects } from '../../components/projects/projects';

@Component({
  selector: 'app-home',
  imports: [Nav, Hero, Projects],
  templateUrl: './home.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {}
