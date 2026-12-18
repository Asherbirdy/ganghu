import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ENVIRONMENT } from '@/app/core/tokens/environment';

@Component({
  selector: 'app-home',
  imports: [FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  protected readonly env = inject(ENVIRONMENT);
  protected readonly keyword = signal('');
  protected readonly submittedText = signal('');

  protected onSubmit(): void {
    this.submittedText.set(this.keyword().trim());
  }

  protected onReset(): void {
    this.keyword.set('');
    this.submittedText.set('');
  }
}
