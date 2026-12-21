import { Component, inject } from '@angular/core'
import { Router, RouterLink, RouterLinkActive } from '@angular/router'
import { AuthStore } from '@/app/core/services/store/auth-store'

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  private readonly router = inject(Router)
  protected readonly authStore = inject(AuthStore)

  protected onLogout(): void {
    this.authStore.clear()
    void this.router.navigate(['/login'])
  }
}
