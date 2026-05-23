import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { CommonModule, NgIf, NgFor } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, NgIf, NgFor],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App implements OnInit {
  personas: any[] = [];
  error: string = '';

  constructor(private http: HttpClient, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    const headers = new HttpHeaders({
      'X-Api-Key': 'password123'
    });

    this.http.get<any[]>('http://localhost:5265/api/Personas', { headers })
      .subscribe({
        next: (data) => {
          this.personas = [...data];
          this.cdr.detectChanges();
          console.log('Personas asignadas:', this.personas);
        },
        error: (err) => {
          console.error('Error:', err);
          this.error = 'No se pudo conectar con la API.';
          this.cdr.detectChanges();
        }
      });
  }
}