# How to Set Up SendGrid SMTP

SendGrid is often more reliable for production apps than Gmail.

## Step 1: Create a SendGrid Account
1.  Go to [SendGrid](https://sendgrid.com/) and sign up (Free tier allows 100 emails/day).
2.  Complete the setup verification.

## Step 2: Create a Sender Identity
1.  Go to **Settings** > **Sender Authentication**.
2.  Create a Single Sender Identity (Verify your email address).
    *   *Note:* You must send emails `FROM` this verified address.

## Step 3: Generate an API Key
1.  Go to **Settings** > **API Keys**.
2.  Click **Create API Key**.
3.  Name it "Render App".
4.  Select "Full Access" (or Restricted -> Mail Send).
5.  **COPY** the API Key (starts with `SG...`). You won't see it again!

## Step 4: Configure Environment Variables
Update your `.env` (local) and **Render Environment** with these values:

| Key | Value |
| :--- | :--- |
| `SMTP_HOST` | `smtp.sendgrid.net` |
| `SMTP_PORT` | `587` |
| `SMTP_SECURE` | `false` |
| `SMTP_USER` | `apikey` (Literally the string "apikey") |
| `SMTP_PASS` | `SG.xxxxx...` (Your API Key from Step 3) |
| `EMAIL_FROM` | `your_verified_sender@example.com` |

> **Important:** The `EMAIL_FROM` must match the email you verified in Step 2.
