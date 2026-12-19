import { Routes } from '@angular/router';
import { HOME } from './home/home';
import { ABOUT } from './about/about';
import { Services } from './services/services';
import { CONTACT } from './contact/contact';

export const routes: Routes = [
  { path: '', component: HOME },
  { path: 'home', component: HOME },
  { path: 'about', component: ABOUT },
  { path: 'services', component: Services },
  { path: 'contact', component: CONTACT },
];