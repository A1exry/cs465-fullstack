// /app_admin/src/app/app.ts
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './navbar/navbar'; // <-- make sure this path exists

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent], // <-- include navbar here
  templateUrl: './app.html',                // you said this file exists
  // styleUrls: ['./app.component.css'],    // remove or point to a real file
})
export class App {}