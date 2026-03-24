import React from 'react';

interface DocumentTabsProps {
  selected: 'invoice' | 'purchase-order';
  onChange: (value: 'invoice' | 'purchase-order') => void;
}

const tabStyle: React.CSSProperties = {
  flex: 1,
  padding: '10px 18px',
  fontWeight: 600,
  cursor: 'pointer',
  textAlign: 'center',
  border: '1px solid #dbe2ee',
  color: '#0f172a',
  backgroundColor: '#fff'
};

const selectedStyle: React.CSSProperties = {
  ...tabStyle,
  backgroundColor: '#e9efff',
  borderBottom: '2px solid #1f4f8b',
  color: '#1f4f8b'
};

export function DocumentTabs({ selected, onChange }: DocumentTabsProps) {
  return (
    <div style={{ display: 'flex', marginBottom: 16, borderRadius: 8, overflow: 'hidden' }}>
      <button
        type="button"
        style={selected === 'invoice' ? selectedStyle : tabStyle}
        onClick={() => onChange('invoice')}
      >
        Invoice
      </button>
      <button
        type="button"
        style={selected === 'purchase-order' ? selectedStyle : tabStyle}
        onClick={() => onChange('purchase-order')}
      >
        Purchase Order
      </button>
    </div>
  );
}
