import { Component } from '@angular/core'
import { RouterOutlet } from '@angular/router'
import { Header } from '@/app/shared/components/common/header/header'

@Component({
  selector: 'app-main-layout',
  imports: [Header, RouterOutlet],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.css',
})
export default class MainLayout {}
