import { ComponentFixture } from '@angular/core/testing';
import { Routes } from '@angular/router';
import { MonsterListComponent } from './pages/memo-list/memo-list.component';
import { MemoFormComponent } from './pages/memoForm/memoForm.component';
import { NotfoundComponent } from './pages/notfound/notfound.component';
import { LoginComponent } from './pages/login/login.component';
import { authGuard } from './auth.guard';

export const routes: Routes = [{
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
},{
    path: 'home',
    canActivate: [authGuard],
    component: MonsterListComponent
},{
    path: 'login',
    component: LoginComponent
},
{
    path: 'memoForm',
    canActivate: [authGuard],
    children: [{
        path: '',
        component: MemoFormComponent
    },{
        path: ':memoId',
        component: MemoFormComponent,
        
    }
    ],
},
{
    path: '**',
    component: NotfoundComponent
}
];
