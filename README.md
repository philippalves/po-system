# PO System

Premium corporate Invoice and Purchase Order generator built with React + TypeScript + Vite + @react-pdf/renderer.

## Features

- Invoice and Purchase Order in a single app
- Live data form editor
- Browser preview via PDF viewer
- PDF download button
- Shared document shell and visual theme
- Mock sample data for CARGOWARD invoice and PO
- Strict invoice/PO line item schema with automatic totals

## Structure

- `src/app` - main app entry
- `src/components` - UI components (`DocumentTabs`, `DocumentEditor`, `DocumentPreview`)
- `src/mock` - sample data for invoice and purchase order
- `src/pdf/components` - shared PDF building blocks (`BaseDocumentShell`, `CompanyBlock`, `DocumentHeader`, `LineItemsTable`, `TotalsBlock`)
- `src/pdf/templates` - document-specific templates (`InvoiceTemplate`, `PurchaseOrderTemplate`)
- `src/theme` - corporate theme tokens
- `src/types` - strong TypeScript models and calculations
- `src/utils` - shared helper functions

## Getting started

### Prerequisites

- Node.js 18+ / npm 10+

### Local setup

```bash
cd /workspaces/po-system
npm install
npm run dev
```

Open `http://localhost:5173` in browser.

### Build / preview

```bash
npm run build
npm run preview
```

### Codespaces

The `.devcontainer` configuration is pre-configured and runs `npm install` on create. Port 5173 is forwarded.

## Usage

1. Switch tabs between Invoice and Purchase Order.
2. Edit metadata and line items in the left editor.
3. View the rendered PDF in the right panel.
4. Click "Download PDF" to export.

## Notes

- Purchase Order follows strict column order: Pos, Qty, Unit, Name, Description & Remark, Price USD, Total USD.
- All totals are computed automatically via shared helper functions.
- Design is built for a premium corporate style (white background, restrained blue accent, clean spacing).

## Extensibility

- Add new document types (Quotation, Credit Note) by reusing `BaseDocumentShell`, `LineItemsTable`, and theme tokens.
- Add persistence layer (local storage, backend API) with a small adapter in `src/utils`.
