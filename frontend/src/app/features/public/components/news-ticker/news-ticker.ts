import { Component, OnInit, OnDestroy, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
interface NewsItem {
  id: number;
  html: string;
}

@Component({
  selector: 'app-news-ticker',
  standalone: true,
  templateUrl: './news-ticker.html',
  imports: [CommonModule],
  styleUrls: ['./news-ticker.scss']
})
export class NewsTicker implements OnInit, OnDestroy {
  @ViewChild('tickerContent') tickerContent!: ElementRef<HTMLDivElement>;

  isPaused = false;

  // News items — in a real app these come from a service/API
  newsItems: NewsItem[] = [
    {
      id: 1,
      html: `<strong><span class="text-danger">Attention:</span> news notice.</strong>
             Kindly click the <a href="#home" target="_blank" rel="noopener noreferrer">link</a> to proceed.`
    },
    {
      id: 2,
      html: `all new apdates will be anouced here, for more details please click the link below
             <a href="#home" aria-label="Click here for bank account details">Click here for detail</a>`
    },
    {
      id: 3,
      html: `<strong>Attention Another update</strong> news updates latest Kindly apply online.`
    }
  ];

  ngOnInit(): void {}

  ngOnDestroy(): void {}

  togglePause(): void {
    this.isPaused = !this.isPaused;
    if (this.tickerContent?.nativeElement) {
      this.tickerContent.nativeElement.style.animationPlayState = this.isPaused ? 'paused' : 'running';
    }
  }
}
