import { Component, Input } from '@angular/core';

import { CommonModule } from '@angular/common';

import { MatListModule } from '@angular/material/list';

import { MatIconModule } from '@angular/material/icon';

import { MatTooltipModule } from '@angular/material/tooltip';

import {
  RouterModule,
  Router
} from '@angular/router';

@Component({
  selector: 'app-sidebar',

  standalone: true,

  imports: [
    CommonModule,
    RouterModule,
    MatListModule,
    MatIconModule,
    MatTooltipModule
  ],

  templateUrl: './sidebar.html',

  styleUrls: ['./sidebar.scss']
})
export class Sidebar {

  @Input()
  collapsed: boolean = false;

  masterOpen = true;

  feeOpen = true;

  constructor(
    private router: Router
  ) {}

  ngOnInit() {

    this.masterOpen =
      this.isMasterActive();

    this.feeOpen =
      this.isFeeActive();
  }

  isMasterActive(): boolean {

    return this.router.url
      .includes('/master');
  }

  isFeeActive(): boolean {

    return this.router.url
      .includes('/fees');
  }
}