import React from 'react';
import { View, Text, StyleSheet } from '@react-pdf/renderer';
import { theme } from '../../theme/theme';
import { DocumentMetadata } from '../../types/documents';
import { formatDate } from '../../utils/format';

interface DocumentHeaderProps {
  title: string;
  metadata: DocumentMetadata;
  billToLabel: string;
  billToValue: string;
}

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16
  },
  right: {
    width: '40%',
    padding: 12,
    border: theme.border.thin,
    borderRadius: theme.radius.small,
    backgroundColor: theme.colors.tableHeader,
    textAlign: 'right'
  },
  title: {
    fontSize: 24,
    fontFamily: theme.fonts.heading,
    fontWeight: 'bold',
    color: theme.colors.accent,
    marginBottom: 8
  },
  field: {
    fontSize: 9,
    marginBottom: 2,
    color: theme.colors.text
  },
  label: {
    fontSize: 8,
    color: theme.colors.muted
  },
  billTo: {
    marginTop: 8,
    fontSize: 9,
    color: theme.colors.text
  }
});

export function DocumentHeader({ title, metadata, billToLabel, billToValue }: DocumentHeaderProps) {
  return (
    <View style={styles.wrapper}>
      <View>
        <Text style={styles.title}>{title}</Text>
        <View style={styles.billTo}>
          <Text style={styles.label}>{billToLabel}</Text>
          <Text>{billToValue}</Text>
        </View>
      </View>
      <View style={styles.right}>
        <Text style={styles.field}>Document # {metadata.documentNumber}</Text>
        <Text style={styles.field}>Issue date: {formatDate(metadata.issueDate)}</Text>
        {metadata.dueDate ? <Text style={styles.field}>Due date: {formatDate(metadata.dueDate)}</Text> : null}
        {metadata.reference ? <Text style={styles.field}>Reference: {metadata.reference}</Text> : null}
      </View>
    </View>
  );
}
