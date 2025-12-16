const express = require("express");
const app = express();

// init
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

let invoices = [];

let idCounter = 1;

function calculateTotals(invoice) {
  const subtotal = invoice.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const tax = invoice.taxRate ? invoice.taxRate * subtotal : 0;

  const total = subtotal + tax;

  return {
    subtotal: Number(subtotal.toFixed(2)),
    tax: Number(tax.toFixed(2)),
    total: Number(total.toFixed(2)),
  };
}

// routes
app.get("/invoices", (req, res) => {
  res.json(
    invoices.map((inv) => ({
      ...inv,
      ...calculateTotals(inv),
    }))
  );
});

app.post("/invoices", (req, res) => {
  const { customer, taxRate } = req.body;

  if (!customer) {
    return res.status(400).json({ error: "Invalid customer" });
  }

  const invoice = {
    id: idCounter++,
    customer,
    status: "unpaid",
    taxRate: taxRate || 0,
    items: [],
    createdAt: Date.now(),
  };
  invoices.push(invoice);

  res.json(invoice);
});

app.post("/invoices/:id/items", (req, res) => {
  const invoice = invoices.find((inv) => inv.id === Number(req.params.id));

  const { description, quantity, price } = req.body;

  if (!invoice) {
    return res.status(400).json({
      error: "Invalid ivoice",
    });
  }

  if (!description || quantity <= 0 || price <= 0) {
    return res.status(400).json({ error: "Invalid data" });
  }

  invoice.items.push({ description, quantity, price });
  res.json(invoice);
});

app.post("/invoices/:id/status", (req, res) => {
  const invoice = invoices.find((inv) => inv.id === Number(req.params.id));
  const { status } = req.body;

  if (!invoice || !["paid", "unpaid"].includes(status)) {
    return res.status(400).json({ error: "Invalid data" });
  }

  invoice.status = status;
  res.json(invoice);
});

// start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
