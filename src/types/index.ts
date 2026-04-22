export interface Database {
  public: {
    Tables: {
      products: {
        Row: {
          id: string;
          name: string;
          price: number;
          sku: string;
          stock_quantity: number;
          category_id: string | null;
          image_urls: string[] | null;
          is_flash_sale: boolean;
          discount_percent: number;
          created_at: string;
        };
        // ... include Insert/Update types as well
      };
      site_banners: {
        Row: {
          id: string;
          title: string;
          subtitle: string | null;
          image_url: string;
          link_url: string | null;
          is_active: boolean;
          priority: number;
        }
      };
      vehicle_compatibility: {
        Row: {
          id: string;
          product_id: string;
          make: string;
          model: string;
          year_start: number;
          year_end: number;
        }
      }
    }
  }
}