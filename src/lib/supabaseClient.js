import {createClient} from '@supabase/supabase-js'

//Get supabase URL and publishable key from environment variables
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabasePublishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

// create supabase client = to allows other files to use this connections
export const supabase = createClient(supabaseUrl, supabasePublishableKey)


// import.meta.env = read vite environment variables
// createClient = create a supabase connection
// 