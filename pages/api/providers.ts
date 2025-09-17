import { createServerClient } from '@supabase/auth-helpers-nextjs';

export default async function handler(req, res) {
  const supabase = createServerClient({ req, res });
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('role', 'provider');

  if (error) return res.status(500).json({ error });
  res.status(200).json(data);
}