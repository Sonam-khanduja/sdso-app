import { Component,ViewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatSidenavModule } from '@angular/material/sidenav';
import { SidebarComponent } from './sidebar/sidebar.component';
import { ToolbarComponent } from './toolbar/toolbar.component';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';
import { MatSidenav } from '@angular/material/sidenav';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [
    RouterOutlet,
    MatSidenavModule,
    SidebarComponent,
    ToolbarComponent,
    MatToolbarModule,
    MatIconModule,
    MatListModule,
    MatButtonModule,
    MatMenuModule,
    MatDividerModule

  ],
  templateUrl: './admin-layout.component.html',
  styleUrls: ['./admin-layout.component.scss']
})
export class AdminLayoutComponent {


   @ViewChild('sidenav') sidenav!: MatSidenav;

  isDarkMode: boolean = false;
  logoPath: string = 'assets/images/logo.png';
  isSidebarOpen = true;

  constructor() {
    // TEMPORARY: Auto-login as admin for testing
    // if (!this.authService.isAuthenticated()) {
    //   this.authService.login('admin', 'admin123');
      console.log('Auto-login as admin for testing');
    // }
  }

  ngOnInit() {
    //  Get initial theme value as boolean
    // this.isDarkMode = this.themeService.isDarkMode();
    console.log('Initial theme, isDarkMode:', this.isDarkMode);
  }

  toggleTheme() {
   
    // this.themeService.toggleTheme();
    // // Update local boolean after toggling
    // this.isDarkMode = this.themeService.isDarkMode();
    console.log('Theme toggled, isDarkMode:', this.isDarkMode);
  }

  private updateLogoPath() {
    this.logoPath = 'assets/images/logo.png';
  }

  onNavItemClick(sidenav: any) {
    if (window.innerWidth < 768) {
      sidenav.close();
      this.isSidebarOpen = false;
    }
  }

  toggleSidebar(sidenav: any) {
    sidenav.toggle();
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  logout() {
    if (confirm('Are you sure you want to logout?')) {
      console.log('Logout clicked');
      // this.authService.logout();
    }
  }

  onMenuClick(): void {
    if (window.innerWidth < 768 && this.sidenav) {
      this.sidenav.close();
      this.isSidebarOpen = false;
    }
  }
}