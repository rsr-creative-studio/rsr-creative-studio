/**
 * RSR Creative Studio — Site Configuration (Version 1.0)
 * =======================================================
 * Edit ONLY the values inside RSR_CONFIG below when you are ready to go live.
 *
 * SAFETY RULES:
 * - Leave any unready field as an empty string "" or its [INSERT ...] placeholder.
 * - Never invent a payment URL or contact detail.
 * - Any missing or placeholder value is automatically disabled or handled gracefully
 *   by script.js so visitors never hit a broken link or fake payment page.
 */

window.RSR_CONFIG = {
  // 1. Business Email (example: "hello@rsrcreativestudio.com")
  businessEmail: "thersrstudio@gmail.com",

  // 2. WhatsApp Number with country code, digits only — no "+" or spaces
  //    Example for India: "919876543210"
  whatsappNumber: "919815963771",

  //    Optional display format for WhatsApp number (example: "+91 98765 43210")
  //    If left empty while whatsappNumber is set, the site formats it automatically.
  whatsappDisplay: "+91 98159 63771",

  // 3. Social Media URLs (include full https:// URL)
  //    Example: "https://instagram.com/yourhandle"
  instagramUrl: "",
  //    Example: "https://youtube.com/@yourchannel"
  youtubeUrl: "",

  // 4. Google Forms Application & Enquiry URLs (include full https:// URL)
  //    Leave empty ("") until your official Google Forms are ready.
  //    While empty, the corresponding button stays safely disabled and shows a clear notice.
  //    Example: "https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform"
  liteApplicationFormUrl: "https://forms.gle/NvLtw2SfBDTrWcH5A",
  proCampaignEnquiryFormUrl: "https://forms.gle/eUiwMYC9Jpc1gE168",

  // 5. Razorpay Hosted Payment Link (INACTIVE — kept blank until online checkout is enabled)
  //    Online checkout is not yet active. Do not insert a dummy URL.
  //    Payment instructions are shared directly after scope and terms are mutually agreed.
  razorpayPaymentLink: "",

  // 6. Optional Brand Logo Image Path or URL
  //    Example: "assets/logo.png" or "assets/logo.svg"
  //    If left empty, the site displays the clean typographic RSR Creative Studio wordmark.
  brandLogoPath: "assets/brand/01_Primary_Logo_Gold_Transparent_cropped.png",

  // 7. Pre-filled WhatsApp Enquiry Messages
  proEnquiryMessage:
    "Hello RSR Creative Studio, I would like to discuss a customised Pro campaign for my business.",
  generalEnquiryMessage:
    "Hello RSR Creative Studio, I would like to enquire about your creative marketing services."
};
