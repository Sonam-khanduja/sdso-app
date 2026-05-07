import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
// import { Header } from '../components/header/header';


@Component({
  selector: 'app-public-layout',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './public-layout.component.html',
styleUrls: ['./public-layout.component.scss']
})
export class PublicLayoutComponent {}