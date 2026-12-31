import type { Lang } from '../config/site';

export const ui = {
  en: {
    languageName: 'English',
    footerRights: 'Copyright Flytrippers {year} ©',
    legalNavLabel: 'Legal links',
    langNavLabel: 'Language',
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
      'EXAMPLE DATA — placeholder content for the deal.flytrippers.com starter. Not a real offer.',
    placeholderTitle: 'Flytrippers deals',
    placeholderDescription: 'Temporary placeholder for deal.flytrippers.com.',
  },
  fr: {
    languageName: 'Français',
    footerRights: 'Copyright Flytrippers {year} ©',
    legalNavLabel: 'Liens légaux',
    langNavLabel: 'Langue',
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
      'DONNÉES D’EXEMPLE — contenu factice pour le démarrage de deal.flytrippers.com. Ce n’est pas une vraie offre.',
    placeholderTitle: 'Offres Flytrippers',
    placeholderDescription: 'Page temporaire pour deal.flytrippers.com.',
  },
  es: {
    languageName: 'Español',
    footerRights: 'Copyright Flytrippers {year} ©',
    legalNavLabel: 'Enlaces legales',
    langNavLabel: 'Idioma',
    about: 'Sobre nosotros',
    contact: 'Contacta con nosotros',
    terms: 'Términos y condiciones',
    privacy: 'Privacidad, protección de datos y política de cookies',
    affiliateDisclosure: 'Divulgación de afiliados',
    notFoundTitle: 'Página no encontrada',
    notFoundBody: 'Esta página de destino no existe (o la oferta expiró).',
    notFoundCta: 'Volver a Flytrippers',
    disclosureTitle: 'Divulgación de afiliados',
    disclosureBody:
      'Flytrippers puede ganar una comisión cuando solicitas un producto a través de los enlaces de esta página. Eso nunca cambia nuestros rankings ni recomendaciones. Lee siempre los términos del emisor antes de solicitar.',
    issuerTermsTitle: 'Términos del emisor',
    updatedOnLabel: 'Actualizado el',
    exampleBanner:
      'DATOS DE EJEMPLO — contenido ficticio para el inicio de deal.flytrippers.com. No es una oferta real.',
    placeholderTitle: 'Ofertas Flytrippers',
    placeholderDescription: 'Página temporal para deal.flytrippers.com.',
  },
} as const;

export function t(lang: Lang) {
  return ui[lang];
}
