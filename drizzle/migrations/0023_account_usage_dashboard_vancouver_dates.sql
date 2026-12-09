CREATE OR REPLACE FUNCTION public.get_account_usage_dashboard(p_account_id uuid)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_account record;
  v_today date := (now() AT TIME ZONE 'America/Vancouver')::date;
  v_first_month date := date_trunc('month', (now() AT TIME ZONE 'America/Vancouver')::date)::date - interval '11 months';
  v_fallback_included_hours numeric;
BEGIN
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'Authentication required' USING ERRCODE = '42501';
  END IF;

  IF NOT public.has_role(auth.uid(), 'ADMIN'::public.app_role)
     AND NOT public.has_role(auth.uid(), 'OPS'::public.app_role)
     AND NOT EXISTS (
       SELECT 1
       FROM public.account_users au
       WHERE au.account_id = p_account_id
         AND au.user_id = auth.uid()
         AND au.is_active = true
     ) THEN
    RAISE EXCEPTION 'Not authorized for this account' USING ERRCODE = '42501';
  END IF;

  SELECT a.programs, a.billing_address, a.coroast_tier, a.coroast_custom_included_hours
  INTO v_account
  FROM public.accounts a
  WHERE a.id = p_account_id;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Account not found' USING ERRCODE = 'P0002';
  END IF;

  SELECT COALESCE(
    v_account.coroast_custom_included_hours,
    (SELECT tr.included_hours
     FROM public.coroast_tier_rates tr
     WHERE tr.tier = v_account.coroast_tier::public.coroast_tier
     LIMIT 1),
    0
  ) INTO v_fallback_included_hours;

  RETURN jsonb_build_object(
    'programs', to_jsonb(COALESCE(v_account.programs, ARRAY[]::text[])),
    'fallback_included_hours', v_fallback_included_hours,
    'manufacturing_orders', COALESCE((
      SELECT jsonb_agg(
        jsonb_build_object(
          'id', o.id,
          'shipped_at', o.shipped_at,
          'shipping_cost_cad', o.shipping_cost_cad,
          'shipping_tax_code', o.shipping_tax_code,
          'location_address', loc.address,
          'billing_address', v_account.billing_address,
          'shipment', (
            SELECT to_jsonb(s)
            FROM (
              SELECT os.ship_to_region, os.ship_to_country, os.ship_to_address_line1, os.ship_to_city
              FROM public.order_shipments os
              WHERE os.order_id = o.id
              ORDER BY os.shipment_number
              LIMIT 1
            ) s
          ),
          'lines', COALESCE((
            SELECT jsonb_agg(jsonb_build_object(
              'quantity_units', li.quantity_units,
              'shipped_quantity', li.shipped_quantity,
              'unit_price_locked', li.unit_price_locked,
              'tax_code', li.tax_code,
              'product_tax_code', p.tax_code,
              'grams_per_unit', COALESCE(p.grams_per_unit, p.bag_size_g)
            ))
            FROM public.order_line_items li
            LEFT JOIN public.products p ON p.id = li.product_id
            WHERE li.order_id = o.id
          ), '[]'::jsonb),
          'extras', COALESCE((
            SELECT jsonb_agg(jsonb_build_object(
              'quantity', ex.quantity,
              'unit_price', ex.unit_price,
              'tax_code', ex.tax_code
            ))
            FROM public.order_extra_lines ex
            WHERE ex.order_id = o.id
          ), '[]'::jsonb)
        )
        ORDER BY o.shipped_at
      )
      FROM public.orders o
      LEFT JOIN public.account_locations loc ON loc.id = o.location_id
      WHERE o.account_id = p_account_id
        AND o.status = 'SHIPPED'::public.order_status
        AND o.shipped_at >= now() - interval '52 weeks'
        AND o.shipped_at <= now()
    ), '[]'::jsonb),
    'coroast_bookings', COALESCE((
      SELECT jsonb_agg(jsonb_build_object(
        'booking_date', b.booking_date,
        'start_time', b.start_time,
        'end_time', b.end_time,
        'duration_hours', b.duration_hours,
        'status', b.status
      ) ORDER BY b.booking_date, b.start_time)
      FROM public.coroast_bookings b
      WHERE b.account_id = p_account_id
        AND b.booking_date >= v_first_month
        AND b.booking_date <= v_today
        AND b.status IN (
          'CONFIRMED'::public.coroast_booking_status,
          'COMPLETED'::public.coroast_booking_status,
          'NO_SHOW'::public.coroast_booking_status
        )
    ), '[]'::jsonb),
    'billing_periods', COALESCE((
      SELECT jsonb_agg(jsonb_build_object(
        'id', bp.id,
        'period_start', bp.period_start,
        'period_end', bp.period_end,
        'included_hours', bp.included_hours,
        'is_closed', bp.is_closed
      ) ORDER BY bp.period_start)
      FROM public.coroast_billing_periods bp
      WHERE bp.account_id = p_account_id
        AND bp.period_start >= v_first_month
        AND bp.period_start <= date_trunc('month', v_today)::date
    ), '[]'::jsonb),
    'coroast_invoices', COALESCE((
      SELECT jsonb_agg(jsonb_build_object(
        'billing_period_id', ci.billing_period_id,
        'used_hours', ci.used_hours,
        'overage_hours', ci.overage_hours
      ))
      FROM public.coroast_invoices ci
      WHERE ci.account_id = p_account_id
        AND ci.period_start >= v_first_month
        AND ci.period_start <= date_trunc('month', v_today)::date
    ), '[]'::jsonb)
  );
END;
$$;

REVOKE ALL ON FUNCTION public.get_account_usage_dashboard(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_account_usage_dashboard(uuid) TO authenticated, service_role;