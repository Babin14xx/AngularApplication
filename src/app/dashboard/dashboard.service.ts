import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  private apiUrl = 'http://43.205.26.92:5001/admin/department/list';

  constructor(private http: HttpClient) {}

  getDepartments(page: number = 1, limit: number = 5, filter: string = ''): Observable<any> {
    const token = localStorage.getItem('token') || '';
    const offset = (page - 1) * limit;

    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'filter': filter,
      'limit': limit.toString(),
      'offset': offset.toString()
    });

    return this.http.get<any>(this.apiUrl, { headers });
  }
}
