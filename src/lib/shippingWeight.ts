interface ShippingWeightLine {
  quantity_units: number;
  product: { grams_per_unit?: number | null; bag_size_g?: number | null } | null;
}

/** Net product weight only: cartons and packing materials are not recorded here. */
export function shippingWeight(lines: ShippingWeightLine[]) {
  let grams = 0;
  let missingWeightLines = 0;
  for (const line of lines) {
    if (line.quantity_units <= 0) continue;
    const unitGrams = line.product?.grams_per_unit ?? line.product?.bag_size_g;
    if (unitGrams == null || !Number.isFinite(unitGrams) || unitGrams <= 0) {
      missingWeightLines++;
    } else {
      grams += line.quantity_units * unitGrams;
    }
  }
  return { kg: grams / 1000, missingWeightLines };
}