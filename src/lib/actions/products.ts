import { supabase } from '@/lib/supabase/client';

export async function toggleFlashSale(productId: string, isSpecial: boolean, discount: number) {
  const { data, error } = await supabase
    .from('products')
    .update({ 
      is_flash_sale: isSpecial,
      discount_percent: discount 
    })
    .eq('id', productId);
    
  if (error) throw error;
  return data;
}