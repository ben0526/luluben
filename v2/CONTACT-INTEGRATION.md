# Contact integration 0.1 — private preview only

Install over About & Contact 0.1. Replace only pages/contact.html; add js/contact-bridge.js, tools/Set-ContactPreview.ps1 and this document. Existing info.js, info.css, Apps Script projects, spreadsheet and Admin stay unchanged.

1. Confirm contact and admin deployments are private; CONTACT_ENABLED and NOTIFY_ENABLED remain false.
2. Verify v2/.gitignore ignores /local-preview/ and the config has never been tracked. Run tools/Set-ContactPreview.ps1 from PowerShell, or manually create local-preview/contact.json with {"testUrl":"https://script.google.com/macros/s/EXAMPLE/dev"} (replace EXAMPLE with the private CONTACT deployment ID, never Admin). Do not commit the config. The script refuses an existing config.
3. Open http://localhost:5500/v2/pages/contact.html?preview=local. Click the private form link: a separate tab should show the closed contact message. No draft contents are forwarded. The public host or ordinary local mode never requests this config. Missing/invalid config fails closed.
4. Only if needed for regression testing, while all deployments are private, enable CONTACT_ENABLED temporarily, submit synthetic data in /dev, check Inbox, then turn it off. Keep NOTIFY_ENABLED false unless expressly testing mail again.

The public Contact integration is deliberately not enabled. Do not use the private Admin URL as the contact link. Local preview is not access control; keep unapproved materials outside published Git history. No deployment changes are made by this package. Actual Google access and local file installation require user verification.
