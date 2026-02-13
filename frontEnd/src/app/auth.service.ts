import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { ConfigService } from './config.service';

@Injectable({ providedIn: 'root' })
export class AuthService {
  // private apiUrl = 'http://localhost/api'; // XAMPP default URL
  private currentUserSubject: BehaviorSubject<any>;
  public currentUser: Observable<any>;

   private showLoginBtn = new BehaviorSubject<boolean>(false);
  flag$ = this.showLoginBtn.asObservable();


  constructor(private http: HttpClient, private config:ConfigService) {
    this.currentUserSubject = new BehaviorSubject<any>(
      JSON.parse(localStorage.getItem('currentUser') || 'null')
    );
    this.currentUser = this.currentUserSubject.asObservable();
  }

  // update flag from anywhere
  setShowLoginBtn(value: boolean) {
    this.showLoginBtn.next(value);
  }

  // optional: get current value directly
  getShowLoginBtn(): boolean {
    return this.showLoginBtn.value;
  }

  login(email: string, password: string) {
    return this.http.post<any>(`${this.config.apiUrl}/login.php`, { email, password })
      .pipe(tap(user => {
        localStorage.setItem('currentUser', JSON.stringify(user));
        this.currentUserSubject.next(user);
      }));
  }

  createUser(user:any) {
     localStorage.setItem('currentUser', JSON.stringify(user));
    this.currentUserSubject.next(user);
  }
  logout() {
    localStorage.removeItem('currentUser');
    this.currentUserSubject.next(null);
  }
  private courseUrl = 'assets/data/course.json';

  getCourse(): Observable<any[]> {
    return this.http.get<any[]>(this.courseUrl);
  }
}