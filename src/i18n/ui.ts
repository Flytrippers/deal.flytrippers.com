import type { Lang } from '../config/site';

export const ui = {
  en: {
    languageName: 'English',
    switchTo: 'Français',
    switchToAria: 'Switch to French',
    footerRights: 'Copyright Flytrippers {year} ©',
    about: 'About Us',
    contact: 'Contact Us',
    terms: 'Terms & Conditions',
    privacy: 'Privacy, Data Protection and Cookie Policy',
    affiliateDisclosure: 'Affiliate disclosure',
    notFoundTitle: 'Page not found',
    notFoundBody: 'This landing page does not exist (or the offer expired).',
    notFoundCta: 'Back to Flytrippers',
    disclosureTitle: 'Affiliate disclosure',
    disclosureBody:
      'Flytrippers may earn a commission when you apply for a product through links on this page. That never changes our rankings or recommendations. Always read the issuer’s terms before you apply.',
    issuerTermsTitle: 'Issuer terms',
    updatedOnLabel: 'Updated on',
    exampleBanner:
      'EXAMPLE DATA — placeholder content for the deals.flytrippers.com starter. Not a real offer.',
    placeholderTitle: 'Flytrippers deals',
    placeholderDescription: 'Temporary placeholder for deals.flytrippers.com.',
  },
  fr: {
    languageName: 'Français',
    switchTo: 'English',
    switchToAria: 'Passer à l’anglais',
    footerRights: 'Copyright Flytrippers {year} ©',
    about: 'À propos de nous',
    contact: 'Contact',
    terms: 'Conditions d’utilisation',
    privacy: 'Politique de confidentialité, de protection des données et des cookies',
    affiliateDisclosure: 'Divulgation d’affiliation',
    notFoundTitle: 'Page introuvable',
    notFoundBody: 'Cette page de destination n’existe pas (ou l’offre a expiré).',
    notFoundCta: 'Retour à Flytrippers',
    disclosureTitle: 'Divulgation d’affiliation',
    disclosureBody:
      'Flytrippers peut recevoir une commission lorsque vous présentez une demande via les liens de cette page. Cela ne change jamais nos classements ni nos recommandations. Lisez toujours les conditions de l’émetteur avant de présenter une demande.',
    issuerTermsTitle: 'Conditions de l’émetteur',
    updatedOnLabel: 'Mis à jour le',
    exampleBanner:
      'DONNÉES D’EXEMPLE — contenu factice pour le démarrage de deals.flytrippers.com. Ce n’est pas une vraie offre.',
    placeholderTitle: 'Offres Flytrippers',
    placeholderDescription: 'Page temporaire pour deals.flytrippers.com.',
  },
} as const;

export function t(lang: Lang) {
  return ui[lang];
}
