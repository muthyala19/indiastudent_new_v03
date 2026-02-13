import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import 'zone.js';  // ✅ Required by Angular

import { AppModule } from './app/app.module';

console.log('Bootstrapping AppModule...');
platformBrowserDynamic().bootstrapModule(AppModule)
  .catch(err => console.error(err));
