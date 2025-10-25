import { Routes } from '@angular/router';

export const routes: Routes = [
	{ path: '', loadComponent: () => import('./pages/gallery/gallery').then((m) => m.Gallery) },
	{ path: 'create', loadComponent: () => import('./pages/create-post/create-post').then((m) => m.CreatePost) },
	{ path: '**', redirectTo: '' },
];
