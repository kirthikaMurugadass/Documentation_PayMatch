---
title: Recurring Invoices
nextjs:
  metadata:
    title: Recurring Invoices
    description: Set up invoices that generate automatically on a schedule
---

Create invoices that generate automatically on a recurring schedule. Perfect for subscription services, retainer agreements, and regular clients.

---

## Overview

Recurring invoices automatically generate and send invoices on a schedule you define. Set it up once, and PayMatch handles the rest. Ideal for monthly retainers, subscription services, or any regular billing arrangement.

---

## Creating recurring invoices

### Basic setup

Create a recurring invoice:

1. Go to **Invoices** → **Recurring**
2. Click **Create Recurring Invoice**
3. Fill in invoice details:
   - **Client**: Select the client
   - **Description**: What you're billing for
   - **Amount**: Invoice amount in CHF
   - **Tax rate**: Applicable tax rate
4. Set schedule:
   - **Frequency**: Monthly, weekly, quarterly, annually
   - **Start date**: When to begin
   - **End date**: When to stop (optional)
5. Click **Create**

### Advanced options

Configure additional settings:
- **Payment terms**: Default payment period
- **Auto-send**: Automatically send when generated
- **Email template**: Custom email template
- **Notes**: Internal notes

---

## Recurrence schedules

### Frequency options

Choose how often invoices generate:

**Monthly**
- Same day each month (e.g., 1st of every month)
- Last day of month
- Specific day (e.g., 15th of every month)

**Weekly**
- Same day each week (e.g., every Monday)
- Every 2 weeks
- Custom interval

**Quarterly**
- First day of quarter
- Last day of quarter
- Specific date each quarter

**Annually**
- Same date each year
- Beginning of year
- End of year

**Custom**
- Every X days
- Every X weeks
- Every X months

---

## Managing recurring invoices

### Viewing recurring invoices

See all your recurring invoices:
- **Active**: Currently generating invoices
- **Paused**: Temporarily stopped
- **Completed**: Reached end date
- **Cancelled**: Manually cancelled

### Editing recurring invoices

Update recurring invoice details:
1. Open the recurring invoice
2. Click **Edit**
3. Modify details:
   - Amount
   - Description
   - Schedule
   - Client
4. Save changes

Changes apply to future invoices only, not past invoices.

### Pausing recurring invoices

Temporarily stop a recurring invoice:
1. Open the recurring invoice
2. Click **Pause**
3. Confirm pause

Paused invoices won't generate new invoices until resumed.

### Resuming recurring invoices

Resume a paused recurring invoice:
1. Open the paused invoice
2. Click **Resume**
3. Confirm resume

Invoices will generate according to the schedule.

### Cancelling recurring invoices

Cancel a recurring invoice permanently:
1. Open the recurring invoice
2. Click **Cancel**
3. Confirm cancellation

Cancelled invoices won't generate any more invoices.

---

## Generated invoices

### Viewing generated invoices

See all invoices generated from a recurring invoice:
1. Open the recurring invoice
2. Go to **Generated Invoices** tab
3. View list of all generated invoices
4. Click any invoice to view details

### Invoice details

Each generated invoice:
- Has a unique invoice number
- Includes all recurring invoice details
- Can be edited individually (if needed)
- Tracks payment status separately

---

## Modifying individual invoices

### Editing generated invoices

Edit a specific generated invoice:
1. Open the generated invoice
2. Click **Edit**
3. Make changes:
   - Amount
   - Description
   - Line items
   - Dates
4. Save

Editing a generated invoice doesn't affect the recurring invoice or future invoices.

### Skipping an invoice

Skip a scheduled invoice:
1. Open the recurring invoice
2. Go to **Schedule**
3. Find the next invoice date
4. Click **Skip**

The next invoice will be generated on the following schedule date.

---

## Best practices

- **Set clear schedules**: Use consistent dates (e.g., 1st of month)
- **Review regularly**: Check recurring invoices monthly
- **Update amounts**: Adjust amounts when needed
- **Monitor payments**: Track payment of recurring invoices
- **Communicate changes**: Notify clients of schedule or amount changes

---

## Use cases

### Subscription services

Bill clients monthly for subscription services:
- Software subscriptions
- Membership fees
- Service subscriptions

### Retainer agreements

Monthly retainer payments:
- Consulting retainers
- Legal retainers
- Marketing retainers

### Regular services

Recurring service billing:
- Monthly maintenance
- Weekly services
- Quarterly reviews

---

## Next steps

- Learn about [QR-Bill Invoices](/docs/features/qr-bill-invoices) for compliant invoices
- Set up [Bank Reconciliation](/docs/features/bank-reconciliation) to track payments
- Explore [Client Management](/docs/features/team-collaboration) for client organization
