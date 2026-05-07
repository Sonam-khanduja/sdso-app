import { Component, OnInit,signal, OnDestroy, Renderer2, NgZone } from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-accessibility-bar',
  standalone: true,
  imports:[
        CommonModule,
        FormsModule
  ],
  templateUrl: './accessibility-bar.html',
  styleUrls: ['./accessibility-bar.scss'],
})
export class AccessibilityBar implements OnInit, OnDestroy {

  // Clock
  currentTime = signal('');
  // private clockInterval: ReturnType<typeof setInterval> | null = null;
private clockInterval: any ;
  // Search
  isSearchOpen = false;
  searchQuery = '';

  // Font size
  currentFontSize: 'sm' | 'md' | 'lg' | 'xl' = 'md';
  private fontSizes: Array<'sm' | 'md' | 'lg' | 'xl'> = ['sm', 'md', 'lg', 'xl'];
  private fontSizeLabels: Record<string, string> = {
    sm: 'Small text', md: 'Normal text', lg: 'Large text', xl: 'Extra large text'
  };

  // Language
  currentLang: 'EN' | 'PA' = 'EN';
// currentTime: any;
  currentLangLabel = 'ਪੰਜਾਬੀ';

  constructor(private renderer: Renderer2, private ngZone: NgZone) {}



  ngOnInit(): void {
    // Restore saved font size
    const saved = localStorage.getItem('gov-font-size') as 'sm' | 'md' | 'lg' | 'xl' | null;
    if (saved && this.fontSizes.includes(saved)) {
      this.currentFontSize = saved;
      this.applyFontSize(saved);
    }
    // Start clock — run outside Angular zone so the 1-second tick never
    // triggers a CD cycle. Signals schedule their own async notification,
    // so ngZone.run() is NOT needed and would cause NG0100.
    this.updateClock();
    this.ngZone.runOutsideAngular(() => {
      this.clockInterval = setInterval(() => this.updateClock(), 1000);
    });
  }

  ngOnDestroy(): void {
    if (this.clockInterval) clearInterval(this.clockInterval);
  }

  

  private updateClock(): void {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');
    // this.currentTime= `${hh}:${mm}:${ss}`;
    this.currentTime.set(`${hh}:${mm}:${ss}`);
  }

  toggleSearch(): void {
    this.isSearchOpen = !this.isSearchOpen;
    if (this.isSearchOpen) {
      setTimeout(() => document.getElementById('acc-search-input')?.focus(), 100);
    }
  }

  onSearch(event: Event): void {
    event.preventDefault();
    if (this.searchQuery.trim()) console.log('Search:', this.searchQuery);
  }

  increaseFontSize(): void {
    const idx = this.fontSizes.indexOf(this.currentFontSize);
    if (idx < this.fontSizes.length - 1) {
      this.currentFontSize = this.fontSizes[idx + 1];
      this.applyFontSize(this.currentFontSize);
    }
  }

  decreaseFontSize(): void {
    const idx = this.fontSizes.indexOf(this.currentFontSize);
    if (idx > 0) {
      this.currentFontSize = this.fontSizes[idx - 1];
      this.applyFontSize(this.currentFontSize);
    }
  }

  // resetFontSize(): void {
  //   this.currentFontSize = 'md';
  //   this.applyFontSize('md');
  // }

  private applyFontSize(size: string): void {
    const root = document.documentElement;
    this.fontSizes.forEach(s => this.renderer.removeClass(root, `text-size-${s}`));
    this.renderer.addClass(root, `text-size-${size}`);
    localStorage.setItem('gov-font-size', size);
  }

  getFontSizeLabel(): string {
    return this.fontSizeLabels[this.currentFontSize];
  }

  toggleLanguage(): void {
    this.currentLang = this.currentLang === 'EN' ? 'PA' : 'EN';
    this.currentLangLabel = this.currentLang === 'EN' ? 'ਪੰਜਾਬੀ' : 'English';
  }
}
