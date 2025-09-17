import { createServerClient } from '@supabase/auth-helpers-nextjs';

export default async function handler(req, res) {
  const supabase = createServerClient({ req, res });
  const { data: { user } } = await supabase.auth.getUser();

  const { title, description, location } = req.body;

  const { error } = await supabase.from('tasks').insert([{
    title, description, location, created_by: user.id
  }]);

  if (error) return res.status(500).json({ error });
  res.status(200).json({ success: true });
}