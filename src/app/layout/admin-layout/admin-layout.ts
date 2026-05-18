import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';  // Import RouterModule
import { Header } from '../header/header'; // 👈 IMPORT HEADER COMPONENT
import { Sidebar } from '../sidebar/sidebar';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [CommonModule, RouterModule,Header,Sidebar],  // Add RouterModule here
  templateUrl: './admin-layout.html',
  styleUrls: ['./admin-layout.scss']
})
export class AdminLayout {
  sidebarCollapsed = false; // ✅ ADD THIS

  toggleSidebar() {
    this.sidebarCollapsed = !this.sidebarCollapsed;
  }
}