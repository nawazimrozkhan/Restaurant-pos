import { CartLine } from "./types";

// Per-line CGST/SGST split. Each product carries its own cgst_rate/sgst_rate
// (e.g. 2.5%/2.5% for most restaurant food, different for some categories),
// so a 5%-GST item and a 12%-GST item price correctly on the same bill
// instead of one blended rate being applied to everything.
export function computeBill(lines: CartLine[]) {
  let subtotal = 0;
  let cgstTotal = 0;
  let sgstTotal = 0;

  for (const l of lines) {
    const lineBase = l.product.base_price * l.qty;
    const cgstRate = l.product.cgst_rate ?? 0;
    const sgstRate = l.product.sgst_rate ?? 0;
    subtotal += lineBase;
    cgstTotal += lineBase * (cgstRate / 100);
    sgstTotal += lineBase * (sgstRate / 100);
  }

  subtotal = round2(subtotal);
  cgstTotal = round2(cgstTotal);
  sgstTotal = round2(sgstTotal);
  const grandTotal = round2(subtotal + cgstTotal + sgstTotal);

  return { subtotal, cgstTotal, sgstTotal, grandTotal };
}

function round2(n: number) {
  return Math.round(n * 100) / 100;
}
