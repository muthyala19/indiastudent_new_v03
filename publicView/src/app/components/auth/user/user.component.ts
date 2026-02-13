import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { ConfigService } from '../../../config.service';

@Component({
  selector: 'app-users',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.css']
})
export class UserComponent implements OnInit {
  users: any[] = [];
  loading = true;
  selectedTab: string = 'users'; 
  u:any;
  p:any;
  showTable:boolean = false;
  constructor(private http: HttpClient, private config: ConfigService,) { }
 
  ngOnInit(): void {
    this.loadUsers();
  }
  
   showTab(tab: string) {
      if(tab == 'users'){
        this.loadUsers();
      }
      this.selectedTab = tab;
    }
  checkAdmin(){
    if(this.u=='u' && this.p=='p'){
      this.showTable = true;
    }
  }

  loadUsers() {
    this.http.get<any[]>(`${this.config.apiUrl}/get_all_users.php`)
      .subscribe({
        next: (data) => {
          this.users = data.reverse();
          this.loading = false;
        },
        error: (error) => {
          console.error('Error loading users:', error);
          this.loading = false;
        }
      });
  }

  toggleStatus(user: any, event: Event) {
    // const newStatus = user.active == 1 ? '1' : '0';
  const isChecked = (event.target as HTMLInputElement).checked;
  const newStatus = isChecked ? 1 : 0;
    this.http.get(`${this.config.apiUrl}/update_user_status.php?id=${user.id}&active=${newStatus}`)
      .subscribe({
        next: () => {
          user.status = newStatus;
        },
        error: (error) => {
          console.error('Error updating status:', error);
        }
      });
  }
//   toggleStatus(user: any) {
//   const newStatus = user.status === 'active' ? 'inactive' : 'active';
  
//   // Set up headers
//   const headers = new HttpHeaders({
//     'Content-Type': 'application/json',
//     'Accept': 'application/json'
//   });

//   this.http.post(
//     `${'http://localhost/api/auth'}/update_user_status.php`,
//     { id: user.id, status: newStatus },
//     { headers: headers }
//   ).subscribe({
//     next: () => {
//       user.status = newStatus;
//     },
//     error: (error) => {
//       console.error('Error updating status:', error);
//       // Optionally show error to user
//       alert('Failed to update status. Please try again.');
//     }
//   });
// }
}