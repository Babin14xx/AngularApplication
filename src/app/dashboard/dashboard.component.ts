import { Component, OnInit } from '@angular/core';
import { DashboardService } from './dashboard.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  departments: any[] = [];
  currentPage: number = 1;
  itemsPerPage: number = 5;
  totalItems: number = 0;

  constructor(private dashboardService: DashboardService) {}

  ngOnInit(): void {
    this.loadDepartments();
  }

  loadDepartments() {
    this.dashboardService.getDepartments(this.currentPage, this.itemsPerPage).subscribe(
      (res: any) => {
        this.departments = res.data.rows;
        this.totalItems = res.data.count;
        console.log('Loaded page:', this.currentPage, this.departments);
      },
      (err) => {
        console.error('Failed to load departments', err);
      }
    );
  }

  goToPage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.loadDepartments(); 
    }
  }

  get totalPages(): number {
    return Math.ceil(this.totalItems / this.itemsPerPage);
  }
}
