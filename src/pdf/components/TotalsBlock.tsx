import React from 'react';
import { View, Text, StyleSheet } from '@react-pdf/renderer';
import { theme } from '../../theme/theme';
import { formatCurrencyUSD } from '../../utils/format';

interface TotalsBlockProps {
  subtotal: number;
  tax: number;
  shipping?: number;
  total: number;
}

const styles = StyleSheet.create({
  container: {
    marginTop: 12,
    alignItems: 'flex-end'
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '45%',
    marginBottom: 4
  },
  label: {
    fontSize: 9,
    color: theme.colors.muted
  },
  value: {
    fontSize: 9,
    color: theme.colors.text
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '45%',
    marginTop: 8,
    paddingTop: 8,
    borderTop: theme.border.thin
  },
  totalLabel: {
    fontSize: 11,
    fontWeight: 'bold',
    color: theme.colors.accent
  },
  totalValue: {
    fontSize: 11,
    fontWeight: 'bold',
    color: theme.colors.accent
  }
});

export function TotalsBlock({ subtotal, tax, shipping = 0, total }: TotalsBlockProps) {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Text style={styles.label}>Subtotal</Text>
        <Text style={styles.value}>{formatCurrencyUSD(subtotal)}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Tax</Text>
        <Text style={styles.value}>{formatCurrencyUSD(tax)}</Text>
      </View>
      {shipping > 0 ? (
        <View style={styles.row}>
          <Text style={styles.label}>Shipping</Text>
          <Text style={styles.value}>{formatCurrencyUSD(shipping)}</Text>
        </View>
      ) : null}
      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>Total</Text>
        <Text style={styles.totalValue}>{formatCurrencyUSD(total)}</Text>
      </View>
    </View>
  );
}
