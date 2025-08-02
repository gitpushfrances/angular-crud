import { Component, OnDestroy, OnInit } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { RouterModule } from '@angular/router'; // Added missing import
import { Associate } from '../../_shared/associate';
import { associateModel } from '../../../model/associate';
import { Subscription } from 'rxjs';
import { Add } from '../add/add';

@Component({
  selector: 'app-list',
  imports: [
    MatCardModule,
    MatButtonModule,
    MatTableModule,
    MatDialogModule,
    RouterModule // Added RouterModule for routerLink
  ],
  templateUrl: './list.html',
  styleUrl: './list.css'
})
export class List implements OnInit, OnDestroy {
  _list: associateModel[] = [];
  subs = new Subscription();
  displayHeaders = ['id', 'name', 'address','cl','status', 'actions'];
  datasource = new MatTableDataSource<associateModel>([]); // Initialize datasource

  constructor(private service: Associate,private dialog:MatDialog) { }

  GetallList() {
    const _sub = this.service.Getall().subscribe({
      next: (item) => {
        console.log('Data received:', item); // Debug log
        this._list = Array.isArray(item) ? item : [item];
        this.datasource.data = this._list; // Update datasource data
        console.log('Updated datasource:', this.datasource.data); // Debug log
      },
      error: (error) => {
        console.error('Error fetching data:', error); // Error handling
      }
    });
    this.subs.add(_sub); // Add subscription to subscription manager
  }

  ngOnInit(): void {
    this.GetallList();
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  add(){
    this.openPopup(0);
  }

  openPopup(id: number) {
    this.dialog.open(Add,{
      width:'40%',
      enterAnimationDuration: '500ms',
      exitAnimationDuration: '500ms'
    })
  }

}
