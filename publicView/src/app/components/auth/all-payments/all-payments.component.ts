import { Component, OnInit, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
// import { Payment } from '../models/payment.model';
// import { PAYMENTS_DATA } from '../data/payments.data';
export interface Payment {
  id: number;
  userId: number;
  userName?: string;
  amount: number;
  date: string;
  status: string;
  promocode: any;
  discountAmount?: number;
}
export const PAYMENTS_DATA: Payment[] = [
  { id: 1, userId: 101, userName: 'John Doe', amount: 150.00, date: '2024-01-15', status: 'Completed', promocode: 'WELCOME20', discountAmount: 30.00 },
  { id: 2, userId: 102, userName: 'Jane Smith', amount: 89.99, date: '2024-01-16', status: 'Pending', promocode: null, discountAmount: 0 },
  { id: 3, userId: 103, userName: 'Bob Johnson', amount: 200.50, date: '2024-01-17', status: 'Completed', promocode: 'SUMMER25', discountAmount: 50.13 },
  { id: 4, userId: 104, userName: 'Alice Brown', amount: 75.00, date: '2024-01-18', status: 'Failed', promocode: null, discountAmount: 0 },
  { id: 5, userId: 101, userName: 'John Doe', amount: 120.00, date: '2024-01-19', status: 'Completed', promocode: 'LOYALTY15', discountAmount: 18.00 },
  { id: 6, userId: 105, userName: 'Charlie Wilson', amount: 300.00, date: '2024-01-20', status: 'Completed', promocode: null, discountAmount: 0 },
  { id: 7, userId: 106, userName: 'Diana Prince', amount: 45.99, date: '2024-01-21', status: 'Completed', promocode: 'FIRST10', discountAmount: 4.60 },
  { id: 8, userId: 102, userName: 'Jane Smith', amount: 199.99, date: '2024-01-22', status: 'Pending', promocode: 'WINTER30', discountAmount: 60.00 },
  { id: 9, userId: 107, userName: 'Bruce Wayne', amount: 500.00, date: '2024-01-23', status: 'Completed', promocode: null, discountAmount: 0 },
  { id: 10, userId: 108, userName: 'Clark Kent', amount: 85.50, date: '2024-01-24', status: 'Completed', promocode: 'NEWUSER5', discountAmount: 4.28 },
  { id: 11, userId: 109, userName: 'Peter Parker', amount: 220.00, date: '2024-01-25', status: 'Completed', promocode: 'SPIDER25', discountAmount: 55.00 },
  { id: 12, userId: 110, userName: 'Tony Stark', amount: 1000.00, date: '2024-01-26', status: 'Completed', promocode: 'IRONMAN50', discountAmount: 500.00 }
];

@Component({
  selector: 'app-all-payments',
  // standalone: true,
  // imports: [],
  templateUrl: './all-payments.component.html',
  styleUrl: './all-payments.component.css'
})
export class AllPaymentsComponent implements OnInit {
  displayedColumns: string[] = ['id', 'userId', 'userName', 'amount', 'promocode', 'discountAmount', 'status', 'date'];
  dataSource: MatTableDataSource<Payment>;
  
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor() {
    this.dataSource = new MatTableDataSource(PAYMENTS_DATA);
  }

  ngOnInit(): void {}

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  getStatusClass(status: string): string {
    switch (status.toLowerCase()) {
      case 'completed':
        return 'status-completed';
      case 'pending':
        return 'status-pending';
      case 'failed':
        return 'status-failed';
      default:
        return '';
    }
  }
}