
import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
// import { Referral } from '../../models/referral.model';
// import { REFERRAL_DATA } from '../../data/referral.data';
export interface Referral {
  id: number;
  name: string;
  email: string;
  phone: string;
  dateTimeOfRegister: string; // ISO string or formatted date-time
}

// import { Referral } from './referral.model';

export const REFERRAL_DATA: Referral[] = [
  {
    id: 1,
    name: 'Sarah Johnson',
    email: 'sarah.j@email.com',
    phone: '+91 9876543210',
    dateTimeOfRegister: '2024-01-10T09:30:00'
  },
  {
    id: 2,
    name: 'Mike Chen',
    email: 'mike.chen@email.com',
    phone: '+91 9123456780',
    dateTimeOfRegister: '2024-01-25T11:15:00'
  },
  {
    id: 3,
    name: 'Emily Davis',
    email: 'emily.d@email.com',
    phone: '+91 9988776655',
    dateTimeOfRegister: '2024-02-05T14:45:00'
  },
  {
    id: 4,
    name: 'David Wilson',
    email: 'david.w@email.com',
    phone: '+91 9876501234',
    dateTimeOfRegister: '2024-02-12T16:20:00'
  }
];
 
@Component({
  selector: 'app-referral-tracker',
  // standalone: true,
  // imports: [],
  templateUrl: './referral-tracker.component.html',
  styleUrl: './referral-tracker.component.css'
})
export class ReferralTrackerComponent implements OnInit {
  // @Input() refData = [];
  @Input() 
  set refData(value: any) {
     this.dataSource = new MatTableDataSource(value);
  }

   displayedColumns: string[] = [
    'name', 
    'email', 
    'phone', 
    'dateTimeOfRegister'
  ];
  
  // dataSource: MatTableDataSource<Referral>;
  dataSource: any;
  totalCommission = 0;
  paidCommission = 0;
  pendingCommission = 0;
  
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor() {
    // this.dataSource = new MatTableDataSource(this.refData);
  }

  ngOnInit(): void {
    console.log('------------', this.refData);
    this.calculateCommissionStats();
  }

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

  calculateCommissionStats() {
    // this.totalCommission = REFERRAL_DATA.reduce((sum, referral) => sum + referral.commissionAmount, 0);
    // this.paidCommission = REFERRAL_DATA
    //   .filter(ref => ref.commissionStatus === 'Paid')
    //   .reduce((sum, referral) => sum + referral.commissionAmount, 0);
    // this.pendingCommission = REFERRAL_DATA
    //   .filter(ref => ref.commissionStatus === 'Pending' || ref.commissionStatus === 'Approved')
    //   .reduce((sum, referral) => sum + referral.commissionAmount, 0);
  }

  getStatusClass(status: string): string {
    switch (status.toLowerCase()) {
      case 'paid': return 'status-paid';
      case 'approved': return 'status-approved';
      case 'pending': return 'status-pending';
      case 'rejected': return 'status-rejected';
      default: return '';
    }
  }

  getApplicationStatusClass(status: string): string {
    switch (status.toLowerCase()) {
      case 'hired': return 'status-hired';
      case 'interviewing': return 'status-interviewing';
      case 'applied': return 'status-applied';
      case 'rejected': return 'status-rejected';
      default: return '';
    }
  }
}