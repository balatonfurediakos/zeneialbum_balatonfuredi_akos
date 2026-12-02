/*
* File: app.routes.ts
* Author: Balatonfüredi Ákos
* Copyright: 2026, Balatonfüredi Ákos
* Group: Szoft II-E
* Date: 2026-12-02
* Github: https://github.com/balatonfurediakos
* Licenc: Külker
*/
import { Routes } from '@angular/router';
import { HomeComponent } from './home-component/home-component';
import { ToplistaComponent } from './toplista-component/toplista-component';
import { AboutComponent } from './about-component/about-component';


export const routes: Routes = [
    {
        path:'',
        component: HomeComponent
    },
    {
        path:'home',
        component: HomeComponent
    },
    {
        path:'toplista',
        component: ToplistaComponent
    },
    {
        path:'about',
        component: AboutComponent
    },
];
