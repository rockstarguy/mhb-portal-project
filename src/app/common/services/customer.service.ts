import { Injectable } from '@angular/core';
import { Observable, from } from 'rxjs';

import { SupabaseService } from './supabase.service';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {

  constructor(private supabase: SupabaseService) {}

  // Get all customers
  getCustomers(): Observable<{ results: any[] }> {
    return from(this.fetchCustomers());
  }

  private async fetchCustomers(): Promise<{ results: any[] }> {
    const { data, error } = await this.supabase.client
      .from('customers')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) { throw error.message; }
    return { results: data ?? [] };
  }

  // Get a single customer by ID
  getCustomer(id: number): Observable<any> {
    return from(this.fetchCustomer(id));
  }

  private async fetchCustomer(id: number): Promise<any> {
    const { data, error } = await this.supabase.client
      .from('customers')
      .select('*')
      .eq('id', id)
      .single();
    if (error) { throw error.message; }
    return data;
  }

}
