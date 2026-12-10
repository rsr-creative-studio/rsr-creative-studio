# RSR Creative Studio — Website (Version 1.0)

A fast, responsive, mobile-first static website for **RSR Creative Studio**, built with semantic HTML5, CSS3, and Vanilla JavaScript—ready for free hosting on **GitHub Pages** from the repository root.

---

## 1. Website File Structure

```text
/
├── index.html          # Main semantic HTML5 homepage + Privacy, Terms & Refund modals
├── styles.css          # Mobile-first charcoal-and-gold editorial stylesheet
├── config.js           # Central configuration for contact details, social links, Razorpay & logo
├── script.js           # Safe link hydration, mobile drawer, legal modals & subtle scroll reveal
├── README.md           # Setup, configuration, logo replacement & GitHub Pages guide
└── assets/
    └── brand/
        ├── 01_Primary_Logo_Gold_Transparent.png                 # Master: primary gold transparent logo
        ├── 01_Primary_Logo_Gold_Transparent_cropped.png         # Derivative: trimmed for header/footer display
        ├── 02_Dark_Background_Logo_Gold_on_Charcoal.png         # Master: gold on charcoal promotional surface
        ├── 03_Light_Background_Logo_Charcoal_Gold_on_Cream.png  # Master: charcoal/gold on cream
        ├── 04_Light_Background_Logo_Charcoal_Gold_Transparent.png         # Master: dark transparent logo
        ├── 04_Light_Background_Logo_Charcoal_Gold_Transparent_cropped.png # Derivative: trimmed for light sections
        ├── 05_Square_Monogram_Icon_Gold_on_Charcoal.png         # Master: square profile / Apple touch icon
        ├── 06_Square_Monogram_Icon_Gold_Transparent.png         # Master: transparent monogram
        ├── 06_Square_Monogram_Icon_Gold_Transparent_cropped.png # Derivative: trimmed monogram
        └── 06_Square_Monogram_Icon_Gold_Transparent_favicon.png # Derivative: 512x512 square favicon
```

All six original master logo assets are preserved untouched alongside cropped transparent derivatives so logos display cleanly without excess outer margin or distortion.

---

## 2. Where to Configure Contact Details

Open **`config.js`** and edit the fields inside `window.RSR_CONFIG`:

```js
window.RSR_CONFIG = {
  businessEmail: "thersrstudio@gmail.com",
  whatsappNumber: "919815963771",
  whatsappDisplay: "+91 98159 63771",
  instagramUrl: "",
  youtubeUrl: "",
  liteApplicationFormUrl: "",
  proCampaignEnquiryFormUrl: "",
  razorpayPaymentLink: "",
  brandLogoPath: "assets/brand/01_Primary_Logo_Gold_Transparent_cropped.png",
  proEnquiryMessage: "...",
  generalEnquiryMessage: "..."
};
```

- **Email & WhatsApp**: Already configured with your confirmed studio email and WhatsApp number.
- **Instagram & YouTube**: Currently left blank (`""`). While blank, their contact cards are hidden automatically. Paste full `https://` URLs whenever your dedicated RSR Creative Studio accounts are ready, and they will appear automatically.
- **Policies Included**: `index.html` includes clean soft-launch modals for **Privacy Policy**, **Terms and Conditions**, and **Refund & Cancellation Policy** using your confirmed Mumbai sole-proprietorship details (without publishing a private residential address). Before activating live Razorpay checkout, review any additional disclosures required by Razorpay or your legal/tax advisor (such as a documented business correspondence address and tax/GST status).

---

## 3. Where to Insert Your Google Forms Application URLs

Both the **Apply for Lite Package** button (`#lite-apply-btn`) and the **Discuss Your Pro Campaign** button (`#pro-apply-btn`) are driven from **`config.js`**:

1. Create two separate Google Forms:
   - **RSR Lite Application Form** (business details, contact info, clear notice that submission is an enquiry/application, not a confirmed order or payment).
   - **Pro Campaign Enquiry Form** (business details, campaign objectives, target audience, preferred deliverables, timeline, approximate budget, and open-ended requirements).
2. Open **`config.js`** and paste your official `https://` Google Form URLs into:
   ```js
   liteApplicationFormUrl: "https://docs.google.com/forms/d/e/YOUR_LITE_FORM_ID/viewform",
   proCampaignEnquiryFormUrl: "https://docs.google.com/forms/d/e/YOUR_PRO_FORM_ID/viewform",
   ```
3. Save the file. Each button will automatically enable and open the corresponding Google Form in a new tab on desktop and mobile.
4. While either field is empty (`""`), its button remains safely disabled and directs visitors to WhatsApp or email.
5. **Connect to Google Sheets & Email Notifications**:
   - Open each Google Form → click the **Responses** tab → click **Link to Sheets** to connect it to your lead-management spreadsheet.
   - In the same **Responses** tab, click the three-dot menu (`⋮`) → select **Get email notifications for new responses**.
6. **Payment Status**: `razorpayPaymentLink` remains blank (`""`) and inactive. Payment instructions are shared directly after scope and terms are mutually agreed. No payment card or UPI details are collected on this website.

---

## 4. How to Publish Free Through GitHub Pages

1. Sign in to https://github.com and create a new **Public** repository (e.g. `rsr-creative-studio` or `<your-username>.github.io`).
2. Unzip `RSR_Creative_Studio_Final_Website_V1.zip` on your computer.
3. Upload the contents (`index.html`, `styles.css`, `config.js`, `script.js`, `README.md`, and the `assets/` folder) directly into the **root** of the repository and commit your changes.
4. Open **Settings → Pages** in your GitHub repository.
5. Under **Build and deployment → Source**, choose **Deploy from a branch**, select **`main`** and **`/ (root)`**, and click **Save**.
6. Wait 1–2 minutes and refresh **Settings → Pages** to get your live, free HTTPS URL.

---

## 5. How to Replace the Logo Assets in Future

- To swap the website header and footer logo, place your new transparent PNG or SVG inside `assets/brand/` and update `brandLogoPath` in **`config.js`**.
- To update the browser tab favicon or mobile touch icon, replace the files referenced in the `<link rel="icon">` and `<link rel="apple-touch-icon">` tags inside `<head>` of **`index.html`**.
- If you ever clear `brandLogoPath` to `""`, the website falls back automatically to the typographic `RSR Creative Studio` wordmark.
