import { createServerClient } from '@supabase/auth-helpers-nextjs';

export default async function handler(req, res) {
  const supabase = createServerClient({ req, res });
  const { data: { user } } = await supabase.auth.getUser();

  const { data: profile, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single();

  if (error) return res.status(400).json({ error });
  res.status(200).json({ profile });
}