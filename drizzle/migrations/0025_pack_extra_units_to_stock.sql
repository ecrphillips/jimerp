CREATE OR REPLACE FUNCTION public.pack_lines_with_extra(p_line_ids uuid[], p_line_units integer, p_extra_units integer)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE v_product uuid; v_roast text; v_grams numeric; v_stock integer;
BEGIN
  PERFORM public._assert_internal_staff();
  IF p_extra_units IS NULL OR p_extra_units < 0 THEN RAISE EXCEPTION 'Extra units must be >= 0'; END IF;
  PERFORM public.update_pack_line_units(p_line_ids, p_line_units);
  IF p_extra_units = 0 THEN RETURN; END IF;
  SELECT li.product_id INTO v_product FROM public.order_line_items li WHERE li.id=p_line_ids[1];
  SELECT p.roast_group, COALESCE(NULLIF(p.grams_per_unit,0),p.bag_size_g) INTO v_roast,v_grams FROM public.products p WHERE p.id=v_product;
  SELECT GREATEST(0,COALESCE(sum(t.quantity_units),0))::integer INTO v_stock FROM public.inventory_transactions t
    WHERE t.product_id=v_product AND t.transaction_type IN ('PACK_PRODUCE_FG','SHIP_CONSUME_FG','ADJUSTMENT');
  PERFORM public.update_packing_units(v_product,(now() AT TIME ZONE 'America/Vancouver')::date,v_stock+p_extra_units,v_grams,v_roast);
END $$;
REVOKE ALL ON FUNCTION public.pack_lines_with_extra(uuid[],integer,integer) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.pack_lines_with_extra(uuid[],integer,integer) TO authenticated;