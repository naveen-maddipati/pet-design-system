import { Component, signal } from '@angular/core';
import { 
  ContainerComponent, 
  GridComponent, 
  StackComponent,
  ButtonComponent
} from '../../dist/design-system';

@Component({
  selector: 'app-root',
  imports: [
    ContainerComponent, 
    GridComponent, 
    StackComponent,
    ButtonComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('Pet Design System Showcase');
}
