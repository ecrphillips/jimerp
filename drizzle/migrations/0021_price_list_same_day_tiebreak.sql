DO $mig$
DECLARE
  d text;
BEGIN
  d := pg_get_functiondef('public._apply_order_changes(uuid, jsonb)'::regprocedure);
  IF position('pl.created_at DESC' in d) = 0 THEN
    d := replace(d, 'ORDER BY pl.effective_date DESC', 'ORDER BY pl.effective_date DESC, pl.created_at DESC');
    EXECUTE d;
  END IF;

  d := pg_get_functiondef('public.resolve_shopify_quarantined_line(uuid, uuid, integer, boolean, text)'::regprocedure);
  IF position('effective_date DESC, created_at DESC' in d) = 0 THEN
    d := replace(d, 'ORDER BY effective_date DESC', 'ORDER BY effective_date DESC, created_at DESC');
    EXECUTE d;
  END IF;
END
$mig$;