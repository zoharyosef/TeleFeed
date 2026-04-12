import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';
import { Buffer } from 'buffer';

(window as any).Buffer = Buffer;
(window as any).process = { env: { DEBUG: undefined }, nextTick: function(fn: any) { setTimeout(fn, 0); } };
(window as any).global = window;

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));
