import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Nav } from '../../components/nav/nav';
import { Hero } from '../../components/hero/hero';
import { Projects } from '../../components/projects/projects';
import { About } from '../../components/about/about';
import { Contact } from '../../components/contact/contact';

@Component({
  selector: 'app-home',
  imports: [Nav, Hero, Projects, About, Contact],
  templateUrl: './home.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {}
