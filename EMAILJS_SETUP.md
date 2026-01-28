# EmailJS Setup Guide

To receive emails from your contact form, you need to set up EmailJS. Follow these steps:

## Quick Answer: Which Email to Use?

**Two different emails:**
1. **EmailJS Account Email** - Any email (just for logging into EmailJS dashboard)
2. **Connected Email Service** - **novexcash@gmail.com** (where contact form messages will be sent)

**When you click "Connect" in Step 2, use the email where you want to RECEIVE messages (novexcash@gmail.com).**

## Step 1: Create EmailJS Account

1. Go to https://www.emailjs.com/
2. Sign up for a free account (free tier allows 200 emails/month)
   - **Note:** This email is just for logging into EmailJS. It can be any email address.
   - You'll use this to manage your EmailJS account.

## Step 2: Create an Email Service

1. In EmailJS dashboard, go to **Email Services**
2. Click **Add New Service**
3. Choose your email provider (Gmail recommended)
4. **IMPORTANT:** When you click "Connect", you'll connect the email address where you want to **RECEIVE** contact form submissions
   - This should be **novexcash@gmail.com** (or whatever email you want to receive messages)
   - This email can be **different** from your EmailJS account email
   - For example:
     - EmailJS account: yourpersonal@gmail.com (just for login)
     - Connected email: novexcash@gmail.com (where messages will be sent)
5. Follow the setup instructions to connect your email
6. **Copy your Service ID** (you'll need this)

## Step 3: Create an Email Template

1. Go to **Email Templates** in EmailJS dashboard
2. Click **Create New Template**
3. Use this template structure:

**Template Name:** Contact Form

**Subject:** New Contact Form Message from {{from_name}}

**Content:**
```
From: {{from_name}}
Email: {{from_email}}
Subject: {{subject}}

Message:
{{message}}
```

4. **Copy your Template ID** (you'll need this)

## Step 4: Get Your Public Key

1. Go to **Account** → **General** in EmailJS dashboard
2. Find your **Public Key** and copy it

## Step 5: Create Environment File

1. Create a file named `.env` in the root of your project (same folder as `package.json`)
2. Copy the contents from `.env.example` file
3. Replace the placeholder values with your actual EmailJS credentials:

```env
REACT_APP_EMAILJS_SERVICE_ID=your_actual_service_id
REACT_APP_EMAILJS_TEMPLATE_ID=your_actual_template_id
REACT_APP_EMAILJS_PUBLIC_KEY=your_actual_public_key
```

**Important:** Never commit your `.env` file to git (it's already in `.gitignore`)

## Step 6: Install Dependencies

Run this command in your terminal:
```bash
npm install
```

## Step 7: Restart Your Development Server

After creating the `.env` file, restart your React app:
```bash
# Stop the current server (Ctrl+C)
# Then start it again
npm start
```

## Step 8: Test

1. Start your app: `npm start`
2. Fill out the contact form
3. Submit it
4. Check your email inbox!

## Important Notes

- The form field names in Contact.js must match the template variables:
  - `name` → `{{from_name}}`
  - `email` → `{{from_email}}`
  - `subject` → `{{subject}}`
  - `message` → `{{message}}`

- Free tier: 200 emails/month
- Paid plans available for more emails

## Troubleshooting

If emails aren't sending:
1. Check browser console for errors
2. Verify all IDs are correct in Contact.js
3. Make sure your email service is connected in EmailJS
4. Check EmailJS dashboard for delivery status
> 