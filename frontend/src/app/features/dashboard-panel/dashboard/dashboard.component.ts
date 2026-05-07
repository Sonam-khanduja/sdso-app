import { Component } from '@angular/core';
import { MATERIAL_MODULES } from '../../../shared/material.imports';
import { MatCardModule } from '@angular/material/card';
import { MtxGridModule } from '@ng-matero/extensions/grid';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    ...MATERIAL_MODULES,MatCardModule,MtxGridModule,CommonModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrls : ['./dashboard.component.scss']
})
export class DashboardComponent { 
  statsCards = [
    { title: 'Users', value: 1200, trend: '+12%', icon: 'people', iconClass: 'blue' },
    { title: 'Orders', value: 340, trend: '+5%', icon: 'shopping_cart', iconClass: 'green' },
    { title: 'Revenue', value: '$12K', trend: '+8%', icon: 'attach_money', iconClass: 'orange' },
    { title: 'Visits', value: '8.2K', trend: '-2%', icon: 'show_chart', iconClass: 'red' }
  ];

  recentData = [
    { name: 'User Login', status: 'Success', time: '10:30 AM' },
    { name: 'Order Created', status: 'Pending', time: '11:00 AM' }
  ];

  gridColumns = [
    { header: 'Name', field: 'name' },
    { header: 'Status', field: 'status' },
    { header: 'Time', field: 'time' }
  ];
}