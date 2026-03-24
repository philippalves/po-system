import React from 'react';
import { View, Text, StyleSheet } from '@react-pdf/renderer';
import { BaseDocumentShell } from '../components/BaseDocumentShell';
import { CompanyBlock } from '../components/CompanyBlock';
import { DocumentHeader } from '../components/DocumentHeader';
import { LineItemsTable } from '../components/LineItemsTable';
import { TotalsBlock } from '../components/TotalsBlock';
import { PurchaseOrderData, calculatePurchaseOrderSubtotal, calculateTax, calculateTotal } from '../../types/documents';
import { theme } from '../../theme/theme';

interface PurchaseOrderTemplateProps {
  data: PurchaseOrderData;
  taxRate?: number;
  shipping?: number;
}

const styles = StyleSheet.create({
  section: {
    marginBottom: 14
  },
  sectionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  partyBlock: {
    width: '48%',
    padding: 10,
    border: theme.border.thin,
    borderRadius: theme.radius.small,
    backgroundColor: '#fff'
  },
  partyHeading: {
    fontSize: 9,
    marginBottom: 4,
    color: theme.colors.muted,
    fontFamily: theme.fonts.heading
  },
  partyText: {
    fontSize: 9,
    lineHeight: 1.3,
    color: theme.colors.text
  },
  detailLong: {
    marginTop: 8,
    fontSize: 8.5,
    color: theme.colors.muted
  }
});

export function PurchaseOrderTemplate({ data, taxRate = 0, shipping = 0 }: PurchaseOrderTemplateProps) {
  const subtotal = calculatePurchaseOrderSubtotal(data.items);
  const tax = calculateTax(subtotal, taxRate);
  const total = calculateTotal(subtotal, tax, shipping);

  const vendorAddress = `${data.vendor.name}\n${data.vendor.addressLine1}${data.vendor.addressLine2 ? `\n${data.vendor.addressLine2}` : ''}\n${data.vendor.city}, ${data.vendor.state} ${data.vendor.postalCode}\n${data.vendor.country}`;
  const shipToAddress = data.shipTo
    ? `${data.shipTo.name}\n${data.shipTo.addressLine1}${data.shipTo.addressLine2 ? `\n${data.shipTo.addressLine2}` : ''}\n${data.shipTo.city}, ${data.shipTo.state} ${data.shipTo.postalCode}\n${data.shipTo.country}`
    : 'N/A';

  return (
    <BaseDocumentShell data={data} title="Purchase Order">
      <DocumentHeader
        title="Purchase Order"
        metadata={data.metadata}
        billToLabel="Vendor"
        billToValue={vendorAddress}
      />

      <View style={styles.section}>
        <View style={styles.sectionRow}>
          <CompanyBlock company={data.company} />
          <View style={styles.partyBlock}>
            <Text style={styles.partyHeading}>Ship To</Text>
            <Text style={styles.partyText}>{shipToAddress}</Text>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <LineItemsTable
          items={data.items}
          columns={[
            { key: 'pos', label: 'Pos', width: '7%', align: 'center' },
            { key: 'qty', label: 'Qty', width: '9%', align: 'center' },
            { key: 'unit', label: 'Unit', width: '9%', align: 'center' },
            { key: 'name', label: 'Name', width: '18%' },
            { key: 'description', label: 'Description & Remark', width: '30%' },
            { key: 'priceUSD', label: 'Price USD', width: '13%', align: 'right' },
            { key: 'totalUSD', label: 'Total USD', width: '14%', align: 'right' }
          ]}
        />
      </View>

      <TotalsBlock subtotal={subtotal} tax={tax} shipping={shipping} total={total} />

      {data.notes ? <Text style={styles.detailLong}>Notes: {data.notes}</Text> : null}
      {data.terms ? <Text style={styles.detailLong}>Terms: {data.terms}</Text> : null}
    </BaseDocumentShell>
  );
}
