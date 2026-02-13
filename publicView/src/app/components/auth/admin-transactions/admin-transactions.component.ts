import { Component, OnInit, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { HttpClient } from '@angular/common/http';
import { ConfigService } from '../../../config.service';

export const TRANSACTIONS_DATA: any[] = [
  {
    id: 1,
    transactionId: 'TXN-2024-001',
    userId: 101,
    userName: 'John Doe',
    userEmail: 'john.doe@email.com',
    type: 'Payment',
    amount: 150.00,
    currency: 'USD',
    status: 'Completed',
    paymentMethod: 'Credit Card',
    description: 'Premium Subscription - Monthly',
    createdAt: '2024-01-15T10:30:00',
    updatedAt: '2024-01-15T10:30:00',
    gatewayResponse: 'Approved',
    invoiceId: 'INV-001',
    promocode: 'WELCOME20',
    discountAmount: 30.00,
    taxAmount: 12.00,
    netAmount: 132.00,
    ipAddress: '192.168.1.1',
    country: 'USA'
  }
];
@Component({
  selector: 'app-admin-transactions',
  templateUrl: './admin-transactions.component.html',
  styleUrl: './admin-transactions.component.css'
})
export class AdminTransactionsComponent  implements OnInit {
  displayedColumns: string[] = [
    'id',
    'transaction_id',
    'amount',
    'status',
    'user_name',
    'user_id',
    'date'
  ];


  
  dataSource: MatTableDataSource<any>;
  totalRevenue = 0;
  pendingTransactions = 0;
  failedTransactions = 0;
  
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort; 
  tableData: any = [];

  constructor(private http: HttpClient, private config: ConfigService) {
    this.dataSource = new MatTableDataSource();
  }

  ngOnInit(): void {
    this.get_all_trans();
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

  calculateStats() {
    this.totalRevenue = this.tableData
      .filter((t: { status: string; amount: number; }) => t.status === 'Completed' && t.amount > 0)
      .reduce((sum: any, transaction: { netAmount: any; }) => sum + transaction.netAmount, 0);

    this.pendingTransactions = this.tableData
      .filter((t: { status: string; }) => t.status === 'Pending' || t.status === 'Processing')
      .length;

    this.failedTransactions = this.tableData
      .filter((t: { status: string; }) => t.status === 'Failed')
      .length;
  }

  getStatusClass(status: string): string {
    switch (status.toLowerCase()) {
      case 'completed': return 'status-completed';
      case 'pending': return 'status-pending';
      case 'processing': return 'status-processing';
      case 'failed': return 'status-failed';
      case 'refunded': return 'status-refunded';
      default: return '';
    }
  }

  getTypeClass(type: string): string {
    switch (type.toLowerCase()) {
      case 'payment': return 'type-payment';
      case 'refund': return 'type-refund';
      case 'commission': return 'type-commission';
      case 'withdrawal': return 'type-withdrawal';
      case 'subscription': return 'type-subscription';
      default: return '';
    }
  }

  getAmountClass(amount: number): string {
    return amount >= 0 ? 'text-success' : 'text-danger';
  }

  viewDetails(transaction: any) {
    console.log('View details:', transaction);
    // Implement view details logic
  }

  refundTransaction(transaction: any) {
    console.log('Refund transaction:', transaction);
    // Implement refund logic
  }

  exportTransactions() {
    console.log('Export transactions');
    // Implement export logic
  }
  get_all_trans() {
    this.http.get<any[]>(`${this.config.apiUrl}/get_all_trans.php`)
      .subscribe({
        next: (data) => {
          console.log('et_all_trans--------:', data);
            this.tableData = data.reverse();
            this.calculateStats();
            this.dataSource = new MatTableDataSource(data.reverse());
        },
        error: (error) => {
          console.error('Error loading users:', error);
        }
      });
  }
}
