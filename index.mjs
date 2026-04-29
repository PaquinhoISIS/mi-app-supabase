import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://ovxaylcacdtvjikherzb.supabase.co" 
const supabaseKey = "sb_publishable_IRPQJVaR-7bWi-LZDz6rrg_aroB9DES"

const supabase = createClient(supabaseUrl, supabaseKey)

async function getUsers() {
  const { data, error } = await supabase
    .from('Students')
    .select('*')

  console.log("DATA:", data)
  console.log("ERROR:", error)
}

getUsers()