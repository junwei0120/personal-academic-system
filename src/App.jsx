import { useEffect } from 'react'
import { supabase } from './lib/supabaseClient'

function App() {

  useEffect(() => {
    async function testConnection() {

      const { data, error } = await supabase.auth.getSession()

      if (error) {
        console.error('Connection failed:', error.message)
      } else {
        console.log('Supabase connection successful!')
        console.log('Current session:', data.session)
      }

    }

    testConnection()

  }, [])

  return (
    <div>
      <h1>Personal Academic Management System</h1>
      <p>Supabase Connection Test</p>
    </div>
  )
}

export default App