import type { Locale } from './types';

export const locales: Locale[] = ['fr', 'en'];
export const defaultLocale: Locale = 'fr';

/** Adresse publique du site. À changer au moment de brancher le domaine. */
export const siteUrl = 'https://daguerzin.com';

export const contact = {
  email: 'daguerzin@gmail.com',
  instagram: 'daguerzinn',
  instagramUrl: 'https://instagram.com/daguerzinn',
};

/**
 * Média principal de la page d'accueil.
 * Normalement tu n'as rien à écrire ici : le site prend tout seul ce qui se
 * trouve dans /public/images/home/. Ces deux lignes servent uniquement à
 * forcer un fichier précis si le dossier en contient plusieurs.
 */
export const homeMedia: { hero: string | null; video: string | null } = {
  hero: null, // '/images/home/hero-placeholder.jpg'
  video: null, // '/images/home/hero.mp4'
};

/** Passe à false pour retirer complètement la page Services du site. */
export const showServices = true;
/** Passe à false pour retirer la section « Parcours » de la page About. */
export const showBackground = true;

export const dict = {
  fr: {
    nav: { work: 'Work', about: 'About', contact: 'Contact', services: 'Services' },
    menu: { open: 'Menu', close: 'Fermer' },
    home: {
      role: 'Photographe basé à Paris, disponible à l’international.',
      cta: 'Découvrir mon travail',
      selected: 'Selected Work',
      selectedNote: 'Une sélection de projets récents.',
      categories: 'Catégories',
      scroll: 'Défiler',
      outroTitle: 'Vous avez un projet en tête ? Construisons-le ensemble.',
      outroCta: 'Me contacter',
    },
    quote: {
      text: '« Don’t bury your thoughts, put your vision to reality. Wake up and live. »',
      author: 'Bob Marley',
    },
    work: {
      title: 'Work',
      intro: 'Six terrains, une même façon de regarder.',
      view: 'Voir la galerie',
      projects: 'projets',
      project: 'projet',
    },
    project: {
      client: 'Client',
      category: 'Catégorie',
      location: 'Lieu',
      year: 'Année',
      credits: 'Crédits',
      prev: 'Projet précédent',
      next: 'Projet suivant',
      backCategory: 'Retour à la catégorie',
      backAll: 'Tous les projets',
      placeholder: 'Ajouter une photographie ici',
      empty: 'Les photographies de ce projet arrivent bientôt.',
    },
    about: {
      title: 'About',
      eyebrow: 'Daguerzin',
      body: [
        'Je m’appelle Louis Pezin et je travaille sous le nom de Daguerzin. Basé à Paris et disponible à l’international, je développe une pratique photographique à la rencontre de la mode, de l’événementiel, du sport, de l’hôtellerie et du travail documentaire.',
        'Mon approche repose sur l’observation, le mouvement et la recherche d’images capables de transmettre une atmosphère. Je cherche à créer des photographies naturelles, fortes et durables, qu’il s’agisse de mettre en valeur une marque, de raconter un événement ou de capturer un instant spontané.',
        'À travers chaque projet, mon objectif est de comprendre la vision du client et de la transformer en une proposition visuelle cohérente.',
      ],
      fields: 'Domaines',
      background: 'Parcours',
      backgroundBody:
        'Section facultative. Écris ici deux lignes sur ton parcours, ou supprime-la en passant showBackground à false dans content/site.ts.',
      cta: 'Travailler ensemble',
    },
    contactPage: {
      title: 'Contact',
      intro:
        'Vous souhaitez organiser un shooting, couvrir un événement ou développer une campagne visuelle ? Présentez-moi votre projet, vos besoins, vos dates et votre localisation.',
      email: 'E-mail',
      instagram: 'Instagram',
      location: 'Localisation',
      locationValue: 'Paris, France',
      mobility: 'Mobilité',
      mobilityValue: 'France et international',
      form: {
        name: 'Nom',
        company: 'Entreprise ou marque',
        email: 'Adresse e-mail',
        phone: 'Numéro de téléphone (facultatif)',
        type: 'Type de projet',
        typePlaceholder: 'Choisir',
        place: 'Ville et pays',
        date: 'Date souhaitée',
        budget: 'Budget estimé',
        message: 'Message',
        send: 'Envoyer',
        sending: 'Envoi en cours',
        sent: 'Message envoyé. Je reviens vers vous sous 48 heures.',
        error: 'Le message n’est pas parti. Réessayez, ou écrivez directement à daguerzin@gmail.com.',
        required: 'Champ obligatoire',
      },
      instagramCta: 'Voir Instagram',
    },
    services: {
      title: 'Services',
      intro: 'Chaque projet est cadré ensemble. Les formats ci-dessous servent de point de départ.',
      onRequest: 'Sur devis',
      items: [
        { name: 'Shooting de deux heures', desc: 'Portrait, lookbook court, contenu de marque.' },
        { name: 'Demi-journée', desc: 'Événement, série produit, reportage sur un lieu.' },
        { name: 'Journée complète', desc: 'Campagne, conférence, ouverture d’un lieu.' },
        { name: 'Couverture nightlife', desc: 'Soirée complète, du soundcheck à la fermeture.' },
        { name: 'Projet sur mesure', desc: 'Plusieurs jours, plusieurs villes, direction artistique dédiée.' },
      ],
    },
    footer: {
      rights: '© DAGUERZIN — Louis Pezin — Tous droits réservés',
      based: 'Paris, France',
    },
    langLabel: 'English version',
  },

  en: {
    nav: { work: 'Work', about: 'About', contact: 'Contact', services: 'Services' },
    menu: { open: 'Menu', close: 'Close' },
    home: {
      role: 'Photographer based in Paris, available worldwide.',
      cta: 'View my work',
      selected: 'Selected Work',
      selectedNote: 'A selection of recent projects.',
      categories: 'Categories',
      scroll: 'Scroll',
      outroTitle: 'Have a project in mind? Let’s create it together.',
      outroCta: 'Get in touch',
    },
    quote: {
      text: '“Don’t bury your thoughts, put your vision to reality. Wake up and live.”',
      author: 'Bob Marley',
    },
    work: {
      title: 'Work',
      intro: 'Six fields, one way of looking.',
      view: 'View the gallery',
      projects: 'projects',
      project: 'project',
    },
    project: {
      client: 'Client',
      category: 'Category',
      location: 'Location',
      year: 'Year',
      credits: 'Credits',
      prev: 'Previous project',
      next: 'Next project',
      backCategory: 'Back to category',
      backAll: 'All projects',
      placeholder: 'Add photograph here',
      empty: 'Photographs for this project are coming soon.',
    },
    about: {
      title: 'About',
      eyebrow: 'Daguerzin',
      body: [
        'My name is Louis Pezin and I work under the name Daguerzin. Based in Paris and available worldwide, my photographic practice explores fashion, events, sports, hospitality and documentary work.',
        'My approach is rooted in observation, movement and the search for images that convey a genuine atmosphere. I aim to create natural, distinctive and lasting photographs, whether I am highlighting a brand, documenting an event or capturing a spontaneous moment.',
        'For every project, my goal is to understand the client’s vision and translate it into a coherent visual story.',
      ],
      fields: 'Fields',
      background: 'Background',
      backgroundBody:
        'Optional section. Write two lines about your background here, or remove it by setting showBackground to false in content/site.ts.',
      cta: 'Work together',
    },
    contactPage: {
      title: 'Contact',
      intro:
        'Looking to plan a shoot, cover an event or develop a visual campaign? Tell me about your project, your needs, your dates and your location.',
      email: 'Email',
      instagram: 'Instagram',
      location: 'Location',
      locationValue: 'Paris, France',
      mobility: 'Availability',
      mobilityValue: 'France and worldwide',
      form: {
        name: 'Name',
        company: 'Company or brand',
        email: 'Email',
        phone: 'Phone number (optional)',
        type: 'Project type',
        typePlaceholder: 'Choose',
        place: 'City and country',
        date: 'Preferred date',
        budget: 'Estimated budget',
        message: 'Message',
        send: 'Send',
        sending: 'Sending',
        sent: 'Message sent. I’ll get back to you within 48 hours.',
        error: 'The message didn’t go through. Try again, or write to daguerzin@gmail.com.',
        required: 'Required field',
      },
      instagramCta: 'View Instagram',
    },
    services: {
      title: 'Services',
      intro: 'Every project is scoped together. The formats below are a starting point.',
      onRequest: 'Available on request',
      items: [
        { name: 'Two-hour shoot', desc: 'Portrait, short lookbook, brand content.' },
        { name: 'Half day', desc: 'Event, product series, reportage on location.' },
        { name: 'Full day', desc: 'Campaign, conference, venue opening.' },
        { name: 'Nightlife coverage', desc: 'A full night, from soundcheck to closing.' },
        { name: 'Custom project', desc: 'Several days, several cities, dedicated art direction.' },
      ],
    },
    footer: {
      rights: '© DAGUERZIN — Louis Pezin — All rights reserved',
      based: 'Paris, France',
    },
    langLabel: 'Version française',
  },
} as const;

export const projectTypes = [
  'Fashion & Brands',
  'Nightlife',
  'Corporate Event',
  'Sport',
  'Hospitality',
  'Interiors',
  'Portrait',
  'Other',
];

export type Dict = (typeof dict)['fr'];
