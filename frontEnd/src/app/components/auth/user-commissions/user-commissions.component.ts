import { HttpClient } from '@angular/common/http';
import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { ConfigService } from '../../../config.service';
// import { UserCommission, UserAccount } from '../../models/user-commission.model';
// import { USER_COMMISSIONS_DATA, USER_ACCOUNTS, USERS } from '../../data/user-commissions.data';

export interface UserCommission {
  id: number;
  referralId: string;
  referredUserId: number;
  referredUserName: string;
  referredUserEmail: string;
  position: string;
  referralDate: string;
  hireDate: string;
  commissionAmount: number;
  commissionStatus: 'Pending' | 'Approved' | 'Paid' | 'Rejected';
  commissionReceivedDate?: string;
  applicationStatus: 'Applied' | 'Interviewing' | 'Hired' | 'Rejected';
  userId: number; // The user who referred this candidate
}

export interface UserAccount {
  userId: number;
  userName: string;
  email: string;
  bankAccount?: string;
  paypalEmail?: string;
  upiId?: string;
  paymentMethod: 'Bank Transfer' | 'PayPal' | 'UPI' | 'Crypto';
}
// import { UserCommission, UserAccount } from './user-commission.model';

export const USER_COMMISSIONS_DATA: UserCommission[] = [
  // {
  //   id: 1,
  //   referralId: 'REF-001',
  //   referredUserId: 1001,
  //   referredUserName: 'Sarah Johnson',
  //   referredUserEmail: 'sarah.j@email.com',
  //   position: 'Senior Developer',
  //   referralDate: '2024-01-10',
  //   hireDate: '2024-02-15',
  //   commissionAmount: 2500,
  //   commissionStatus: 'Paid',
  //   commissionReceivedDate: '2024-03-01',
  //   applicationStatus: 'Hired',
  //   userId: 101
  // }
];

export const USER_ACCOUNTS: UserAccount[] = [
  {
    userId: 101,
    userName: 'John Doe',
    email: 'john.doe@email.com',
    bankAccount: 'XXXX-XXXX-XXXX-1234',
    paypalEmail: 'john.doe@paypal.com',
    paymentMethod: 'PayPal'
  }
];

export const USERS = [
  { id: 101, name: 'John Doe' }
];



@Component({
  selector: 'app-user-commissions',
  // standalone: true,
  // imports: [],
  templateUrl: './user-commissions.component.html',
  styleUrl: './user-commissions.component.css'
})



export class UserCommissionsComponent implements OnInit {
  users = USERS;
  selectedUserId: number | null = null;
  
  displayedColumns: string[] = [
  'id',
  'user_id',
  'user_name',
  'referName',
  'date',
  'commission',
  'settlement',
  'actions'
];

  
  dataSource: MatTableDataSource<UserCommission>;
  paymentForm: FormGroup;
  showPaymentModal = false;
  selectedCommission: UserCommission | null = null;
  userAccount: UserAccount | null = null;

  totalCommission = 0;
  paidCommission = 0;
  pendingCommission = 0;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  tableData: any = [];


  constructor(private fb: FormBuilder,
    private http: HttpClient, private config: ConfigService
  ) {
    this.dataSource = new MatTableDataSource(USER_COMMISSIONS_DATA);
    this.paymentForm = this.fb.group({
      amount: ['', [Validators.required, Validators.min(1)]],
      paymentMethod: ['', Validators.required],
      notes: ['']
    });
  }

  ngOnInit(): void {
    this.getAllCommissions();
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  onUserChange(userId: number): void {
    this.selectedUserId = userId;
    this.filterCommissions();
    this.calculateStats();
  }

  filterCommissions(): void {
    if (this.selectedUserId) {
      this.dataSource.data = USER_COMMISSIONS_DATA.filter(
        commission => commission.userId === this.selectedUserId
      );
    } else {
      this.dataSource.data = USER_COMMISSIONS_DATA;
    }
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  calculateStats(): void {
    const commissions = this.selectedUserId 
      ? USER_COMMISSIONS_DATA.filter(c => c.userId === this.selectedUserId)
      : USER_COMMISSIONS_DATA;

    this.totalCommission = commissions.reduce((sum, commission) => sum + commission.commissionAmount, 0);
    this.paidCommission = commissions
      .filter(c => c.commissionStatus === 'Paid')
      .reduce((sum, commission) => sum + commission.commissionAmount, 0);
    this.pendingCommission = commissions
      .filter(c => c.commissionStatus === 'Pending' || c.commissionStatus === 'Approved')
      .reduce((sum, commission) => sum + commission.commissionAmount, 0);
  }

  openPaymentModal(commission: UserCommission): void {
    this.selectedCommission = commission;
    this.userAccount = USER_ACCOUNTS.find(acc => acc.userId === commission.userId) || null;
    
    this.paymentForm.patchValue({
      amount: commission.commissionAmount,
      paymentMethod: this.userAccount?.paymentMethod || ''
    });

    this.showPaymentModal = true;
  }

  closePaymentModal(): void {
    this.showPaymentModal = false;
    this.selectedCommission = null;
    this.userAccount = null;
    this.paymentForm.reset();
  }

  processPayment(): void {
    if (this.paymentForm.valid && this.selectedCommission) {
      const formValue = this.paymentForm.value;
      
      console.log('Processing payment:', {
        commission: this.selectedCommission,
        paymentDetails: formValue,
        userAccount: this.userAccount
      });

      // Simulate payment processing
      setTimeout(() => {
        const index = USER_COMMISSIONS_DATA.findIndex(c => c.id === this.selectedCommission!.id);
        if (index !== -1) {
          USER_COMMISSIONS_DATA[index].commissionStatus = 'Paid';
          USER_COMMISSIONS_DATA[index].commissionReceivedDate = new Date().toISOString().split('T')[0];
        }

        this.filterCommissions();
        this.calculateStats();
        this.closePaymentModal();
        
        alert('Payment processed successfully!');
      }, 1000);
    }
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

  canSendCommission(commission: UserCommission): boolean {
    return commission.commissionStatus === 'Approved' && commission.applicationStatus === 'Hired';
  }

  getAllCommissions() {
    this.http.get<any[]>(`${this.config.apiUrl}/get_all_commissions.php`)
      .subscribe({
        next: (data) => {
          console.log('get_all_commissions--------:', data);
            this.tableData = data.reverse();
            this.calculateStats();
            this.dataSource = new MatTableDataSource( data.reverse());
        },
        error: (error) => {
          console.error('Error loading users:', error);
        }
      });
  }
}