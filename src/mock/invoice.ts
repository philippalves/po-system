import { InvoiceData } from '../types/documents';

export const sampleInvoice: InvoiceData = {
  type: 'invoice',
  company: {
    name: 'CARGOWARD GLOBAL LIMITED',
    addressLine1: '270-280 Grey Road',
    addressLine2: 'Level 8 Trade Tower',
    city: 'New York',
    state: 'NY',
    postalCode: '10017',
    country: 'United States',
    phone: '+1 (212) 555-0198',
    email: 'finance@cargoward.com',
    website: 'www.cargoward.com'
  },
  billTo: {
    name: 'Adept Logistics Inc.',
    addressLine1: '450 Surrey Boulevard',
    city: 'Dallas',
    state: 'TX',
    postalCode: '75226',
    country: 'United States',
    email: 'accounts@adeptlogistics.com',
    phone: '+1 (214) 555-0177'
  },
  shipTo: {
    name: 'Adept Logistics Warehouse',
    addressLine1: '1200 East Commerce Street',
    city: 'Dallas',
    state: 'TX',
    postalCode: '75203',
    country: 'United States'
  },
  metadata: {
    documentNumber: 'INV-2026-001',
    issueDate: '2026-03-24',
    dueDate: '2026-04-23',
    currency: 'USD',
    reference: 'Container 37Z-51X',
    purchaseOrderNumber: 'PO-2026-045'
  },
  items: [
    {
      pos: 1,
      qty: 12,
      unit: 'PCS',
      name: 'High-performance dampers',
      description: 'Premium industrial dampers for cross-dock operations with vibration reduction and acoustic insulation, 18-month warranty.',
      remark: 'Priority shipping included',
      priceUSD: 385.5,
      discountPercent: 3
    },
    {
      pos: 2,
      qty: 45,
      unit: 'MTR',
      name: 'Composite cargo straps',
      description: 'Reinforced composite lifting straps with anti-slip coating, including safety certification and traceability labels.',
      remark: '',
      priceUSD: 18.75,
      discountPercent: 0
    },
    {
      pos: 3,
      qty: 7,
      unit: 'SET',
      name: 'Custom label kit',
      description: 'On-demand barcode and compliance label kit with 5 color variants and tamper-proof stickers for hazardous goods.',
      remark: 'Design approved',
      priceUSD: 780.0,
      discountPercent: 5
    }
  ],
  notes: 'Payment terms: Net 30. Please contact billing@cargoward.com for invoice questions.',
  terms: 'Late payment monthly interest 1.5% applies after due date.'
};
