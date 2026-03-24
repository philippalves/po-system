import React from 'react';
import { View, Text, StyleSheet } from '@react-pdf/renderer';
import { theme } from '../../theme/theme';
import { LineItemBase } from '../../types/documents';
import { formatCurrencyUSD } from '../../utils/format';
import { calculateLineTotal } from '../../types/documents';

interface LineItemsTableProps {
  items: LineItemBase[];
  columns: Array<{ key: keyof LineItemBase | 'totalUSD'; label: string; width: string; align?: 'left' | 'center' | 'right' }>;
}

const styles = StyleSheet.create({
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    marginTop: 8
  },
  headerRow: {
    flexDirection: 'row',
    backgroundColor: theme.colors.tableHeader,
    borderBottom: theme.border.thin,
    height: 24
  },
  row: {
    flexDirection: 'row',
    borderBottom: theme.border.thin,
    minHeight: 24,
    alignItems: 'center'
  },
  cell: {
    fontSize: 9,
    color: theme.colors.text,
    padding: 2,
    lineHeight: 1.3
  },
  headerText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: theme.colors.text
  }
});

export function LineItemsTable({ items, columns }: LineItemsTableProps) {
  return (
    <View style={styles.table}>
      <View style={styles.headerRow}>
        {columns.map((column) => (
          <Text
            key={`header-${column.key}`}
            style={{
              ...styles.cell,
              ...styles.headerText,
              width: column.width,
              textAlign: column.align ?? 'left'
            }}
          >
            {column.label}
          </Text>
        ))}
      </View>
      {items.map((item) => {
        const total = calculateLineTotal(item);
        return (
          <View key={`row-${item.pos}`} style={styles.row}>
            {columns.map((column) => {
              const value =
                column.key === 'totalUSD'
                  ? formatCurrencyUSD(total)
                  : column.key === 'description'
                  ? `${item.description}${item.remark ? ' · ' + item.remark : ''}`
                  : `${(item as any)[column.key] ?? ''}`;

              const rendered =
                column.key === 'priceUSD' || column.key === 'totalUSD'
                  ? formatCurrencyUSD(column.key === 'priceUSD' ? item.priceUSD : total)
                  : value;

              return (
                <Text
                  key={`cell-${item.pos}-${String(column.key)}`}
                  style={{
                    ...styles.cell,
                    width: column.width,
                    textAlign: column.align ?? 'left'
                  }}
                >
                  {rendered}
                </Text>
              );
            })}
          </View>
        );
      })}
    </View>
  );
}
