import {
  Component, OnInit, OnDestroy, AfterViewInit,
  ElementRef, ViewChild, NgZone, ChangeDetectorRef
} from '@angular/core';
import { CommonModule } from '@angular/common';
export interface PartnerLogo {
  id: number;
  name: string;
  imageUrl: string;
  linkUrl: string;
}

export interface FooterLink {
  label: string;
  url: string;
  external?: boolean;
}

export interface FooterStats {
  totalVisitors: number | null;
  lastUpdated: string | null;
}

@Component({
  selector: 'app-site-footer',
  standalone: true,
  imports:[CommonModule],
  templateUrl: './site-footer.html',
  styleUrls: ['./site-footer.scss'],
})
export class SiteFooter implements OnInit, AfterViewInit, OnDestroy {

  @ViewChild('logoTrack') logoTrack!: ElementRef<HTMLDivElement>;

  currentYear = new Date().getFullYear();

  // ── Stats ────────────────────────────────────────────────────────────────
  stats: FooterStats = { totalVisitors: null, lastUpdated: null };
  statsLoading = true;
  statsError   = false;

  // ── Partner logos ─────────────────────────────────────────────────────────
  isPaused = false;

  private autoScrollId: number | null = null;
  /** px per animation frame (~60 fps → ~1.5 px/frame = ~90 px/s) */
  private readonly SCROLL_SPEED = 1.2;
  /** px to jump per arrow click */
  private readonly ARROW_STEP   = 220;

  partnerLogos: PartnerLogo[] = [
    { id: 1, name: 'Partner 1', imageUrl: 'assets/images/partners/digital-india-logo.png', linkUrl: 'https://www.digitalindia.gov.in/' },
    { id: 2, name: 'Partner 2', imageUrl: 'assets/images/partners/pm-india-logo.png',      linkUrl: 'https://www.pmindia.gov.in/en/' },
    { id: 3, name: 'Partner 3', imageUrl: 'assets/images/partners/Meity_logo.png',          linkUrl: 'https://www.meity.gov.in/' },
    { id: 4, name: 'Partner 4', imageUrl: 'assets/images/partners/mygov-footer-logo.png',  linkUrl: 'https://www.mygov.in/' },
    { id: 5, name: 'Partner 5', imageUrl: 'assets/images/partners/nic.png',                linkUrl: 'https://www.nic.gov.in/' },
    { id: 6, name: 'Partner 6', imageUrl: 'assets/images/partners/india-gov-logo.png',     linkUrl: 'https://www.india.gov.in/' },
    { id: 7, name: 'Partner 7', imageUrl: 'assets/images/partners/data-gov-logo.png',      linkUrl: 'https://www.data.gov.in/' },
  ];

  // Duplicate logos for seamless infinite loop
  get scrollLogos(): PartnerLogo[] {
    return [...this.partnerLogos, ...this.partnerLogos, ...this.partnerLogos];
  }

  constructor(private ngZone: NgZone, private cdr: ChangeDetectorRef) {}

  // ── Lifecycle ─────────────────────────────────────────────────────────────
  ngOnInit(): void {
    this.loadStats();
  }

  ngAfterViewInit(): void {
    // Start the auto-scroll loop outside Angular zone to avoid CD overhead
    this.ngZone.runOutsideAngular(() => {
      // Seed scroll position to the middle copy so we can scroll both ways
      const el = this.logoTrack.nativeElement;
      setTimeout(() => {
        el.scrollLeft = el.scrollWidth / 3;
        this.startAutoScroll();
      }, 100);
    });
  }

  ngOnDestroy(): void {
    this.stopAutoScroll();
  }

  // ── Hover pause ───────────────────────────────────────────────────────────
  onHover(hovered: boolean): void {
    this.isPaused = hovered;
    if (hovered) {
      this.stopAutoScroll();
    } else {
      this.ngZone.runOutsideAngular(() => this.startAutoScroll());
    }
  }

  // ── Arrow clicks ──────────────────────────────────────────────────────────
  scrollLeft(): void {
    const el = this.logoTrack?.nativeElement;
    if (!el) return;
    this.stopAutoScroll();
    el.scrollBy({ left: -this.ARROW_STEP, behavior: 'smooth' });
    // Resume auto-scroll after the smooth scroll settles (~400 ms)
    setTimeout(() => {
      if (!this.isPaused) {
        this.ngZone.runOutsideAngular(() => this.startAutoScroll());
      }
    }, 450);
  }

  scrollRight(): void {
    const el = this.logoTrack?.nativeElement;
    if (!el) return;
    this.stopAutoScroll();
    el.scrollBy({ left: this.ARROW_STEP, behavior: 'smooth' });
    setTimeout(() => {
      if (!this.isPaused) {
        this.ngZone.runOutsideAngular(() => this.startAutoScroll());
      }
    }, 450);
  }

  // ── Auto-scroll loop ──────────────────────────────────────────────────────
  private startAutoScroll(): void {
    this.stopAutoScroll();
    const tick = () => {
      const el = this.logoTrack?.nativeElement;
      if (!el) return;

      el.scrollLeft += this.SCROLL_SPEED;

      // Seamless loop: when we reach the end of the 2nd copy, jump back to the 1st copy
      const third = el.scrollWidth / 3;
      if (el.scrollLeft >= third * 2) {
        el.scrollLeft -= third;
      }

      this.autoScrollId = requestAnimationFrame(tick);
    };
    this.autoScrollId = requestAnimationFrame(tick);
  }

  private stopAutoScroll(): void {
    if (this.autoScrollId !== null) {
      cancelAnimationFrame(this.autoScrollId);
      this.autoScrollId = null;
    }
  }

  // ── Footer links ──────────────────────────────────────────────────────────
  usefulLinks: FooterLink[] = [
    { label: 'Home',     url: '/' },
    { label: 'About Us', url: '/about' },
    { label: 'Services', url: '/services' },
  ];

  policyLinks: FooterLink[] = [
    { label: 'Privacy Policy', url: '/privacy-policy' },
    { label: 'Terms of Use',   url: '/terms' },
    { label: 'Disclaimer',     url: '/disclaimer' },
  ];

  private loadStats(): void {
    this.statsLoading = true;
    this.statsError   = false;
    // Use Promise.resolve() so the state update runs as a microtask
    // after the current CD pass completes — prevents NG0100.
    Promise.resolve().then(() => {
      this.statsLoading = false;
      this.statsError   = true;
      this.cdr.markForCheck();
    });
  }
}

