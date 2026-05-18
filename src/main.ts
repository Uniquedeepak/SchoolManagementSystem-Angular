import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';  // Ensure the path is correct
import { App } from './app/app';  // Ensure the path to the main component is correct

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));