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
      account_locations: {
        Row: {
          account_id: string
          address: string | null
          created_at: string
          id: string
          is_active: boolean
          location_code: string
          location_name: string
          production_weekdays: number[] | null
          qbo_billing_entity: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          account_id: string
          address?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          location_code: string
          location_name: string
          production_weekdays?: number[] | null
          qbo_billing_entity?: string | null
          updated_at?: string
        }
        Update: {
          account_id?: string
          address?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          location_code?: string
          location_name?: string
          production_weekdays?: number[] | null
          qbo_billing_entity?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "account_locations_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      account_product_access: {
        Row: {
          account_id: string
          case_only: boolean
          orderable: boolean
          product_id: string
          updated_at: string
          visible: boolean
        }
        ComputedFields: never
        Insert: {
          account_id: string
          case_only?: boolean
          orderable?: boolean
          product_id: string
          updated_at?: string
          visible?: boolean
        }
        Update: {
          account_id?: string
          case_only?: boolean
          orderable?: boolean
          product_id?: string
          updated_at?: string
          visible?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "account_product_access_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "account_product_access_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      account_user_locations: {
        Row: {
          account_user_id: string
          created_at: string
          id: string
          location_id: string
        }
        ComputedFields: never
        Insert: {
          account_user_id: string
          created_at?: string
          id?: string
          location_id: string
        }
        Update: {
          account_user_id?: string
          created_at?: string
          id?: string
          location_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "account_user_locations_account_user_id_fkey"
            columns: ["account_user_id"]
            isOneToOne: false
            referencedRelation: "account_users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "account_user_locations_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "account_locations"
            referencedColumns: ["id"]
          },
        ]
      }
      account_users: {
        Row: {
          account_id: string
          can_book_roaster: boolean
          can_invite_users: boolean
          can_manage_locations: boolean
          can_place_orders: boolean
          created_at: string
          id: string
          is_active: boolean
          is_owner: boolean
          location_access: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          account_id: string
          can_book_roaster?: boolean
          can_invite_users?: boolean
          can_manage_locations?: boolean
          can_place_orders?: boolean
          created_at?: string
          id?: string
          is_active?: boolean
          is_owner?: boolean
          location_access?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          account_id?: string
          can_book_roaster?: boolean
          can_invite_users?: boolean
          can_manage_locations?: boolean
          can_place_orders?: boolean
          created_at?: string
          id?: string
          is_active?: boolean
          is_owner?: boolean
          location_access?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "account_users_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      accounts: {
        Row: {
          account_code: string | null
          account_name: string
          account_status: Database["public"]["Enums"]["account_status"]
          archetype: string | null
          billing_address: string | null
          billing_contact_name: string | null
          billing_email: string | null
          billing_phone: string | null
          coroast_certified: boolean
          coroast_certified_by: string | null
          coroast_certified_date: string | null
          coroast_color_index: number | null
          coroast_custom_allow_recurring_bookings: boolean | null
          coroast_custom_base_fee: number | null
          coroast_custom_booking_horizon_days: number | null
          coroast_custom_cancellation_free_hours: number | null
          coroast_custom_included_hours: number | null
          coroast_custom_included_pallets: number | null
          coroast_custom_max_booking_duration_hours: number | null
          coroast_custom_min_booking_duration_hours: number | null
          coroast_custom_overage_rate: number | null
          coroast_custom_packaging_block_rate: number | null
          coroast_custom_packaging_blocks_included: number | null
          coroast_custom_storage_rate: number | null
          coroast_joined_date: string | null
          coroast_tier: string | null
          created_at: string
          hide_pricing_from_non_owners: boolean
          id: string
          is_active: boolean
          managed_sku_count: number | null
          monthly_service_fee: number | null
          notes_internal: string | null
          order_cutoff_hour: number
          pricing_profile_id: string | null
          production_weekdays: number[] | null
          programs: string[]
          pronouns: string | null
          prospect_selected_tier: string | null
          relationship_id: string | null
          service_fee_notes: string | null
          service_fee_updated_at: string | null
          service_fee_updated_by: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          account_code?: string | null
          account_name: string
          account_status?: Database["public"]["Enums"]["account_status"]
          archetype?: string | null
          billing_address?: string | null
          billing_contact_name?: string | null
          billing_email?: string | null
          billing_phone?: string | null
          coroast_certified?: boolean
          coroast_certified_by?: string | null
          coroast_certified_date?: string | null
          coroast_color_index?: number | null
          coroast_custom_allow_recurring_bookings?: boolean | null
          coroast_custom_base_fee?: number | null
          coroast_custom_booking_horizon_days?: number | null
          coroast_custom_cancellation_free_hours?: number | null
          coroast_custom_included_hours?: number | null
          coroast_custom_included_pallets?: number | null
          coroast_custom_max_booking_duration_hours?: number | null
          coroast_custom_min_booking_duration_hours?: number | null
          coroast_custom_overage_rate?: number | null
          coroast_custom_packaging_block_rate?: number | null
          coroast_custom_packaging_blocks_included?: number | null
          coroast_custom_storage_rate?: number | null
          coroast_joined_date?: string | null
          coroast_tier?: string | null
          created_at?: string
          hide_pricing_from_non_owners?: boolean
          id?: string
          is_active?: boolean
          managed_sku_count?: number | null
          monthly_service_fee?: number | null
          notes_internal?: string | null
          order_cutoff_hour?: number
          pricing_profile_id?: string | null
          production_weekdays?: number[] | null
          programs?: string[]
          pronouns?: string | null
          prospect_selected_tier?: string | null
          relationship_id?: string | null
          service_fee_notes?: string | null
          service_fee_updated_at?: string | null
          service_fee_updated_by?: string | null
          updated_at?: string
        }
        Update: {
          account_code?: string | null
          account_name?: string
          account_status?: Database["public"]["Enums"]["account_status"]
          archetype?: string | null
          billing_address?: string | null
          billing_contact_name?: string | null
          billing_email?: string | null
          billing_phone?: string | null
          coroast_certified?: boolean
          coroast_certified_by?: string | null
          coroast_certified_date?: string | null
          coroast_color_index?: number | null
          coroast_custom_allow_recurring_bookings?: boolean | null
          coroast_custom_base_fee?: number | null
          coroast_custom_booking_horizon_days?: number | null
          coroast_custom_cancellation_free_hours?: number | null
          coroast_custom_included_hours?: number | null
          coroast_custom_included_pallets?: number | null
          coroast_custom_max_booking_duration_hours?: number | null
          coroast_custom_min_booking_duration_hours?: number | null
          coroast_custom_overage_rate?: number | null
          coroast_custom_packaging_block_rate?: number | null
          coroast_custom_packaging_blocks_included?: number | null
          coroast_custom_storage_rate?: number | null
          coroast_joined_date?: string | null
          coroast_tier?: string | null
          created_at?: string
          hide_pricing_from_non_owners?: boolean
          id?: string
          is_active?: boolean
          managed_sku_count?: number | null
          monthly_service_fee?: number | null
          notes_internal?: string | null
          order_cutoff_hour?: number
          pricing_profile_id?: string | null
          production_weekdays?: number[] | null
          programs?: string[]
          pronouns?: string | null
          prospect_selected_tier?: string | null
          relationship_id?: string | null
          service_fee_notes?: string | null
          service_fee_updated_at?: string | null
          service_fee_updated_by?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "accounts_pricing_profile_id_fkey"
            columns: ["pricing_profile_id"]
            isOneToOne: false
            referencedRelation: "pricing_rule_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "accounts_relationship_id_fkey"
            columns: ["relationship_id"]
            isOneToOne: false
            referencedRelation: "prospects"
            referencedColumns: ["id"]
          },
        ]
      }
      andon_picks: {
        Row: {
          board: string
          id: string
          product_id: string
          target_date: string
          units_picked: number
          units_supplied: number
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          board: string
          id?: string
          product_id: string
          target_date: string
          units_picked?: number
          units_supplied?: number
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          board?: string
          id?: string
          product_id?: string
          target_date?: string
          units_picked?: number
          units_supplied?: number
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "andon_picks_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      app_settings: {
        Row: {
          key: string
          updated_at: string
          updated_by: string | null
          value_json: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          key: string
          updated_at?: string
          updated_by?: string | null
          value_json?: NonNullable<Json>
        }
        Update: {
          key?: string
          updated_at?: string
          updated_by?: string | null
          value_json?: NonNullable<Json>
        }
        Relationships: []
      }
      basket_lots: {
        Row: {
          active_pct: number | null
          basket_id: string
          created_at: string
          created_by: string | null
          id: string
          lot_id: string
        }
        ComputedFields: never
        Insert: {
          active_pct?: number | null
          basket_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          lot_id: string
        }
        Update: {
          active_pct?: number | null
          basket_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          lot_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "basket_lots_basket_id_fkey"
            columns: ["basket_id"]
            isOneToOne: false
            referencedRelation: "baskets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "basket_lots_lot_id_fkey"
            columns: ["lot_id"]
            isOneToOne: false
            referencedRelation: "green_lots"
            referencedColumns: ["id"]
          },
        ]
      }
      baskets: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          is_active: boolean
          name: string
          notes: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          name: string
          notes?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          name?: string
          notes?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      batch_number_counters: {
        Row: {
          batch_date: string
          last_seq: number
          machine_code: string
        }
        ComputedFields: never
        Insert: {
          batch_date: string
          last_seq?: number
          machine_code: string
        }
        Update: {
          batch_date?: string
          last_seq?: number
          machine_code?: string
        }
        Relationships: []
      }
      blend_run_components: {
        Row: {
          blend_run_id: string
          id: string
          kg_used: number
          roasted_batch_id: string
        }
        ComputedFields: never
        Insert: {
          blend_run_id: string
          id?: string
          kg_used: number
          roasted_batch_id: string
        }
        Update: {
          blend_run_id?: string
          id?: string
          kg_used?: number
          roasted_batch_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "blend_run_components_blend_run_id_fkey"
            columns: ["blend_run_id"]
            isOneToOne: false
            referencedRelation: "blend_runs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "blend_run_components_roasted_batch_id_fkey"
            columns: ["roasted_batch_id"]
            isOneToOne: false
            referencedRelation: "roasted_batches"
            referencedColumns: ["id"]
          },
        ]
      }
      blend_runs: {
        Row: {
          batch_date: string
          batch_number: string
          batch_seq: number | null
          blend_roast_group: string
          created_at: string
          id: string
          made_at: string
          made_by: string | null
          notes: string | null
          total_kg: number
        }
        ComputedFields: never
        Insert: {
          batch_date: string
          batch_number: string
          batch_seq?: number | null
          blend_roast_group: string
          created_at?: string
          id?: string
          made_at?: string
          made_by?: string | null
          notes?: string | null
          total_kg: number
        }
        Update: {
          batch_date?: string
          batch_number?: string
          batch_seq?: number | null
          blend_roast_group?: string
          created_at?: string
          id?: string
          made_at?: string
          made_by?: string | null
          notes?: string | null
          total_kg?: number
        }
        Relationships: []
      }
      client_allowed_products: {
        Row: {
          account_id: string | null
          client_id: string
          created_at: string
          id: string
          product_id: string
        }
        ComputedFields: never
        Insert: {
          account_id?: string | null
          client_id: string
          created_at?: string
          id?: string
          product_id: string
        }
        Update: {
          account_id?: string | null
          client_id?: string
          created_at?: string
          id?: string
          product_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_allowed_products_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_allowed_products_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_allowed_products_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      client_locations: {
        Row: {
          client_id: string
          created_at: string
          id: string
          is_active: boolean
          location_code: string
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string
          id?: string
          is_active?: boolean
          location_code: string
          name: string
          updated_at?: string
        }
        Update: {
          client_id?: string
          created_at?: string
          id?: string
          is_active?: boolean
          location_code?: string
          name?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_locations_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      client_notes: {
        Row: {
          client_id: string
          created_at: string
          created_by: string
          follow_up_by: string | null
          id: string
          note_text: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string
          created_by: string
          follow_up_by?: string | null
          id?: string
          note_text: string
        }
        Update: {
          client_id?: string
          created_at?: string
          created_by?: string
          follow_up_by?: string | null
          id?: string
          note_text?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_notes_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      client_product_notes: {
        Row: {
          account_id: string
          author_is_staff: boolean
          author_name: string | null
          created_at: string
          created_by: string | null
          id: string
          note_text: string
          roast_group: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          account_id: string
          author_is_staff?: boolean
          author_name?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          note_text: string
          roast_group: string
          updated_at?: string
        }
        Update: {
          account_id?: string
          author_is_staff?: boolean
          author_name?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          note_text?: string
          roast_group?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_product_notes_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_product_notes_roast_group_fkey"
            columns: ["roast_group"]
            isOneToOne: false
            referencedRelation: "roast_groups"
            referencedColumns: ["roast_group"]
          },
        ]
      }
      client_unit_economics_scenarios: {
        Row: {
          account_id: string
          created_at: string
          created_by: string
          id: string
          inputs: NonNullable<Json>
          name: string
          notes: string | null
          outputs: Json | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          account_id: string
          created_at?: string
          created_by: string
          id?: string
          inputs?: NonNullable<Json>
          name?: string
          notes?: string | null
          outputs?: Json | null
          updated_at?: string
        }
        Update: {
          account_id?: string
          created_at?: string
          created_by?: string
          id?: string
          inputs?: NonNullable<Json>
          name?: string
          notes?: string | null
          outputs?: Json | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_unit_economics_scenarios_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      clients: {
        Row: {
          billing_contact_name: string | null
          billing_email: string | null
          case_only: boolean
          case_size: number | null
          client_code: string
          created_at: string
          id: string
          is_active: boolean
          name: string
          notes_internal: string | null
          shipping_address: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          billing_contact_name?: string | null
          billing_email?: string | null
          case_only?: boolean
          case_size?: number | null
          client_code: string
          created_at?: string
          id?: string
          is_active?: boolean
          name: string
          notes_internal?: string | null
          shipping_address?: string | null
          updated_at?: string
        }
        Update: {
          billing_contact_name?: string | null
          billing_email?: string | null
          case_only?: boolean
          case_size?: number | null
          client_code?: string
          created_at?: string
          id?: string
          is_active?: boolean
          name?: string
          notes_internal?: string | null
          shipping_address?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      coroast_account_pricing_audit: {
        Row: {
          account_id: string
          changed_at: string
          changed_by: string | null
          changed_field: string
          id: string
          new_value: string | null
          old_value: string | null
        }
        ComputedFields: never
        Insert: {
          account_id: string
          changed_at?: string
          changed_by?: string | null
          changed_field: string
          id?: string
          new_value?: string | null
          old_value?: string | null
        }
        Update: {
          account_id?: string
          changed_at?: string
          changed_by?: string | null
          changed_field?: string
          id?: string
          new_value?: string | null
          old_value?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "coroast_account_pricing_audit_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      coroast_availability_windows: {
        Row: {
          close_time: string
          created_at: string
          day_of_week: string
          id: string
          is_active: boolean
          notes: string | null
          open_time: string
        }
        ComputedFields: never
        Insert: {
          close_time: string
          created_at?: string
          day_of_week: string
          id?: string
          is_active?: boolean
          notes?: string | null
          open_time: string
        }
        Update: {
          close_time?: string
          created_at?: string
          day_of_week?: string
          id?: string
          is_active?: boolean
          notes?: string | null
          open_time?: string
        }
        Relationships: []
      }
      coroast_billing_extras: {
        Row: {
          apply_gst: boolean
          apply_pst: boolean
          billing_period_id: string
          created_at: string
          created_by: string | null
          description: string
          id: string
          qty: number
          unit_price: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          apply_gst?: boolean
          apply_pst?: boolean
          billing_period_id: string
          created_at?: string
          created_by?: string | null
          description: string
          id?: string
          qty?: number
          unit_price: number
          updated_at?: string
        }
        Update: {
          apply_gst?: boolean
          apply_pst?: boolean
          billing_period_id?: string
          created_at?: string
          created_by?: string | null
          description?: string
          id?: string
          qty?: number
          unit_price?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "coroast_billing_extras_billing_period_id_fkey"
            columns: ["billing_period_id"]
            isOneToOne: false
            referencedRelation: "coroast_billing_periods"
            referencedColumns: ["id"]
          },
        ]
      }
      coroast_billing_periods: {
        Row: {
          account_id: string | null
          base_fee: number
          created_at: string
          exceeded_6hrs: boolean
          id: string
          included_hours: number
          is_closed: boolean
          member_id: string | null
          overage_rate_per_hr: number
          period_end: string
          period_start: string
          prorated_base_fee: number | null
          proration_note: string | null
          tier_snapshot: Database["public"]["Enums"]["coroast_tier"]
          upgrade_nudge_sent: boolean
        }
        ComputedFields: never
        Insert: {
          account_id?: string | null
          base_fee: number
          created_at?: string
          exceeded_6hrs?: boolean
          id?: string
          included_hours: number
          is_closed?: boolean
          member_id?: string | null
          overage_rate_per_hr: number
          period_end: string
          period_start: string
          prorated_base_fee?: number | null
          proration_note?: string | null
          tier_snapshot: Database["public"]["Enums"]["coroast_tier"]
          upgrade_nudge_sent?: boolean
        }
        Update: {
          account_id?: string | null
          base_fee?: number
          created_at?: string
          exceeded_6hrs?: boolean
          id?: string
          included_hours?: number
          is_closed?: boolean
          member_id?: string | null
          overage_rate_per_hr?: number
          period_end?: string
          period_start?: string
          prorated_base_fee?: number | null
          proration_note?: string | null
          tier_snapshot?: Database["public"]["Enums"]["coroast_tier"]
          upgrade_nudge_sent?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "coroast_billing_periods_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      coroast_booking_rules_audit: {
        Row: {
          account_id: string | null
          changed_at: string
          changed_by: string | null
          changed_field: string
          id: string
          new_value: string | null
          old_value: string | null
          source: string
          tier: Database["public"]["Enums"]["coroast_tier"] | null
        }
        ComputedFields: never
        Insert: {
          account_id?: string | null
          changed_at?: string
          changed_by?: string | null
          changed_field: string
          id?: string
          new_value?: string | null
          old_value?: string | null
          source: string
          tier?: Database["public"]["Enums"]["coroast_tier"] | null
        }
        Update: {
          account_id?: string | null
          changed_at?: string
          changed_by?: string | null
          changed_field?: string
          id?: string
          new_value?: string | null
          old_value?: string | null
          source?: string
          tier?: Database["public"]["Enums"]["coroast_tier"] | null
        }
        Relationships: [
          {
            foreignKeyName: "coroast_booking_rules_audit_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      coroast_bookings: {
        Row: {
          account_id: string | null
          billing_period_id: string
          booking_date: string
          cancellation_fee_amt: number | null
          cancellation_waived: boolean
          cancelled_at: string | null
          cancelled_by: string | null
          created_at: string
          created_by: string | null
          duration_hours: number | null
          end_time: string
          id: string
          is_prime_time: boolean
          notes_internal: string | null
          notes_member: string | null
          recurring_block_id: string | null
          reminder_sent_at: string | null
          start_time: string
          status: Database["public"]["Enums"]["coroast_booking_status"]
          updated_at: string
          waive_reason: string | null
        }
        ComputedFields: never
        Insert: {
          account_id?: string | null
          billing_period_id: string
          booking_date: string
          cancellation_fee_amt?: number | null
          cancellation_waived?: boolean
          cancelled_at?: string | null
          cancelled_by?: string | null
          created_at?: string
          created_by?: string | null
          duration_hours?: never
          end_time: string
          id?: string
          is_prime_time?: boolean
          notes_internal?: string | null
          notes_member?: string | null
          recurring_block_id?: string | null
          reminder_sent_at?: string | null
          start_time: string
          status?: Database["public"]["Enums"]["coroast_booking_status"]
          updated_at?: string
          waive_reason?: string | null
        }
        Update: {
          account_id?: string | null
          billing_period_id?: string
          booking_date?: string
          cancellation_fee_amt?: number | null
          cancellation_waived?: boolean
          cancelled_at?: string | null
          cancelled_by?: string | null
          created_at?: string
          created_by?: string | null
          duration_hours?: never
          end_time?: string
          id?: string
          is_prime_time?: boolean
          notes_internal?: string | null
          notes_member?: string | null
          recurring_block_id?: string | null
          reminder_sent_at?: string | null
          start_time?: string
          status?: Database["public"]["Enums"]["coroast_booking_status"]
          updated_at?: string
          waive_reason?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "coroast_bookings_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coroast_bookings_billing_period_id_fkey"
            columns: ["billing_period_id"]
            isOneToOne: false
            referencedRelation: "coroast_billing_periods"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coroast_bookings_recurring_block_fkey"
            columns: ["recurring_block_id"]
            isOneToOne: false
            referencedRelation: "coroast_recurring_blocks"
            referencedColumns: ["id"]
          },
        ]
      }
      coroast_facility_blocks: {
        Row: {
          block_date: string
          block_type: Database["public"]["Enums"]["coroast_loring_block_type"]
          created_at: string
          created_by: string | null
          end_time: string
          id: string
          notes: string | null
          recurring_series_id: string | null
          resource: Database["public"]["Enums"]["coroast_facility_resource"]
          start_time: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          block_date: string
          block_type?: Database["public"]["Enums"]["coroast_loring_block_type"]
          created_at?: string
          created_by?: string | null
          end_time: string
          id?: string
          notes?: string | null
          recurring_series_id?: string | null
          resource: Database["public"]["Enums"]["coroast_facility_resource"]
          start_time: string
          updated_at?: string
        }
        Update: {
          block_date?: string
          block_type?: Database["public"]["Enums"]["coroast_loring_block_type"]
          created_at?: string
          created_by?: string | null
          end_time?: string
          id?: string
          notes?: string | null
          recurring_series_id?: string | null
          resource?: Database["public"]["Enums"]["coroast_facility_resource"]
          start_time?: string
          updated_at?: string
        }
        Relationships: []
      }
      coroast_facility_bookings: {
        Row: {
          account_id: string
          booking_date: string
          cancelled_at: string | null
          cancelled_by: string | null
          created_at: string
          created_by: string | null
          end_time: string
          id: string
          notes_internal: string | null
          notes_member: string | null
          resource: Database["public"]["Enums"]["coroast_facility_resource"]
          start_time: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          account_id: string
          booking_date: string
          cancelled_at?: string | null
          cancelled_by?: string | null
          created_at?: string
          created_by?: string | null
          end_time: string
          id?: string
          notes_internal?: string | null
          notes_member?: string | null
          resource: Database["public"]["Enums"]["coroast_facility_resource"]
          start_time: string
          status?: string
          updated_at?: string
        }
        Update: {
          account_id?: string
          booking_date?: string
          cancelled_at?: string | null
          cancelled_by?: string | null
          created_at?: string
          created_by?: string | null
          end_time?: string
          id?: string
          notes_internal?: string | null
          notes_member?: string | null
          resource?: Database["public"]["Enums"]["coroast_facility_resource"]
          start_time?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "coroast_facility_bookings_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      coroast_hour_ledger: {
        Row: {
          account_id: string | null
          billing_period_id: string
          booking_id: string | null
          created_at: string
          created_by: string | null
          entry_type: Database["public"]["Enums"]["coroast_ledger_entry_type"]
          hours_delta: number
          id: string
          notes: string
        }
        ComputedFields: never
        Insert: {
          account_id?: string | null
          billing_period_id: string
          booking_id?: string | null
          created_at?: string
          created_by?: string | null
          entry_type: Database["public"]["Enums"]["coroast_ledger_entry_type"]
          hours_delta: number
          id?: string
          notes?: string
        }
        Update: {
          account_id?: string | null
          billing_period_id?: string
          booking_id?: string | null
          created_at?: string
          created_by?: string | null
          entry_type?: Database["public"]["Enums"]["coroast_ledger_entry_type"]
          hours_delta?: number
          id?: string
          notes?: string
        }
        Relationships: [
          {
            foreignKeyName: "coroast_hour_ledger_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coroast_hour_ledger_billing_period_id_fkey"
            columns: ["billing_period_id"]
            isOneToOne: false
            referencedRelation: "coroast_billing_periods"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coroast_hour_ledger_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "coroast_bookings"
            referencedColumns: ["id"]
          },
        ]
      }
      coroast_invoices: {
        Row: {
          account_id: string | null
          base_fee: number
          billing_period_id: string
          created_at: string
          created_by: string | null
          id: string
          included_hours: number
          included_pallets: number
          member_id: string | null
          notes: string | null
          overage_charge: number
          overage_hours: number
          overage_rate: number
          paid_pallets: number
          pallet_rate: number
          period_end: string
          period_start: string
          storage_charge: number
          tier_snapshot: string
          total_amount: number
          used_hours: number
        }
        ComputedFields: never
        Insert: {
          account_id?: string | null
          base_fee: number
          billing_period_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          included_hours: number
          included_pallets?: number
          member_id?: string | null
          notes?: string | null
          overage_charge?: number
          overage_hours?: number
          overage_rate: number
          paid_pallets?: number
          pallet_rate?: number
          period_end: string
          period_start: string
          storage_charge?: number
          tier_snapshot: string
          total_amount: number
          used_hours: number
        }
        Update: {
          account_id?: string | null
          base_fee?: number
          billing_period_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          included_hours?: number
          included_pallets?: number
          member_id?: string | null
          notes?: string | null
          overage_charge?: number
          overage_hours?: number
          overage_rate?: number
          paid_pallets?: number
          pallet_rate?: number
          period_end?: string
          period_start?: string
          storage_charge?: number
          tier_snapshot?: string
          total_amount?: number
          used_hours?: number
        }
        Relationships: [
          {
            foreignKeyName: "coroast_invoices_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coroast_invoices_billing_period_id_fkey"
            columns: ["billing_period_id"]
            isOneToOne: false
            referencedRelation: "coroast_billing_periods"
            referencedColumns: ["id"]
          },
        ]
      }
      coroast_loring_blocks: {
        Row: {
          block_date: string
          block_type: Database["public"]["Enums"]["coroast_loring_block_type"]
          created_at: string
          created_by: string | null
          end_time: string
          id: string
          notes: string | null
          recurring_series_id: string | null
          start_time: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          block_date: string
          block_type?: Database["public"]["Enums"]["coroast_loring_block_type"]
          created_at?: string
          created_by?: string | null
          end_time: string
          id?: string
          notes?: string | null
          recurring_series_id?: string | null
          start_time: string
          updated_at?: string
        }
        Update: {
          block_date?: string
          block_type?: Database["public"]["Enums"]["coroast_loring_block_type"]
          created_at?: string
          created_by?: string | null
          end_time?: string
          id?: string
          notes?: string | null
          recurring_series_id?: string | null
          start_time?: string
          updated_at?: string
        }
        Relationships: []
      }
      coroast_member_checklist: {
        Row: {
          account_id: string | null
          completed: boolean
          completed_by: string | null
          completed_date: string | null
          created_at: string
          id: string
          item_number: number
          member_id: string | null
          qbo_billing_address: boolean
          qbo_billing_contact: boolean
          qbo_company_name: boolean
          qbo_credit_card: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          account_id?: string | null
          completed?: boolean
          completed_by?: string | null
          completed_date?: string | null
          created_at?: string
          id?: string
          item_number: number
          member_id?: string | null
          qbo_billing_address?: boolean
          qbo_billing_contact?: boolean
          qbo_company_name?: boolean
          qbo_credit_card?: boolean
          updated_at?: string
        }
        Update: {
          account_id?: string | null
          completed?: boolean
          completed_by?: string | null
          completed_date?: string | null
          created_at?: string
          id?: string
          item_number?: number
          member_id?: string | null
          qbo_billing_address?: boolean
          qbo_billing_contact?: boolean
          qbo_company_name?: boolean
          qbo_credit_card?: boolean
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "coroast_member_checklist_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coroast_member_checklist_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "coroast_members"
            referencedColumns: ["id"]
          },
        ]
      }
      coroast_member_notes: {
        Row: {
          created_at: string
          created_by: string
          id: string
          member_id: string
          note_text: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          id?: string
          member_id: string
          note_text: string
        }
        Update: {
          created_at?: string
          created_by?: string
          id?: string
          member_id?: string
          note_text?: string
        }
        Relationships: [
          {
            foreignKeyName: "coroast_member_notes_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "coroast_members"
            referencedColumns: ["id"]
          },
        ]
      }
      coroast_members: {
        Row: {
          business_name: string
          certified: boolean
          certified_by: string | null
          certified_date: string | null
          client_id: string | null
          contact_email: string | null
          contact_name: string | null
          contact_phone: string | null
          created_at: string
          id: string
          is_active: boolean
          joined_date: string
          notes_internal: string | null
          tier: Database["public"]["Enums"]["coroast_tier"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          business_name: string
          certified?: boolean
          certified_by?: string | null
          certified_date?: string | null
          client_id?: string | null
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          joined_date?: string
          notes_internal?: string | null
          tier?: Database["public"]["Enums"]["coroast_tier"]
          updated_at?: string
        }
        Update: {
          business_name?: string
          certified?: boolean
          certified_by?: string | null
          certified_date?: string | null
          client_id?: string | null
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          joined_date?: string
          notes_internal?: string | null
          tier?: Database["public"]["Enums"]["coroast_tier"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "coroast_members_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      coroast_prospect_invitations: {
        Row: {
          expires_at: string
          id: string
          invited_at: string
          invited_by: string | null
          prospect_id: string
          resent_at: string | null
          retired_at: string | null
          token: string
        }
        ComputedFields: never
        Insert: {
          expires_at?: string
          id?: string
          invited_at?: string
          invited_by?: string | null
          prospect_id: string
          resent_at?: string | null
          retired_at?: string | null
          token?: string
        }
        Update: {
          expires_at?: string
          id?: string
          invited_at?: string
          invited_by?: string | null
          prospect_id?: string
          resent_at?: string | null
          retired_at?: string | null
          token?: string
        }
        Relationships: [
          {
            foreignKeyName: "coroast_prospect_invitations_prospect_id_fkey"
            columns: ["prospect_id"]
            isOneToOne: true
            referencedRelation: "prospects"
            referencedColumns: ["id"]
          },
        ]
      }
      coroast_prospect_submissions: {
        Row: {
          billing_address_line1: string | null
          billing_address_line2: string | null
          billing_city: string | null
          billing_postal_code: string | null
          billing_province: string | null
          company_name: string | null
          contact_email: string | null
          contact_name: string | null
          contact_phone: string | null
          estimated_monthly_kg: number | null
          id: string
          invitation_id: string
          notes: string | null
          prospect_id: string
          reviewed_at: string | null
          reviewed_by: string | null
          selected_tier: string | null
          status: string
          submitted_at: string
        }
        ComputedFields: never
        Insert: {
          billing_address_line1?: string | null
          billing_address_line2?: string | null
          billing_city?: string | null
          billing_postal_code?: string | null
          billing_province?: string | null
          company_name?: string | null
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          estimated_monthly_kg?: number | null
          id?: string
          invitation_id: string
          notes?: string | null
          prospect_id: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          selected_tier?: string | null
          status?: string
          submitted_at?: string
        }
        Update: {
          billing_address_line1?: string | null
          billing_address_line2?: string | null
          billing_city?: string | null
          billing_postal_code?: string | null
          billing_province?: string | null
          company_name?: string | null
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          estimated_monthly_kg?: number | null
          id?: string
          invitation_id?: string
          notes?: string | null
          prospect_id?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          selected_tier?: string | null
          status?: string
          submitted_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "coroast_prospect_submissions_invitation_id_fkey"
            columns: ["invitation_id"]
            isOneToOne: false
            referencedRelation: "coroast_prospect_invitations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coroast_prospect_submissions_prospect_id_fkey"
            columns: ["prospect_id"]
            isOneToOne: false
            referencedRelation: "prospects"
            referencedColumns: ["id"]
          },
        ]
      }
      coroast_recurring_blocks: {
        Row: {
          created_at: string
          created_by: string | null
          day_of_week: Database["public"]["Enums"]["coroast_recurring_day"]
          effective_from: string
          effective_until: string | null
          end_time: string
          id: string
          is_active: boolean
          member_id: string | null
          notes: string | null
          start_time: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          day_of_week: Database["public"]["Enums"]["coroast_recurring_day"]
          effective_from: string
          effective_until?: string | null
          end_time: string
          id?: string
          is_active?: boolean
          member_id?: string | null
          notes?: string | null
          start_time: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          day_of_week?: Database["public"]["Enums"]["coroast_recurring_day"]
          effective_from?: string
          effective_until?: string | null
          end_time?: string
          id?: string
          is_active?: boolean
          member_id?: string | null
          notes?: string | null
          start_time?: string
          updated_at?: string
        }
        Relationships: []
      }
      coroast_storage_allocations: {
        Row: {
          account_id: string | null
          billing_period_id: string
          created_at: string
          id: string
          included_pallets: number
          member_id: string | null
          paid_pallets: number
          pallets_in_use: number
          rate_per_add_pallet: number
          release_notes: string | null
          release_requested: boolean
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          account_id?: string | null
          billing_period_id: string
          created_at?: string
          id?: string
          included_pallets?: number
          member_id?: string | null
          paid_pallets?: number
          pallets_in_use?: number
          rate_per_add_pallet: number
          release_notes?: string | null
          release_requested?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          account_id?: string | null
          billing_period_id?: string
          created_at?: string
          id?: string
          included_pallets?: number
          member_id?: string | null
          paid_pallets?: number
          pallets_in_use?: number
          rate_per_add_pallet?: number
          release_notes?: string | null
          release_requested?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "coroast_storage_allocations_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coroast_storage_allocations_billing_period_id_fkey"
            columns: ["billing_period_id"]
            isOneToOne: false
            referencedRelation: "coroast_billing_periods"
            referencedColumns: ["id"]
          },
        ]
      }
      coroast_tier_booking_rules: {
        Row: {
          allow_past_dated_bookings: boolean
          allow_recurring_bookings: boolean
          booking_horizon_days: number
          cancellation_free_hours: number
          created_at: string
          id: string
          max_booking_duration_hours: number
          min_booking_duration_hours: number
          tier: Database["public"]["Enums"]["coroast_tier"]
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          allow_past_dated_bookings?: boolean
          allow_recurring_bookings: boolean
          booking_horizon_days: number
          cancellation_free_hours: number
          created_at?: string
          id?: string
          max_booking_duration_hours?: number
          min_booking_duration_hours?: number
          tier: Database["public"]["Enums"]["coroast_tier"]
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          allow_past_dated_bookings?: boolean
          allow_recurring_bookings?: boolean
          booking_horizon_days?: number
          cancellation_free_hours?: number
          created_at?: string
          id?: string
          max_booking_duration_hours?: number
          min_booking_duration_hours?: number
          tier?: Database["public"]["Enums"]["coroast_tier"]
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      coroast_tier_rates: {
        Row: {
          base_fee: number
          included_hours: number
          is_legacy: boolean
          label: string
          overage_rate_per_hr: number
          tier: Database["public"]["Enums"]["coroast_tier"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          base_fee: number
          included_hours: number
          is_legacy?: boolean
          label: string
          overage_rate_per_hr: number
          tier: Database["public"]["Enums"]["coroast_tier"]
          updated_at?: string
        }
        Update: {
          base_fee?: number
          included_hours?: number
          is_legacy?: boolean
          label?: string
          overage_rate_per_hr?: number
          tier?: Database["public"]["Enums"]["coroast_tier"]
          updated_at?: string
        }
        Relationships: []
      }
      coroast_unit_economics_scenarios: {
        Row: {
          account_id: string | null
          created_at: string
          created_by: string | null
          id: string
          inputs: NonNullable<Json>
          is_default: boolean
          name: string
          prospect_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          account_id?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          inputs?: NonNullable<Json>
          is_default?: boolean
          name: string
          prospect_id?: string | null
          updated_at?: string
        }
        Update: {
          account_id?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          inputs?: NonNullable<Json>
          is_default?: boolean
          name?: string
          prospect_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "coroast_unit_economics_scenarios_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coroast_unit_economics_scenarios_prospect_id_fkey"
            columns: ["prospect_id"]
            isOneToOne: false
            referencedRelation: "prospects"
            referencedColumns: ["id"]
          },
        ]
      }
      coroast_waiver_log: {
        Row: {
          account_id: string | null
          booking_id: string
          created_at: string
          fee_amount_waived: number
          id: string
          waive_reason: string | null
          waived_by: string | null
        }
        ComputedFields: never
        Insert: {
          account_id?: string | null
          booking_id: string
          created_at?: string
          fee_amount_waived: number
          id?: string
          waive_reason?: string | null
          waived_by?: string | null
        }
        Update: {
          account_id?: string | null
          booking_id?: string
          created_at?: string
          fee_amount_waived?: number
          id?: string
          waive_reason?: string | null
          waived_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "coroast_waiver_log_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coroast_waiver_log_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "coroast_bookings"
            referencedColumns: ["id"]
          },
        ]
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_id: string | null
          metadata: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          id: string
          token: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      external_demand: {
        Row: {
          created_at: string
          id: string
          product_id: string
          quantity_units: number
          source: Database["public"]["Enums"]["board_source"]
          target_date: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          product_id: string
          quantity_units?: number
          source: Database["public"]["Enums"]["board_source"]
          target_date: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          product_id?: string
          quantity_units?: number
          source?: Database["public"]["Enums"]["board_source"]
          target_date?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "external_demand_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      feedback_submissions: {
        Row: {
          admin_note: string | null
          category: string
          created_at: string
          created_by: string
          id: string
          message: string
          status: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          admin_note?: string | null
          category: string
          created_at?: string
          created_by: string
          id?: string
          message: string
          status?: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          admin_note?: string | null
          category?: string
          created_at?: string
          created_by?: string
          id?: string
          message?: string
          status?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      fg_inventory: {
        Row: {
          id: string
          notes: string | null
          product_id: string
          units_on_hand: number
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          id?: string
          notes?: string | null
          product_id: string
          units_on_hand?: number
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          id?: string
          notes?: string | null
          product_id?: string
          units_on_hand?: number
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fg_inventory_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: true
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      fg_inventory_log: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          notes: string | null
          product_id: string
          units_after: number
          units_delta: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          notes?: string | null
          product_id: string
          units_after: number
          units_delta: number
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          notes?: string | null
          product_id?: string
          units_after?: number
          units_delta?: number
        }
        Relationships: [
          {
            foreignKeyName: "fg_inventory_log_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      funk_drop_batches: {
        Row: {
          batch_month: number
          batch_year: number
          created_at: string
          id: string
          order_id: string | null
          ship_date: string
        }
        ComputedFields: never
        Insert: {
          batch_month: number
          batch_year: number
          created_at?: string
          id?: string
          order_id?: string | null
          ship_date: string
        }
        Update: {
          batch_month?: number
          batch_year?: number
          created_at?: string
          id?: string
          order_id?: string | null
          ship_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "funk_drop_batches_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "funk_drop_batches_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders_all"
            referencedColumns: ["id"]
          },
        ]
      }
      funk_drop_slots: {
        Row: {
          batch_month: number
          batch_year: number
          created_at: string
          id: string
          product_id: string | null
          slot_number: number
          sourced_green_ref: string | null
        }
        ComputedFields: never
        Insert: {
          batch_month: number
          batch_year: number
          created_at?: string
          id?: string
          product_id?: string | null
          slot_number: number
          sourced_green_ref?: string | null
        }
        Update: {
          batch_month?: number
          batch_year?: number
          created_at?: string
          id?: string
          product_id?: string | null
          slot_number?: number
          sourced_green_ref?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "funk_drop_slots_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      funk_import_product_mappings: {
        Row: {
          created_at: string
          created_by: string | null
          csv_product_name: string
          csv_sku: string | null
          id: string
          product_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          csv_product_name: string
          csv_sku?: string | null
          id?: string
          product_id?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          csv_product_name?: string
          csv_sku?: string | null
          id?: string
          product_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "funk_import_product_mappings_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      funk_import_sessions: {
        Row: {
          bundle_order_id: string | null
          file_name: string | null
          id: string
          imported_at: string
          imported_by: string | null
          orders_new: number
          orders_skipped: number
        }
        ComputedFields: never
        Insert: {
          bundle_order_id?: string | null
          file_name?: string | null
          id?: string
          imported_at?: string
          imported_by?: string | null
          orders_new?: number
          orders_skipped?: number
        }
        Update: {
          bundle_order_id?: string | null
          file_name?: string | null
          id?: string
          imported_at?: string
          imported_by?: string | null
          orders_new?: number
          orders_skipped?: number
        }
        Relationships: [
          {
            foreignKeyName: "funk_import_sessions_bundle_order_id_fkey"
            columns: ["bundle_order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "funk_import_sessions_bundle_order_id_fkey"
            columns: ["bundle_order_id"]
            isOneToOne: false
            referencedRelation: "orders_all"
            referencedColumns: ["id"]
          },
        ]
      }
      funk_imported_orders: {
        Row: {
          destination: string
          id: string
          import_session_id: string | null
          imported_at: string
          shopify_order_id: string | null
          shopify_order_name: string
        }
        ComputedFields: never
        Insert: {
          destination?: string
          id?: string
          import_session_id?: string | null
          imported_at?: string
          shopify_order_id?: string | null
          shopify_order_name: string
        }
        Update: {
          destination?: string
          id?: string
          import_session_id?: string | null
          imported_at?: string
          shopify_order_id?: string | null
          shopify_order_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "funk_imported_orders_import_session_id_fkey"
            columns: ["import_session_id"]
            isOneToOne: false
            referencedRelation: "funk_import_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      green_contract_notes: {
        Row: {
          contract_id: string
          created_at: string
          created_by: string | null
          id: string
          note: string
        }
        ComputedFields: never
        Insert: {
          contract_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          note: string
        }
        Update: {
          contract_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          note?: string
        }
        Relationships: [
          {
            foreignKeyName: "green_contract_notes_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "green_contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      green_contracts: {
        Row: {
          bag_size_kg: number | null
          category: Database["public"]["Enums"]["green_coffee_category"]
          contracted_price_currency: string | null
          contracted_price_per_kg: number | null
          contracted_price_usd: number | null
          created_at: string
          created_by: string | null
          crop_year: string | null
          id: string
          internal_contract_number: string | null
          lot_identifier: string | null
          name: string
          notes: string | null
          num_bags: number | null
          origin: string | null
          origin_country: string | null
          producer: string | null
          region: string | null
          sample_id: string | null
          status: Database["public"]["Enums"]["contract_status"]
          total_kg: number | null
          updated_at: string
          variety: string | null
          vendor_contract_number: string | null
          vendor_id: string | null
          warehouse_location: string | null
        }
        ComputedFields: never
        Insert: {
          bag_size_kg?: number | null
          category: Database["public"]["Enums"]["green_coffee_category"]
          contracted_price_currency?: string | null
          contracted_price_per_kg?: number | null
          contracted_price_usd?: number | null
          created_at?: string
          created_by?: string | null
          crop_year?: string | null
          id?: string
          internal_contract_number?: string | null
          lot_identifier?: string | null
          name: string
          notes?: string | null
          num_bags?: number | null
          origin?: string | null
          origin_country?: string | null
          producer?: string | null
          region?: string | null
          sample_id?: string | null
          status?: Database["public"]["Enums"]["contract_status"]
          total_kg?: number | null
          updated_at?: string
          variety?: string | null
          vendor_contract_number?: string | null
          vendor_id?: string | null
          warehouse_location?: string | null
        }
        Update: {
          bag_size_kg?: number | null
          category?: Database["public"]["Enums"]["green_coffee_category"]
          contracted_price_currency?: string | null
          contracted_price_per_kg?: number | null
          contracted_price_usd?: number | null
          created_at?: string
          created_by?: string | null
          crop_year?: string | null
          id?: string
          internal_contract_number?: string | null
          lot_identifier?: string | null
          name?: string
          notes?: string | null
          num_bags?: number | null
          origin?: string | null
          origin_country?: string | null
          producer?: string | null
          region?: string | null
          sample_id?: string | null
          status?: Database["public"]["Enums"]["contract_status"]
          total_kg?: number | null
          updated_at?: string
          variety?: string | null
          vendor_contract_number?: string | null
          vendor_id?: string | null
          warehouse_location?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "green_contracts_sample_id_fkey"
            columns: ["sample_id"]
            isOneToOne: false
            referencedRelation: "green_samples"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "green_contracts_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "green_vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      green_inventory_snapshots: {
        Row: {
          book_value_per_kg: number | null
          created_at: string
          created_by: string | null
          id: string
          kg_on_hand: number
          lot_id: string
          snapshot_date: string
          total_book_value: number | null
        }
        ComputedFields: never
        Insert: {
          book_value_per_kg?: number | null
          created_at?: string
          created_by?: string | null
          id?: string
          kg_on_hand: number
          lot_id: string
          snapshot_date: string
          total_book_value?: number | null
        }
        Update: {
          book_value_per_kg?: number | null
          created_at?: string
          created_by?: string | null
          id?: string
          kg_on_hand?: number
          lot_id?: string
          snapshot_date?: string
          total_book_value?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "green_inventory_snapshots_lot_id_fkey"
            columns: ["lot_id"]
            isOneToOne: false
            referencedRelation: "green_lots"
            referencedColumns: ["id"]
          },
        ]
      }
      green_lot_consumption_log: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          kg_consumed: number
          lot_id: string
          notes: string | null
          roasted_batch_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          kg_consumed: number
          lot_id: string
          notes?: string | null
          roasted_batch_id?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          kg_consumed?: number
          lot_id?: string
          notes?: string | null
          roasted_batch_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "green_lot_consumption_log_lot_id_fkey"
            columns: ["lot_id"]
            isOneToOne: false
            referencedRelation: "green_lots"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "green_lot_consumption_log_roasted_batch_id_fkey"
            columns: ["roasted_batch_id"]
            isOneToOne: false
            referencedRelation: "roasted_batches"
            referencedColumns: ["id"]
          },
        ]
      }
      green_lot_notes: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          lot_id: string
          note: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          lot_id: string
          note: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          lot_id?: string
          note?: string
        }
        Relationships: [
          {
            foreignKeyName: "green_lot_notes_lot_id_fkey"
            columns: ["lot_id"]
            isOneToOne: false
            referencedRelation: "green_lots"
            referencedColumns: ["id"]
          },
        ]
      }
      green_lot_roast_group_links: {
        Row: {
          created_at: string
          id: string
          lot_id: string
          pct_of_lot: number | null
          roast_group: string
          successor_lot_id: string | null
          successor_nominated_at: string | null
          successor_nominated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          lot_id: string
          pct_of_lot?: number | null
          roast_group: string
          successor_lot_id?: string | null
          successor_nominated_at?: string | null
          successor_nominated_by?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          lot_id?: string
          pct_of_lot?: number | null
          roast_group?: string
          successor_lot_id?: string | null
          successor_nominated_at?: string | null
          successor_nominated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "green_lot_roast_group_links_lot_id_fkey"
            columns: ["lot_id"]
            isOneToOne: false
            referencedRelation: "green_lots"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "green_lot_roast_group_links_roast_group_fkey"
            columns: ["roast_group"]
            isOneToOne: false
            referencedRelation: "roast_groups"
            referencedColumns: ["roast_group"]
          },
          {
            foreignKeyName: "green_lot_roast_group_links_successor_lot_id_fkey"
            columns: ["successor_lot_id"]
            isOneToOne: false
            referencedRelation: "green_lots"
            referencedColumns: ["id"]
          },
        ]
      }
      green_lots: {
        Row: {
          arrival_snoozed_until: string | null
          available_to_members: boolean
          bag_size_kg: number
          bags_released: number
          book_value_per_kg: number | null
          carrier: string | null
          carry_fees_cad: number | null
          carry_fees_confirmed_at: string | null
          carry_fees_confirmed_by: string | null
          carry_fees_is_usd: boolean
          carry_fees_usd: number | null
          carry_fees_usd_confirmed_at: string | null
          carry_fees_usd_confirmed_by: string | null
          carry_risk_premium_pct_override: number | null
          contract_id: string | null
          costing_complete: boolean
          costing_completed_at: string | null
          costing_status: string
          created_at: string
          created_by: string | null
          duties_cad: number | null
          duties_cad_confirmed_at: string | null
          duties_cad_confirmed_by: string | null
          duties_confirmed_at: string | null
          duties_confirmed_by: string | null
          estimated_days_to_consume: number | null
          exceptions_noted: boolean
          exceptions_notes: string | null
          expected_delivery_date: string | null
          financing_apr: number | null
          freight_cad: number | null
          freight_cad_confirmed_at: string | null
          freight_cad_confirmed_by: string | null
          freight_confirmed_at: string | null
          freight_confirmed_by: string | null
          freight_is_usd: boolean
          fx_rate: number | null
          fx_rate_confirmed_at: string | null
          fx_rate_confirmed_by: string | null
          handling_cad: number | null
          handling_cad_confirmed_at: string | null
          handling_cad_confirmed_by: string | null
          id: string
          importer_payment_terms_days: number | null
          invoice_amount_cad: number | null
          invoice_amount_usd: number | null
          invoice_amount_usd_confirmed_at: string | null
          invoice_amount_usd_confirmed_by: string | null
          invoice_confirmed_at: string | null
          invoice_confirmed_by: string | null
          invoice_is_usd: boolean
          is_placeholder: boolean
          kg_on_hand: number
          kg_received: number | null
          lot_fx_rate: number | null
          lot_fx_rate_confirmed_at: string | null
          lot_fx_rate_confirmed_by: string | null
          lot_identifier: string | null
          lot_number: string
          market_value_per_kg: number | null
          member_facing_notes: string | null
          member_markup_pct: number | null
          notes_internal: string | null
          other_costs_cad: number | null
          other_costs_confirmed_at: string | null
          other_costs_confirmed_by: string | null
          other_costs_description: string | null
          po_number: string | null
          purchase_id: string | null
          received_date: string | null
          release_id: string | null
          source_sample_id: string | null
          status: string
          transaction_fees_cad: number | null
          transaction_fees_cad_confirmed_at: string | null
          transaction_fees_cad_confirmed_by: string | null
          transaction_fees_confirmed_at: string | null
          transaction_fees_confirmed_by: string | null
          updated_at: string
          vendor_invoice_number: string | null
          vendor_release_communicated_at: string | null
          vendor_release_communicated_by: string | null
          warehouse_location: string | null
        }
        ComputedFields: never
        Insert: {
          arrival_snoozed_until?: string | null
          available_to_members?: boolean
          bag_size_kg: number
          bags_released: number
          book_value_per_kg?: number | null
          carrier?: string | null
          carry_fees_cad?: number | null
          carry_fees_confirmed_at?: string | null
          carry_fees_confirmed_by?: string | null
          carry_fees_is_usd?: boolean
          carry_fees_usd?: number | null
          carry_fees_usd_confirmed_at?: string | null
          carry_fees_usd_confirmed_by?: string | null
          carry_risk_premium_pct_override?: number | null
          contract_id?: string | null
          costing_complete?: boolean
          costing_completed_at?: string | null
          costing_status?: string
          created_at?: string
          created_by?: string | null
          duties_cad?: number | null
          duties_cad_confirmed_at?: string | null
          duties_cad_confirmed_by?: string | null
          duties_confirmed_at?: string | null
          duties_confirmed_by?: string | null
          estimated_days_to_consume?: number | null
          exceptions_noted?: boolean
          exceptions_notes?: string | null
          expected_delivery_date?: string | null
          financing_apr?: number | null
          freight_cad?: number | null
          freight_cad_confirmed_at?: string | null
          freight_cad_confirmed_by?: string | null
          freight_confirmed_at?: string | null
          freight_confirmed_by?: string | null
          freight_is_usd?: boolean
          fx_rate?: number | null
          fx_rate_confirmed_at?: string | null
          fx_rate_confirmed_by?: string | null
          handling_cad?: number | null
          handling_cad_confirmed_at?: string | null
          handling_cad_confirmed_by?: string | null
          id?: string
          importer_payment_terms_days?: number | null
          invoice_amount_cad?: number | null
          invoice_amount_usd?: number | null
          invoice_amount_usd_confirmed_at?: string | null
          invoice_amount_usd_confirmed_by?: string | null
          invoice_confirmed_at?: string | null
          invoice_confirmed_by?: string | null
          invoice_is_usd?: boolean
          is_placeholder?: boolean
          kg_on_hand?: number
          kg_received?: number | null
          lot_fx_rate?: number | null
          lot_fx_rate_confirmed_at?: string | null
          lot_fx_rate_confirmed_by?: string | null
          lot_identifier?: string | null
          lot_number: string
          market_value_per_kg?: number | null
          member_facing_notes?: string | null
          member_markup_pct?: number | null
          notes_internal?: string | null
          other_costs_cad?: number | null
          other_costs_confirmed_at?: string | null
          other_costs_confirmed_by?: string | null
          other_costs_description?: string | null
          po_number?: string | null
          purchase_id?: string | null
          received_date?: string | null
          release_id?: string | null
          source_sample_id?: string | null
          status?: string
          transaction_fees_cad?: number | null
          transaction_fees_cad_confirmed_at?: string | null
          transaction_fees_cad_confirmed_by?: string | null
          transaction_fees_confirmed_at?: string | null
          transaction_fees_confirmed_by?: string | null
          updated_at?: string
          vendor_invoice_number?: string | null
          vendor_release_communicated_at?: string | null
          vendor_release_communicated_by?: string | null
          warehouse_location?: string | null
        }
        Update: {
          arrival_snoozed_until?: string | null
          available_to_members?: boolean
          bag_size_kg?: number
          bags_released?: number
          book_value_per_kg?: number | null
          carrier?: string | null
          carry_fees_cad?: number | null
          carry_fees_confirmed_at?: string | null
          carry_fees_confirmed_by?: string | null
          carry_fees_is_usd?: boolean
          carry_fees_usd?: number | null
          carry_fees_usd_confirmed_at?: string | null
          carry_fees_usd_confirmed_by?: string | null
          carry_risk_premium_pct_override?: number | null
          contract_id?: string | null
          costing_complete?: boolean
          costing_completed_at?: string | null
          costing_status?: string
          created_at?: string
          created_by?: string | null
          duties_cad?: number | null
          duties_cad_confirmed_at?: string | null
          duties_cad_confirmed_by?: string | null
          duties_confirmed_at?: string | null
          duties_confirmed_by?: string | null
          estimated_days_to_consume?: number | null
          exceptions_noted?: boolean
          exceptions_notes?: string | null
          expected_delivery_date?: string | null
          financing_apr?: number | null
          freight_cad?: number | null
          freight_cad_confirmed_at?: string | null
          freight_cad_confirmed_by?: string | null
          freight_confirmed_at?: string | null
          freight_confirmed_by?: string | null
          freight_is_usd?: boolean
          fx_rate?: number | null
          fx_rate_confirmed_at?: string | null
          fx_rate_confirmed_by?: string | null
          handling_cad?: number | null
          handling_cad_confirmed_at?: string | null
          handling_cad_confirmed_by?: string | null
          id?: string
          importer_payment_terms_days?: number | null
          invoice_amount_cad?: number | null
          invoice_amount_usd?: number | null
          invoice_amount_usd_confirmed_at?: string | null
          invoice_amount_usd_confirmed_by?: string | null
          invoice_confirmed_at?: string | null
          invoice_confirmed_by?: string | null
          invoice_is_usd?: boolean
          is_placeholder?: boolean
          kg_on_hand?: number
          kg_received?: number | null
          lot_fx_rate?: number | null
          lot_fx_rate_confirmed_at?: string | null
          lot_fx_rate_confirmed_by?: string | null
          lot_identifier?: string | null
          lot_number?: string
          market_value_per_kg?: number | null
          member_facing_notes?: string | null
          member_markup_pct?: number | null
          notes_internal?: string | null
          other_costs_cad?: number | null
          other_costs_confirmed_at?: string | null
          other_costs_confirmed_by?: string | null
          other_costs_description?: string | null
          po_number?: string | null
          purchase_id?: string | null
          received_date?: string | null
          release_id?: string | null
          source_sample_id?: string | null
          status?: string
          transaction_fees_cad?: number | null
          transaction_fees_cad_confirmed_at?: string | null
          transaction_fees_cad_confirmed_by?: string | null
          transaction_fees_confirmed_at?: string | null
          transaction_fees_confirmed_by?: string | null
          updated_at?: string
          vendor_invoice_number?: string | null
          vendor_release_communicated_at?: string | null
          vendor_release_communicated_by?: string | null
          warehouse_location?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "green_lots_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "green_contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "green_lots_purchase_id_fkey"
            columns: ["purchase_id"]
            isOneToOne: false
            referencedRelation: "green_purchases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "green_lots_release_id_fkey"
            columns: ["release_id"]
            isOneToOne: false
            referencedRelation: "green_releases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "green_lots_source_sample_id_fkey"
            columns: ["source_sample_id"]
            isOneToOne: false
            referencedRelation: "green_samples"
            referencedColumns: ["id"]
          },
        ]
      }
      green_purchase_lines: {
        Row: {
          bag_size_kg: number
          bags: number
          category: string | null
          created_at: string
          crop_year: string | null
          display_order: number
          id: string
          lot_id: string | null
          lot_identifier: string | null
          notes: string | null
          origin_country: string | null
          price_per_lb_usd: number | null
          producer: string | null
          purchase_id: string
          region: string | null
          variety: string | null
          warehouse_location: string | null
        }
        ComputedFields: never
        Insert: {
          bag_size_kg?: number
          bags?: number
          category?: string | null
          created_at?: string
          crop_year?: string | null
          display_order?: number
          id?: string
          lot_id?: string | null
          lot_identifier?: string | null
          notes?: string | null
          origin_country?: string | null
          price_per_lb_usd?: number | null
          producer?: string | null
          purchase_id: string
          region?: string | null
          variety?: string | null
          warehouse_location?: string | null
        }
        Update: {
          bag_size_kg?: number
          bags?: number
          category?: string | null
          created_at?: string
          crop_year?: string | null
          display_order?: number
          id?: string
          lot_id?: string | null
          lot_identifier?: string | null
          notes?: string | null
          origin_country?: string | null
          price_per_lb_usd?: number | null
          producer?: string | null
          purchase_id?: string
          region?: string | null
          variety?: string | null
          warehouse_location?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "green_purchase_lines_lot_id_fkey"
            columns: ["lot_id"]
            isOneToOne: false
            referencedRelation: "green_lots"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "green_purchase_lines_purchase_id_fkey"
            columns: ["purchase_id"]
            isOneToOne: false
            referencedRelation: "green_purchases"
            referencedColumns: ["id"]
          },
        ]
      }
      green_purchases: {
        Row: {
          created_at: string
          created_by: string | null
          deferred_to_release_id: string | null
          due_date: string | null
          fx_rate: number | null
          fx_rate_is_cad: boolean
          id: string
          invoice_date: string | null
          invoice_number: string | null
          notes: string | null
          paid_at: string | null
          po_number: string | null
          shared_carry_usd: number
          shared_costs_deferred: boolean
          shared_freight_usd: number
          shared_other_label: string | null
          shared_other_usd: number
          updated_at: string
          vendor_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          deferred_to_release_id?: string | null
          due_date?: string | null
          fx_rate?: number | null
          fx_rate_is_cad?: boolean
          id?: string
          invoice_date?: string | null
          invoice_number?: string | null
          notes?: string | null
          paid_at?: string | null
          po_number?: string | null
          shared_carry_usd?: number
          shared_costs_deferred?: boolean
          shared_freight_usd?: number
          shared_other_label?: string | null
          shared_other_usd?: number
          updated_at?: string
          vendor_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          deferred_to_release_id?: string | null
          due_date?: string | null
          fx_rate?: number | null
          fx_rate_is_cad?: boolean
          id?: string
          invoice_date?: string | null
          invoice_number?: string | null
          notes?: string | null
          paid_at?: string | null
          po_number?: string | null
          shared_carry_usd?: number
          shared_costs_deferred?: boolean
          shared_freight_usd?: number
          shared_other_label?: string | null
          shared_other_usd?: number
          updated_at?: string
          vendor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "green_purchases_deferred_to_release_id_fkey"
            columns: ["deferred_to_release_id"]
            isOneToOne: false
            referencedRelation: "green_releases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "green_purchases_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "green_vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      green_release_lines: {
        Row: {
          bag_size_kg: number
          bags_requested: number
          contract_id: string | null
          created_at: string
          id: string
          lot_id: string | null
          lot_identifier: string | null
          notes: string | null
          origin_country: string | null
          original_price: Json | null
          price_per_lb_usd: number | null
          producer: string | null
          purchase_line_id: string | null
          region: string | null
          release_id: string
          source_type: string
          variety: string | null
          vendor_id: string | null
        }
        ComputedFields: never
        Insert: {
          bag_size_kg: number
          bags_requested: number
          contract_id?: string | null
          created_at?: string
          id?: string
          lot_id?: string | null
          lot_identifier?: string | null
          notes?: string | null
          origin_country?: string | null
          original_price?: Json | null
          price_per_lb_usd?: number | null
          producer?: string | null
          purchase_line_id?: string | null
          region?: string | null
          release_id: string
          source_type?: string
          variety?: string | null
          vendor_id?: string | null
        }
        Update: {
          bag_size_kg?: number
          bags_requested?: number
          contract_id?: string | null
          created_at?: string
          id?: string
          lot_id?: string | null
          lot_identifier?: string | null
          notes?: string | null
          origin_country?: string | null
          original_price?: Json | null
          price_per_lb_usd?: number | null
          producer?: string | null
          purchase_line_id?: string | null
          region?: string | null
          release_id?: string
          source_type?: string
          variety?: string | null
          vendor_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "green_release_lines_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "green_contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "green_release_lines_lot_id_fkey"
            columns: ["lot_id"]
            isOneToOne: false
            referencedRelation: "green_lots"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "green_release_lines_purchase_line_id_fkey"
            columns: ["purchase_line_id"]
            isOneToOne: false
            referencedRelation: "green_purchase_lines"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "green_release_lines_release_id_fkey"
            columns: ["release_id"]
            isOneToOne: false
            referencedRelation: "green_releases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "green_release_lines_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "green_vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      green_releases: {
        Row: {
          arrival_status: string
          created_at: string
          created_by: string | null
          eta_date: string | null
          id: string
          invoice_number: string | null
          notes: string | null
          po_number: string | null
          received_date: string | null
          shared_costs: NonNullable<Json>
          status: string
          updated_at: string
          vendor_id: string | null
        }
        ComputedFields: never
        Insert: {
          arrival_status?: string
          created_at?: string
          created_by?: string | null
          eta_date?: string | null
          id?: string
          invoice_number?: string | null
          notes?: string | null
          po_number?: string | null
          received_date?: string | null
          shared_costs?: NonNullable<Json>
          status?: string
          updated_at?: string
          vendor_id?: string | null
        }
        Update: {
          arrival_status?: string
          created_at?: string
          created_by?: string | null
          eta_date?: string | null
          id?: string
          invoice_number?: string | null
          notes?: string | null
          po_number?: string | null
          received_date?: string | null
          shared_costs?: NonNullable<Json>
          status?: string
          updated_at?: string
          vendor_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "green_releases_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "green_vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      green_sample_notes: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          note: string
          sample_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          note: string
          sample_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          note?: string
          sample_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "green_sample_notes_sample_id_fkey"
            columns: ["sample_id"]
            isOneToOne: false
            referencedRelation: "green_samples"
            referencedColumns: ["id"]
          },
        ]
      }
      green_sample_roast_profile_links: {
        Row: {
          created_at: string
          id: string
          roast_group: string
          sample_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          roast_group: string
          sample_id: string
        }
        Update: {
          created_at?: string
          id?: string
          roast_group?: string
          sample_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "green_sample_roast_profile_links_roast_group_fkey"
            columns: ["roast_group"]
            isOneToOne: false
            referencedRelation: "roast_groups"
            referencedColumns: ["roast_group"]
          },
          {
            foreignKeyName: "green_sample_roast_profile_links_sample_id_fkey"
            columns: ["sample_id"]
            isOneToOne: false
            referencedRelation: "green_samples"
            referencedColumns: ["id"]
          },
        ]
      }
      green_samples: {
        Row: {
          bag_size_kg: number | null
          category: Database["public"]["Enums"]["green_coffee_category"]
          created_at: string
          created_by: string | null
          crop_year: string | null
          id: string
          indicative_price_currency: string | null
          indicative_price_usd: number | null
          name: string
          num_bags: number | null
          origin: string | null
          producer: string | null
          region: string | null
          rejected_reason: string | null
          related_lot_id: string | null
          same_coffee_as_previous: boolean | null
          sample_relationship: string | null
          score: number | null
          status: Database["public"]["Enums"]["sample_status"]
          tasting_notes: string | null
          updated_at: string
          variety: string | null
          vendor_id: string | null
          warehouse_location: string | null
        }
        ComputedFields: never
        Insert: {
          bag_size_kg?: number | null
          category: Database["public"]["Enums"]["green_coffee_category"]
          created_at?: string
          created_by?: string | null
          crop_year?: string | null
          id?: string
          indicative_price_currency?: string | null
          indicative_price_usd?: number | null
          name: string
          num_bags?: number | null
          origin?: string | null
          producer?: string | null
          region?: string | null
          rejected_reason?: string | null
          related_lot_id?: string | null
          same_coffee_as_previous?: boolean | null
          sample_relationship?: string | null
          score?: number | null
          status?: Database["public"]["Enums"]["sample_status"]
          tasting_notes?: string | null
          updated_at?: string
          variety?: string | null
          vendor_id?: string | null
          warehouse_location?: string | null
        }
        Update: {
          bag_size_kg?: number | null
          category?: Database["public"]["Enums"]["green_coffee_category"]
          created_at?: string
          created_by?: string | null
          crop_year?: string | null
          id?: string
          indicative_price_currency?: string | null
          indicative_price_usd?: number | null
          name?: string
          num_bags?: number | null
          origin?: string | null
          producer?: string | null
          region?: string | null
          rejected_reason?: string | null
          related_lot_id?: string | null
          same_coffee_as_previous?: boolean | null
          sample_relationship?: string | null
          score?: number | null
          status?: Database["public"]["Enums"]["sample_status"]
          tasting_notes?: string | null
          updated_at?: string
          variety?: string | null
          vendor_id?: string | null
          warehouse_location?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "green_samples_related_lot_id_fkey"
            columns: ["related_lot_id"]
            isOneToOne: false
            referencedRelation: "green_lots"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "green_samples_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "green_vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      green_vendor_notes: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          note: string
          vendor_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          note: string
          vendor_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          note?: string
          vendor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "green_vendor_notes_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "green_vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      green_vendors: {
        Row: {
          abbreviation: string | null
          contact_email: string | null
          contact_name: string | null
          contact_phone: string | null
          created_at: string
          id: string
          is_active: boolean
          name: string
          notes: string | null
          payment_terms_days: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          abbreviation?: string | null
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          name: string
          notes?: string | null
          payment_terms_days?: number | null
          updated_at?: string
        }
        Update: {
          abbreviation?: string | null
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          name?: string
          notes?: string | null
          payment_terms_days?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      inventory_transactions: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          is_system_generated: boolean
          lot_id: string | null
          notes: string | null
          order_id: string | null
          product_id: string | null
          quantity_kg: number | null
          quantity_units: number | null
          roast_group: string | null
          source_batch_id: string | null
          transaction_type: Database["public"]["Enums"]["inventory_transaction_type"]
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          is_system_generated?: boolean
          lot_id?: string | null
          notes?: string | null
          order_id?: string | null
          product_id?: string | null
          quantity_kg?: number | null
          quantity_units?: number | null
          roast_group?: string | null
          source_batch_id?: string | null
          transaction_type: Database["public"]["Enums"]["inventory_transaction_type"]
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          is_system_generated?: boolean
          lot_id?: string | null
          notes?: string | null
          order_id?: string | null
          product_id?: string | null
          quantity_kg?: number | null
          quantity_units?: number | null
          roast_group?: string | null
          source_batch_id?: string | null
          transaction_type?: Database["public"]["Enums"]["inventory_transaction_type"]
        }
        Relationships: [
          {
            foreignKeyName: "fk_inventory_transactions_roast_group"
            columns: ["roast_group"]
            isOneToOne: false
            referencedRelation: "roast_groups"
            referencedColumns: ["roast_group"]
          },
          {
            foreignKeyName: "inventory_transactions_lot_id_fkey"
            columns: ["lot_id"]
            isOneToOne: false
            referencedRelation: "green_lots"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_transactions_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_transactions_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders_all"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_transactions_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_transactions_source_batch_id_fkey"
            columns: ["source_batch_id"]
            isOneToOne: false
            referencedRelation: "roasted_batches"
            referencedColumns: ["id"]
          },
        ]
      }
      market_price_audit_rows: {
        Row: {
          bag_size_g: number | null
          brand: string
          created_at: string
          id: string
          notes: string | null
          price_cad: number | null
          price_per_g_cad: number | null
          product_name: string
          product_url: string | null
          run_id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          bag_size_g?: number | null
          brand: string
          created_at?: string
          id?: string
          notes?: string | null
          price_cad?: number | null
          price_per_g_cad?: number | null
          product_name: string
          product_url?: string | null
          run_id: string
          status?: string
        }
        Update: {
          bag_size_g?: number | null
          brand?: string
          created_at?: string
          id?: string
          notes?: string | null
          price_cad?: number | null
          price_per_g_cad?: number | null
          product_name?: string
          product_url?: string | null
          run_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "market_price_audit_rows_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "market_price_audit_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      market_price_audit_runs: {
        Row: {
          id: string
          is_published: boolean
          notes: string | null
          run_date: string
          source_filename: string | null
          uploaded_at: string
          uploaded_by: string | null
        }
        ComputedFields: never
        Insert: {
          id?: string
          is_published?: boolean
          notes?: string | null
          run_date: string
          source_filename?: string | null
          uploaded_at?: string
          uploaded_by?: string | null
        }
        Update: {
          id?: string
          is_published?: boolean
          notes?: string | null
          run_date?: string
          source_filename?: string | null
          uploaded_at?: string
          uploaded_by?: string | null
        }
        Relationships: []
      }
      offer_workspace_lines: {
        Row: {
          account_id: string
          adjustment_note: string | null
          adjustment_per_unit: number | null
          client_facing_name: string
          id: string
          packaging_variant: string
          pkg_labour_per_unit_override: number | null
          pkg_material_per_unit_override: number | null
          process_per_kg_green_override: number | null
          roast_group: string
          saved_at: string | null
          saved_by: string | null
          saved_green_cost_per_kg: number | null
          sort_order: number
          updated_at: string
          updated_by: string | null
          yield_loss_pct_override: number | null
        }
        ComputedFields: never
        Insert: {
          account_id: string
          adjustment_note?: string | null
          adjustment_per_unit?: number | null
          client_facing_name: string
          id?: string
          packaging_variant: string
          pkg_labour_per_unit_override?: number | null
          pkg_material_per_unit_override?: number | null
          process_per_kg_green_override?: number | null
          roast_group: string
          saved_at?: string | null
          saved_by?: string | null
          saved_green_cost_per_kg?: number | null
          sort_order?: number
          updated_at?: string
          updated_by?: string | null
          yield_loss_pct_override?: number | null
        }
        Update: {
          account_id?: string
          adjustment_note?: string | null
          adjustment_per_unit?: number | null
          client_facing_name?: string
          id?: string
          packaging_variant?: string
          pkg_labour_per_unit_override?: number | null
          pkg_material_per_unit_override?: number | null
          process_per_kg_green_override?: number | null
          roast_group?: string
          saved_at?: string | null
          saved_by?: string | null
          saved_green_cost_per_kg?: number | null
          sort_order?: number
          updated_at?: string
          updated_by?: string | null
          yield_loss_pct_override?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "offer_workspace_lines_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      offer_workspace_sessions: {
        Row: {
          account_id: string
          id: string
          last_saved_at: string | null
          last_saved_by: string | null
        }
        ComputedFields: never
        Insert: {
          account_id: string
          id?: string
          last_saved_at?: string | null
          last_saved_by?: string | null
        }
        Update: {
          account_id?: string
          id?: string
          last_saved_at?: string | null
          last_saved_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "offer_workspace_sessions_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: true
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      order_change_requests: {
        Row: {
          account_id: string
          client_message: string | null
          id: string
          order_id: string
          order_status_at_request: Database["public"]["Enums"]["order_status"]
          proposed: NonNullable<Json>
          requested_at: string
          requested_by: string | null
          resolution_note: string | null
          resolved_at: string | null
          resolved_by: string | null
          snapshot: NonNullable<Json>
          status: string
        }
        ComputedFields: never
        Insert: {
          account_id: string
          client_message?: string | null
          id?: string
          order_id: string
          order_status_at_request: Database["public"]["Enums"]["order_status"]
          proposed: NonNullable<Json>
          requested_at?: string
          requested_by?: string | null
          resolution_note?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          snapshot: NonNullable<Json>
          status?: string
        }
        Update: {
          account_id?: string
          client_message?: string | null
          id?: string
          order_id?: string
          order_status_at_request?: Database["public"]["Enums"]["order_status"]
          proposed?: NonNullable<Json>
          requested_at?: string
          requested_by?: string | null
          resolution_note?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          snapshot?: NonNullable<Json>
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "order_change_requests_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_change_requests_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_change_requests_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders_all"
            referencedColumns: ["id"]
          },
        ]
      }
      order_date_audit_log: {
        Row: {
          changed_at: string
          changed_by: string | null
          field_name: string
          id: string
          new_value: string | null
          notes: string | null
          old_value: string | null
          order_id: string
        }
        ComputedFields: never
        Insert: {
          changed_at?: string
          changed_by?: string | null
          field_name: string
          id?: string
          new_value?: string | null
          notes?: string | null
          old_value?: string | null
          order_id: string
        }
        Update: {
          changed_at?: string
          changed_by?: string | null
          field_name?: string
          id?: string
          new_value?: string | null
          notes?: string | null
          old_value?: string | null
          order_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "order_date_audit_log_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_date_audit_log_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders_all"
            referencedColumns: ["id"]
          },
        ]
      }
      order_extra_lines: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          label: string
          order_id: string
          quantity: number
          tax_code: string
          unit_price: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          label: string
          order_id: string
          quantity?: number
          tax_code?: string
          unit_price?: number
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          label?: string
          order_id?: string
          quantity?: number
          tax_code?: string
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "order_extra_lines_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_extra_lines_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders_all"
            referencedColumns: ["id"]
          },
        ]
      }
      order_line_items: {
        Row: {
          case_only_override_confirmed: boolean
          created_at: string
          grind: Database["public"]["Enums"]["grind_option"] | null
          grind_label: string | null
          id: string
          line_notes: string | null
          needs_grind: boolean
          order_id: string
          product_id: string
          quantity_units: number
          shipment_id: string | null
          shipped_quantity: number | null
          short_ship_reason: string | null
          short_ship_recorded_at: string | null
          short_ship_recorded_by: string | null
          tax_code: string | null
          unit_price_locked: number
        }
        ComputedFields: never
        Insert: {
          case_only_override_confirmed?: boolean
          created_at?: string
          grind?: Database["public"]["Enums"]["grind_option"] | null
          grind_label?: string | null
          id?: string
          line_notes?: string | null
          needs_grind?: boolean
          order_id: string
          product_id: string
          quantity_units: number
          shipment_id?: string | null
          shipped_quantity?: number | null
          short_ship_reason?: string | null
          short_ship_recorded_at?: string | null
          short_ship_recorded_by?: string | null
          tax_code?: string | null
          unit_price_locked: number
        }
        Update: {
          case_only_override_confirmed?: boolean
          created_at?: string
          grind?: Database["public"]["Enums"]["grind_option"] | null
          grind_label?: string | null
          id?: string
          line_notes?: string | null
          needs_grind?: boolean
          order_id?: string
          product_id?: string
          quantity_units?: number
          shipment_id?: string | null
          shipped_quantity?: number | null
          short_ship_reason?: string | null
          short_ship_recorded_at?: string | null
          short_ship_recorded_by?: string | null
          tax_code?: string | null
          unit_price_locked?: number
        }
        Relationships: [
          {
            foreignKeyName: "order_line_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_line_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders_all"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_line_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_line_items_shipment_id_fkey"
            columns: ["shipment_id"]
            isOneToOne: false
            referencedRelation: "order_shipments"
            referencedColumns: ["id"]
          },
        ]
      }
      order_notifications: {
        Row: {
          client_name: string
          created_at: string
          id: string
          order_id: string
          order_number: string
          read_by: string[] | null
          submitted_by_admin: boolean
          submitted_by_name: string | null
          work_deadline: string | null
        }
        ComputedFields: never
        Insert: {
          client_name: string
          created_at?: string
          id?: string
          order_id: string
          order_number: string
          read_by?: string[] | null
          submitted_by_admin?: boolean
          submitted_by_name?: string | null
          work_deadline?: string | null
        }
        Update: {
          client_name?: string
          created_at?: string
          id?: string
          order_id?: string
          order_number?: string
          read_by?: string[] | null
          submitted_by_admin?: boolean
          submitted_by_name?: string | null
          work_deadline?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "order_notifications_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_notifications_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders_all"
            referencedColumns: ["id"]
          },
        ]
      }
      order_shipments: {
        Row: {
          contact_email: string | null
          contact_name: string | null
          contact_phone: string | null
          created_at: string
          delivery_method: Database["public"]["Enums"]["delivery_method"] | null
          id: string
          location_id: string | null
          notes: string | null
          order_id: string
          ship_to_address_line1: string | null
          ship_to_address_line2: string | null
          ship_to_city: string | null
          ship_to_country: string | null
          ship_to_name: string | null
          ship_to_postal: string | null
          ship_to_region: string | null
          shipment_number: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          created_at?: string
          delivery_method?:
            | Database["public"]["Enums"]["delivery_method"]
            | null
          id?: string
          location_id?: string | null
          notes?: string | null
          order_id: string
          ship_to_address_line1?: string | null
          ship_to_address_line2?: string | null
          ship_to_city?: string | null
          ship_to_country?: string | null
          ship_to_name?: string | null
          ship_to_postal?: string | null
          ship_to_region?: string | null
          shipment_number?: number
          updated_at?: string
        }
        Update: {
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          created_at?: string
          delivery_method?:
            | Database["public"]["Enums"]["delivery_method"]
            | null
          id?: string
          location_id?: string | null
          notes?: string | null
          order_id?: string
          ship_to_address_line1?: string | null
          ship_to_address_line2?: string | null
          ship_to_city?: string | null
          ship_to_country?: string | null
          ship_to_name?: string | null
          ship_to_postal?: string | null
          ship_to_region?: string | null
          shipment_number?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "order_shipments_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "account_locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_shipments_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_shipments_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders_all"
            referencedColumns: ["id"]
          },
        ]
      }
      order_status_audit_log: {
        Row: {
          changed_at: string
          changed_by: string | null
          from_status: Database["public"]["Enums"]["order_status"] | null
          id: string
          order_id: string
          reason: string | null
          to_status: Database["public"]["Enums"]["order_status"]
        }
        ComputedFields: never
        Insert: {
          changed_at?: string
          changed_by?: string | null
          from_status?: Database["public"]["Enums"]["order_status"] | null
          id?: string
          order_id: string
          reason?: string | null
          to_status: Database["public"]["Enums"]["order_status"]
        }
        Update: {
          changed_at?: string
          changed_by?: string | null
          from_status?: Database["public"]["Enums"]["order_status"] | null
          id?: string
          order_id?: string
          reason?: string | null
          to_status?: Database["public"]["Enums"]["order_status"]
        }
        Relationships: [
          {
            foreignKeyName: "order_status_audit_log_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_status_audit_log_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders_all"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          account_id: string | null
          account_location_id: string | null
          client_id: string | null
          client_notes: string | null
          client_po: string | null
          created_at: string
          created_by_admin: boolean
          created_by_user_id: string | null
          delivery_method: Database["public"]["Enums"]["delivery_method"]
          id: string
          internal_ops_notes: string | null
          invoiced: boolean
          location_id: string | null
          manually_deprioritized: boolean
          notify_email_error: string | null
          notify_email_sent_at: string | null
          order_number: string
          packed: boolean
          requested_ship_date: string | null
          roasted: boolean
          ship_display_order: number | null
          shipped_at: string | null
          shipped_or_ready: boolean
          shipping_cost_cad: number | null
          shipping_tax_code: string | null
          shopify_pull_log_id: string | null
          shopify_source_id: string | null
          source_channel: string
          status: Database["public"]["Enums"]["order_status"]
          updated_at: string
          work_deadline: string | null
          work_deadline_at: string | null
        }
        ComputedFields: never
        Insert: {
          account_id?: string | null
          account_location_id?: string | null
          client_id?: string | null
          client_notes?: string | null
          client_po?: string | null
          created_at?: string
          created_by_admin?: boolean
          created_by_user_id?: string | null
          delivery_method?: Database["public"]["Enums"]["delivery_method"]
          id?: string
          internal_ops_notes?: string | null
          invoiced?: boolean
          location_id?: string | null
          manually_deprioritized?: boolean
          notify_email_error?: string | null
          notify_email_sent_at?: string | null
          order_number: string
          packed?: boolean
          requested_ship_date?: string | null
          roasted?: boolean
          ship_display_order?: number | null
          shipped_at?: string | null
          shipped_or_ready?: boolean
          shipping_cost_cad?: number | null
          shipping_tax_code?: string | null
          shopify_pull_log_id?: string | null
          shopify_source_id?: string | null
          source_channel?: string
          status?: Database["public"]["Enums"]["order_status"]
          updated_at?: string
          work_deadline?: string | null
          work_deadline_at?: string | null
        }
        Update: {
          account_id?: string | null
          account_location_id?: string | null
          client_id?: string | null
          client_notes?: string | null
          client_po?: string | null
          created_at?: string
          created_by_admin?: boolean
          created_by_user_id?: string | null
          delivery_method?: Database["public"]["Enums"]["delivery_method"]
          id?: string
          internal_ops_notes?: string | null
          invoiced?: boolean
          location_id?: string | null
          manually_deprioritized?: boolean
          notify_email_error?: string | null
          notify_email_sent_at?: string | null
          order_number?: string
          packed?: boolean
          requested_ship_date?: string | null
          roasted?: boolean
          ship_display_order?: number | null
          shipped_at?: string | null
          shipped_or_ready?: boolean
          shipping_cost_cad?: number | null
          shipping_tax_code?: string | null
          shopify_pull_log_id?: string | null
          shopify_source_id?: string | null
          source_channel?: string
          status?: Database["public"]["Enums"]["order_status"]
          updated_at?: string
          work_deadline?: string | null
          work_deadline_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "orders_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_account_location_id_fkey"
            columns: ["account_location_id"]
            isOneToOne: false
            referencedRelation: "account_locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "account_locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_shopify_pull_log_id_fkey"
            columns: ["shopify_pull_log_id"]
            isOneToOne: false
            referencedRelation: "shopify_pull_log"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_shopify_source_id_fkey"
            columns: ["shopify_source_id"]
            isOneToOne: false
            referencedRelation: "shopify_sources"
            referencedColumns: ["id"]
          },
        ]
      }
      pack_line_progress: {
        Row: {
          order_line_item_id: string
          packed_units: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          order_line_item_id: string
          packed_units?: number
          updated_at?: string
        }
        Update: {
          order_line_item_id?: string
          packed_units?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "pack_line_progress_order_line_item_id_fkey"
            columns: ["order_line_item_id"]
            isOneToOne: true
            referencedRelation: "order_line_items"
            referencedColumns: ["id"]
          },
        ]
      }
      packaging_costs: {
        Row: {
          id: string
          labour_cost_per_unit: number
          material_cost_per_unit: number
          notes: string | null
          packaging_variant: Database["public"]["Enums"]["packaging_variant"]
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          id?: string
          labour_cost_per_unit?: number
          material_cost_per_unit?: number
          notes?: string | null
          packaging_variant: Database["public"]["Enums"]["packaging_variant"]
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          id?: string
          labour_cost_per_unit?: number
          material_cost_per_unit?: number
          notes?: string | null
          packaging_variant?: Database["public"]["Enums"]["packaging_variant"]
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      packaging_types: {
        Row: {
          created_at: string
          display_order: number
          id: string
          is_active: boolean
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_order?: number
          id?: string
          is_active?: boolean
          name: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          display_order?: number
          id?: string
          is_active?: boolean
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      packing_runs: {
        Row: {
          created_at: string
          id: string
          kg_consumed: number
          notes: string | null
          product_id: string
          target_date: string
          units_packed: number
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          kg_consumed?: number
          notes?: string | null
          product_id: string
          target_date: string
          units_packed?: number
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          kg_consumed?: number
          notes?: string | null
          product_id?: string
          target_date?: string
          units_packed?: number
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "packing_runs_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      price_list: {
        Row: {
          created_at: string
          currency: string
          effective_date: string
          id: string
          product_id: string
          unit_price: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          currency?: string
          effective_date?: string
          id?: string
          product_id: string
          unit_price: number
        }
        Update: {
          created_at?: string
          currency?: string
          effective_date?: string
          id?: string
          product_id?: string
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "price_list_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      pricing_assumptions: {
        Row: {
          created_at: string
          green_financing_apr_pct: number | null
          green_financing_days: number | null
          id: string
          is_singleton: boolean
          labour_hours_per_week: number | null
          labour_oncost_pct: number | null
          labour_salary_annual: number | null
          labour_weeks_per_year: number | null
          machine_running_cost_per_hr: number | null
          notes: string | null
          roast_throughput_green_kg_per_hr: number | null
          standard_yield_loss_pct: number | null
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          green_financing_apr_pct?: number | null
          green_financing_days?: number | null
          id?: string
          is_singleton?: boolean
          labour_hours_per_week?: number | null
          labour_oncost_pct?: number | null
          labour_salary_annual?: number | null
          labour_weeks_per_year?: number | null
          machine_running_cost_per_hr?: number | null
          notes?: string | null
          roast_throughput_green_kg_per_hr?: number | null
          standard_yield_loss_pct?: number | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          green_financing_apr_pct?: number | null
          green_financing_days?: number | null
          id?: string
          is_singleton?: boolean
          labour_hours_per_week?: number | null
          labour_oncost_pct?: number | null
          labour_salary_annual?: number | null
          labour_weeks_per_year?: number | null
          machine_running_cost_per_hr?: number | null
          notes?: string | null
          roast_throughput_green_kg_per_hr?: number | null
          standard_yield_loss_pct?: number | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      pricing_pack_speed_bands: {
        Row: {
          created_at: string
          display_order: number
          id: string
          label: string
          max_g: number | null
          min_g: number
          notes: string | null
          units_per_hour: number | null
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_order: number
          id?: string
          label: string
          max_g?: number | null
          min_g: number
          notes?: string | null
          units_per_hour?: number | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          display_order?: number
          id?: string
          label?: string
          max_g?: number | null
          min_g?: number
          notes?: string | null
          units_per_hour?: number | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      pricing_rule_profiles: {
        Row: {
          created_at: string
          id: string
          is_default: boolean
          name: string
          notes: string | null
          pkg_labour_per_unit: number | null
          pkg_material_per_unit: number | null
          process_per_kg_green: number | null
          updated_at: string
          yield_loss_pct: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_default?: boolean
          name: string
          notes?: string | null
          pkg_labour_per_unit?: number | null
          pkg_material_per_unit?: number | null
          process_per_kg_green?: number | null
          updated_at?: string
          yield_loss_pct?: number
        }
        Update: {
          created_at?: string
          id?: string
          is_default?: boolean
          name?: string
          notes?: string | null
          pkg_labour_per_unit?: number | null
          pkg_material_per_unit?: number | null
          process_per_kg_green?: number | null
          updated_at?: string
          yield_loss_pct?: number
        }
        Relationships: []
      }
      product_pricing: {
        Row: {
          assumed_loaded_labour_rate_per_hr: number | null
          assumed_machine_running_cost_per_hr: number | null
          assumed_pack_units_per_hour: number | null
          assumed_roast_throughput_green_kg_per_hr: number | null
          assumed_yield_loss_pct: number | null
          blend_components: Json | null
          cost_floor_per_unit: number | null
          created_at: string
          grams_per_unit: number | null
          green_basis: string
          green_benchmark_per_kg: number | null
          green_kg_per_unit: number | null
          green_market_per_kg: number | null
          green_used_per_kg: number | null
          id: string
          included_lines: NonNullable<Json>
          margin_per_green_kg: number | null
          notes: string | null
          packaging_material_per_unit: number | null
          price_per_unit: number | null
          priced_by: string | null
          product_id: string
          services_per_unit: number | null
          tier: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assumed_loaded_labour_rate_per_hr?: number | null
          assumed_machine_running_cost_per_hr?: number | null
          assumed_pack_units_per_hour?: number | null
          assumed_roast_throughput_green_kg_per_hr?: number | null
          assumed_yield_loss_pct?: number | null
          blend_components?: Json | null
          cost_floor_per_unit?: number | null
          created_at?: string
          grams_per_unit?: number | null
          green_basis: string
          green_benchmark_per_kg?: number | null
          green_kg_per_unit?: number | null
          green_market_per_kg?: number | null
          green_used_per_kg?: number | null
          id?: string
          included_lines: NonNullable<Json>
          margin_per_green_kg?: number | null
          notes?: string | null
          packaging_material_per_unit?: number | null
          price_per_unit?: number | null
          priced_by?: string | null
          product_id: string
          services_per_unit?: number | null
          tier: string
          updated_at?: string
        }
        Update: {
          assumed_loaded_labour_rate_per_hr?: number | null
          assumed_machine_running_cost_per_hr?: number | null
          assumed_pack_units_per_hour?: number | null
          assumed_roast_throughput_green_kg_per_hr?: number | null
          assumed_yield_loss_pct?: number | null
          blend_components?: Json | null
          cost_floor_per_unit?: number | null
          created_at?: string
          grams_per_unit?: number | null
          green_basis?: string
          green_benchmark_per_kg?: number | null
          green_kg_per_unit?: number | null
          green_market_per_kg?: number | null
          green_used_per_kg?: number | null
          id?: string
          included_lines?: NonNullable<Json>
          margin_per_green_kg?: number | null
          notes?: string | null
          packaging_material_per_unit?: number | null
          price_per_unit?: number | null
          priced_by?: string | null
          product_id?: string
          services_per_unit?: number | null
          tier?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_pricing_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: true
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      production_checkmarks: {
        Row: {
          bag_size_g: number
          created_at: string
          id: string
          pack_complete: boolean
          product_id: string
          roast_complete: boolean
          ship_complete: boolean
          ship_priority: Database["public"]["Enums"]["ship_priority"]
          target_date: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          bag_size_g: number
          created_at?: string
          id?: string
          pack_complete?: boolean
          product_id: string
          roast_complete?: boolean
          ship_complete?: boolean
          ship_priority?: Database["public"]["Enums"]["ship_priority"]
          target_date: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          bag_size_g?: number
          created_at?: string
          id?: string
          pack_complete?: boolean
          product_id?: string
          roast_complete?: boolean
          ship_complete?: boolean
          ship_priority?: Database["public"]["Enums"]["ship_priority"]
          target_date?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "production_checkmarks_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      production_day_closes: {
        Row: {
          closed_at: string
          closed_by: string | null
          forced: boolean
          id: string
          kind: string
          notes: string | null
          reopened_at: string | null
          reopened_by: string | null
          snapshot: NonNullable<Json>
          work_date: string
        }
        ComputedFields: never
        Insert: {
          closed_at?: string
          closed_by?: string | null
          forced?: boolean
          id?: string
          kind: string
          notes?: string | null
          reopened_at?: string | null
          reopened_by?: string | null
          snapshot?: NonNullable<Json>
          work_date: string
        }
        Update: {
          closed_at?: string
          closed_by?: string | null
          forced?: boolean
          id?: string
          kind?: string
          notes?: string | null
          reopened_at?: string | null
          reopened_by?: string | null
          snapshot?: NonNullable<Json>
          work_date?: string
        }
        Relationships: []
      }
      production_plan_items: {
        Row: {
          client_id: string
          created_at: string
          id: string
          ops_notes: string | null
          order_id: string
          product_id: string
          quantity_units: number
          status: Database["public"]["Enums"]["production_status"]
          target_date: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string
          id?: string
          ops_notes?: string | null
          order_id: string
          product_id: string
          quantity_units: number
          status?: Database["public"]["Enums"]["production_status"]
          target_date: string
          updated_at?: string
        }
        Update: {
          client_id?: string
          created_at?: string
          id?: string
          ops_notes?: string | null
          order_id?: string
          product_id?: string
          quantity_units?: number
          status?: Database["public"]["Enums"]["production_status"]
          target_date?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "production_plan_items_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "production_plan_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "production_plan_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders_all"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "production_plan_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          account_id: string | null
          adjustment_note: string | null
          adjustment_per_unit: number | null
          allied_type: Database["public"]["Enums"]["allied_type_option"] | null
          bag_size_g: number
          case_lot_product_id: string | null
          case_lot_units: number | null
          client_id: string | null
          created_at: string
          format: Database["public"]["Enums"]["product_format"]
          grams_per_unit: number | null
          grind_options: Database["public"]["Enums"]["grind_option"][] | null
          id: string
          internal_packaging_notes: string | null
          is_active: boolean
          is_perennial: boolean
          is_placeholder: boolean
          pack_display_order: number | null
          packaging_labour_override: number | null
          packaging_material_override: number | null
          packaging_type_id: string | null
          packaging_variant:
            | Database["public"]["Enums"]["packaging_variant"]
            | null
          pkg_labour_per_unit_override: number | null
          pkg_material_per_unit_override: number | null
          pricing_incomplete: boolean
          pricing_overrides_updated_at: string | null
          pricing_overrides_updated_by: string | null
          process_per_kg_green_override: number | null
          product_name: string
          requires_production: boolean
          roast_group: string | null
          sku: string | null
          tax_code: string
          updated_at: string
          yield_loss_pct_override: number | null
        }
        ComputedFields: never
        Insert: {
          account_id?: string | null
          adjustment_note?: string | null
          adjustment_per_unit?: number | null
          allied_type?: Database["public"]["Enums"]["allied_type_option"] | null
          bag_size_g: number
          case_lot_product_id?: string | null
          case_lot_units?: number | null
          client_id?: string | null
          created_at?: string
          format?: Database["public"]["Enums"]["product_format"]
          grams_per_unit?: number | null
          grind_options?: Database["public"]["Enums"]["grind_option"][] | null
          id?: string
          internal_packaging_notes?: string | null
          is_active?: boolean
          is_perennial?: boolean
          is_placeholder?: boolean
          pack_display_order?: number | null
          packaging_labour_override?: number | null
          packaging_material_override?: number | null
          packaging_type_id?: string | null
          packaging_variant?:
            | Database["public"]["Enums"]["packaging_variant"]
            | null
          pkg_labour_per_unit_override?: number | null
          pkg_material_per_unit_override?: number | null
          pricing_incomplete?: boolean
          pricing_overrides_updated_at?: string | null
          pricing_overrides_updated_by?: string | null
          process_per_kg_green_override?: number | null
          product_name: string
          requires_production?: boolean
          roast_group?: string | null
          sku?: string | null
          tax_code?: string
          updated_at?: string
          yield_loss_pct_override?: number | null
        }
        Update: {
          account_id?: string | null
          adjustment_note?: string | null
          adjustment_per_unit?: number | null
          allied_type?: Database["public"]["Enums"]["allied_type_option"] | null
          bag_size_g?: number
          case_lot_product_id?: string | null
          case_lot_units?: number | null
          client_id?: string | null
          created_at?: string
          format?: Database["public"]["Enums"]["product_format"]
          grams_per_unit?: number | null
          grind_options?: Database["public"]["Enums"]["grind_option"][] | null
          id?: string
          internal_packaging_notes?: string | null
          is_active?: boolean
          is_perennial?: boolean
          is_placeholder?: boolean
          pack_display_order?: number | null
          packaging_labour_override?: number | null
          packaging_material_override?: number | null
          packaging_type_id?: string | null
          packaging_variant?:
            | Database["public"]["Enums"]["packaging_variant"]
            | null
          pkg_labour_per_unit_override?: number | null
          pkg_material_per_unit_override?: number | null
          pricing_incomplete?: boolean
          pricing_overrides_updated_at?: string | null
          pricing_overrides_updated_by?: string | null
          process_per_kg_green_override?: number | null
          product_name?: string
          requires_production?: boolean
          roast_group?: string | null
          sku?: string | null
          tax_code?: string
          updated_at?: string
          yield_loss_pct_override?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "products_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "products_case_lot_product_id_fkey"
            columns: ["case_lot_product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "products_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "products_packaging_type_id_fkey"
            columns: ["packaging_type_id"]
            isOneToOne: false
            referencedRelation: "packaging_types"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          email: string
          id: string
          is_active: boolean
          label_name: string | null
          name: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          is_active?: boolean
          label_name?: string | null
          name: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          is_active?: boolean
          label_name?: string | null
          name?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      prospect_notes: {
        Row: {
          created_at: string
          created_by: string
          follow_up_by: string | null
          id: string
          note_text: string
          prospect_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          follow_up_by?: string | null
          id?: string
          note_text: string
          prospect_id: string
        }
        Update: {
          created_at?: string
          created_by?: string
          follow_up_by?: string | null
          id?: string
          note_text?: string
          prospect_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "prospect_notes_prospect_id_fkey"
            columns: ["prospect_id"]
            isOneToOne: false
            referencedRelation: "prospects"
            referencedColumns: ["id"]
          },
        ]
      }
      prospects: {
        Row: {
          business_name: string
          contact_info: string | null
          contact_name: string | null
          converted: boolean
          converted_to_account_id: string | null
          converted_to_client_id: string | null
          converted_to_member_id: string | null
          created_at: string
          created_by: string
          id: string
          pronouns: string | null
          prospect_email: string | null
          stage: Database["public"]["Enums"]["prospect_stage"]
          stream: Database["public"]["Enums"]["prospect_stream"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          business_name: string
          contact_info?: string | null
          contact_name?: string | null
          converted?: boolean
          converted_to_account_id?: string | null
          converted_to_client_id?: string | null
          converted_to_member_id?: string | null
          created_at?: string
          created_by: string
          id?: string
          pronouns?: string | null
          prospect_email?: string | null
          stage?: Database["public"]["Enums"]["prospect_stage"]
          stream?: Database["public"]["Enums"]["prospect_stream"]
          updated_at?: string
        }
        Update: {
          business_name?: string
          contact_info?: string | null
          contact_name?: string | null
          converted?: boolean
          converted_to_account_id?: string | null
          converted_to_client_id?: string | null
          converted_to_member_id?: string | null
          created_at?: string
          created_by?: string
          id?: string
          pronouns?: string | null
          prospect_email?: string | null
          stage?: Database["public"]["Enums"]["prospect_stage"]
          stream?: Database["public"]["Enums"]["prospect_stream"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "prospects_converted_to_account_id_fkey"
            columns: ["converted_to_account_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "prospects_converted_to_client_id_fkey"
            columns: ["converted_to_client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "prospects_converted_to_member_id_fkey"
            columns: ["converted_to_member_id"]
            isOneToOne: false
            referencedRelation: "coroast_members"
            referencedColumns: ["id"]
          },
        ]
      }
      quickbooks_connection: {
        Row: {
          access_token: string | null
          company_name: string | null
          connected_at: string | null
          environment: string
          id: number
          oauth_state: string | null
          oauth_state_expires_at: string | null
          realm_id: string | null
          refresh_token: string | null
          refresh_token_expires_at: string | null
          status: string
          token_expires_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          access_token?: string | null
          company_name?: string | null
          connected_at?: string | null
          environment?: string
          id?: number
          oauth_state?: string | null
          oauth_state_expires_at?: string | null
          realm_id?: string | null
          refresh_token?: string | null
          refresh_token_expires_at?: string | null
          status?: string
          token_expires_at?: string | null
          updated_at?: string
        }
        Update: {
          access_token?: string | null
          company_name?: string | null
          connected_at?: string | null
          environment?: string
          id?: number
          oauth_state?: string | null
          oauth_state_expires_at?: string | null
          realm_id?: string | null
          refresh_token?: string | null
          refresh_token_expires_at?: string | null
          status?: string
          token_expires_at?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      quote_line_items: {
        Row: {
          bag_size_g: number
          blend_components: Json | null
          calc_at: string | null
          calc_final_price_per_bag: number | null
          calc_list_price_per_bag: number | null
          calc_margin_pct: number | null
          calc_payload: Json | null
          calc_total_cost_per_bag: number | null
          calc_warnings: Json | null
          created_at: string
          display_order: number
          final_price_per_bag_override: number | null
          green_lot_id: string | null
          id: string
          line_notes: string | null
          override_reason: string | null
          packaging_variant: string
          product_id: string | null
          profile_id_override: string | null
          quantity_bags: number
          quote_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bag_size_g: number
          blend_components?: Json | null
          calc_at?: string | null
          calc_final_price_per_bag?: number | null
          calc_list_price_per_bag?: number | null
          calc_margin_pct?: number | null
          calc_payload?: Json | null
          calc_total_cost_per_bag?: number | null
          calc_warnings?: Json | null
          created_at?: string
          display_order?: number
          final_price_per_bag_override?: number | null
          green_lot_id?: string | null
          id?: string
          line_notes?: string | null
          override_reason?: string | null
          packaging_variant: string
          product_id?: string | null
          profile_id_override?: string | null
          quantity_bags?: number
          quote_id: string
          updated_at?: string
        }
        Update: {
          bag_size_g?: number
          blend_components?: Json | null
          calc_at?: string | null
          calc_final_price_per_bag?: number | null
          calc_list_price_per_bag?: number | null
          calc_margin_pct?: number | null
          calc_payload?: Json | null
          calc_total_cost_per_bag?: number | null
          calc_warnings?: Json | null
          created_at?: string
          display_order?: number
          final_price_per_bag_override?: number | null
          green_lot_id?: string | null
          id?: string
          line_notes?: string | null
          override_reason?: string | null
          packaging_variant?: string
          product_id?: string | null
          profile_id_override?: string | null
          quantity_bags?: number
          quote_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "quote_line_items_green_lot_id_fkey"
            columns: ["green_lot_id"]
            isOneToOne: false
            referencedRelation: "green_lots"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quote_line_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quote_line_items_profile_id_override_fkey"
            columns: ["profile_id_override"]
            isOneToOne: false
            referencedRelation: "pricing_rule_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quote_line_items_quote_id_fkey"
            columns: ["quote_id"]
            isOneToOne: false
            referencedRelation: "quotes"
            referencedColumns: ["id"]
          },
        ]
      }
      quotes: {
        Row: {
          accepted_at: string | null
          account_id: string | null
          created_at: string
          created_by: string | null
          customer_notes: string | null
          id: string
          internal_notes: string | null
          prospect_id: string | null
          quote_number: string
          sent_at: string | null
          status: string
          title: string | null
          updated_at: string
          updated_by: string | null
          valid_until: string | null
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          account_id?: string | null
          created_at?: string
          created_by?: string | null
          customer_notes?: string | null
          id?: string
          internal_notes?: string | null
          prospect_id?: string | null
          quote_number: string
          sent_at?: string | null
          status?: string
          title?: string | null
          updated_at?: string
          updated_by?: string | null
          valid_until?: string | null
        }
        Update: {
          accepted_at?: string | null
          account_id?: string | null
          created_at?: string
          created_by?: string | null
          customer_notes?: string | null
          id?: string
          internal_notes?: string | null
          prospect_id?: string | null
          quote_number?: string
          sent_at?: string | null
          status?: string
          title?: string | null
          updated_at?: string
          updated_by?: string | null
          valid_until?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "quotes_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quotes_prospect_id_fkey"
            columns: ["prospect_id"]
            isOneToOne: false
            referencedRelation: "prospects"
            referencedColumns: ["id"]
          },
        ]
      }
      roast_exception_events: {
        Row: {
          batch_id: string | null
          created_at: string
          created_by: string | null
          delta_output_kg: number
          delta_wip_kg: number
          event_type: Database["public"]["Enums"]["exception_event_type"]
          id: string
          metadata: NonNullable<Json>
          notes: string
          roast_group: string
          target_date: string
        }
        ComputedFields: never
        Insert: {
          batch_id?: string | null
          created_at?: string
          created_by?: string | null
          delta_output_kg?: number
          delta_wip_kg?: number
          event_type: Database["public"]["Enums"]["exception_event_type"]
          id?: string
          metadata?: NonNullable<Json>
          notes?: string
          roast_group: string
          target_date: string
        }
        Update: {
          batch_id?: string | null
          created_at?: string
          created_by?: string | null
          delta_output_kg?: number
          delta_wip_kg?: number
          event_type?: Database["public"]["Enums"]["exception_event_type"]
          id?: string
          metadata?: NonNullable<Json>
          notes?: string
          roast_group?: string
          target_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "roast_exception_events_batch_id_fkey"
            columns: ["batch_id"]
            isOneToOne: false
            referencedRelation: "roasted_batches"
            referencedColumns: ["id"]
          },
        ]
      }
      roast_group_baskets: {
        Row: {
          basket_id: string
          created_at: string
          created_by: string | null
          display_order: number
          id: string
          pct: number | null
          roast_group: string
        }
        ComputedFields: never
        Insert: {
          basket_id: string
          created_at?: string
          created_by?: string | null
          display_order?: number
          id?: string
          pct?: number | null
          roast_group: string
        }
        Update: {
          basket_id?: string
          created_at?: string
          created_by?: string | null
          display_order?: number
          id?: string
          pct?: number | null
          roast_group?: string
        }
        Relationships: [
          {
            foreignKeyName: "roast_group_baskets_basket_id_fkey"
            columns: ["basket_id"]
            isOneToOne: false
            referencedRelation: "baskets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "roast_group_baskets_roast_group_fkey"
            columns: ["roast_group"]
            isOneToOne: false
            referencedRelation: "roast_groups"
            referencedColumns: ["roast_group"]
          },
        ]
      }
      roast_group_components: {
        Row: {
          component_roast_group: string
          created_at: string
          default_lot_id: string | null
          display_order: number
          id: string
          parent_roast_group: string
          pct: number
        }
        ComputedFields: never
        Insert: {
          component_roast_group: string
          created_at?: string
          default_lot_id?: string | null
          display_order?: number
          id?: string
          parent_roast_group: string
          pct: number
        }
        Update: {
          component_roast_group?: string
          created_at?: string
          default_lot_id?: string | null
          display_order?: number
          id?: string
          parent_roast_group?: string
          pct?: number
        }
        Relationships: [
          {
            foreignKeyName: "roast_group_components_component_roast_group_fkey"
            columns: ["component_roast_group"]
            isOneToOne: false
            referencedRelation: "roast_groups"
            referencedColumns: ["roast_group"]
          },
          {
            foreignKeyName: "roast_group_components_default_lot_id_fkey"
            columns: ["default_lot_id"]
            isOneToOne: false
            referencedRelation: "green_lots"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "roast_group_components_parent_roast_group_fkey"
            columns: ["parent_roast_group"]
            isOneToOne: false
            referencedRelation: "roast_groups"
            referencedColumns: ["roast_group"]
          },
        ]
      }
      roast_group_inventory_levels: {
        Row: {
          fg_kg: number
          roast_group: string
          updated_at: string
          updated_by: string | null
          wip_kg: number
        }
        ComputedFields: never
        Insert: {
          fg_kg?: number
          roast_group: string
          updated_at?: string
          updated_by?: string | null
          wip_kg?: number
        }
        Update: {
          fg_kg?: number
          roast_group?: string
          updated_at?: string
          updated_by?: string | null
          wip_kg?: number
        }
        Relationships: [
          {
            foreignKeyName: "roast_group_inventory_levels_roast_group_fkey"
            columns: ["roast_group"]
            isOneToOne: true
            referencedRelation: "roast_groups"
            referencedColumns: ["roast_group"]
          },
        ]
      }
      roast_group_notes: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          note_text: string
          roast_group: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          note_text: string
          roast_group: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          note_text?: string
          roast_group?: string
        }
        Relationships: [
          {
            foreignKeyName: "roast_group_notes_roast_group_fkey"
            columns: ["roast_group"]
            isOneToOne: false
            referencedRelation: "roast_groups"
            referencedColumns: ["roast_group"]
          },
        ]
      }
      roast_groups: {
        Row: {
          blend_name: string | null
          blend_type: string | null
          created_at: string
          cropster_profile_ref: string | null
          default_roaster: Database["public"]["Enums"]["default_roaster"]
          display_name: string
          display_order: number
          expected_yield_loss_pct: number
          is_active: boolean
          is_blend: boolean
          is_generic: boolean
          is_seasonal: boolean
          notes: string | null
          origin: string | null
          roast_group: string
          roast_group_code: string
          standard_batch_kg: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          blend_name?: string | null
          blend_type?: string | null
          created_at?: string
          cropster_profile_ref?: string | null
          default_roaster?: Database["public"]["Enums"]["default_roaster"]
          display_name: string
          display_order?: number
          expected_yield_loss_pct?: number
          is_active?: boolean
          is_blend?: boolean
          is_generic?: boolean
          is_seasonal?: boolean
          notes?: string | null
          origin?: string | null
          roast_group: string
          roast_group_code: string
          standard_batch_kg?: number
          updated_at?: string
        }
        Update: {
          blend_name?: string | null
          blend_type?: string | null
          created_at?: string
          cropster_profile_ref?: string | null
          default_roaster?: Database["public"]["Enums"]["default_roaster"]
          display_name?: string
          display_order?: number
          expected_yield_loss_pct?: number
          is_active?: boolean
          is_blend?: boolean
          is_generic?: boolean
          is_seasonal?: boolean
          notes?: string | null
          origin?: string | null
          roast_group?: string
          roast_group_code?: string
          standard_batch_kg?: number
          updated_at?: string
        }
        Relationships: []
      }
      roasted_batches: {
        Row: {
          actual_output_kg: number
          assigned_roaster:
            | Database["public"]["Enums"]["roaster_machine"]
            | null
          batch_date: string | null
          batch_number: string | null
          batch_seq: number | null
          consumed_by_blend_at: string | null
          created_at: string
          created_by: string | null
          cropster_batch_id: string | null
          green_deducted: boolean
          green_lot_splits: Json | null
          id: string
          notes: string | null
          planned_for_blend_roast_group: string | null
          planned_output_kg: number | null
          roast_group: string
          roasted_at: string | null
          roasted_by: string | null
          status: Database["public"]["Enums"]["roasted_batch_status"]
          target_date: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          actual_output_kg?: number
          assigned_roaster?:
            | Database["public"]["Enums"]["roaster_machine"]
            | null
          batch_date?: string | null
          batch_number?: string | null
          batch_seq?: number | null
          consumed_by_blend_at?: string | null
          created_at?: string
          created_by?: string | null
          cropster_batch_id?: string | null
          green_deducted?: boolean
          green_lot_splits?: Json | null
          id?: string
          notes?: string | null
          planned_for_blend_roast_group?: string | null
          planned_output_kg?: number | null
          roast_group: string
          roasted_at?: string | null
          roasted_by?: string | null
          status?: Database["public"]["Enums"]["roasted_batch_status"]
          target_date: string
          updated_at?: string
        }
        Update: {
          actual_output_kg?: number
          assigned_roaster?:
            | Database["public"]["Enums"]["roaster_machine"]
            | null
          batch_date?: string | null
          batch_number?: string | null
          batch_seq?: number | null
          consumed_by_blend_at?: string | null
          created_at?: string
          created_by?: string | null
          cropster_batch_id?: string | null
          green_deducted?: boolean
          green_lot_splits?: Json | null
          id?: string
          notes?: string | null
          planned_for_blend_roast_group?: string | null
          planned_output_kg?: number | null
          roast_group?: string
          roasted_at?: string | null
          roasted_by?: string | null
          status?: Database["public"]["Enums"]["roasted_batch_status"]
          target_date?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "roasted_batches_planned_for_blend_roast_group_fkey"
            columns: ["planned_for_blend_roast_group"]
            isOneToOne: false
            referencedRelation: "roast_groups"
            referencedColumns: ["roast_group"]
          },
        ]
      }
      ship_picks: {
        Row: {
          id: string
          order_id: string
          order_line_item_id: string
          units_picked: number
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          id?: string
          order_id: string
          order_line_item_id: string
          units_picked?: number
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          id?: string
          order_id?: string
          order_line_item_id?: string
          units_picked?: number
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ship_picks_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ship_picks_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders_all"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ship_picks_order_line_item_id_fkey"
            columns: ["order_line_item_id"]
            isOneToOne: true
            referencedRelation: "order_line_items"
            referencedColumns: ["id"]
          },
        ]
      }
      shopify_bundle_source_orders: {
        Row: {
          bundle_order_id: string
          customer_name: string | null
          id: string
          line_items: NonNullable<Json>
          pull_log_id: string | null
          raw_payload: Json | null
          recorded_at: string
          shopify_created_at: string | null
          shopify_order_id: string
          shopify_order_number: string | null
          shopify_status: string | null
          source_id: string
        }
        ComputedFields: never
        Insert: {
          bundle_order_id: string
          customer_name?: string | null
          id?: string
          line_items?: NonNullable<Json>
          pull_log_id?: string | null
          raw_payload?: Json | null
          recorded_at?: string
          shopify_created_at?: string | null
          shopify_order_id: string
          shopify_order_number?: string | null
          shopify_status?: string | null
          source_id: string
        }
        Update: {
          bundle_order_id?: string
          customer_name?: string | null
          id?: string
          line_items?: NonNullable<Json>
          pull_log_id?: string | null
          raw_payload?: Json | null
          recorded_at?: string
          shopify_created_at?: string | null
          shopify_order_id?: string
          shopify_order_number?: string | null
          shopify_status?: string | null
          source_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "shopify_bundle_source_orders_bundle_order_id_fkey"
            columns: ["bundle_order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shopify_bundle_source_orders_bundle_order_id_fkey"
            columns: ["bundle_order_id"]
            isOneToOne: false
            referencedRelation: "orders_all"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shopify_bundle_source_orders_pull_log_id_fkey"
            columns: ["pull_log_id"]
            isOneToOne: false
            referencedRelation: "shopify_pull_log"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shopify_bundle_source_orders_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "shopify_sources"
            referencedColumns: ["id"]
          },
        ]
      }
      shopify_oauth_debug: {
        Row: {
          created_at: string
          detail: string | null
          id: string
          shop: string | null
          step: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          detail?: string | null
          id?: string
          shop?: string | null
          step?: string | null
        }
        Update: {
          created_at?: string
          detail?: string | null
          id?: string
          shop?: string | null
          step?: string | null
        }
        Relationships: []
      }
      shopify_product_mappings: {
        Row: {
          created_at: string
          do_not_produce: boolean
          first_seen_at: string
          grind_override_label: string | null
          grind_rule: string
          id: string
          jim_product_id: string | null
          last_seen_at: string
          mapped_at: string | null
          mapped_by: string | null
          notes: string | null
          shopify_product_id: string
          shopify_product_title: string | null
          shopify_sku: string | null
          shopify_variant_id: string | null
          source_id: string
          units_per_shopify_unit: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          do_not_produce?: boolean
          first_seen_at?: string
          grind_override_label?: string | null
          grind_rule?: string
          id?: string
          jim_product_id?: string | null
          last_seen_at?: string
          mapped_at?: string | null
          mapped_by?: string | null
          notes?: string | null
          shopify_product_id: string
          shopify_product_title?: string | null
          shopify_sku?: string | null
          shopify_variant_id?: string | null
          source_id: string
          units_per_shopify_unit?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          do_not_produce?: boolean
          first_seen_at?: string
          grind_override_label?: string | null
          grind_rule?: string
          id?: string
          jim_product_id?: string | null
          last_seen_at?: string
          mapped_at?: string | null
          mapped_by?: string | null
          notes?: string | null
          shopify_product_id?: string
          shopify_product_title?: string | null
          shopify_sku?: string | null
          shopify_variant_id?: string | null
          source_id?: string
          units_per_shopify_unit?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "shopify_product_mappings_jim_product_id_fkey"
            columns: ["jim_product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shopify_product_mappings_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "shopify_sources"
            referencedColumns: ["id"]
          },
        ]
      }
      shopify_pull_log: {
        Row: {
          attempted_at: string
          completed_at: string | null
          details: NonNullable<Json>
          error_message: string | null
          generated_order_id: string | null
          id: string
          orders_included: number
          orders_quarantined: number
          orders_retrieved: number
          orders_skipped: number
          result: string
          source_id: string
          trigger_type: string
          triggered_by: string | null
        }
        ComputedFields: never
        Insert: {
          attempted_at?: string
          completed_at?: string | null
          details?: NonNullable<Json>
          error_message?: string | null
          generated_order_id?: string | null
          id?: string
          orders_included?: number
          orders_quarantined?: number
          orders_retrieved?: number
          orders_skipped?: number
          result: string
          source_id: string
          trigger_type: string
          triggered_by?: string | null
        }
        Update: {
          attempted_at?: string
          completed_at?: string | null
          details?: NonNullable<Json>
          error_message?: string | null
          generated_order_id?: string | null
          id?: string
          orders_included?: number
          orders_quarantined?: number
          orders_retrieved?: number
          orders_skipped?: number
          result?: string
          source_id?: string
          trigger_type?: string
          triggered_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "shopify_pull_log_generated_order_id_fkey"
            columns: ["generated_order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shopify_pull_log_generated_order_id_fkey"
            columns: ["generated_order_id"]
            isOneToOne: false
            referencedRelation: "orders_all"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shopify_pull_log_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "shopify_sources"
            referencedColumns: ["id"]
          },
        ]
      }
      shopify_quarantined_lines: {
        Row: {
          bundle_order_id: string | null
          created_at: string
          customer_name: string | null
          first_seen_at: string
          id: string
          notes: string | null
          pull_log_id: string | null
          quantity: number
          reason: string
          resolved_at: string | null
          resolved_by: string | null
          resolved_jim_product_id: string | null
          shopify_order_id: string | null
          shopify_order_number: string | null
          shopify_product_id: string | null
          shopify_product_title: string | null
          shopify_sku: string | null
          shopify_variant_id: string | null
          shopify_variant_title: string | null
          source_id: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bundle_order_id?: string | null
          created_at?: string
          customer_name?: string | null
          first_seen_at?: string
          id?: string
          notes?: string | null
          pull_log_id?: string | null
          quantity?: number
          reason?: string
          resolved_at?: string | null
          resolved_by?: string | null
          resolved_jim_product_id?: string | null
          shopify_order_id?: string | null
          shopify_order_number?: string | null
          shopify_product_id?: string | null
          shopify_product_title?: string | null
          shopify_sku?: string | null
          shopify_variant_id?: string | null
          shopify_variant_title?: string | null
          source_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          bundle_order_id?: string | null
          created_at?: string
          customer_name?: string | null
          first_seen_at?: string
          id?: string
          notes?: string | null
          pull_log_id?: string | null
          quantity?: number
          reason?: string
          resolved_at?: string | null
          resolved_by?: string | null
          resolved_jim_product_id?: string | null
          shopify_order_id?: string | null
          shopify_order_number?: string | null
          shopify_product_id?: string | null
          shopify_product_title?: string | null
          shopify_sku?: string | null
          shopify_variant_id?: string | null
          shopify_variant_title?: string | null
          source_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "shopify_quarantined_lines_bundle_order_id_fkey"
            columns: ["bundle_order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shopify_quarantined_lines_bundle_order_id_fkey"
            columns: ["bundle_order_id"]
            isOneToOne: false
            referencedRelation: "orders_all"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shopify_quarantined_lines_pull_log_id_fkey"
            columns: ["pull_log_id"]
            isOneToOne: false
            referencedRelation: "shopify_pull_log"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shopify_quarantined_lines_resolved_jim_product_id_fkey"
            columns: ["resolved_jim_product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shopify_quarantined_lines_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "shopify_sources"
            referencedColumns: ["id"]
          },
        ]
      }
      shopify_skipped_orders: {
        Row: {
          customer_name: string | null
          id: string
          line_items: Json | null
          shopify_created_at: string | null
          shopify_order_id: string
          shopify_order_number: string | null
          skipped_at: string
          skipped_by: string | null
          source_id: string
        }
        ComputedFields: never
        Insert: {
          customer_name?: string | null
          id?: string
          line_items?: Json | null
          shopify_created_at?: string | null
          shopify_order_id: string
          shopify_order_number?: string | null
          skipped_at?: string
          skipped_by?: string | null
          source_id: string
        }
        Update: {
          customer_name?: string | null
          id?: string
          line_items?: Json | null
          shopify_created_at?: string | null
          shopify_order_id?: string
          shopify_order_number?: string | null
          skipped_at?: string
          skipped_by?: string | null
          source_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "shopify_skipped_orders_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "shopify_sources"
            referencedColumns: ["id"]
          },
        ]
      }
      shopify_sources: {
        Row: {
          api_access_token: string | null
          api_scopes: string | null
          created_at: string
          default_short_ship_reason: string
          id: string
          is_active: boolean
          linked_account_id: string
          oauth_client_id: string | null
          oauth_client_secret: string | null
          oauth_state: string | null
          oauth_state_expires_at: string | null
          owner_notes: string | null
          pull_cadence: string
          pull_schedule_cron: string | null
          store_name: string
          store_slug: string
          store_url: string
          token_expires_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          api_access_token?: string | null
          api_scopes?: string | null
          created_at?: string
          default_short_ship_reason?: string
          id?: string
          is_active?: boolean
          linked_account_id: string
          oauth_client_id?: string | null
          oauth_client_secret?: string | null
          oauth_state?: string | null
          oauth_state_expires_at?: string | null
          owner_notes?: string | null
          pull_cadence?: string
          pull_schedule_cron?: string | null
          store_name: string
          store_slug: string
          store_url: string
          token_expires_at?: string | null
          updated_at?: string
        }
        Update: {
          api_access_token?: string | null
          api_scopes?: string | null
          created_at?: string
          default_short_ship_reason?: string
          id?: string
          is_active?: boolean
          linked_account_id?: string
          oauth_client_id?: string | null
          oauth_client_secret?: string | null
          oauth_state?: string | null
          oauth_state_expires_at?: string | null
          owner_notes?: string | null
          pull_cadence?: string
          pull_schedule_cron?: string | null
          store_name?: string
          store_slug?: string
          store_url?: string
          token_expires_at?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "shopify_sources_linked_account_id_fkey"
            columns: ["linked_account_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      source_board_products: {
        Row: {
          created_at: string
          display_order: number
          id: string
          is_active: boolean
          product_id: string
          source: Database["public"]["Enums"]["board_source"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_order?: number
          id?: string
          is_active?: boolean
          product_id: string
          source: Database["public"]["Enums"]["board_source"]
          updated_at?: string
        }
        Update: {
          created_at?: string
          display_order?: number
          id?: string
          is_active?: boolean
          product_id?: string
          source?: Database["public"]["Enums"]["board_source"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "source_board_products_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      sourcing_sequences: {
        Row: {
          id: string
          key: string
          next_val: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          key: string
          next_val?: number
          updated_at?: string
        }
        Update: {
          id?: string
          key?: string
          next_val?: number
          updated_at?: string
        }
        Relationships: []
      }
      suppressed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: Json | null
          reason: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          reason?: string
        }
        Relationships: []
      }
      user_notification_preferences: {
        Row: {
          channel: Database["public"]["Enums"]["notification_channel"]
          created_at: string
          enabled: boolean
          event_type: Database["public"]["Enums"]["notification_event_type"]
          id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          channel: Database["public"]["Enums"]["notification_channel"]
          created_at?: string
          enabled?: boolean
          event_type: Database["public"]["Enums"]["notification_event_type"]
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          channel?: Database["public"]["Enums"]["notification_channel"]
          created_at?: string
          enabled?: boolean
          event_type?: Database["public"]["Enums"]["notification_event_type"]
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          client_id: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          client_id?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          client_id?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_roles_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      wip_adjustments: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          kg_delta: number
          notes: string | null
          reason: Database["public"]["Enums"]["wip_adjustment_reason"]
          roast_group: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          kg_delta: number
          notes?: string | null
          reason: Database["public"]["Enums"]["wip_adjustment_reason"]
          roast_group: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          kg_delta?: number
          notes?: string | null
          reason?: Database["public"]["Enums"]["wip_adjustment_reason"]
          roast_group?: string
        }
        Relationships: [
          {
            foreignKeyName: "fk_wip_adjustments_roast_group"
            columns: ["roast_group"]
            isOneToOne: false
            referencedRelation: "roast_groups"
            referencedColumns: ["roast_group"]
          },
        ]
      }
      wip_ledger: {
        Row: {
          created_at: string
          created_by: string | null
          delta_kg: number
          entry_type: Database["public"]["Enums"]["wip_entry_type"]
          id: string
          metadata: NonNullable<Json>
          notes: string
          related_batch_id: string | null
          related_product_id: string | null
          roast_group: string
          target_date: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          delta_kg: number
          entry_type: Database["public"]["Enums"]["wip_entry_type"]
          id?: string
          metadata?: NonNullable<Json>
          notes?: string
          related_batch_id?: string | null
          related_product_id?: string | null
          roast_group: string
          target_date: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          delta_kg?: number
          entry_type?: Database["public"]["Enums"]["wip_entry_type"]
          id?: string
          metadata?: NonNullable<Json>
          notes?: string
          related_batch_id?: string | null
          related_product_id?: string | null
          roast_group?: string
          target_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "wip_ledger_related_batch_id_fkey"
            columns: ["related_batch_id"]
            isOneToOne: false
            referencedRelation: "roasted_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wip_ledger_related_product_id_fkey"
            columns: ["related_product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      orders_all: {
        Row: {
          account_id: string | null
          account_location_id: string | null
          client_id: string | null
          client_notes: string | null
          client_po: string | null
          created_at: string | null
          created_by_admin: boolean | null
          created_by_user_id: string | null
          delivery_method: Database["public"]["Enums"]["delivery_method"] | null
          id: string | null
          internal_ops_notes: string | null
          invoiced: boolean | null
          location_id: string | null
          manually_deprioritized: boolean | null
          notify_email_error: string | null
          notify_email_sent_at: string | null
          order_number: string | null
          packed: boolean | null
          requested_ship_date: string | null
          roasted: boolean | null
          ship_display_order: number | null
          shipped_at: string | null
          shipped_or_ready: boolean | null
          shipping_cost_cad: number | null
          shopify_pull_log_id: string | null
          shopify_source_id: string | null
          source_channel: string | null
          status: Database["public"]["Enums"]["order_status"] | null
          updated_at: string | null
          work_deadline: string | null
          work_deadline_at: string | null
        }
        ComputedFields: never
        Insert: {
          account_id?: string | null
          account_location_id?: string | null
          client_id?: string | null
          client_notes?: string | null
          client_po?: string | null
          created_at?: string | null
          created_by_admin?: boolean | null
          created_by_user_id?: string | null
          delivery_method?:
            | Database["public"]["Enums"]["delivery_method"]
            | null
          id?: string | null
          internal_ops_notes?: string | null
          invoiced?: boolean | null
          location_id?: string | null
          manually_deprioritized?: boolean | null
          notify_email_error?: string | null
          notify_email_sent_at?: string | null
          order_number?: string | null
          packed?: boolean | null
          requested_ship_date?: string | null
          roasted?: boolean | null
          ship_display_order?: number | null
          shipped_at?: string | null
          shipped_or_ready?: boolean | null
          shipping_cost_cad?: number | null
          shopify_pull_log_id?: string | null
          shopify_source_id?: string | null
          source_channel?: string | null
          status?: Database["public"]["Enums"]["order_status"] | null
          updated_at?: string | null
          work_deadline?: string | null
          work_deadline_at?: string | null
        }
        Update: {
          account_id?: string | null
          account_location_id?: string | null
          client_id?: string | null
          client_notes?: string | null
          client_po?: string | null
          created_at?: string | null
          created_by_admin?: boolean | null
          created_by_user_id?: string | null
          delivery_method?:
            | Database["public"]["Enums"]["delivery_method"]
            | null
          id?: string | null
          internal_ops_notes?: string | null
          invoiced?: boolean | null
          location_id?: string | null
          manually_deprioritized?: boolean | null
          notify_email_error?: string | null
          notify_email_sent_at?: string | null
          order_number?: string | null
          packed?: boolean | null
          requested_ship_date?: string | null
          roasted?: boolean | null
          ship_display_order?: number | null
          shipped_at?: string | null
          shipped_or_ready?: boolean | null
          shipping_cost_cad?: number | null
          shopify_pull_log_id?: string | null
          shopify_source_id?: string | null
          source_channel?: string | null
          status?: Database["public"]["Enums"]["order_status"] | null
          updated_at?: string | null
          work_deadline?: string | null
          work_deadline_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "orders_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_account_location_id_fkey"
            columns: ["account_location_id"]
            isOneToOne: false
            referencedRelation: "account_locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "account_locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_shopify_pull_log_id_fkey"
            columns: ["shopify_pull_log_id"]
            isOneToOne: false
            referencedRelation: "shopify_pull_log"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_shopify_source_id_fkey"
            columns: ["shopify_source_id"]
            isOneToOne: false
            referencedRelation: "shopify_sources"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      _apply_batch_green: { Args: { p_batch_id: string }; Returns: undefined }
      _apply_order_changes: {
        Args: { p_changes: Json; p_order_id: string }
        Returns: undefined
      }
      _assert_account_owner: {
        Args: { _account_id: string }
        Returns: undefined
      }
      _assert_active_coroast_member: {
        Args: { _account_id: string }
        Returns: undefined
      }
      _assert_internal_staff: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      _client_green_lot_json: { Args: { p_lot_id: string }; Returns: Json }
      _consume_green_for_batch: {
        Args: { p_batch_id: string; p_kg: number; p_lot_id: string }
        Returns: undefined
      }
      _coroast_effective_booking_rules: {
        Args: { p_account_id: string }
        Returns: {
          allow_past_dated_bookings: boolean
          allow_recurring_bookings: boolean
          booking_horizon_days: number
          cancellation_free_hours: number
          max_booking_duration_hours: number
          min_booking_duration_hours: number
        }[]
      }
      _customer_product_access: {
        Args: { p_account_id: string; p_mode: string; p_product_id: string }
        Returns: boolean
      }
      _derive_green_source: {
        Args: { _line_id: string }
        Returns: {
          green_source_id: string
          green_source_type: string
          theoretical_blend_ratios: Json
        }[]
      }
      _get_or_create_billing_period: {
        Args: { _account_id: string; _booking_date: string }
        Returns: string
      }
      _is_account_owner: { Args: { _account_id: string }; Returns: boolean }
      _next_batch_number: {
        Args: { p_code: string; p_date: string }
        Returns: Record<string, unknown>
      }
      _order_change_snapshot: { Args: { p_order_id: string }; Returns: Json }
      _restore_batch_green: { Args: { p_batch_id: string }; Returns: undefined }
      account_id_for_account_user: {
        Args: { _account_user_id: string }
        Returns: string
      }
      account_user_is_on_my_account: {
        Args: { _account_user_id: string }
        Returns: boolean
      }
      allocate_sourcing_sequence: {
        Args: { _count?: number; _key: string }
        Returns: number
      }
      batch_machine_code: { Args: { p_machine: string }; Returns: string }
      can_access_client: {
        Args: { _client_id: string; _user_id: string }
        Returns: boolean
      }
      cancel_member_booking: {
        Args: { p_booking_id: string }
        Returns: undefined
      }
      cancel_member_facility_booking: {
        Args: { p_booking_id: string }
        Returns: undefined
      }
      cancel_order_with_picks: {
        Args: { p_mode: string; p_order_id: string }
        Returns: undefined
      }
      cancel_shipped_order: { Args: { p_order_id: string }; Returns: undefined }
      client_cancel_own_order: {
        Args: { p_order_id: string }
        Returns: boolean
      }
      client_edit_order: {
        Args: { p_changes: Json; p_message?: string; p_order_id: string }
        Returns: Json
      }
      client_withdraw_order_change_request: {
        Args: { p_request_id: string }
        Returns: boolean
      }
      create_member_booking: {
        Args: {
          p_account_id: string
          p_booking_date: string
          p_end_time: string
          p_notes?: string
          p_recurring_block_id?: string
          p_start_time: string
        }
        Returns: string
      }
      create_member_facility_booking: {
        Args: {
          p_account_id: string
          p_booking_date: string
          p_end_time: string
          p_notes?: string
          p_resource: Database["public"]["Enums"]["coroast_facility_resource"]
          p_start_time: string
        }
        Returns: string
      }
      create_member_recurring_bookings: {
        Args: {
          p_account_id: string
          p_day_of_week: number
          p_end_time: string
          p_notes?: string
          p_pattern_end_date: string
          p_pattern_start_date: string
          p_start_time: string
        }
        Returns: Json
      }
      customer_can_view_product: {
        Args: { p_product_id: string }
        Returns: boolean
      }
      decrement_lot_kg: {
        Args: { p_kg: number; p_lot_id: string }
        Returns: undefined
      }
      delete_client_safe: {
        Args: { p_client_id: string; p_force?: boolean }
        Returns: Json
      }
      delete_market_price_audit: {
        Args: { _run_id: string }
        Returns: undefined
      }
      delete_order_safe: {
        Args: { p_force?: boolean; p_order_id: string }
        Returns: Json
      }
      delete_product_safe: {
        Args: { p_force?: boolean; p_product_id: string }
        Returns: Json
      }
      delete_roast_group_safe: {
        Args: { p_force?: boolean; p_roast_group: string }
        Returns: Json
      }
      dev_purge_ghost_production_rows: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      dev_reset_master_data: { Args: Record<PropertyKey, never>; Returns: Json }
      dev_reset_test_day: { Args: Record<PropertyKey, never>; Returns: Json }
      dev_test_reset: { Args: Record<PropertyKey, never>; Returns: Json }
      dev_test_seed_minimal: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      edit_roasted_batch: {
        Args: {
          p_actual_output_kg: number
          p_batch_date: string
          p_batch_id: string
          p_batch_number: string
          p_cropster_batch_id: string
          p_green_kg: number
          p_lot_splits: Json
          p_machine: string
          p_notes: string
          p_roasted_at: string
          p_roasted_by: string
        }
        Returns: boolean
      }
      execute_blend: {
        Args: {
          p_batch_ids: string[]
          p_blend_display_name: string
          p_blend_roast_group: string
          p_consume_kgs: number[]
        }
        Returns: Json
      }
      format_batch_number: {
        Args: { p_code: string; p_date: string; p_seq: number }
        Returns: string
      }
      get_account_usage_dashboard: {
        Args: { p_account_id: string }
        Returns: Json
      }
      get_client_delete_preflight: {
        Args: { p_client_id: string }
        Returns: Json
      }
      get_client_green_detail: {
        Args: { p_account_id: string; p_roast_group: string }
        Returns: Json
      }
      get_coroast_busy_slots: {
        Args: { p_from: string; p_to: string }
        Returns: {
          booking_date: string
          end_time: string
          start_time: string
        }[]
      }
      get_coroast_facility_busy_slots: {
        Args: { p_from: string; p_to: string }
        Returns: {
          booking_date: string
          end_time: string
          resource: Database["public"]["Enums"]["coroast_facility_resource"]
          start_time: string
        }[]
      }
      get_coroast_tier_rates: {
        Args: Record<PropertyKey, never>
        Returns: {
          base_fee: number
          included_hours: number
          is_legacy: boolean
          label: string
          overage_rate_per_hr: number
          tier: Database["public"]["Enums"]["coroast_tier"]
        }[]
      }
      get_customer_products: {
        Args: { p_account_id: string; p_catalog?: boolean }
        Returns: Json
      }
      get_invitation_by_token: { Args: { p_token: string }; Returns: Json }
      get_order_delete_preflight: {
        Args: { p_order_id: string }
        Returns: Json
      }
      get_order_pack_holds: {
        Args: Record<PropertyKey, never>
        Returns: {
          held_units: number
          order_id: string
          order_line_item_id: string
          order_number: string
          product_id: string
        }[]
      }
      get_pack_line_allocations: {
        Args: Record<PropertyKey, never>
        Returns: {
          order_line_item_id: string
          packed_units: number
          picked_units: number
        }[]
      }
      get_product_delete_preflight: {
        Args: { p_product_id: string }
        Returns: Json
      }
      get_roast_group_delete_preflight: {
        Args: { p_roast_group: string }
        Returns: Json
      }
      get_shopify_source_token: {
        Args: { _source_id: string }
        Returns: string
      }
      green_kg_for_roasted: {
        Args: { p_loss_pct: number; p_roasted_kg: number }
        Returns: number
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      import_market_price_audit: {
        Args: {
          _notes: string
          _rows: Json
          _run_date: string
          _source_filename: string
        }
        Returns: string
      }
      is_account_member: { Args: { _account_id: string }; Returns: boolean }
      is_allowed_order_transition: {
        Args: {
          p_from: Database["public"]["Enums"]["order_status"]
          p_to: Database["public"]["Enums"]["order_status"]
        }
        Returns: boolean
      }
      mark_batch_roasted: {
        Args: {
          p_actual_output_kg: number
          p_batch_id: string
          p_green_kg?: number
          p_loss_kg?: number
          p_loss_note?: string
          p_lot_id?: string
          p_lot_splits?: Json
          p_machine?: string
        }
        Returns: Json
      }
      mark_quote_accepted: { Args: { p_quote_id: string }; Returns: Json }
      mark_quote_sent: { Args: { p_quote_id: string }; Returns: undefined }
      mcp_run_read_sql: { Args: { query_text: string }; Returns: Json }
      nextval_text: { Args: { seq_name: string }; Returns: number }
      owner_create_location: {
        Args: {
          p_account_id: string
          p_address?: string
          p_location_code: string
          p_location_name: string
          p_qbo_billing_entity?: string
        }
        Returns: string
      }
      owner_deactivate_user: {
        Args: { p_account_id: string; p_account_user_id: string }
        Returns: undefined
      }
      owner_list_team_notification_prefs: {
        Args: { p_account_id: string }
        Returns: {
          email: string
          is_owner: boolean
          name: string
          prefs: Json
          user_id: string
        }[]
      }
      owner_set_account_pricing_visibility: {
        Args: { p_account_id: string; p_hidden: boolean }
        Returns: undefined
      }
      owner_set_user_notification_pref: {
        Args: {
          p_account_id: string
          p_channel: string
          p_enabled: boolean
          p_event_type: string
          p_target_user_id: string
        }
        Returns: undefined
      }
      owner_update_account: {
        Args: {
          p_account_id: string
          p_account_name: string
          p_billing_address?: string
          p_billing_contact_name?: string
          p_billing_email?: string
          p_billing_phone?: string
        }
        Returns: undefined
      }
      owner_update_user_permissions: {
        Args: {
          p_account_id: string
          p_account_user_id: string
          p_assigned_location_ids?: string[]
          p_can_book_roaster: boolean
          p_can_invite_users: boolean
          p_can_manage_locations: boolean
          p_can_place_orders: boolean
          p_is_owner: boolean
          p_location_access: string
        }
        Returns: undefined
      }
      pack_lines_with_extra: {
        Args: {
          p_extra_units: number
          p_line_ids: string[]
          p_line_units: number
        }
        Returns: undefined
      }
      profile_is_on_my_account: {
        Args: { _profile_user_id: string }
        Returns: boolean
      }
      publish_market_price_audit: {
        Args: { _run_id: string }
        Returns: undefined
      }
      resolve_order_change_request: {
        Args: { p_approve: boolean; p_note?: string; p_request_id: string }
        Returns: {
          account_id: string
          client_message: string | null
          id: string
          order_id: string
          order_status_at_request: Database["public"]["Enums"]["order_status"]
          proposed: NonNullable<Json>
          requested_at: string
          requested_by: string | null
          resolution_note: string | null
          resolved_at: string | null
          resolved_by: string | null
          snapshot: NonNullable<Json>
          status: string
        }
        SetofOptions: {
          from: "*"
          to: "order_change_requests"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      resolve_shopify_quarantined_line: {
        Args: {
          p_grind_label?: string
          p_jim_product_id: string
          p_line_id: string
          p_needs_grind?: boolean
          p_units_per_shopify_unit?: number
        }
        Returns: undefined
      }
      reverse_quote_to_sent: { Args: { p_quote_id: string }; Returns: Json }
      revert_batch_to_planned: {
        Args: { p_batch_id: string }
        Returns: boolean
      }
      set_ship_pick: {
        Args: {
          p_order_id: string
          p_order_line_item_id: string
          p_units_picked: number
        }
        Returns: number
      }
      set_shopify_quarantined_line_do_not_produce: {
        Args: { p_line_id: string }
        Returns: undefined
      }
      shopify_grind_signal: {
        Args: { p_name: string }
        Returns: {
          grind_label: string
          needs_grind: boolean
        }[]
      }
      submit_prospect_interest: {
        Args: {
          p_billing_address_line1?: string
          p_billing_address_line2?: string
          p_billing_city?: string
          p_billing_postal_code?: string
          p_billing_province?: string
          p_company_name?: string
          p_contact_email?: string
          p_contact_name?: string
          p_contact_phone?: string
          p_estimated_monthly_kg?: number
          p_notes?: string
          p_selected_tier: string
          p_token: string
        }
        Returns: Json
      }
      sweep_past_bookings_to_completed: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      sync_locked_price_for_quote_line: {
        Args: { p_line_id: string }
        Returns: undefined
      }
      unpublish_market_price_audit: {
        Args: { _run_id: string }
        Returns: undefined
      }
      update_order_status: {
        Args: {
          p_order_id: string
          p_reason?: string
          p_set_deadline?: boolean
          p_target_status: Database["public"]["Enums"]["order_status"]
          p_work_deadline_at?: string
        }
        Returns: {
          account_id: string | null
          account_location_id: string | null
          client_id: string | null
          client_notes: string | null
          client_po: string | null
          created_at: string
          created_by_admin: boolean
          created_by_user_id: string | null
          delivery_method: Database["public"]["Enums"]["delivery_method"]
          id: string
          internal_ops_notes: string | null
          invoiced: boolean
          location_id: string | null
          manually_deprioritized: boolean
          notify_email_error: string | null
          notify_email_sent_at: string | null
          order_number: string
          packed: boolean
          requested_ship_date: string | null
          roasted: boolean
          ship_display_order: number | null
          shipped_at: string | null
          shipped_or_ready: boolean
          shipping_cost_cad: number | null
          shipping_tax_code: string | null
          shopify_pull_log_id: string | null
          shopify_source_id: string | null
          source_channel: string
          status: Database["public"]["Enums"]["order_status"]
          updated_at: string
          work_deadline: string | null
          work_deadline_at: string | null
        }
        SetofOptions: {
          from: "*"
          to: "orders"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      update_pack_line_units: {
        Args: { p_line_ids: string[]; p_new_units: number }
        Returns: undefined
      }
      update_packing_units: {
        Args: {
          p_bag_size_g: number
          p_new_units: number
          p_product_id: string
          p_roast_group: string
          p_target_date: string
        }
        Returns: number
      }
      validate_customer_products: {
        Args: { p_account_id: string; p_product_ids: string[] }
        Returns: boolean
      }
    }
    Enums: {
      account_status: "PROSPECT" | "ACTIVE" | "PAUSED" | "CHURNED"
      allied_type_option: "MERCH" | "EQUIPMENT" | "INSTANT" | "OTHER"
      app_role: "ADMIN" | "OPS" | "CLIENT"
      board_source: "MATCHSTICK" | "FUNK" | "NOSMOKE"
      contract_status: "ACTIVE" | "DEPLETED" | "CANCELLED"
      coroast_booking_status:
        | "CONFIRMED"
        | "CANCELLED_CHARGED"
        | "CANCELLED_WAIVED"
        | "CANCELLED_FREE"
        | "COMPLETED"
        | "NO_SHOW"
      coroast_facility_resource: "CUPPING_LAB" | "SAMPLE_ROASTER"
      coroast_ledger_entry_type:
        | "BOOKING_CONFIRMED"
        | "BOOKING_RETURNED"
        | "MANUAL_CREDIT"
        | "MANUAL_DEBIT"
      coroast_loring_block_type:
        | "INTERNAL_PRODUCTION"
        | "MAINTENANCE"
        | "CLOSED"
        | "OTHER"
      coroast_recurring_day:
        | "MON"
        | "TUE"
        | "WED"
        | "THU"
        | "FRI"
        | "SAT"
        | "SUN"
      coroast_tier: "ACCESS" | "GROWTH" | "MEMBER" | "PRODUCTION"
      default_roaster: "SAMIAC" | "LORING" | "EITHER"
      delivery_method: "PICKUP" | "DELIVERY" | "COURIER"
      exception_event_type:
        | "DESTONER_SPILL"
        | "BIN_MIX_SAME"
        | "BIN_MIX_DIFFERENT"
        | "WIP_ADJUSTMENT"
        | "DECONSTRUCT"
        | "OTHER"
      green_coffee_category:
        | "BLENDER"
        | "SINGLE_ORIGIN"
        | "MICRO_LOT"
        | "HYPER_PREMIUM"
      grind_option: "WHOLE_BEAN" | "ESPRESSO" | "FILTER"
      inventory_transaction_type:
        | "ROAST_OUTPUT"
        | "PACK_CONSUME_WIP"
        | "PACK_PRODUCE_FG"
        | "SHIP_CONSUME_FG"
        | "ADJUSTMENT"
        | "LOSS"
        | "GREEN_FLOOR_COUNT_ADJUSTMENT"
        | "BLEND"
      lot_status:
        | "EN_ROUTE"
        | "RECEIVED"
        | "COSTING_INCOMPLETE"
        | "COSTING_COMPLETE"
      notification_channel: "IN_APP" | "EMAIL"
      notification_event_type:
        | "ORDER_SUBMITTED"
        | "ORDER_CONFIRMED"
        | "BOOKING_CREATED"
        | "BOOKING_CANCELLED"
        | "ORDER_SHIPPED"
        | "ORDER_CANCELLED"
        | "ORDER_CLIENT_EDITED"
        | "ORDER_CHANGE_DECLINED"
      order_status:
        | "DRAFT"
        | "SUBMITTED"
        | "CONFIRMED"
        | "IN_PRODUCTION"
        | "READY"
        | "SHIPPED"
        | "CANCELLED"
      packaging_variant:
        | "RETAIL_250G"
        | "RETAIL_300G"
        | "RETAIL_340G"
        | "RETAIL_454G"
        | "CROWLER_200G"
        | "CROWLER_250G"
        | "CAN_125G"
        | "BULK_2LB"
        | "BULK_1KG"
        | "BULK_5LB"
        | "BULK_2KG"
        | "RETAIL_200G"
      product_format: "WHOLE_BEAN" | "ESPRESSO" | "FILTER" | "OTHER"
      production_status:
        | "PLANNED"
        | "ROASTED"
        | "PACKED"
        | "STAGED"
        | "COMPLETE"
      prospect_stage:
        | "AWARE"
        | "CONTACTED"
        | "CONVERSATION"
        | "AGREEMENT_SENT"
        | "ONBOARDED"
      prospect_stream: "CO_ROAST" | "CONTRACT" | "BOTH" | "INDUSTRY_CONTACT"
      roasted_batch_status: "PLANNED" | "ROASTED"
      roaster_machine: "SAMIAC" | "LORING"
      sample_status: "PENDING" | "APPROVED" | "REJECTED"
      ship_priority: "NORMAL" | "TIME_SENSITIVE"
      wip_adjustment_reason:
        | "LOSS"
        | "COUNT_ADJUSTMENT"
        | "CONTAMINATION"
        | "OTHER"
        | "OPENING_BALANCE"
        | "RECOUNT"
      wip_entry_type:
        | "ROAST_OUTPUT"
        | "PACK_CONSUME"
        | "LOSS"
        | "ADJUSTMENT"
        | "REALLOCATE_IN"
        | "REALLOCATE_OUT"
        | "DECONSTRUCT_IN"
        | "DECONSTRUCT_OUT"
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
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
      account_status: ["PROSPECT", "ACTIVE", "PAUSED", "CHURNED"],
      allied_type_option: ["MERCH", "EQUIPMENT", "INSTANT", "OTHER"],
      app_role: ["ADMIN", "OPS", "CLIENT"],
      board_source: ["MATCHSTICK", "FUNK", "NOSMOKE"],
      contract_status: ["ACTIVE", "DEPLETED", "CANCELLED"],
      coroast_booking_status: [
        "CONFIRMED",
        "CANCELLED_CHARGED",
        "CANCELLED_WAIVED",
        "CANCELLED_FREE",
        "COMPLETED",
        "NO_SHOW",
      ],
      coroast_facility_resource: ["CUPPING_LAB", "SAMPLE_ROASTER"],
      coroast_ledger_entry_type: [
        "BOOKING_CONFIRMED",
        "BOOKING_RETURNED",
        "MANUAL_CREDIT",
        "MANUAL_DEBIT",
      ],
      coroast_loring_block_type: [
        "INTERNAL_PRODUCTION",
        "MAINTENANCE",
        "CLOSED",
        "OTHER",
      ],
      coroast_recurring_day: ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"],
      coroast_tier: ["ACCESS", "GROWTH", "MEMBER", "PRODUCTION"],
      default_roaster: ["SAMIAC", "LORING", "EITHER"],
      delivery_method: ["PICKUP", "DELIVERY", "COURIER"],
      exception_event_type: [
        "DESTONER_SPILL",
        "BIN_MIX_SAME",
        "BIN_MIX_DIFFERENT",
        "WIP_ADJUSTMENT",
        "DECONSTRUCT",
        "OTHER",
      ],
      green_coffee_category: [
        "BLENDER",
        "SINGLE_ORIGIN",
        "MICRO_LOT",
        "HYPER_PREMIUM",
      ],
      grind_option: ["WHOLE_BEAN", "ESPRESSO", "FILTER"],
      inventory_transaction_type: [
        "ROAST_OUTPUT",
        "PACK_CONSUME_WIP",
        "PACK_PRODUCE_FG",
        "SHIP_CONSUME_FG",
        "ADJUSTMENT",
        "LOSS",
        "GREEN_FLOOR_COUNT_ADJUSTMENT",
        "BLEND",
      ],
      lot_status: [
        "EN_ROUTE",
        "RECEIVED",
        "COSTING_INCOMPLETE",
        "COSTING_COMPLETE",
      ],
      notification_channel: ["IN_APP", "EMAIL"],
      notification_event_type: [
        "ORDER_SUBMITTED",
        "ORDER_CONFIRMED",
        "BOOKING_CREATED",
        "BOOKING_CANCELLED",
        "ORDER_SHIPPED",
        "ORDER_CANCELLED",
        "ORDER_CLIENT_EDITED",
        "ORDER_CHANGE_DECLINED",
      ],
      order_status: [
        "DRAFT",
        "SUBMITTED",
        "CONFIRMED",
        "IN_PRODUCTION",
        "READY",
        "SHIPPED",
        "CANCELLED",
      ],
      packaging_variant: [
        "RETAIL_250G",
        "RETAIL_300G",
        "RETAIL_340G",
        "RETAIL_454G",
        "CROWLER_200G",
        "CROWLER_250G",
        "CAN_125G",
        "BULK_2LB",
        "BULK_1KG",
        "BULK_5LB",
        "BULK_2KG",
        "RETAIL_200G",
      ],
      product_format: ["WHOLE_BEAN", "ESPRESSO", "FILTER", "OTHER"],
      production_status: ["PLANNED", "ROASTED", "PACKED", "STAGED", "COMPLETE"],
      prospect_stage: [
        "AWARE",
        "CONTACTED",
        "CONVERSATION",
        "AGREEMENT_SENT",
        "ONBOARDED",
      ],
      prospect_stream: ["CO_ROAST", "CONTRACT", "BOTH", "INDUSTRY_CONTACT"],
      roasted_batch_status: ["PLANNED", "ROASTED"],
      roaster_machine: ["SAMIAC", "LORING"],
      sample_status: ["PENDING", "APPROVED", "REJECTED"],
      ship_priority: ["NORMAL", "TIME_SENSITIVE"],
      wip_adjustment_reason: [
        "LOSS",
        "COUNT_ADJUSTMENT",
        "CONTAMINATION",
        "OTHER",
        "OPENING_BALANCE",
        "RECOUNT",
      ],
      wip_entry_type: [
        "ROAST_OUTPUT",
        "PACK_CONSUME",
        "LOSS",
        "ADJUSTMENT",
        "REALLOCATE_IN",
        "REALLOCATE_OUT",
        "DECONSTRUCT_IN",
        "DECONSTRUCT_OUT",
      ],
    },
  },
} as const
