import { Routes } from '@angular/router';

export const routes: Routes = [

    {
        path:'',
        loadComponent:()  => import('./Components/recipe/recipe').then(m=>m.Recipe)
    }
];
