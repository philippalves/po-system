import React from 'react';
import { InvoiceData, PurchaseOrderData, LineItemBase } from '../types/documents';
import { formatDate } from '../utils/format';

interface DocumentEditorProps {
  invoice: InvoiceData;
  purchaseOrder: PurchaseOrderData;
  active: 'invoice' | 'purchase-order';
  onUpdateInvoice: (next: InvoiceData) => void;
  onUpdatePurchaseOrder: (next: PurchaseOrderData) => void;
}

type CommonField = 'notes' | 'terms';
type InvoiceMetadataField = 'documentNumber' | 'issueDate' | 'dueDate' | 'reference';
type PurchaseOrderMetadataField = 'documentNumber' | 'issueDate' | 'reference';

export function DocumentEditor({ active, invoice, purchaseOrder, onUpdateInvoice, onUpdatePurchaseOrder }: DocumentEditorProps) {
  const doc = active === 'invoice' ? invoice : purchaseOrder;

  function updateCommonField(field: CommonField, value: string) {
    if (active === 'invoice') {
      onUpdateInvoice({ ...invoice, [field]: value });
    } else {
      onUpdatePurchaseOrder({ ...purchaseOrder, [field]: value });
    }
  }

  function updateMetadata(field: InvoiceMetadataField | PurchaseOrderMetadataField, value: string) {
    if (active === 'invoice') {
      onUpdateInvoice({ ...invoice, metadata: { ...invoice.metadata, [field]: value } });
    } else {
      onUpdatePurchaseOrder({ ...purchaseOrder, metadata: { ...purchaseOrder.metadata, [field]: value } });
    }
  }

  function updateLineItem(index: number, field: keyof LineItemBase, value: string) {
    const parsed = field === 'qty' || field === 'priceUSD' || field === 'pos' ? Number(value) : value;

    if (active === 'invoice') {
      const items = invoice.items.map((item, i) => (i === index ? ({ ...item, [field]: parsed } as InvoiceData['items'][number]) : item));
      onUpdateInvoice({ ...invoice, items });
    } else {
      const items = purchaseOrder.items.map((item, i) => (i === index ? ({ ...item, [field]: parsed } as PurchaseOrderData['items'][number]) : item));
      onUpdatePurchaseOrder({ ...purchaseOrder, items });
    }
  }

  function addItem() {
    const base: LineItemBase = {
      pos: doc.items.length + 1,
      qty: 1,
      unit: 'PCS',
      name: 'New Item',
      description: 'Item description',
      remark: '',
      priceUSD: 0
    };

    if (active === 'invoice') {
      onUpdateInvoice({ ...invoice, items: [...invoice.items, { ...base, discountPercent: 0 }] });
    } else {
      onUpdatePurchaseOrder({ ...purchaseOrder, items: [...purchaseOrder.items, base] });
    }
  }

  function removeItem(index: number) {
    const items = doc.items.filter((_, i) => i !== index).map((item, i) => ({ ...item, pos: i + 1 }));
    if (active === 'invoice') {
      onUpdateInvoice({ ...invoice, items: items as InvoiceData['items'] });
    } else {
      onUpdatePurchaseOrder({ ...purchaseOrder, items: items as PurchaseOrderData['items'] });
    }
  }

  const isInvoice = active === 'invoice';

  return (
    <div style={{ border: '1px solid #dbe2ee', borderRadius: 10, backgroundColor: '#fff', padding: 16, maxHeight: '90vh', overflowY: 'auto' }}>
      <h3 style={{ marginTop: 0, marginBottom: 12 }}>Document Data</h3>

      <div style={{ display: 'grid', gap: 10, marginBottom: 12 }}>
        <label style={{ fontSize: 12, color: '#334155' }}>
          Document Number
          <input
            value={doc.metadata.documentNumber}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateMetadata('documentNumber', e.target.value)}
            style={{ width: '100%', padding: 8, borderColor: '#dbe2ee', borderRadius: 6 }}
          />
        </label>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <label style={{ display: 'block', fontSize: 12, color: '#334155' }}>
            Issue Date
            <input
              type="date"
              value={doc.metadata.issueDate}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateMetadata('issueDate', e.target.value)}
              style={{ width: '100%', padding: 8, borderColor: '#dbe2ee', borderRadius: 6 }}
            />
          </label>
          {isInvoice ? (
            <label style={{ display: 'block', fontSize: 12, color: '#334155' }}>
              Due Date
              <input
                type="date"
                value={doc.metadata.dueDate ?? ''}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateMetadata('dueDate', e.target.value)}
                style={{ width: '100%', padding: 8, borderColor: '#dbe2ee', borderRadius: 6 }}
              />
            </label>
          ) : (
            <div />
          )}
        </div>

        <label style={{ fontSize: 12, color: '#334155' }}>
          Reference
          <input
            value={doc.metadata.reference ?? ''}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateMetadata('reference', e.target.value)}
            style={{ width: '100%', padding: 8, borderColor: '#dbe2ee', borderRadius: 6 }}
          />
        </label>

        <label style={{ fontSize: 12, color: '#334155' }}>
          Notes
          <textarea
            value={doc.notes ?? ''}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => updateCommonField('notes', e.target.value)}
            rows={3}
            style={{ width: '100%', padding: 8, borderColor: '#dbe2ee', borderRadius: 6 }}
          />
        </label>

        <label style={{ fontSize: 12, color: '#334155' }}>
          Terms
          <textarea
            value={doc.terms ?? ''}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => updateCommonField('terms', e.target.value)}
            rows={3}
            style={{ width: '100%', padding: 8, borderColor: '#dbe2ee', borderRadius: 6 }}
          />
        </label>
      </div>

      <h4 style={{ margin: '12px 0 8px' }}>Line Items</h4>
      {doc.items.map((item, index) => (
        <div key={`item-${item.pos}`} style={{ border: '1px solid #e2e8f0', borderRadius: 8, padding: 10, marginBottom: 8 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '60px 60px 80px 1fr 80px', gap: 8, alignItems: 'end' }}>
            <label style={{ fontSize: 10 }}>
              Pos
              <input
                type="number"
                value={item.pos}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateLineItem(index, 'pos', e.target.value)}
                style={{ width: '100%', padding: 6, borderColor: '#dbe2ee', borderRadius: 5 }}
              />
            </label>
            <label style={{ fontSize: 10 }}>
              Qty
              <input
                type="number"
                value={item.qty}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateLineItem(index, 'qty', e.target.value)}
                style={{ width: '100%', padding: 6, borderColor: '#dbe2ee', borderRadius: 5 }}
              />
            </label>
            <label style={{ fontSize: 10 }}>
              Unit
              <input
                value={item.unit}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateLineItem(index, 'unit', e.target.value)}
                style={{ width: '100%', padding: 6, borderColor: '#dbe2ee', borderRadius: 5 }}
              />
            </label>
            <label style={{ fontSize: 10 }}>
              Name
              <input
                value={item.name}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateLineItem(index, 'name', e.target.value)}
                style={{ width: '100%', padding: 6, borderColor: '#dbe2ee', borderRadius: 5 }}
              />
            </label>
            <label style={{ fontSize: 10 }}>
              Price USD
              <input
                type="number"
                value={item.priceUSD}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateLineItem(index, 'priceUSD', e.target.value)}
                style={{ width: '100%', padding: 6, borderColor: '#dbe2ee', borderRadius: 5 }}
              />
            </label>
          </div>

          <label style={{ display: 'block', marginTop: 8, fontSize: 10 }}>
            Description
            <textarea
              value={item.description}
              onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => updateLineItem(index, 'description', e.target.value)}
              rows={2}
              style={{ width: '100%', padding: 6, borderColor: '#dbe2ee', borderRadius: 5 }}
            />
          </label>

          <label style={{ display: 'block', marginTop: 8, fontSize: 10 }}>
            Remark
            <input
              value={item.remark ?? ''}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateLineItem(index, 'remark', e.target.value)}
              style={{ width: '100%', padding: 6, borderColor: '#dbe2ee', borderRadius: 5 }}
            />
          </label>

          <button
            type="button"
            onClick={() => removeItem(index)}
            style={{ marginTop: 8, backgroundColor: '#fee2e2', color: '#991b1b', border: 'none', padding: '6px 10px', borderRadius: 6, cursor: 'pointer' }}
          >
            Remove item
          </button>
        </div>
      ))}

      <button
        type="button"
        onClick={addItem}
        style={{ backgroundColor: '#1f4f8b', color: 'white', border: 'none', padding: '8px 12px', borderRadius: 6, cursor: 'pointer' }}
      >
        Add line item
      </button>

      <div style={{ marginTop: 16, fontSize: 12, color: '#475569' }}>
        <div>Issue: {formatDate(doc.metadata.issueDate)}</div>
        {isInvoice ? <div>Due: {formatDate(doc.metadata.dueDate ?? '')}</div> : null}
      </div>
    </div>
  );
}
