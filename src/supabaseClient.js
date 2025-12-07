
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://xrynbnfwkyhjmohngxya.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhyeW5ibmZ3a3loam1vaG5neHlhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUwNjI2NDksImV4cCI6MjA4MDYzODY0OX0.nQBc54yzQNMa2copy_kH1EGjHd8ibEfE6uAkuLfYzPo'

export const supabase = createClient(supabaseUrl, supabaseKey)
