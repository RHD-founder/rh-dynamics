/**
 * RH Dynamics Apps & Software Catalogue
 * -----------------------------------------------------------------------------
 * Single source of truth for app.rhdynamics.in and the corporate website's
 * Apps links.
 *
 * HOW TO ADD A NEW MOBILE OR WEB APP:
 * Append one object to `APPS_CATALOG` below with a unique `slug`.
 * Next.js will automatically statically generate all 5 pages for it at build:
 *   - https://app.rhdynamics.in/<slug>                 (Overview & Store Hub)
 *   - https://app.rhdynamics.in/<slug>/privacy-policy  (Store Privacy Policy)
 *   - https://app.rhdynamics.in/<slug>/terms           (Terms & Conditions)
 *   - https://app.rhdynamics.in/<slug>/data-usage      (Data Safety & Deletion)
 *   - https://app.rhdynamics.in/<slug>/support         (Support & FAQs)
 * It will also appear in the filterable directory, Navbar/Footer, and sitemap.xml.
 */

export type AppType = "mobile" | "web";
export type AppPlatform = "Android" | "iOS" | "Web" | "Windows" | "macOS";
export type AppStatus = "Live" | "Coming Soon" | "Beta";
export type AppCategory =
  | "Utilities & Productivity"
  | "Lifestyle & Habits"
  | "Healthcare & Clinical";

export interface AppFeature {
  title: string;
  description: string;
}

export interface AppPermission {
  name: string;
  purpose: string;
  required: boolean;
}

export interface AppPolicySection {
  id: string;
  title: string;
  summary?: string;
  paragraphs: string[];
  bullets?: string[];
  links?: { label: string; href: string }[];
}

export interface AppSupportFaq {
  question: string;
  answer: string;
}

export interface AppPricingComparison {
  freeLabel: string;
  proLabel: string;
  footnote?: string;
  rows: { feature: string; free: string; pro: string }[];
}

export interface AppCatalogItem {
  slug: string;
  name: string;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  type: AppType;
  category: AppCategory;
  platforms: AppPlatform[];
  status: AppStatus;
  version: string;
  effectiveDate: string;
  iconKey: "file-text" | "heart-pulse" | "activity" | "list-ordered";
  iconImage?: string;
  accentGradient: string;
  privacyBadge: string;
  features: AppFeature[];
  techStack: string[];
  permissions: AppPermission[];
  storeLinks: {
    playStore?: string;
    appStore?: string;
    webApp?: string;
    marketingPage?: string;
  };
  pricingComparison?: AppPricingComparison;
  dataSafety: {
    collectsData: string;
    sharesData: string;
    encryptedInTransit: string;
    dataDeletion: string;
    childrenPolicy: string;
  };
  privacySections: AppPolicySection[];
  termsSections: AppPolicySection[];
  dataUsageSections: AppPolicySection[];
  supportFaqs: AppSupportFaq[];
  supportEmail: string;
  packageId?: string;
}

export const APPS_SUBDOMAIN_URL = "https://app.rhdynamics.in";
export const MAIN_SITE_URL = "https://rhdynamics.in";
export const IS_APPS_SUBDOMAIN_LIVE =
  process.env.NEXT_PUBLIC_APPS_SUBDOMAIN_LIVE === "true";
export const APPS_PUBLIC_BASE_URL = IS_APPS_SUBDOMAIN_LIVE
  ? APPS_SUBDOMAIN_URL
  : `${MAIN_SITE_URL}/apps`;
export const APPS_ADS_TXT_URL = IS_APPS_SUBDOMAIN_LIVE
  ? `${APPS_SUBDOMAIN_URL}/app-ads.txt`
  : `${MAIN_SITE_URL}/app-ads.txt`;

