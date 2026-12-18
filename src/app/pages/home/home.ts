import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { ENVIRONMENT } from '@/app/core/tokens/environment';

@Component({
  selector: 'app-home',
  imports: [
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
  ],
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
