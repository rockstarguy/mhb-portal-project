import { Injectable } from '@angular/core';

import { environment } from '../../../environments/environment';

// @supabase/supabase-js's .d.ts files use TS syntax (template literal types,
// `infer X extends Y` constraints, inline `import { type X }`) that this project's
// TypeScript 3.9.5 cannot parse. Pulling it in via require() sidesteps typed `import`
// resolution entirely - webpack still bundles the real runtime package normally.
declare const require: any;
const { createClient } = require('@supabase/supabase-js');

export type SupabaseClient = any;

@Injectable({
  providedIn: 'root'
})
export class SupabaseService {
  public readonly client: SupabaseClient = createClient(environment.supabaseUrl, environment.supabaseKey);
}
