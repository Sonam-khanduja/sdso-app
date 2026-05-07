import { Component, HostListener } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

interface NavChild {
  label: string;
  route: string;
  icon: string;
}

interface NavItem {
  label: string;
  route: string;
  icon: string;
  children?: NavChild[];
}

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.html',
  imports: [CommonModule],
  styleUrls: ['./header.scss'],
})
export class Header {
  isMenuOpen   = false;
  openDropdown: string | null = null;

  constructor(private router: Router) {}

  get isLoginPage(): boolean {
    return this.router.url === '/login';
  }  // label of currently open dropdown

  navItems: NavItem[] = [
    { label: 'Home',         route: '/',          icon: 'fas fa-home' },
    {
      label: 'Services',
      route: '/services',
      icon: 'fas fa-concierge-bell',
      children: [
        { label: 'Apply Online',        route: '/services/apply',       icon: 'fas fa-laptop' },
        { label: 'Track Application',   route: '/services/track',       icon: 'fas fa-search-location' },
        { label: 'Pay Fees',            route: '/services/payment',     icon: 'fas fa-credit-card' },
        { label: 'RTI Request',         route: '/rti',                  icon: 'fas fa-file-alt' },
        { label: 'Grievance',           route: '/grievance',            icon: 'fas fa-headset' },
        { label: 'Tenders',             route: '/tenders',              icon: 'fas fa-gavel' },
      ]
    },
    { label: 'About Us',     route: '/about',     icon: 'fas fa-info-circle' },
    {
      label: 'Downloads',
      route: '/downloads',
      icon: 'fas fa-download',
      children: [
        { label: 'Forms & Applications', route: '/downloads/forms',     icon: 'fas fa-file-download' },
        { label: 'Reports & Documents',  route: '/downloads/reports',   icon: 'fas fa-file-pdf' },
        { label: 'Circulars & Orders',   route: '/downloads/circulars', icon: 'fas fa-scroll' },
        { label: 'Tender Documents',     route: '/downloads/tenders',   icon: 'fas fa-gavel' },
      ]
    },
    { label: 'Media & News', route: '/media',     icon: 'fas fa-newspaper' },
    { label: 'Data',         route: '/data',      icon: 'fas fa-database' },
  ];

  // Desktop: toggle on click, open on hover
  private closeTimer: ReturnType<typeof setTimeout> | null = null;

  toggleDropdown(label: string): void {
    this.openDropdown = this.openDropdown === label ? null : label;
  }

  openDropdownMenu(label: string): void {
    if (this.closeTimer) { clearTimeout(this.closeTimer); this.closeTimer = null; }
    this.openDropdown = label;
  }

  closeDropdownMenu(): void {
    this.closeTimer = setTimeout(() => {
      this.openDropdown = null;
    }, 120); // small delay so mouse can travel to the panel
  }

  // Mobile accordion
  mobileOpenDropdown: string | null = null;
  toggleMobileDropdown(label: string): void {
    this.mobileOpenDropdown = this.mobileOpenDropdown === label ? null : label;
  }

  toggleMenu(): void { this.isMenuOpen = !this.isMenuOpen; }
  closeMenu(): void  { this.isMenuOpen = false; this.mobileOpenDropdown = null; }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.openDropdown) { this.openDropdown = null; return; }
    if (this.isMenuOpen)   { this.isMenuOpen = false; }
  }

  @HostListener('document:click', ['$event'])
  onDocClick(e: MouseEvent): void {
    const target = e.target as HTMLElement;
    if (!target.closest('.gov-nav-dropdown')) {
      this.openDropdown = null;
    }
  }
}
