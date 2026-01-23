---
title: Setting Up Bank Reconciliation
nextjs:
  metadata:
    title: Setting Up Bank Reconciliation
    description: Configure automated bank reconciliation with CAMT files
---

Set up automated bank reconciliation to automatically match payments with invoices, saving you hours of manual work.

---

## Overview

Bank reconciliation matches payments received in your bank account with the invoices you've sent. PayMatch automates this process using CAMT files from your bank.

---

## Prerequisites

Before setting up reconciliation:
- You have invoices in PayMatch
- Your bank supports CAMT file export
- You know how to export CAMT files from your bank

---

## Step 1: Understand CAMT files

CAMT (Cash Management) files are standard format files that contain:
- Transaction dates and amounts
- Payment references
- Payer information
- Account balances

Most Swiss banks can export CAMT files (usually CAMT.053 or CAMT.054 format).

---

## Step 2: Export CAMT file from your bank

The process varies by bank, but generally:

1. Log in to your bank's online banking
2. Navigate to account statements or transactions
3. Select the date range you want to reconcile
4. Look for "Export" or "Download" option
5. Choose CAMT format (CAMT.053 or CAMT.054)
6. Download the file to your computer

**Common bank instructions:**
- **UBS**: Statements → Export → CAMT format
- **Credit Suisse**: Transactions → Export → CAMT
- **Raiffeisen**: Account → Export → CAMT file
- **ZKB**: Statements → Download → CAMT

If you're unsure, contact your bank for instructions on exporting CAMT files.

---

## Step 3: Upload CAMT file to PayMatch

1. Log in to PayMatch
2. Go to **Bank Reconciliation**
3. Click **Upload CAMT File**
4. Select the CAMT file from your computer
5. Click **Upload**

PayMatch processes the file and extracts all transaction information.

---

## Step 4: Review automatic matches

PayMatch automatically matches payments to invoices using:
- Payment references (invoice numbers)
- Amount matching
- Date matching
- Client name matching

**Review the results:**
- **Green checkmarks**: Successfully matched payments
- **Yellow warnings**: Unmatched payments requiring review
- **Multiple matches**: When one payment matches multiple invoices

---

## Step 5: Handle unmatched payments

For payments that don't match automatically:

1. Click on the unmatched payment
2. Review payment details:
   - Amount
   - Payment reference
   - Payer name
   - Date
3. Search for the corresponding invoice
4. Manually link the payment to the invoice
5. Add notes if needed (e.g., "Partial payment")

---

## Step 6: Confirm matches

Review all matches before confirming:

1. Check each matched payment
2. Verify amounts are correct
3. Ensure invoices are correctly linked
4. Click **Confirm All Matches**

Once confirmed, invoices are marked as paid automatically.

---

## Setting up scheduled reconciliation

For regular reconciliation:

1. Go to **Settings** → **Bank Reconciliation**
2. Enable **Scheduled Reconciliation**
3. Set frequency:
   - Daily
   - Weekly
   - Monthly
4. Configure automatic matching rules
5. Save settings

PayMatch will remind you to upload CAMT files on your schedule.

---

## Best practices

- **Reconcile regularly**: Weekly or monthly keeps records current
- **Use consistent invoice numbering**: Makes matching easier
- **Review unmatched payments promptly**: Identify issues early
- **Keep CAMT files**: Store files for records
- **Document exceptions**: Add notes for unusual payments

---

## Troubleshooting

### Payment not matching

If a payment doesn't match:
- Check payment reference matches invoice number
- Verify amount matches invoice total
- Ensure client name matches your records
- Manually link if needed

### Missing transactions

If expected payments aren't in the file:
- Verify date range includes payment date
- Check with your bank if transaction is processed
- Ensure CAMT export is complete

### Multiple matches

If one payment matches multiple invoices:
- Review if it's a combined payment
- Split payment across invoices if needed
- Contact client if unclear

---

## Next steps

- Learn about [QR-Bill Invoices](/docs/features/qr-bill-invoices) to ensure proper payment references
- Explore [Reports & Analytics](/docs/features/reports-analytics) for reconciliation insights
- Set up [Payment Reminders](/docs/features/qr-bill-invoices) for overdue invoices

---

## Need help?

If you have questions:
- Check our [FAQ](/docs/faq) for common questions
- [Contact support](/docs/support/contact) for assistance
