# Email Configuration for Render

Your email sending logic works perfectly in the local environment. The issue is likely that Render is missing the required Environment Variables.

## Action Required

1.  Go to your [Render Dashboard](https://dashboard.render.com/).
2.  Select your Backend service.
3.  Go to the **Environment** tab.
4.  Add the following variables (values should match your local `.env` which we verified works):

| Key | Value | Note |
| :--- | :--- | :--- |
| `SMTP_HOST` | `smtp.gmail.com` | |
| `SMTP_PORT` | `587` | Use `465` if 587 fails (and set SECURE to true) |
| `SMTP_SECURE` | `false` | Set to `true` if using port 465 |
| `SMTP_USER` | `munjalparth123@gmail.com` | |
| `SMTP_PASS` | *(Your App Password)* | Copy this from your local `.env` file |
| `EMAIL_FROM` | `munjalparth123@gmail.com` | Optional, defaults to SMTP_USER |

## Troubleshooting
- If you still face issues, check the **Logs** tab in Render.
- Look for "✅ SMTP Connection Verified!" or "❌ SMTP Connection Failed: ...".
- If you see a timeout, try switching to Port 465 and Secure `true`.
