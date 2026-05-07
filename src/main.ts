import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { Locator } from './app/locator/locator';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));

bootstrapApplication(Locator, appConfig)
  .catch((err) => console.error(err));