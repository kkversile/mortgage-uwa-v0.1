import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <router-outlet></router-outlet>
    <footer class="demo-footer">
      <a href="https://dhisoft.in/services/enterprise-workflows">Built by DHISOFT</a>
    </footer>
  `,
})
export class AppComponent {}
