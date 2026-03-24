export type Currency = 'USD';

export interface CompanyProfile {
  name: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone?: string;
  email?: string;
  website?: string;
}

export interface ContactParty {
  name: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  email?: string;
  phone?: string;
}

export type DocumentType = 'invoice' | 'purchase-order';

export interface DocumentMetadata {
  documentNumber: string;
  issueDate: string;
  dueDate?: string;
  currency: Currency;
  reference?: string;
  purchaseOrderNumber?: string;
}

export interface LineItemBase {
  pos: number;
  qty: number;
  unit: string;
  name: string;
  description: string;
  remark?: string;
  priceUSD: number;
}

export interface InvoiceLineItem extends LineItemBase {
  discountPercent?: number;
}

export interface PurchaseOrderLineItem extends LineItemBase {
  remark?: string;
}

export interface InvoiceData {
  type: 'invoice';
  company: CompanyProfile;
  billTo: ContactParty;
  shipTo?: ContactParty;
  metadata: DocumentMetadata;
  items: InvoiceLineItem[];
  notes?: string;
  terms?: string;
}

export interface PurchaseOrderData {
  type: 'purchase-order';
  company: CompanyProfile;
  vendor: ContactParty;
  shipTo?: ContactParty;
  metadata: DocumentMetadata;
  items: PurchaseOrderLineItem[];
  notes?: string;
  terms?: string;
}

export type DocumentData = InvoiceData | PurchaseOrderData;

export function calculateLineTotal(item: LineItemBase): number {
  const quantity = Number(item.qty ?? 0);
  const unitPrice = Number(item.priceUSD ?? 0);
  return Number((quantity * unitPrice).toFixed(2));
}

export function calculateInvoiceSubtotal(items: InvoiceLineItem[]): number {
  return Number(
    items
      .reduce((sum, item) => {
        const line = calculateLineTotal(item as LineItemBase);
        const discount = item.discountPercent ? (line * item.discountPercent) / 100 : 0;
        return sum + (line - discount);
      }, 0)
      .toFixed(2)
  );
}

export function calculatePurchaseOrderSubtotal(items: PurchaseOrderLineItem[]): number {
  return Number(
    items.reduce((sum, item) => sum + calculateLineTotal(item), 0).toFixed(2)
  );
}

export function calculateTax(subtotal: number, ratePercent: number): number {
  return Number(((subtotal * ratePercent) / 100).toFixed(2));
}

export function calculateTotal(subtotal: number, tax: number, shipping = 0): number {
  return Number((subtotal + tax + shipping).toFixed(2));
}
