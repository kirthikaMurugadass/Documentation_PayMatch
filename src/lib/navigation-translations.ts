// Translation mappings for navigation labels and Hero/Overview section only
// Page content (documentation body) remains unchanged

export const navigationTranslations: Record<
  'en' | 'de',
  Record<string, string>
> = {
  en: {
    // Section titles
    'Overview': 'Overview',
    'Getting Started': 'Getting Started',
    'Features': 'Features',
    'Guides': 'Guides',
    'FAQ': 'FAQ',
    'Support': 'Support',
    // Link titles
    'What is PayMatch?': 'What is PayMatch?',
    'Pricing': 'Pricing',
    'Quick Start': 'Quick Start',
    'Creating Your Account': 'Creating Your Account',
    'Setting Up Your Profile': 'Setting Up Your Profile',
    'QR-Bill Invoices': 'QR-Bill Invoices',
    'Bank Reconciliation': 'Bank Reconciliation',
    'Voice Invoice Creation': 'Voice Invoice Creation',
    'Expense Management': 'Expense Management',
    'Time Tracking & Projects': 'Time Tracking & Projects',
    'Team Collaboration': 'Team Collaboration',
    'Reports & Analytics': 'Reports & Analytics',
    'Custom Branding': 'Custom Branding',
    'Recurring Invoices': 'Recurring Invoices',
    'Creating Your First Invoice': 'Creating Your First Invoice',
    'Setting Up Bank Reconciliation': 'Setting Up Bank Reconciliation',
    'Managing Expenses': 'Managing Expenses',
    'Using Time Tracking': 'Using Time Tracking',
    'Team Management': 'Team Management',
    'Contact Support': 'Contact Support',
    'Report a Bug': 'Report a Bug',
    // Hero section translations
    'Payments handled before they happen.': 'Payments handled before they happen.',
    'PayMatch pre-orchestrates transaction flows, validations, and settlements so payment logic executes instantly and consistently at runtime.':
      'PayMatch pre-orchestrates transaction flows, validations, and settlements so payment logic executes instantly and consistently at runtime.',
    // Search bar translations
    'Search docs': 'Search docs',
    'Find something...': 'Find something...',
    // Prev/Next navigation
    'Previous': 'Previous',
    'Next': 'Next',
  },
  de: {
    // Section titles
    'Overview': 'Übersicht',
    'Getting Started': 'Erste Schritte',
    'Features': 'Funktionen',
    'Guides': 'Anleitungen',
    'FAQ': 'FAQ',
    'Support': 'Support',
    // Link titles
    'What is PayMatch?': 'Was ist PayMatch?',
    'Pricing': 'Preise',
    'Quick Start': 'Schnellstart',
    'Creating Your Account': 'Konto erstellen',
    'Setting Up Your Profile': 'Profil einrichten',
    'QR-Bill Invoices': 'QR-Rechnungen',
    'Bank Reconciliation': 'Bankabstimmung',
    'Voice Invoice Creation': 'Sprach-Rechnungserstellung',
    'Expense Management': 'Ausgabenverwaltung',
    'Time Tracking & Projects': 'Zeiterfassung & Projekte',
    'Team Collaboration': 'Team-Zusammenarbeit',
    'Reports & Analytics': 'Berichte & Analysen',
    'Custom Branding': 'Individuelles Branding',
    'Recurring Invoices': 'Wiederkehrende Rechnungen',
    'Creating Your First Invoice': 'Ihre erste Rechnung erstellen',
    'Setting Up Bank Reconciliation': 'Bankabstimmung einrichten',
    'Managing Expenses': 'Ausgaben verwalten',
    'Using Time Tracking': 'Zeiterfassung verwenden',
    'Team Management': 'Team-Verwaltung',
    'Contact Support': 'Support kontaktieren',
    'Report a Bug': 'Fehler melden',
    // Hero section translations
    'Payments handled before they happen.': 'Zahlungen erledigt, bevor sie passieren.',
    'PayMatch pre-orchestrates transaction flows, validations, and settlements so payment logic executes instantly and consistently at runtime.':
      'PayMatch orchestriert Transaktionsabläufe, Validierungen und Abrechnungen vor, sodass die Zahlungslogik zur Laufzeit sofort und konsistent ausgeführt wird.',
    // Search bar translations
    'Search docs': 'Dokumentation durchsuchen',
    'Find something...': 'Etwas suchen...',
    // Prev/Next navigation
    'Previous': 'Vorherige',
    'Next': 'Nächste',
  },
}

export function translateNavigation(
  text: string,
  language: 'en' | 'de',
): string {
  return navigationTranslations[language][text] || text
}

// Helper function for Hero and Overview content translations
export function translateHero(
  text: string,
  language: 'en' | 'de',
): string {
  return navigationTranslations[language][text] || text
}

// Helper function for Search bar translations
export function translateSearch(
  text: string,
  language: 'en' | 'de',
): string {
  return navigationTranslations[language][text] || text
}
