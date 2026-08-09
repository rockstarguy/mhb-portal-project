import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, from } from 'rxjs';

import { SupabaseService } from './supabase.service';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root'
})
export class AuthenticationService {

  private userSubject: BehaviorSubject<User | null>;
  public user: Observable<User | null>;

  constructor(
    private router: Router,
    private supabase: SupabaseService
  ) {
    this.userSubject = new BehaviorSubject<User | null>(JSON.parse(localStorage.getItem('user')!));
    this.user = this.userSubject.asObservable();
  }

  public get userValue(): User | null {
    return this.userSubject.value;
  }

  login(email: string, password: string): Observable<User> {
    return from(this.buildSession(email, password));
  }

  private async buildSession(email: string, password: string): Promise<User> {
    const { data, error } = await this.supabase.client.auth.signInWithPassword({ email, password });
    if (error || !data.user) {
      throw (error?.message ?? 'Login failed');
    }

    const { data: profile, error: profileError } = await this.supabase.client
      .from('profiles')
      .select('role')
      .eq('id', data.user.id)
      .single();
    if (profileError || !profile) {
      throw (profileError?.message ?? 'No profile found for this account');
    }

    const role = profile.role as string;
    let customerId: number | undefined;
    let customerType: string | undefined;

    if (role === 'customer') {
      const { data: customer } = await this.supabase.client
        .from('customers')
        .select('id, customer_type')
        .eq('user_id', data.user.id)
        .single();
      if (customer) {
        customerId = customer.id;
        customerType = customer.customer_type;
      }
    }

    const user: User = {
      user: {
        id: data.user.id,
        username: data.user.email ?? email,
        email: data.user.email ?? email,
        is_staff: role === 'admin',
        first_name: (data.user.user_metadata?.first_name as string) ?? '',
        last_name: (data.user.user_metadata?.last_name as string) ?? ''
      },
      groups: [role],
      customer_id: customerId,
      customer_type: customerType,
      message: 'Login successful'
    };

    localStorage.setItem('user', JSON.stringify(user));
    this.userSubject.next(user);
    return user;
  }

  async logout() {
    await this.supabase.client.auth.signOut();
    localStorage.removeItem('user');
    this.userSubject.next(null);
    this.router.navigate(['/login']);
  }
}
