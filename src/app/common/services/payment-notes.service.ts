import { Injectable } from '@angular/core';
import { Observable, from } from 'rxjs';

import { SupabaseService } from './supabase.service';
import { PaymentNotes } from '../models/payment-notes';

@Injectable({
  providedIn: 'root'
})
export class PaymentNotesService {

  constructor(private supabase: SupabaseService) {}

  // Fetch all notes
  getNotes(): Observable<PaymentNotes[]> {
    return from(this.fetchNotes());
  }

  // Fetch notes by payment_id
  getNotesByPayment(paymentId: number): Observable<PaymentNotes[]> {
    return from(this.fetchNotes(paymentId));
  }

  private async fetchNotes(paymentId?: number): Promise<PaymentNotes[]> {
    let query = this.supabase.client.from('notes').select('*').order('created_at');
    if (paymentId) {
      query = query.eq('payment_id', paymentId);
    }
    const { data, error } = await query;
    if (error) { throw error.message; }
    return this.withUserNames((data as any[]) ?? []);
  }

  // notes.user_id and customers.user_id both reference auth.users, but there's no
  // direct FK between notes and customers for PostgREST to embed - resolve names manually.
  private async withUserNames(notes: any[]): Promise<PaymentNotes[]> {
    if (!notes.length) { return []; }
    const userIds = Array.from(new Set(notes.map(n => n.user_id)));

    const { data: customers } = await this.supabase.client
      .from('customers')
      .select('user_id, first_name, last_name')
      .in('user_id', userIds);

    const nameByUserId = new Map<string, string>();
    (customers ?? []).forEach((c: any) => nameByUserId.set(c.user_id, `${c.first_name} ${c.last_name}`.trim()));

    return notes.map(n => ({
      ...n,
      user: n.user_id,
      user_name: nameByUserId.get(n.user_id) ?? 'Admin'
    }));
  }

  // Create a new note, authored by the currently signed-in user
  createNote(note: PaymentNotes): Observable<PaymentNotes> {
    return from(this.doCreateNote(note));
  }

  private async doCreateNote(note: PaymentNotes): Promise<PaymentNotes> {
    const { data: userData } = await this.supabase.client.auth.getUser();
    const userId = userData.user?.id;
    if (!userId) { throw 'Not authenticated'; }

    const { data, error } = await this.supabase.client
      .from('notes')
      .insert({ payment_id: note.payment, user_id: userId, message: note.message })
      .select()
      .single();
    if (error) { throw error.message; }

    const [withNames] = await this.withUserNames([data]);
    return withNames;
  }
}
