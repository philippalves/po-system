import React from 'react';
import { Document, Page, StyleSheet, Text, View } from '@react-pdf/renderer';
import { theme } from '../../theme/theme';
import { DocumentData } from '../../types/documents';

interface BaseDocumentShellProps {
  data: DocumentData;
  title: string;
  children: React.ReactNode;
}

const styles = StyleSheet.create({
  page: {
    padding: 32,
    fontFamily: theme.fonts.body,
    fontSize: 10,
    color: theme.colors.text,
    backgroundColor: theme.colors.background
  },
  body: {
    flex: 1
  },
  footer: {
    position: 'absolute',
    fontSize: 8,
    bottom: 18,
    left: 32,
    right: 32,
    borderTop: `1px solid ${theme.colors.divider}`,
    paddingTop: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    color: theme.colors.muted
  }
});

export function BaseDocumentShell({ data, title, children }: BaseDocumentShellProps) {
  const companyName = data.company?.name ?? 'CARGOWARD';

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.body}>
          {children}
        </View>
        <View style={styles.footer}>
          <Text>{companyName} · Confidential</Text>
          <Text>{title} · {data.metadata.documentNumber}</Text>
        </View>
      </Page>
    </Document>
  );
}
