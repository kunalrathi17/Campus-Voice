import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://iysyamvphlgdqggntavt.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml5c3lhbXZwaGxnZHFnZ250YXZ0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTIwNzkxMDksImV4cCI6MjEwNzY1NTEwOX0.DM87cKjHCAxZZZlCwpmXrjCS87sHIrG1jbo0dURBXtM';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);