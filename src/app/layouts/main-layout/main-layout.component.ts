import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';

// Shell layout with a fixed left sidebar.
// Main content uses ml-16 to clear the collapsed sidebar width (4rem = 64px).
// On mobile the sidebar is hidden and a bottom bar is shown instead (pb-16 clears it).
@Component({
  selector: 'app-main-layout',
  imports: [RouterOutlet, NavbarComponent],
  template: `
    <app-navbar />
    <main class="ml-0 sm:ml-16 min-h-screen bg-surface-900 pb-16 sm:pb-0">
      <router-outlet />
    </main>
  `,
})
export class MainLayoutComponent {}
