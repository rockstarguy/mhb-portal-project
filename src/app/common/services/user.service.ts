import { Injectable } from '@angular/core';
import { Observable, from } from 'rxjs';

import { SupabaseService } from './supabase.service';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  constructor(private supabase: SupabaseService) { }

  getUserInfo(): Observable<any> {
    return from(this.fetchUserInfo());
  }

  private async fetchUserInfo() {
    const { data: userData, error: userError } = await this.supabase.client.auth.getUser();
    if (userError || !userData.user) { throw userError?.message ?? 'Not authenticated'; }

    const { data: profile, error: profileError } = await this.supabase.client
      .from('profiles')
      .select('role')
      .eq('id', userData.user.id)
      .single();
    if (profileError) { throw profileError.message; }

    return {
      id: userData.user.id,
      username: userData.user.email,
      email: userData.user.email,
      first_name: userData.user.user_metadata?.first_name ?? '',
      last_name: userData.user.user_metadata?.last_name ?? '',
      groups: [profile.role]
    };
  }
}
