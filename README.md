# Mini Invoice Generator

A simple web-based invoice generator application that allows you to create invoices with line items, calculate totals with tax, and manage invoice payment status.

## Features

- **Create Invoices** - Generate new invoices with customer name and tax rate
- **Add Line Items** - Add multiple items with description, quantity, and price
- **Auto-calculate Totals** - Automatically calculates subtotal, tax, and total
- **Status Management** - Mark invoices as paid or unpaid
- **Invoice List** - View all invoices with quick summary
- **Detailed View** - Click to view full invoice details with itemized breakdown

## Tech Stack

- **Backend**: Node.js with Express
- **Frontend**: Vanilla JavaScript (HTML/CSS)
- **Storage**: In-memory (no database)

## Installation

1. Install dependencies:

```bash
npm install
```

2. Start the server:

```bash
npm start
```

3. Open your browser and navigate to:

```
http://localhost:3000
```

## API Endpoints

### GET /invoices

Get all invoices

### POST /invoices

Create a new invoice

```json
{
  "customer": "Acme Corp",
  "taxRate": 0.16
}
```

### POST /invoices/:id/items

Add a line item to an invoice

```json
{
  "description": "Design",
  "quantity": 2,
  "price": 50
}
```

### POST /invoices/:id/status

Update invoice status

```json
{
  "status": "paid"
}
```

## Data Model

```javascript
{
  id: 1,
  customer: "Acme Corp",
  status: "unpaid",
  taxRate: 0.16,
  items: [
    { description: "Design", quantity: 2, price: 50 }
  ],
  createdAt: 1730000000000
}
```

## Usage

1. **Create an Invoice**:

   - Enter customer name
   - Set tax rate (default 16%)
   - Click "Create Invoice"

2. **Add Items**:

   - Enter item description
   - Set quantity and price
   - Click "Add Item"
   - Repeat for multiple items

3. **Manage Status**:

   - Click "Mark as Paid/Unpaid" to toggle payment status

4. **View Invoices**:
   - All invoices are listed at the bottom
   - Click "View" to see full details

## Port

The server runs on port **3000** by default.