export const APPS_CATALOG: AppCatalogItem[] = [
  {
    slug: "pdf-manager-pro",
    name: "RH PDF Manager Pro",
    tagline: "Fast, private, 100% on-device PDF merging, splitting, and organization.",
    shortDescription:
      "Local-first mobile PDF utility for merging, splitting, and reordering documents directly on your smartphone without uploading files to any cloud.",
    fullDescription:
      "RH PDF Manager Pro is a lightweight, local-first document utility engineered by RHD Software Solutions LLP. Built for speed and strict document confidentiality, every merge, split, and page reordering operation runs directly on your device's processor—ensuring contracts, invoices, medical records, and IDs never leave your phone.",
    type: "mobile",
    category: "Utilities & Productivity",
    platforms: ["Android"],
    status: "Live",
    version: "v1.2 Mobile",
    effectiveDate: "November 2025",
    iconKey: "file-text",
    accentGradient: "from-indigo-500/20 via-violet-500/10 to-transparent",
    privacyBadge: "100% On-Device • Zero Data Collection",
    features: [
      {
        title: "Merge & Combine PDFs",
        description:
          "Select multiple PDF files from local device storage and combine them cleanly into a single document.",
      },
      {
        title: "Split & Reorder Pages",
        description:
          "Extract specific page ranges or rearrange document pages quickly before exporting.",
      },
      {
        title: "Offline & Local-First Processing",
        description:
          "Operates without remote API calls so sensitive business or personal files stay strictly on your device.",
      },
      {
        title: "Zero Ads & Zero Trackers",
        description:
          "No third-party ad networks, no behavioral analytics SDKs, and no account registration required.",
      },
    ],
    techStack: ["React Native", "Expo SDK", "pdf-lib"],
    permissions: [
      {
        name: "Read / Write Device Storage",
        purpose:
          "Required solely to let you pick PDF files from internal storage and save merged or split output back to your device.",
        required: true,
      },
      {
        name: "Internet Access (Framework Default)",
        purpose:
          "Standard permission bundled by the underlying Expo container. The production app does not transmit any document or user data over the internet.",
        required: false,
      },
    ],
    storeLinks: {
      marketingPage: "/mobile-app-development-guwahati",
    },
    dataSafety: {
      collectsData: "No",
      sharesData: "No",
      encryptedInTransit: "N/A (No data transmitted)",
      dataDeletion: "N/A (Zero data stored remotely)",
      childrenPolicy:
        "RH PDF Manager Pro does not address anyone under the age of 13 and collects zero personal data from any user regardless of age.",
    },
    privacySections: [
      {
        id: "local-first",
        title: "Local-First Architecture (Zero Data Collection)",
        summary: "100% On-Device Processing: Your files never leave your physical smartphone.",
        paragraphs: [
          'RH PDF Manager Pro (also listed as PDF Manager Pro) is engineered with a strict "Local-First" security architecture:',
        ],
        bullets: [
          "All PDF manipulation (merging, reordering, splitting) is performed locally on your device's processor.",
          "We do not upload your PDF documents to any external cloud server or remote API.",
          "We do not collect, log, or transmit personal identification information (PII) such as name, email, or device IDs.",
          "We do not use tracking SDKs or behavioral analytics tools inside the app.",
        ],
      },
      {
        id: "device-permissions",
        title: "Device Permissions & Internal Storage",
        paragraphs: [
          "To operate locally, the app requests only minimal sandboxed Android permissions:",
        ],
        bullets: [
          "Read/Write Storage Permission: Required solely to allow you to select PDF files from your storage and save the processed output back to your device.",
          "Internet Access: Standard framework permission bundled by the underlying Expo container. The production app does not transmit any document data over the internet.",
        ],
      },
      {
        id: "play-safety",
        title: "Google Play Data Safety Declarations",
        paragraphs: [
          "In alignment with Google Play Data Safety requirements, RH PDF Manager Pro collects no user data, shares no data with third parties, and maintains zero remote storage.",
        ],
        bullets: [
          "Data Collected: None",
          "Data Shared: None",
          "Data Encrypted in Transit: N/A (No data transmitted)",
          "Data Deletion Mechanism: N/A (Zero data stored remotely; uninstalling or deleting local files removes all app artifacts)",
        ],
      },
      {
        id: "libraries",
        title: "Third-Party Runtime Libraries",
        paragraphs: [
          "The app utilizes vetted open-source libraries that execute purely within the device sandbox:",
        ],
        bullets: [
          "React Native: Core mobile UI framework.",
          "Expo SDK: Device filesystem abstractions.",
          "pdf-lib: Client-side binary PDF document manipulation.",
        ],
      },
      {
        id: "children-privacy",
        title: "Children's Privacy Protection",
        paragraphs: [
          "RH PDF Manager Pro does not address anyone under the age of 13 and collects zero personal data from any user regardless of age.",
        ],
      },
      {
        id: "app-security",
        title: "Local File Security & Sandboxing",
        paragraphs: [
          "Your documents remain strictly confined to your phone internal storage and are protected by Android standard application sandboxing.",
        ],
      },
      {
        id: "contact-app",
        title: "Developer Contact & Inquiries",
        paragraphs: [
          "For technical or privacy inquiries regarding RH PDF Manager Pro, contact RHD Software Solutions LLP at support@rhdynamics.in or founder@rhdynamics.in.",
        ],
      },
    ],
    termsSections: [
      {
        id: "license-grant",
        title: "License & Permitted Use",
        paragraphs: [
          "RHD Software Solutions LLP grants you a personal, non-exclusive, non-transferable, revocable license to download and use RH PDF Manager Pro on compatible Android devices for lawful personal or business document management.",
        ],
      },
      {
        id: "user-content",
        title: "Document Ownership & Local Responsibility",
        paragraphs: [
          "You retain 100% ownership and responsibility for every PDF document processed using RH PDF Manager Pro. Because all processing occurs strictly on your device without cloud backup, you are responsible for maintaining backups of critical documents.",
        ],
      },
      {
        id: "acceptable-use",
        title: "Restrictions & Intellectual Property",
        paragraphs: [
          "You agree not to reverse engineer, decompile, redistribute, or repackage the compiled application binary, branding, or proprietary UI components owned by RHD Software Solutions LLP.",
        ],
      },
      {
        id: "warranty-liability",
        title: "Disclaimer & Limitation of Liability",
        paragraphs: [
          'RH PDF Manager Pro is provided on an "AS IS" and "AS AVAILABLE" basis. To the maximum extent permitted under Indian law, RHD Software Solutions LLP shall not be liable for indirect damages or local device storage loss.',
        ],
      },
      {
        id: "governing-law",
        title: "Governing Law & Contact",
        paragraphs: [
          "These terms are governed by the laws of India, with jurisdiction in Assam, India. Questions may be directed to support@rhdynamics.in.",
        ],
      },
    ],
    dataUsageSections: [
      {
        id: "data-footprint",
        title: "On-Device Storage Footprint",
        paragraphs: [
          "RH PDF Manager Pro stores only the PDF files you explicitly choose to export into your selected device folder, along with temporary sandbox cache cleared automatically by the operating system.",
        ],
      },
      {
        id: "network-telemetry",
        title: "Zero Background Network Usage",
        paragraphs: [
          "Document contents, filenames, and metadata are never transmitted to RH Dynamics servers or any external analytics vendor. The app remains fully functional in Airplane Mode.",
        ],
      },
      {
        id: "deletion-steps",
        title: "Data Removal & Uninstallation",
        paragraphs: [
          "Because no account or remote server profile exists, deleting your exported PDF files from your device storage or uninstalling the application completely removes all app-related data.",
        ],
      },
    ],
    supportFaqs: [
      {
        question: "Does RH PDF Manager Pro upload my PDF files to any server?",
        answer:
          "No. All merging, splitting, and page ordering happens 100% locally on your smartphone using pdf-lib inside the device sandbox.",
      },
      {
        question: "Can I use RH PDF Manager Pro offline?",
        answer:
          "Yes. You can merge, split, and save PDFs completely offline without mobile data or Wi-Fi.",
      },
      {
        question: "Where are my merged PDF files saved?",
        answer:
          "Output PDFs are saved directly to the device storage location you select during export.",
      },
      {
        question: "How do I report a bug or request a feature?",
        answer:
          "Email our mobile engineering team at support@rhdynamics.in with your Android version, device model, and a brief description of the issue.",
      },
    ],
    supportEmail: "support@rhdynamics.in",
  },
  {
    slug: "habitpet",
    name: "HabitPet",
    packageId: "com.rhdynamics.habitpet",
    tagline: "Build daily habits. Grow your companion.",
    shortDescription:
      "Offline-first native Kotlin Android habit tracker with 16-week streak heatmaps, Pomodoro focus timer, live home screen widget, and a virtual pet companion.",
    fullDescription:
      "HabitPet is an offline-first Android habit tracker, Pomodoro focus timer, and home screen widget built in native Kotlin and published by RH Dynamics (com.rhdynamics.habitpet). Every habit check-in (+15 XP per habit) and focus sprint (+30 XP per focus session) earns XP and Treats to level up and evolve your companion from Baby to Legend—with zero sign-up or login required.",
    type: "mobile",
    category: "Lifestyle & Habits",
    platforms: ["Android"],
    status: "Live",
    version: "v1.0 Android",
    effectiveDate: "16 December 2026",
    iconKey: "heart-pulse",
    iconImage: "/images/habitpet-icon.png",
    accentGradient: "from-violet-500/20 via-purple-500/10 to-transparent",
    privacyBadge: "Account-Free • Offline-First • Native Kotlin Android",
    features: [
      {
        title: "Visual Streak Grids",
        description:
          "Track up to 4 habits for free (unlimited with Pro) across 16-week contribution heatmaps, a compact 5-day Weekly Matrix, and interactive monthly calendars.",
      },
      {
        title: "Virtual Pet Companion",
        description:
          "Start with Mochi and earn XP and Treats as you stay consistent, evolving through Baby, Young, Adult, and Legend stages (Pro unlocks Kiba & Pip).",
      },
      {
        title: "Deep Focus Pomodoro Timer",
        description:
          "Run 15m, 25m, or 45m focus sprints with background-safe completion notifications and bonus XP and Treats.",
      },
      {
        title: "Streak Shields",
        description:
          "Watch an optional rewarded ad to earn Streak Shields that automatically protect missed days on active streaks.",
      },
      {
        title: "Live Android Home Screen Widget",
        description:
          "Keep your companion and daily habit progress right on your Android home screen for instant check-ins.",
      },
      {
        title: "Account-Free & Offline-First",
        description:
          "Start immediately with no sign-up or password. Export and restore your habit history anytime via portable .json backup files.",
      },
    ],
    techStack: [
      "Kotlin (Native Android)",
      "Jetpack DataStore",
      "Android Home Widget",
      "Google Play Billing",
      "Google AdMob & UMP",
      "Android AlarmManager",
    ],
    permissions: [
      {
        name: "POST_NOTIFICATIONS",
        purpose:
          "Requested only if you turn on Daily Reminders or run a Focus Timer so Android AlarmManager can trigger local device notifications. Nothing is pushed from external servers.",
        required: false,
      },
      {
        name: "Internet / Network Access",
        purpose:
          "Used by Google AdMob (with UMP consent where required) and Google Play Billing verification on launch, resume, and Restore Purchases. Core habit tracking runs 100% offline-first.",
        required: false,
      },
      {
        name: "Android System File Picker (JSON Backup)",
        purpose:
          "Used solely when you manually export or import a portable .json habit backup file via Android's system file picker (excludes purchase/billing credentials).",
        required: false,
      },
    ],
    storeLinks: {
      playStore: "https://play.google.com/store/apps/details?id=com.rhdynamics.habitpet",
      marketingPage: "/mobile-app-development-guwahati",
    },
    pricingComparison: {
      freeLabel: "Free",
      proLabel: "HabitPet Pro",
      footnote:
        "Optional Pro tiers via Google Play Billing (reference US pricing; Play Store displays final local currency & taxes): Monthly ($1.99/month, habitpet_pro_monthly), Yearly ($9.99/year, habitpet_pro_yearly), or Lifetime ($14.99 one-time, habitpet_pro_lifetime).",
      rows: [
        { feature: "Daily Habits", free: "Up to 4 habits", pro: "Unlimited" },
        { feature: "Heatmaps, Matrix & Focus Timer", free: "Included", pro: "Included" },
        { feature: "Home Screen Widget", free: "Included", pro: "Included" },
        { feature: "Account-Free JSON Backup & Restore", free: "Included", pro: "Included" },
        { feature: "Companions", free: "Mochi", pro: "Mochi, Kiba & Pip" },
        { feature: "Minimalist Themes", free: "Obsidian", pro: "Obsidian, Alabaster & Sage Dark" },
        { feature: "Banner Ads", free: "Shown", pro: "Removed" },
      ],
    },
    dataSafety: {
      collectsData:
        "No RH Dynamics account or habit entries collected; Google AdMob & Play Billing SDKs may process ad/device IDs, diagnostics, ad interactions & purchase status",
      sharesData:
        "Ad delivery & analytics identifiers processed by Google AdMob (with UMP consent where required); RH Dynamics never sells user data",
      encryptedInTransit: "Yes (HTTPS / TLS via Google Play Billing & Google AdMob SDKs)",
      dataDeletion:
        "Android Settings → Apps → HabitPet → Clear storage / Uninstall (plus delete manual .json backups). Reset Ad ID in Android Ads settings.",
      childrenPolicy:
        "Intended for general productivity audiences and not directed at children under 13 (or the minimum digital consent age in your country).",
    },
    privacySections: [
      {
        id: "local-first-storage",
        title: "Account-Free & Local-First Storage",
        summary: "No sign-up, no passwords, and no developer servers reading or selling your habit logs.",
        paragraphs: [
          "RH Dynamics built HabitPet (com.rhdynamics.habitpet) as an account-free, offline-first Android application. HabitPet does not require account registration, passwords, emails, or logins.",
        ],
        bullets: [
          "Your habits, check-in dates, streaks, focus timer totals, companion levels, Streak Shields, and reminder preferences are stored locally on your Android device using Jetpack DataStore and local preferences.",
          "We do not run developer backend servers that upload, collect, read, or sell your personal habit entries.",
          "If Android Auto Backup is enabled in your phone's system settings, your habit DataStore may be backed up encrypted to your personal Google Drive account according to Google's Android backup controls. Encrypted subscription cache files and active focus timer preferences are excluded from Auto Backup.",
        ],
      },
      {
        id: "advertising-admob",
        title: "Advertising (Google AdMob & UMP Consent)",
        paragraphs: [
          "Free users may see banner advertisements and optional user-initiated rewarded video advertisements (for Streak Shields) served by Google AdMob.",
        ],
        bullets: [
          "Google AdMob may automatically process device identifiers (such as the Android Advertising ID), approximate location / IP address, app diagnostics, and ad interaction data for ad delivery, frequency capping, fraud prevention, and analytics.",
          "Where required by regional privacy laws (such as the EEA, UK, or US state frameworks), HabitPet requests and respects your consent choice through Google's User Messaging Platform (UMP) before serving personalised or non-personalised ads.",
          "You can reset or opt out of personalised advertising anytime in Android Settings → Privacy / Google → Ads, or upgrade to HabitPet Pro to remove banner advertisements.",
        ],
        links: [
          {
            label: "Google Privacy Policy",
            href: "https://policies.google.com/privacy",
          },
        ],
      },
      {
        id: "play-billing",
        title: "In-App Purchases & Subscriptions (Google Play Billing)",
        paragraphs: [
          "HabitPet Pro subscriptions and lifetime upgrades are processed securely through Google Play Billing.",
        ],
        bullets: [
          "RH Dynamics never receives, sees, or stores your credit card numbers, UPI/banking details, or billing credentials.",
          "To prevent local entitlement tampering without requiring a login, HabitPet generates an anonymous, random installation identifier hashed with SHA-256 (obfuscatedAccountId) when initiating Play Billing checkout, and verifies purchase status directly with Google Play on launch, resume, and manual Restore Purchases requests.",
          "Google Play handles all billing records, cancellations, and refunds under the Google Play Terms of Service.",
        ],
        links: [
          {
            label: "Google Play Terms of Service",
            href: "https://play.google.com/intl/en_uk/about/play-terms/",
          },
        ],
      },
      {
        id: "notifications-backups",
        title: "Notifications & Manual JSON Backups",
        paragraphs: [
          "HabitPet keeps reminders and backups strictly under your device control:",
        ],
        bullets: [
          "Notifications (POST_NOTIFICATIONS): If you turn on Daily Reminders or run a Focus Timer, HabitPet requests Android notification permission solely to trigger local device notifications via Android's AlarmManager. Nothing is pushed from external servers.",
          "Manual Backups: All Free and Pro users can export or import a portable .json habit backup file via Android's system file picker. Exported backup files remain solely where you choose to save or share them and exclude purchase/billing credentials.",
        ],
      },
      {
        id: "data-retention-deletion",
        title: "Data Retention & Deletion",
        paragraphs: [
          "Because HabitPet does not create user accounts on our servers, you control data removal directly on your device:",
        ],
        bullets: [
          "Deleting app data: Permanently delete all local habit history anytime from Android Settings → Apps → HabitPet → Clear storage / Uninstall (and remove any .json backup files you saved manually).",
          "Ad identifiers: Advertising identifiers collected by Google AdMob can be reset or deleted through your Android device's Ads settings.",
        ],
      },
      {
        id: "children-privacy",
        title: "Children's Privacy",
        paragraphs: [
          "HabitPet is intended for general productivity audiences and is not directed at children under 13 (or the minimum digital consent age in your country). We do not knowingly collect personal information from children.",
        ],
      },
      {
        id: "policy-changes",
        title: "Changes to This Policy",
        paragraphs: [
          "We may update this Privacy Policy from time to time as HabitPet evolves. Any updates will be published on this page with an updated Effective Date (currently 16 December 2026).",
        ],
      },
      {
        id: "contact-us",
        title: "Contact Us",
        paragraphs: [
          "If you have questions about this Privacy Policy or privacy practices in HabitPet (com.rhdynamics.habitpet), contact Publisher RH Dynamics (RHD Software Solutions LLP):",
        ],
        bullets: [
          "Email: support@rhdynamics.in",
          `Website: ${APPS_PUBLIC_BASE_URL}/habitpet`,
        ],
      },
    ],
    termsSections: [
      {
        id: "licence",
        title: "Licence to Use HabitPet",
        paragraphs: [
          "By downloading, installing, or using HabitPet (com.rhdynamics.habitpet), you agree to these Terms & Conditions published by RH Dynamics. If you do not agree, please do not use the application.",
          "RH Dynamics grants you a personal, non-exclusive, non-transferable, revocable licence to use HabitPet for your personal, non-commercial habit tracking and productivity use on compatible Android devices, subject to these Terms and Google Play's rules. You agree not to:",
        ],
        bullets: [
          "Reverse engineer, decompile, tamper with, or attempt to bypass in-app purchase verification, entitlement storage, or ad SDK integrations, except where permitted by law.",
          "Distribute modified versions of the application package (APK / AAB) or use the HabitPet name, pet artwork, or branding without permission.",
        ],
      },
      {
        id: "subscriptions-purchases",
        title: "Free Tier, Subscriptions & Lifetime Purchases",
        paragraphs: [
          "HabitPet offers a Free tier (up to 4 habits, focus timer, home screen widget, rewarded Streak Shields, and local JSON backup/restore) alongside optional paid HabitPet Pro upgrades processed through Google Play Billing:",
        ],
        bullets: [
          "HabitPet Pro Monthly (habitpet_pro_monthly): Auto-renewing monthly subscription.",
          "HabitPet Pro Yearly (habitpet_pro_yearly): Auto-renewing annual subscription.",
          "HabitPet Pro Lifetime (habitpet_pro_lifetime): One-time purchase unlocking Pro features for the supported lifetime of the app.",
          "Billing & Renewals: Payment is charged to your Google Play account upon purchase confirmation. Auto-renewing subscriptions renew automatically unless cancelled through Google Play Store → Payments & subscriptions → Subscriptions before the current billing period ends.",
          "Deleting the app does not automatically cancel an active Google Play subscription.",
          "Refunds & Reversion: Refunds and billing disputes are governed by Google Play's refund policies. If a subscription is cancelled, refunded, or expires, Pro features (unlimited habit creation, Pro companions Kiba & Pip, Pro themes Alabaster & Sage Dark, and banner ad removal) revert to Free tier rules while keeping your existing habit history intact.",
        ],
      },
      {
        id: "ads-streak-shields",
        title: "Advertisements & Rewarded Streak Shields",
        paragraphs: [
          "The Free version displays Google AdMob banner ads and offers optional user-initiated rewarded video ads to earn Streak Shields.",
          "Ad availability depends on network connectivity and ad inventory from Google AdMob; Streak Shields are virtual in-app items with no monetary value and cannot be exchanged or transferred outside the app.",
        ],
      },
      {
        id: "data-and-backups",
        title: "Your Data & Backups",
        paragraphs: [
          "Because HabitPet stores your habit logs locally on your device without RH Dynamics user accounts, you are responsible for safeguarding your device and exporting regular .json backups if you wish to transfer history between devices or preserve data before factory resets or uninstalls.",
          "We do not guarantee recovery of lost local data if a device is damaged, wiped, or uninstalled without a backup.",
        ],
      },
      {
        id: "wellness-disclaimer",
        title: "Wellness & Productivity Disclaimer",
        paragraphs: [
          "HabitPet is a general self-improvement and routine-tracking tool. It does not provide medical, psychological, or healthcare advice, diagnosis, or treatment.",
        ],
      },
      {
        id: "availability-liability",
        title: "Availability & Limitation of Liability",
        paragraphs: [
          'To the fullest extent permitted by applicable consumer protection law, HabitPet is provided on an "as is" and "as available" basis without warranties of uninterrupted availability, error-free reminders, or fitness for a particular purpose.',
          "System battery-optimisation rules, OEM background limits, or disabled notification permissions on Android may affect scheduled notifications or focus alarms.",
          "Nothing in these Terms excludes liability that cannot legally be excluded under mandatory consumer laws in your country of residence. Subject to that, RH Dynamics is not liable for indirect, incidental, or consequential losses, or loss of locally stored routine data.",
        ],
      },
      {
        id: "updates-terms",
        title: "Updates & Changes to Terms",
        paragraphs: [
          "We may update the app or revise these Terms & Conditions from time to time. Continued use of HabitPet after revised Terms are posted on this page constitutes acceptance of the updated Terms.",
        ],
      },
      {
        id: "contact-terms",
        title: "Contact Us",
        paragraphs: [
          "For support, billing questions, or feedback regarding HabitPet:",
        ],
        bullets: [
          "Publisher: RH Dynamics (RHD Software Solutions LLP)",
          "Email: support@rhdynamics.in",
          `Website: ${APPS_PUBLIC_BASE_URL}/habitpet`,
        ],
      },
    ],
    dataUsageSections: [
      {
        id: "local-datastore-backup",
        title: "Local Jetpack DataStore & Android Auto Backup",
        paragraphs: [
          "HabitPet stores your habits, streaks, focus timer totals, XP, companion stage, Streak Shields, and reminder settings directly on your Android device via Jetpack DataStore.",
        ],
        bullets: [
          "No RH Dynamics developer server receives or indexes your habit entries.",
          "If Android Auto Backup is enabled on your phone, Google Drive may store an encrypted copy of your habit DataStore; encrypted subscription cache files and active focus timer preferences are excluded.",
          "Manual .json backups created via the system file picker remain solely where you choose to save them and never include billing credentials.",
        ],
      },
      {
        id: "sdk-data-processing",
        title: "Google AdMob (UMP) & Google Play Billing Processing",
        paragraphs: [
          "Limited technical signals are handled by Google SDKs strictly to serve ads on the Free tier and verify Pro entitlements:",
        ],
        bullets: [
          "Google AdMob & UMP: Processes Advertising ID, IP/approximate location, diagnostics, and ad interactions subject to your UMP consent preference where regionally required.",
          "Google Play Billing: Uses an anonymous SHA-256 hashed installation identifier (obfuscatedAccountId) to verify habitpet_pro_monthly, habitpet_pro_yearly, and habitpet_pro_lifetime entitlements without requiring an account login.",
        ],
      },
      {
        id: "deletion-instructions",
        title: "Data Deletion & Ad ID Reset Instructions",
        paragraphs: [
          "Because HabitPet operates without RH Dynamics user accounts, you can erase all app data yourself at any time:",
        ],
        bullets: [
          "Delete App Data: Android Settings → Apps → HabitPet → Clear storage / Uninstall (and remove any manually exported .json backup files).",
          "Reset Advertising ID: Android Settings → Privacy / Google → Ads → Reset or delete advertising ID.",
          "Support Correspondence Deletion: Email support@rhdynamics.in with your request if you have previously contacted developer support.",
        ],
      },
    ],
    supportFaqs: [
      {
        question: "What platform is HabitPet built for?",
        answer:
          "HabitPet (com.rhdynamics.habitpet) is built natively in Kotlin for Android devices, featuring Jetpack DataStore offline persistence, AlarmManager reminders, and a live Android home screen widget.",
      },
      {
        question: "How do HabitPet Pro subscriptions, lifetime unlocks, and cancellations work?",
        answer:
          "All Pro plans (habitpet_pro_monthly, habitpet_pro_yearly, and habitpet_pro_lifetime) are billed securely via Google Play Billing. Uninstalling the app does not cancel an active subscription—manage or cancel renewals anytime in Google Play Store → Payments & subscriptions → Subscriptions, or tap Restore Purchases inside the app to re-verify an existing purchase.",
      },
      {
        question: "How do I back up or transfer my habits to a new Android phone?",
        answer:
          "Both Free and Pro users can export a portable .json backup file using the in-app backup option via Android's file picker and import it on your new device.",
      },
      {
        question: "Why didn't a scheduled reminder or Focus Timer notification fire on time?",
        answer:
          "Ensure Notifications (POST_NOTIFICATIONS) are enabled for HabitPet and exclude HabitPet from aggressive OEM battery-optimisation / background restriction settings in Android.",
      },
      {
        question: "How do I contact support or report an issue?",
        answer:
          `Email support@rhdynamics.in with your Android version, device model, and details, or check ${APPS_PUBLIC_BASE_URL}/habitpet.`,
      },
    ],
    supportEmail: "support@rhdynamics.in",
  },
  {
    slug: "rh-core",
    name: "RH Core",
    tagline: "Unified Hospital Management (HSMS) & Diagnostic Pathology LIS platform.",
    shortDescription:
      "Dedicated cloud clinical web application built for hospitals and diagnostic laboratories with ABDM M1–M3 readiness, analyzer interfacing, and billing.",
    fullDescription:
      "RH Core is RH Dynamics' dedicated clinical and healthcare web application deployed independently for hospitals, multi-specialty clinics, and diagnostic centers. It unifies OPD/IPD workflows, ward & bed management, HL7/ASTM pathology analyzer interfacing, digital EMR, and compliant billing on isolated infrastructure.",
    type: "web",
    category: "Healthcare & Clinical",
    platforms: ["Web"],
    status: "Coming Soon",
    version: "v1.0",
    effectiveDate: "December 2026",
    iconKey: "activity",
    accentGradient: "from-sky-500/20 via-indigo-500/10 to-transparent",
    privacyBadge: "ABDM Ready • Isolated Clinical Hosting",
    features: [
      {
        title: "Hospital & Ward Operations (HSMS)",
        description:
          "Real-time bed matrix, IPD/OPD admission workflows, pharmacy inventory, and integrated GST/clinical billing.",
      },
      {
        title: "Diagnostic Pathology LIS",
        description:
          "Sample barcode accessioning, automated hematology/biochemistry analyzer interfacing, and QR-verified digital lab reports.",
      },
      {
        title: "ABDM M1–M3 Compliance Ready",
        description:
          "Structured around Ayushman Bharat Digital Mission (ABHA) interoperability standards and role-based clinical audit logs.",
      },
      {
        title: "Dedicated Tenant Isolation",
        description:
          "Hosted separately from the corporate marketing website with dedicated authentication, database policies, and strict uptime isolation.",
      },
    ],
    techStack: ["Next.js", "TypeScript", "PostgreSQL / Supabase", "HL7 / ASTM"],
    permissions: [
      {
        name: "Role-Based Staff Authentication",
        purpose:
          "Restricts access to clinical modules (Reception, Doctor EMR, Lab Technician, Admin) using verified organization credentials.",
        required: true,
      },
      {
        name: "Browser Print & Barcode Scanner Input",
        purpose:
          "Enables thermal receipt, prescription, sample barcode label, and A4 laboratory report printing.",
        required: false,
      },
    ],
    storeLinks: {
      webApp: "https://core.rhdynamics.in",
      marketingPage: "/hsms",
    },
    dataSafety: {
      collectsData: "Organization & clinical operational data entered by authorized healthcare facilities",
      sharesData: "Never sold or shared with third-party advertisers; processed strictly per hospital agreement",
      encryptedInTransit: "Yes (TLS / HTTPS across all clinical endpoints)",
      dataDeletion: "Governed by facility Data Processing Agreement & statutory healthcare retention laws",
      childrenPolicy:
        "Enterprise B2B clinical software operated exclusively by authorized hospital and laboratory staff.",
    },
    privacySections: [
      {
        id: "clinical-role",
        title: "Role & Healthcare Data Governance",
        summary: "RH Core acts strictly as a secure technology processor for licensed healthcare facilities.",
        paragraphs: [
          "RH Core is operated by RHD Software Solutions LLP for authorized hospitals, clinics, and pathology laboratories. The subscribing healthcare organization acts as the Data Fiduciary for patient records, while RH Dynamics acts as the secure technology provider.",
        ],
      },
      {
        id: "security-isolation",
        title: "Deployment & Database Isolation",
        paragraphs: [
          "RH Core is architecturally isolated from the corporate website (rhdynamics.in) and static app directory (app.rhdynamics.in):",
        ],
        bullets: [
          "No advertising pixels, public marketing trackers, or third-party ad networks operate inside RH Core.",
          "All clinical communications are encrypted in transit via HTTPS/TLS.",
          "Access is gated by organization-level authentication and role-based permissions with audit trails.",
        ],
      },
      {
        id: "dpdp-abdm",
        title: "Statutory Compliance (DPDP Act 2023 & ABDM)",
        paragraphs: [
          "System workflows are designed in alignment with India's Digital Personal Data Protection Act 2023, Information Technology Rules, and ABDM healthcare interoperability guidelines.",
        ],
      },
    ],
    termsSections: [
      {
        id: "b2b-license",
        title: "Authorized Clinical Facility Access",
        paragraphs: [
          "Access to RH Core is restricted to licensed healthcare providers, hospital administrators, clinicians, and laboratory personnel provisioned under an active subscription or enterprise SLA with RHD Software Solutions LLP.",
        ],
      },
      {
        id: "clinical-responsibility",
        title: "Clinical Verification & Responsibility",
        paragraphs: [
          "RH Core facilitates hospital administration, queue routing, and diagnostic report formatting. Qualified doctors and pathologists retain sole clinical responsibility for validating diagnoses, prescriptions, and laboratory test sign-offs.",
        ],
      },
      {
        id: "sla-support",
        title: "Availability & Support SLA",
        paragraphs: [
          "Enterprise deployments are backed by dedicated support SLAs and scheduled maintenance windows communicated in advance to hospital administrators.",
        ],
      },
    ],
    dataUsageSections: [
      {
        id: "operational-data",
        title: "Clinical & Operational Data Handling",
        paragraphs: [
          "Data processed inside RH Core is restricted strictly to hospital administration, diagnostic accessioning, billing, and clinician-authorized report delivery.",
        ],
        bullets: [
          "Zero commercial resale or cross-tenant data mixing.",
          "Encrypted session tokens scoped solely to the clinical application domain.",
          "Automated facility export options available per contract terms.",
        ],
      },
    ],
    supportFaqs: [
      {
        question: "Does RH Core share any data with the RH Dynamics marketing website?",
        answer:
          "No. RH Core runs on isolated application infrastructure and databases completely separate from rhdynamics.in.",
      },
      {
        question: "Can hospitals use their own custom subdomain or local lab analyzer bridge?",
        answer:
          "Yes. RH Core supports dedicated subdomain routing and bidirectional/unidirectional laboratory analyzer interfacing.",
      },
      {
        question: "How do hospital administrators request onboarding or support?",
        answer:
          "Visit the RH CORE™ product page on rhdynamics.in/hsms or email support@rhdynamics.in / call +91 86388 75149.",
      },
    ],
    supportEmail: "support@rhdynamics.in",
  },
  {
    slug: "rh-qms",
    name: "RH QMS",
    tagline: "Smart OPD Queue Management & Waiting-Room Token Display System.",
    shortDescription:
      "Dedicated web application for clinics and hospital OPDs to issue digital tokens, manage doctor cabin queues, and drive waiting-room display boards.",
    fullDescription:
      "RH QMS (Outpatient Queue Management System) eliminates waiting-room crowding and manual paper slips. Built as an isolated, fast web application for clinics and multi-doctor hospitals, it streamlines reception token issuance, live waiting-room TV screen announcements, priority/follow-up routing, and doctor cabin calling.",
    type: "web",
    category: "Healthcare & Clinical",
    platforms: ["Web"],
    status: "Coming Soon",
    version: "v1.0",
    effectiveDate: "December 2026",
    iconKey: "list-ordered",
    accentGradient: "from-amber-500/20 via-orange-500/10 to-transparent",
    privacyBadge: "Minimal PII • Isolated Clinic App",
    features: [
      {
        title: "Instant Token Issuance",
        description:
          "Generate sequential or department-wise OPD queue tokens in seconds at the reception desk.",
      },
      {
        title: "Waiting-Room TV Display Mode",
        description:
          "Full-screen live token board with high-contrast typography and optional audio chime calling.",
      },
      {
        title: "Doctor Cabin Calling Controls",
        description:
          "One-click Call Next, Skip, Recall, and Priority Emergency overrides directly from the doctor or assistant view.",
      },
      {
        title: "Multi-Department & Multi-Counter Support",
        description:
          "Route patients across consultations, sample collection counters, pharmacy, and diagnostics seamlessly.",
      },
    ],
    techStack: ["Next.js", "TypeScript", "Realtime Sync", "Web Audio"],
    permissions: [
      {
        name: "Staff Session Authentication",
        purpose:
          "Authenticates clinic receptionists, doctors, and administrators managing live OPD queues.",
        required: true,
      },
      {
        name: "Audio Playback (Waiting Display)",
        purpose:
          "Optional browser audio output for calling out token numbers on waiting-room TV screens.",
        required: false,
      },
    ],
    storeLinks: {
      webApp: "https://qms.rhdynamics.in",
      marketingPage: "/clinic-management-software-guwahati",
    },
    dataSafety: {
      collectsData: "Minimal queue token metadata & optional patient display identifier configured by the clinic",
      sharesData: "Never shared with advertisers or external brokers",
      encryptedInTransit: "Yes (TLS / HTTPS)",
      dataDeletion: "Token logs purged or retained according to clinic administrator settings",
      childrenPolicy:
        "Enterprise clinic administration software operated by authorized healthcare reception and clinical staff.",
    },
    privacySections: [
      {
        id: "queue-minimization",
        title: "Data Minimization in Waiting Rooms",
        summary: "Designed to show clear token status without exposing sensitive medical details publicly.",
        paragraphs: [
          "RH QMS is engineered by RHD Software Solutions LLP to protect patient dignity in public waiting areas. Waiting-room display screens can be configured to display anonymized token numbers (e.g., A-104) rather than sensitive clinical remarks.",
        ],
      },
      {
        id: "isolated-runtime",
        title: "Dedicated Runtime & Zero Ad Trackers",
        paragraphs: [
          "RH QMS runs independently from the corporate website and contains zero third-party marketing pixels or consumer ad SDKs. Operational queue sessions are transmitted over encrypted HTTPS channels.",
        ],
      },
      {
        id: "retention",
        title: "Queue Log Retention",
        paragraphs: [
          "Daily queue statistics and turnaround timestamps are accessible only to authorized clinic administrators for improving OPD waiting times and can be cleared per facility policy.",
        ],
      },
    ],
    termsSections: [
      {
        id: "authorized-deployment",
        title: "Clinic & Hospital Subscription Use",
        paragraphs: [
          "RH QMS is licensed exclusively to authorized clinics, polyclinics, and hospitals. Account credentials and TV display links must be safeguarded by facility administrators.",
        ],
      },
      {
        id: "triage-disclaimer",
        title: "Emergency Triage Notice",
        paragraphs: [
          "Queue ordering is an administrative convenience tool. Healthcare staff remain solely responsible for prioritizing urgent or emergency medical cases.",
        ],
      },
    ],
    dataUsageSections: [
      {
        id: "token-telemetry",
        title: "Operational Queue Data Usage",
        paragraphs: [
          "Queue timestamps (issued, called, completed) are used strictly to display live waiting status and calculate average OPD wait times for the subscribing clinic.",
        ],
      },
    ],
    supportFaqs: [
      {
        question: "Can RH QMS run on a Smart TV or Android TV browser in our waiting room?",
        answer:
          "Yes. Any Smart TV, Android TV box, or monitor connected to a mini-PC with a modern browser can open the dedicated waiting-room display view.",
      },
      {
        question: "Can it work alongside RH Core HSMS?",
        answer:
          "Yes. RH QMS operates both standalone for clinics and integrated with RH Core for multi-department hospitals.",
      },
      {
        question: "How do we schedule a live OPD demo?",
        answer:
          "Contact support@rhdynamics.in or call +91 86388 75149 to book an OPD walkthrough.",
      },
    ],
    supportEmail: "support@rhdynamics.in",
  },
];

