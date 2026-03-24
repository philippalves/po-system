import React from 'react';
import { PDFViewer, PDFDownloadLink } from '@react-pdf/renderer';
import { InvoiceData, PurchaseOrderData } from '../types/documents';
import { InvoiceTemplate } from '../pdf/templates/InvoiceTemplate';
import { PurchaseOrderTemplate } from '../pdf/templates/PurchaseOrderTemplate';

interface DocumentPreviewProps {
  active: 'invoice' | 'purchase-order';
  invoice: InvoiceData;
  purchaseOrder: PurchaseOrderData;
}

export function DocumentPreview({ active, invoice, purchaseOrder }: DocumentPreviewProps) {
  const doc = active === 'invoice' ? <InvoiceTemplate data={invoice} /> : <PurchaseOrderTemplate data={purchaseOrder} />;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ margin: 0 }}>{active === 'invoice' ? 'Invoice Preview' : 'Purchase Order Preview'}</h3>
        <PDFDownloadLink
          document={doc}
          fileName={active === 'invoice' ? `${invoice.metadata.documentNumber}.pdf` : `${purchaseOrder.metadata.documentNumber}.pdf`}
          style={{ padding: '8px 12px', backgroundColor: '#1f4f8b', color: '#fff', borderRadius: 6, textDecoration: 'none' }}
        >
          {({ loading }) => (loading ? 'Preparing PDF...' : 'Download PDF')}
        </PDFDownloadLink>
      </div>
      <div style={{ border: '1px solid #dbe2ee', minHeight: 650 }}>
        <PDFViewer width="100%" height={650} style={{ border: 'none' }}>
          {active === 'invoice' ? <InvoiceTemplate data={invoice} /> : <PurchaseOrderTemplate data={purchaseOrder} />}
        </PDFViewer>
      </div>
      <div style={{ marginTop: 10, padding: 12, background: '#f8fafc', border: '1px solid #dbe2ee', borderRadius: 8 }}>
        <p style={{ margin: 0, fontSize: 12, color: '#475569' }}>
          If PDF preview is not visible in your environment, try running <code>npm install @react-pdf/renderer</code> and reloading the page. You can also download the PDF and open locally.
        </p>
      </div>
    </div>
  );
}
