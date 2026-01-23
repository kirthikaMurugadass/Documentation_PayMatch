---
title: Bank Reconciliation
nextjs:
  metadata:
    title: Bank Reconciliation
    description: Automatically match bank payments with invoices using CAMT files
---

Automate your bank reconciliation by uploading CAMT files from your bank. PayMatch automatically matches incoming payments with outstanding invoices, saving you hours of manual work.

---

## What is bank reconciliation?

Bank reconciliation is the process of matching payments received in your bank account with the invoices you've sent to clients. This ensures you know which invoices have been paid and which are still outstanding.

Traditionally, this is done manually by comparing bank statements with invoice records. PayMatch automates this process using CAMT files.

---

## CAMT files

CAMT (Cash Management) is a standard file format used by Swiss banks to provide account statements and transaction data. Most Swiss banks can export CAMT files from their online banking systems.

CAMT files contain:
- Transaction dates and amounts
- Payment references
- Payer information
- Account balances
- Transaction types

---

## How it works

### Step 1: Export CAMT file from your bank

1. Log in to your bank's online banking system
2. Navigate to account statements or transactions
3. Select the date range you want to reconcile
4. Export as CAMT.053 or CAMT.054 format
5. Download the file to your computer

Most Swiss banks support CAMT export. Check with your bank if you're unsure how to export CAMT files.

### Step 2: Upload to PayMatch

1. Go to **Bank Reconciliation** in PayMatch
2. Click **Upload CAMT File**
3. Select the CAMT file from your computer
4. Click **Upload**

PayMatch processes the file and extracts all transaction information.

### Step 3: Automatic matching

PayMatch automatically matches payments to invoices using:

- **Payment reference**: Matches invoice numbers in payment references
- **Amount matching**: Matches payment amounts to invoice totals
- **Date matching**: Considers payment dates relative to invoice due dates
- **Client information**: Matches payer names to client records

Matched payments are automatically marked as paid in your invoice records.

### Step 4: Review and confirm

Review the automatic matches:

- **Matched payments**: Automatically linked to invoices (green checkmark)
- **Unmatched payments**: Require manual review (yellow warning)
- **Multiple matches**: When one payment matches multiple invoices
- **Partial matches**: When payment amount doesn't exactly match

Confirm matches or manually link payments to invoices as needed.

---

## Matching rules

PayMatch uses intelligent matching rules:

### Exact match

Payment reference contains the invoice number and amount matches exactly.

### Amount match

Payment amount matches invoice total, even if reference is different.

### Date range match

Payment date is within a reasonable range of the invoice due date (configurable).

### Client name match

Payer name matches client name in your records.

---

## Manual reconciliation

For payments that don't match automatically:

1. View the unmatched payment
2. Search for the corresponding invoice
3. Manually link the payment to the invoice
4. Add notes if needed (e.g., "Partial payment")

You can also:
- Split payments across multiple invoices
- Apply payments to specific line items
- Handle partial payments
- Record bank fees or charges

---

## Reconciliation reports

View reconciliation status and reports:

### Reconciliation summary

- Total payments processed
- Matched vs. unmatched payments
- Outstanding invoices
- Reconciliation date range

### Payment history

- All payments received
- Matching status
- Invoice links
- Payment dates and amounts

### Outstanding invoices

- Invoices not yet paid
- Overdue invoices
- Expected payment dates

---

## Scheduled reconciliation

Set up automatic reconciliation:

1. Configure your bank connection (if supported)
2. Set reconciliation frequency (daily, weekly, monthly)
3. Enable automatic matching
4. Receive notifications when reconciliation completes

This keeps your records up to date without manual intervention.

---

## Best practices

- **Reconcile regularly**: Weekly or monthly reconciliation keeps records current
- **Review unmatched payments**: Check unmatched payments promptly to identify issues
- **Keep payment references consistent**: Use invoice numbers in payment references
- **Handle partial payments**: Record partial payments accurately
- **Document exceptions**: Add notes for unusual payments or discrepancies

---

## Troubleshooting

### Payment not matching

If a payment doesn't match automatically:
- Check the payment reference matches your invoice number
- Verify the amount matches the invoice total
- Ensure the client name matches your records
- Manually link if needed

### Multiple matches

If one payment matches multiple invoices:
- Review the payment amount
- Check if it's a combined payment
- Split the payment across invoices if needed

### Missing transactions

If expected payments aren't in the CAMT file:
- Verify the date range includes the payment date
- Check with your bank if the transaction is processed
- Ensure the CAMT file export is complete

---

## Security

CAMT files contain sensitive financial information. PayMatch:
- Encrypts files during upload
- Stores data securely
- Processes files in a secure environment
- Deletes files after processing (optional)

---

## Next steps

- Learn about [QR-Bill Invoices](/docs/features/qr-bill-invoices) to ensure proper payment references
- Set up [Recurring Invoices](/docs/features/recurring-invoices) for regular clients
- Explore [Reports & Analytics](/docs/features/reports-analytics) to view reconciliation insights
