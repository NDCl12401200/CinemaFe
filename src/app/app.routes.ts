import { Routes } from '@angular/router';
import { Cinema } from './cinema/cinema';
import { Title } from '@angular/platform-browser';

export const routes: Routes = [
    { path: 'cinema', component: Cinema, title: 'Cinema' },
];
