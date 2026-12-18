import { Component, inject } from '@angular/core';
import { ENVIRONMENT } from '../../core/tokens/environment';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  protected readonly env = inject(ENVIRONMENT);
}
