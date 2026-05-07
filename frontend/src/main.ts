import 'zone.js';  // This is critical!
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';
import { provideRouter } from '@angular/router';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideHttpClient } from '@angular/common/http';
import { routes } from './app/app.routes';

const savedDarkMode = localStorage.getItem('darkMode');
if (savedDarkMode === 'enabled') {
  document.body.classList.add('dark-theme');
  document.documentElement.classList.add('dark-theme');
}

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),    
    provideAnimations(),        
    provideHttpClient()          // for API calls)
  ]
}).catch(err => console.error(err));