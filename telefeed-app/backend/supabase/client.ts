import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_URL || 'http://localhost:54321';
const supabaseKey = process.env.SUPABASE_ANON_KEY || 'dummy_key_for_now';

export const supabase = createClient(supabaseUrl, supabaseKey);

export async function addOrUpdateChannel(channelData: {
  telegram_id: number;
  username?: string;
  title: string;
  description?: string;
  language?: string;
  region?: string;
  popularity_score?: number;
}) {
  const { data, error } = await supabase
    .from('channels')
    .upsert(
      { ...channelData, updated_at: new Date().toISOString() },
      { onConflict: 'telegram_id' }
    )
    .select();

  if (error) {
    console.error('Error adding/updating channel:', error);
    return null;
  }
  return data;
}

export async function getTopChannels(region?: string, language?: string, limit = 20) {
  let query = supabase
    .from('channels')
    .select('*')
    .order('popularity_score', { ascending: false })
    .limit(limit);

  if (region) query = query.eq('region', region);
  if (language) query = query.eq('language', language);

  const { data, error } = await query;

  if (error) {
    console.error('Error fetching top channels:', error);
    return [];
  }
  return data;
}
