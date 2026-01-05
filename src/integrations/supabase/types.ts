export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      crops: {
        Row: {
          category: string
          climate_requirements: Json | null
          created_at: string | null
          description: string | null
          difficulty: string | null
          expected_yield: number | null
          growing_season: string
          growth_duration: number | null
          id: string
          image_url: string | null
          investment_per_hectare: number | null
          name: string
          profit_margin: number | null
          scientific_name: string | null
          soil_requirements: Json | null
          water_requirements: string | null
          yield_unit: string | null
        }
        Insert: {
          category: string
          climate_requirements?: Json | null
          created_at?: string | null
          description?: string | null
          difficulty?: string | null
          expected_yield?: number | null
          growing_season: string
          growth_duration?: number | null
          id?: string
          image_url?: string | null
          investment_per_hectare?: number | null
          name: string
          profit_margin?: number | null
          scientific_name?: string | null
          soil_requirements?: Json | null
          water_requirements?: string | null
          yield_unit?: string | null
        }
        Update: {
          category?: string
          climate_requirements?: Json | null
          created_at?: string | null
          description?: string | null
          difficulty?: string | null
          expected_yield?: number | null
          growing_season?: string
          growth_duration?: number | null
          id?: string
          image_url?: string | null
          investment_per_hectare?: number | null
          name?: string
          profit_margin?: number | null
          scientific_name?: string | null
          soil_requirements?: Json | null
          water_requirements?: string | null
          yield_unit?: string | null
        }
        Relationships: []
      }
      investment_calculations: {
        Row: {
          cost_breakdown: Json | null
          created_at: string | null
          crop_id: string | null
          crop_name: string
          expected_profit: number | null
          expected_revenue: number | null
          id: string
          land_size: number
          land_unit: string | null
          notes: string | null
          total_investment: number
          user_id: string
        }
        Insert: {
          cost_breakdown?: Json | null
          created_at?: string | null
          crop_id?: string | null
          crop_name: string
          expected_profit?: number | null
          expected_revenue?: number | null
          id?: string
          land_size: number
          land_unit?: string | null
          notes?: string | null
          total_investment: number
          user_id: string
        }
        Update: {
          cost_breakdown?: Json | null
          created_at?: string | null
          crop_id?: string | null
          crop_name?: string
          expected_profit?: number | null
          expected_revenue?: number | null
          id?: string
          land_size?: number
          land_unit?: string | null
          notes?: string | null
          total_investment?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "investment_calculations_crop_id_fkey"
            columns: ["crop_id"]
            isOneToOne: false
            referencedRelation: "crops"
            referencedColumns: ["id"]
          },
        ]
      }
      listings: {
        Row: {
          category: string
          created_at: string | null
          crop_id: string | null
          description: string | null
          expires_at: string | null
          id: string
          images: Json | null
          listing_type: string
          location_lat: number | null
          location_lng: number | null
          price_per_unit: number
          quantity: number
          region: string | null
          status: string
          title: string
          unit_type: string
          updated_at: string | null
          user_id: string
        }
        Insert: {
          category: string
          created_at?: string | null
          crop_id?: string | null
          description?: string | null
          expires_at?: string | null
          id?: string
          images?: Json | null
          listing_type?: string
          location_lat?: number | null
          location_lng?: number | null
          price_per_unit: number
          quantity: number
          region?: string | null
          status?: string
          title: string
          unit_type?: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          category?: string
          created_at?: string | null
          crop_id?: string | null
          description?: string | null
          expires_at?: string | null
          id?: string
          images?: Json | null
          listing_type?: string
          location_lat?: number | null
          location_lng?: number | null
          price_per_unit?: number
          quantity?: number
          region?: string | null
          status?: string
          title?: string
          unit_type?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "listings_crop_id_fkey"
            columns: ["crop_id"]
            isOneToOne: false
            referencedRelation: "crops"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string | null
          email: string | null
          full_name: string | null
          id: string
          is_verified: boolean | null
          language_preference: string | null
          location_lat: number | null
          location_lng: number | null
          phone: string | null
          profile_photo: string | null
          region: string | null
          updated_at: string | null
          user_type: Database["public"]["Enums"]["user_type"]
        }
        Insert: {
          created_at?: string | null
          email?: string | null
          full_name?: string | null
          id: string
          is_verified?: boolean | null
          language_preference?: string | null
          location_lat?: number | null
          location_lng?: number | null
          phone?: string | null
          profile_photo?: string | null
          region?: string | null
          updated_at?: string | null
          user_type?: Database["public"]["Enums"]["user_type"]
        }
        Update: {
          created_at?: string | null
          email?: string | null
          full_name?: string | null
          id?: string
          is_verified?: boolean | null
          language_preference?: string | null
          location_lat?: number | null
          location_lng?: number | null
          phone?: string | null
          profile_photo?: string | null
          region?: string | null
          updated_at?: string | null
          user_type?: Database["public"]["Enums"]["user_type"]
        }
        Relationships: []
      }
      saved_items: {
        Row: {
          created_at: string | null
          crop_id: string | null
          id: string
          listing_id: string | null
          user_id: string
          vendor_id: string | null
        }
        Insert: {
          created_at?: string | null
          crop_id?: string | null
          id?: string
          listing_id?: string | null
          user_id: string
          vendor_id?: string | null
        }
        Update: {
          created_at?: string | null
          crop_id?: string | null
          id?: string
          listing_id?: string | null
          user_id?: string
          vendor_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "saved_items_crop_id_fkey"
            columns: ["crop_id"]
            isOneToOne: false
            referencedRelation: "crops"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "saved_items_listing_id_fkey"
            columns: ["listing_id"]
            isOneToOne: false
            referencedRelation: "listings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "saved_items_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      vendor_reviews: {
        Row: {
          comment: string | null
          created_at: string | null
          id: string
          rating: number
          user_id: string
          vendor_id: string
        }
        Insert: {
          comment?: string | null
          created_at?: string | null
          id?: string
          rating: number
          user_id: string
          vendor_id: string
        }
        Update: {
          comment?: string | null
          created_at?: string | null
          id?: string
          rating?: number
          user_id?: string
          vendor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vendor_reviews_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      vendors: {
        Row: {
          address: string | null
          business_name: string
          business_type: string
          contact_email: string | null
          contact_phone: string | null
          created_at: string | null
          description: string | null
          id: string
          location_lat: number | null
          location_lng: number | null
          operating_hours: Json | null
          products: Json | null
          rating: number | null
          region: string | null
          total_reviews: number | null
          updated_at: string | null
          user_id: string
          verified_business: boolean | null
          website: string | null
        }
        Insert: {
          address?: string | null
          business_name: string
          business_type: string
          contact_email?: string | null
          contact_phone?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          location_lat?: number | null
          location_lng?: number | null
          operating_hours?: Json | null
          products?: Json | null
          rating?: number | null
          region?: string | null
          total_reviews?: number | null
          updated_at?: string | null
          user_id: string
          verified_business?: boolean | null
          website?: string | null
        }
        Update: {
          address?: string | null
          business_name?: string
          business_type?: string
          contact_email?: string | null
          contact_phone?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          location_lat?: number | null
          location_lng?: number | null
          operating_hours?: Json | null
          products?: Json | null
          rating?: number | null
          region?: string | null
          total_reviews?: number | null
          updated_at?: string | null
          user_id?: string
          verified_business?: boolean | null
          website?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
      user_type: "farmer" | "buyer" | "vendor"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "moderator", "user"],
      user_type: ["farmer", "buyer", "vendor"],
    },
  },
} as const