export function getAppBySlug(slug: string): AppCatalogItem | undefined {
  return APPS_CATALOG.find((app) => app.slug === slug);
}

export function getAllAppSlugs(): string[] {
  return APPS_CATALOG.map((app) => app.slug);
}

export function getUniqueCategories(): AppCategory[] {
  return Array.from(new Set(APPS_CATALOG.map((app) => app.category)));
}

/**
 * Generates clean links from the corporate site (`rhdynamics.in`) to the Apps hub.
 * Before DNS is switched (`NEXT_PUBLIC_APPS_SUBDOMAIN_LIVE !== "true"`), links route
 * to `/apps...` on the same domain so every link works immediately on preview & localhost.
 * Once `NEXT_PUBLIC_APPS_SUBDOMAIN_LIVE="true"` is set in Vercel, links automatically
 * point to `https://app.rhdynamics.in...`.
 */
export function getCorporateAppsHref(subPath = ""): string {
  const normalized =
    !subPath || subPath === "/"
      ? ""
      : subPath.startsWith("/") || subPath.startsWith("?")
        ? subPath
        : `/${subPath}`;

  if (process.env.NEXT_PUBLIC_APPS_SUBDOMAIN_LIVE === "true") {
    return `${APPS_SUBDOMAIN_URL}${normalized}`;
  }

  return `/apps${normalized}`;
}
