import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaymentNotes } from '../models/payment-notes';
import { environment } from '../../../environments/environment';


@Injectable({
  providedIn: 'root'
})
export class PaymentNotesService {

  constructor(private http: HttpClient) {}

  // Fetch all notes
  getNotes(): Observable<PaymentNotes[]> {
    return this.http.get<PaymentNotes[]>(`${environment.apiUrl}/payment-notes/`);
  }

  // Create a new note
  createNote(note: Notes): Observable<PaymentNotes> {
    return this.http.post<PaymentNotes>(`${environment.apiUrl}/payment-notes/`, note);
  }
}
