import { Component } from '@angular/core'
import { RouterOutlet } from '@angular/router'
import { Header } from '@/app/layouts/components/header/header'

@Component({
  selector: 'app-main-layout',
  imports: [Header, RouterOutlet],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.css',
})
export default class MainLayout {}
