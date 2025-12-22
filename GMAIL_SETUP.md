# How to Set Up Gmail SMTP (App Password)

Since you are using Gmail, you **cannot** use your regular login password. You must generate an **App Password**.

## Step 1: Enable 2-Step Verification (If not already enabled)
1. Go to your [Google Account Security Page](https://myaccount.google.com/security).
2. Scroll to "How you sign in to Google".
3. Turn on **2-Step Verification**.

## Step 2: Generate an App Password
1. Go to [App Passwords](https://myaccount.google.com/apppasswords) (or search "App Passwords" in the search bar of your Google Account).
2. **App name**: Enter "FindaRoomie Render" (or anything relevant).
3. Click **Create**.
4. **COPY** the 16-character code (spaces don't matter).
   *   *Example*: `abcd efgh ijkl mnop`

## Step 3: Configure Render Environment Variables
Go to your [Render Dashboard](https://dashboard.render.com/) > Your Service > **Environment** and set these exact values:

| Key | Value |
| :--- | :--- |
| `SMTP_HOST` | `smtp.gmail.com` |
| `SMTP_PORT` | `465` |
| `SMTP_SECURE` | `true` |
| `SMTP_USER` | `your_email@gmail.com` |
| `SMTP_PASS` | `abcd efgh ijkl mnop` (Paste the App Password here) |
| `EMAIL_FROM` | `your_email@gmail.com` |

> **Note:** We recommend using Port **465** with `SMTP_SECURE=true` for better reliability on cloud servers like Render.
