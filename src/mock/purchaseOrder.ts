import { PurchaseOrderData } from '../types/documents';

export const samplePurchaseOrder: PurchaseOrderData = {
  type: 'purchase-order',
  company: {
    name: 'CARGOWARD GLOBAL LIMITED',
    addressLine1: '270-280 Grey Road',
    addressLine2: 'Level 8 Trade Tower',
    city: 'New York',
    state: 'NY',
    postalCode: '10017',
    country: 'United States',
    phone: '+1 (212) 555-0198',
    email: 'purchasing@cargoward.com',
    website: 'www.cargoward.com'
  },
  vendor: {
    name: 'Titan Freight Supply Co.',
    addressLine1: '320 Harbor Street',
    city: 'Seattle',
    state: 'WA',
    postalCode: '98104',
    country: 'United States',
    email: 'sales@titanfreight.com',
    phone: '+1 (206) 555-0132'
  },
  shipTo: {
    name: 'CARGOWARD Logistics Center',
    addressLine1: '822 Industrial Park Road',
    city: 'Jersey City',
    state: 'NJ',
    postalCode: '07305',
    country: 'United States'
  },
  metadata: {
    documentNumber: 'PO-2026-045',
    issueDate: '2026-03-24',
    currency: 'USD',
    reference: 'Supply Wave 3',
    purchaseOrderNumber: 'PO-2026-045'
  },
  items: [
    {
      pos: 1,
      qty: 20,
      unit: 'BOX',
      name: 'Pallet corner protectors',
      description: 'Heavy-duty edge protectors for palletized freight 120cm x 20cm x 20cm, reducing damage risk during international transport.',
      remark: 'Colour: cobalt blue',
      priceUSD: 11.5
    },
    {
      pos: 2,
      qty: 150,
      unit: 'PCS',
      name: '24" Load binders',
      description: 'Certified ratchet load binder with chromium pins, surge tested and corrosion-resistant finish for extended field use.',
      remark: 'Include safety instructions booklet',
      priceUSD: 24.95
    },
    {
      pos: 3,
      qty: 30,
      unit: 'SET',
      name: 'SRC approved shipping seals',
      description: 'Tamper-evident seals with serialized numbering and tamper register, full compliance with international security supply chain regulations.',
      remark: 'Serial range 2001-2030',
      priceUSD: 6.75
    }
  ],
  notes: 'Deliver to dock B3 between 09:00 and 17:00. Weekday deliveries only.',
  terms: 'Vendor invoice to be issued upon dispatch. Payment terms 45 days net.'
};
