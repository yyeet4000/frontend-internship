import { Routes } from '@angular/router';

import { ExamplePageComponent } from '../pages';
import { ExampleApiService } from '../services';

export default [
  {
    path: '',
    component: ExamplePageComponent,
    providers: [ExampleApiService],
  },
] satisfies Routes;
