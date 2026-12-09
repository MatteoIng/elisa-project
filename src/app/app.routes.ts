import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { NailsComponent } from './pages/nails/nails.component';
import { BagsComponent } from './pages/bags/bags.component';
import { DecorationsComponent } from './pages/decorations/decorations.component';
import { AboutComponent } from './pages/about/about.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'unghie', component: NailsComponent },
  { path: 'borse', component: BagsComponent },
  { path: 'creazioni', component: DecorationsComponent },
  { path: 'decorazioni', redirectTo: 'creazioni', pathMatch: 'full' },
  { path: 'chi-sono', component: AboutComponent },
  { path: '**', redirectTo: '' }
];
