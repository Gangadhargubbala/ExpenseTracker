import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { LoginComponent } from './pages/login/login.component';
import { ManageExpensesComponent } from './expense-track/manage-expenses/manage-expenses.component';
import { AddAccountComponent } from './expense-track/add-account/add-account.component';
import { TransactionsComponent } from './expense-track/transactions/transactions.component';
import { LayoutComponent } from './layout/layout.component';


export const routes: Routes = [
    {
        path:'',
        redirectTo:'login',
        pathMatch:'full'
    },
    {
        path:'login',
        component:LoginComponent
    },
    {path:'',
        component:LayoutComponent,
        children:[
        {
        path:'dashboard',
        component:DashboardComponent
    },
    {
        path:'transaction',
        component:TransactionsComponent
    },
    {
        path:'addaccount',
        component:AddAccountComponent
    },
    {
        path:'manageexpenses',
        component:ManageExpensesComponent
    }
]
    }
];
