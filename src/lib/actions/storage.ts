import { createClient } from '@/lib/supabase/browser';

export async function uploadImage(file: File, folder: 'products' | 'banners') {
  const supabase = createClient(); // Initialize here for client-side uploads
  const fileExt = file.name.split('.').pop();
  const fileName = `${Math.random()}.${fileExt}`;
  const filePath = `${folder}/${fileName}`;

  const { error: uploadError } = await supabase.storage
    .from('site-assets')
    .upload(filePath, file);

  if (uploadError) throw uploadError;

  const { data } = supabase.storage
    .from('site-assets')
    .getPublicUrl(filePath);

  return data.publicUrl;
}