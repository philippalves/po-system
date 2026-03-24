import React from 'react';
import { View, Text, StyleSheet } from '@react-pdf/renderer';
import { BaseDocumentShell } from '../components/BaseDocumentShell';
import { CompanyBlock } from '../components/CompanyBlock';
import { DocumentHeader } from '../components/DocumentHeader';
import { LineItemsTable } from '../components/LineItemsTable';
import { TotalsBlock } from '../components/TotalsBlock';
import { InvoiceData, calculateInvoiceSubtotal, calculateTax, calculateTotal } from '../../types/documents';
import { theme } from '../../theme/theme';

interface InvoiceTemplateProps {
  data: InvoiceData;
  taxRate?: number;
  shipping?: number;
}

const defaultStyles = StyleSheet.create({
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

export function InvoiceTemplate({ data, taxRate = 8.25, shipping = 0 }: InvoiceTemplateProps) {
  const subtotal = calculateInvoiceSubtotal(data.items);
  const tax = calculateTax(subtotal, taxRate);
  const total = calculateTotal(subtotal, tax, shipping);

  const billToAddress = `${data.billTo.name}\n${data.billTo.addressLine1}${data.billTo.addressLine2 ? `\n${data.billTo.addressLine2}` : ''}\n${data.billTo.city}, ${data.billTo.state} ${data.billTo.postalCode}\n${data.billTo.country}`;

  return (
    <BaseDocumentShell data={data} title="Invoice">
      <DocumentHeader
        title="Invoice"
        metadata={data.metadata}
        billToLabel="Bill To"
        billToValue={billToAddress}
      />

      <View style={defaultStyles.section}>
        <View style={defaultStyles.sectionRow}>
          <CompanyBlock company={data.company} />
          <View style={defaultStyles.partyBlock}>
            <Text style={defaultStyles.partyHeading}>Billing Destination</Text>
            <Text style={defaultStyles.partyText}>{billToAddress}</Text>
          </View>
        </View>
      </View>

      <View style={defaultStyles.section}>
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

      {data.notes ? <Text style={defaultStyles.detailLong}>Notes: {data.notes}</Text> : null}
      {data.terms ? <Text style={defaultStyles.detailLong}>Terms: {data.terms}</Text> : null}
    </BaseDocumentShell>
  );
}
