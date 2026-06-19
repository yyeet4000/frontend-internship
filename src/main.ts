import { bootstrapApplication } from '@angular/platform-browser';

import { appConfig } from './app/root/app.config';
import { AppComponent } from './app/root/root-page/app.component';

bootstrapApplication(AppComponent, appConfig)
  .catch((error: unknown) => console.error(error));
