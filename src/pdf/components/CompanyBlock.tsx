import React from 'react';
import { Text, View, StyleSheet } from '@react-pdf/renderer';
import { theme } from '../../theme/theme';
import { CompanyProfile } from '../../types/documents';

interface CompanyBlockProps {
  company: CompanyProfile;
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    width: '58%'
  },
  companyName: {
    fontSize: 14,
    fontFamily: theme.fonts.heading,
    fontWeight: 'bold',
    color: theme.colors.accent,
    marginBottom: 4
  },
  text: {
    fontSize: 9,
    color: theme.colors.text,
    lineHeight: 1.3
  },
  muted: {
    color: theme.colors.muted
  }
});

export function CompanyBlock({ company }: CompanyBlockProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.companyName}>{company.name}</Text>
      <Text style={styles.text}>{company.addressLine1}</Text>
      {company.addressLine2 ? <Text style={styles.text}>{company.addressLine2}</Text> : null}
      <Text style={styles.text}>{`${company.city}, ${company.state} ${company.postalCode}`}</Text>
      <Text style={styles.text}>{company.country}</Text>
      {company.phone ? <Text style={styles.text}>Phone: {company.phone}</Text> : null}
      {company.email ? <Text style={styles.text}>Email: {company.email}</Text> : null}
      {company.website ? <Text style={styles.text}>Website: {company.website}</Text> : null}
    </View>
  );
}
