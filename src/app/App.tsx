import React, { useState } from 'react';
import { DocumentTabs } from '../components/DocumentTabs';
import { DocumentEditor } from '../components/DocumentEditor';
import { DocumentPreview } from '../components/DocumentPreview';
import { sampleInvoice, samplePurchaseOrder } from '../mock';
import { InvoiceData, PurchaseOrderData } from '../types/documents';
import { deepClone } from '../utils/clone';

export default function App() {
  const [activeDoc, setActiveDoc] = useState<'invoice' | 'purchase-order'>('invoice');
  const [invoice, setInvoice] = useState<InvoiceData>(() => deepClone(sampleInvoice));
  const [purchaseOrder, setPurchaseOrder] = useState<PurchaseOrderData>(() => deepClone(samplePurchaseOrder));

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f3f6fb', padding: 20, boxSizing: 'border-box' }}>
      <div style={{ maxWidth: 1400, margin: '0 auto', display: 'grid', gridTemplateColumns: '360px 1fr', gap: 18 }}>
        <aside>
          <h1 style={{ marginTop: 0, marginBottom: 6, color: '#1f4f8b' }}>CARGOWARD PDF Studio</h1>
          <p style={{ marginTop: 0, marginBottom: 18, color: '#334155' }}>
            Edit document data live and preview in any browser with PDF export.
          </p>
          <DocumentTabs selected={activeDoc} onChange={setActiveDoc} />
          <DocumentEditor
            active={activeDoc}
            invoice={invoice}
            purchaseOrder={purchaseOrder}
            onUpdateInvoice={setInvoice}
            onUpdatePurchaseOrder={setPurchaseOrder}
          />
        </aside>
        <main>
          <DocumentPreview active={activeDoc} invoice={invoice} purchaseOrder={purchaseOrder} />
        </main>
      </div>
    </div>
  );
}
