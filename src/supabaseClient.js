import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://tmspjgubajbbnwqczpwx.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRtc3BqZ3ViYWpiYm53cWN6cHd4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU3MDY4ODAsImV4cCI6MjA3MTI4Mjg4MH0.BbpWyjA6hAGgTb70wnjP6aj1fmeVxYWvorndA9-xhhw'

export const supabase = createClient(supabaseUrl, supabaseKey)