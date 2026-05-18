import { Routes } from '@angular/router';
import { Dashboard } from './pages/dashboard/dashboard';
import { AdminLayout } from './layout/admin-layout/admin-layout';
import { authGuard } from './core/guards/auth-guard';
import { Students } from './pages/students/students';
import { Classes } from './pages/classes/classes';
import { Login } from './pages/login/login';
import { Sessions } from './pages/sessions/sessions';
import { Sections } from './pages/master/sections/sections';
import { FeeFrequencies } from './pages/master/fee-frequencies/fee-frequencies';
import { FeeTypes } from './pages/master/fee-types/fee-types';
import { AppSettings } from './pages/master/app-settings/app-settings';
import { Classmaster } from './pages/master/classmaster/classmaster';
import { ClassStreams } from './pages/master/class-streams/class-streams';
import { ConcessionTypes } from './pages/master/concession-types/concession-types';
import { StudentCategories } from './pages/master/student-categories/student-categories';
import { TransportRoutes } from './pages/master/transport-routes/transport-routes';
import { FeeStructures } from './pages/master/fee-structures/fee-structures';

export const routes: Routes = [
  {
    path: '',
    component: AdminLayout,
    canActivate: [authGuard],
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },

      {
        path: 'dashboard',
        component: Dashboard
      },

      {
        path: 'students',
        component: Students
      },

      {
        path: 'classes',
        component: Classes
      },

      {
        path: 'sessions',
        component: Sessions
      },

      // MASTER MODULE
      {
        path: 'master',
        children: [
          {
            path: 'sections',
            component: Sections
          },
          {
            path: 'fee-types',
            component: FeeTypes
          },
          {
            path: 'fee-structures',
            component: FeeStructures
          },
          {
            path: 'app-settings',
            component: AppSettings
          },
          {
            path: 'fee-frequencies',
            component: FeeFrequencies
          },
          {
            path: 'classmaster',
            component: Classmaster
          },
          {
            path: 'class-streams',
            component: ClassStreams
          },
          {
            path: 'concession-types',
            component: ConcessionTypes
          },
          {
            path: 'student-categories',
            component: StudentCategories
          },
          {
            path: 'transport-routes',
            component: TransportRoutes
          }
        ]
      },

      // FEES MODULE
      {
        path: 'fees',
        children: [
          {
            path: '',
            redirectTo: 'collect',
            pathMatch: 'full'
          },
          {
            path: 'collect',
            loadComponent: () =>
              import('./pages/fees/collect/collect')
                .then(m => m.Collect)
          },
          {
            path: 'demand',
            loadComponent: () =>
              import('./pages/fees/demand/demand')
                .then(m => m.Demand)
          },
          {
            path: 'setup',
            loadComponent: () =>
              import('./pages/fees/setup/setup')
                .then(m => m.Setup)
          },
          {
            path: 'late-rules',
            loadComponent: () =>
              import('./pages/fees/late-rules/late-rules')
                .then(m => m.LateRules)
          },
          {
            path: 'receipts',
            loadComponent: () =>
              import('./pages/fees/receipts/receipts')
                .then(m => m.Receipts)
          }
        ]
      }
    ]
  },

  {
    path: 'login',
    component: Login
  },

  {
    path: '**',
    redirectTo: 'dashboard'
  }
];