
import { createClient } from '@supabase/supabase-js';

/**
 * Centralized Supabase configuration.
 * Using the credentials provided by the user.
 */
const SUPABASE_URL = 'https://bnxijflmdjpfzcxoiuxq.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_x4FYrCvV2f4e7O4DFOZ-iQ_Y0sUmhhH';

// Create and export the Supabase client instance
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
