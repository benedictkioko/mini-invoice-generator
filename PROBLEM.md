# Mini Invoice Generator

Build a simple invoice generator application.

## Requirements

Create invoices with line items.

Each line item has:
- Description
- Quantity
- Price

Additional features:
- Auto-calculate totals
- Mark invoice as paid/unpaid

## Bonus Features

- Tax support
- PDF generation (optional)

## What This Tests

- Nested data structures
- Calculations
- Status changes

## Requirements

- Backend API
- Frontend UI
- No database required (in-memory is fine)

## Non-requirements

- Authentication
- Styling
- Persistence
- Tests


## API MODEL

```
let invoices = [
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
];
```
GET / invoices
POST / invoices
POST / invoice/:id/items
POST / invoice/:id/status

