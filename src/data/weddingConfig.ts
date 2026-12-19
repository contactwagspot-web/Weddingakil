export interface WeddingEvent {
  id: string;
  title: string;
  dateLabel: string;
  timeLabel: string;
  venueLabel: string;
  description: string;
  image: string;
  imageAlt: string;
  entrance: 'from-left' | 'from-right' | 'from-bottom-left' | 'from-bottom-right';
  dressNote: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category: string;
  caption: string;
  image: string;
  imageAlt: string;
  span: 'tall' | 'wide' | 'standard';
}

export const TOTAL_INVITATION_FRAMES = 240;

/**
 * Editable wedding details configuration.
 * Replace the venue address, ceremony date, and WhatsApp number below
 * with your confirmed wedding information before publishing.
 */
export const WEDDING_CONFIG = {
  monogram: 'A & R',
  brideName: 'Riya',
  groomName: 'Akhil',
  coupleDisplay: 'Akhil & Riya',
  // Editable ISO date & time for the live countdown (Sunday, 14 February 2027)
  weddingDateIso: '2027-02-14T18:30:00+05:30',
  weddingDateDisplay: '14 February 2027',
  weddingDayDisplay: 'Sunday Evening',
  ceremonyTimeDisplay: '6:30 PM Onwards',
  heroKicker: 'Our Forever Begins',
  invitationHeadline: 'With the blessings of our families',
  introductionParagraph:
    'Together with our loved ones, we joyfully invite you to witness the beginning of our new chapter. Join us for an unforgettable weekend of timeless traditions, heartfelt laughter, candlelight, and celebration as Akhil and Riya unite in marriage.',
  familyBlessing: 'Hosted with warmth by the families of Akhil & Riya',
  venue: {
    name: 'Grand Ballroom & Courtyard (Venue Name to Be Updated)',
    address: 'Full street address and city to be added once finalized',
    dateLabel: '14 February 2027',
    timeLabel: 'Doors open at 6:00 PM · Ceremony at 6:30 PM',
    description:
      'Candlelit gilded arches, velvet drapery, and cascading chandeliers will welcome family and friends for the sacred wedding ceremony and evening celebration.',
    // Editable Google Maps directions link — replace query with exact venue address or coordinates
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Luxury+Heritage+Wedding+Palace',
    image: '/src/assets/images/venue_grand_hall_1797711272679.jpg',
    imageAlt: 'Grand luxury wedding ballroom illuminated by crystal chandeliers, burgundy velvet drapes, and crimson floral aisle',
  },
  couplePortrait: {
    image: '/src/assets/images/couple_portrait_1797711273649.jpg',
    imageAlt: 'Editorial wedding portrait of Akhil and Riya in burgundy velvet lehenga and ivory gold sherwani beneath an ornate archway',
    caption: 'Akhil & Riya',
  },
  // Editable WhatsApp RSVP number in international format (digits used automatically for wa.me link)
  rsvpWhatsAppNumber: '+910000000000',
  rsvpNote: 'Please share your confirmation by 15 January 2027 so our families can prepare warmly for your arrival.',
  events: [
    {
      id: 'mehendi',
      title: 'Mehendi',
      dateLabel: '12 February 2027',
      timeLabel: '4:00 PM – 8:30 PM',
      venueLabel: 'Courtyard Pavilion (Editable)',
      description:
        'An intimate afternoon of intricate henna, brass urlis floating with crimson rose petals, acoustic folk melodies, and warm refreshments under silk drapes.',
      image: '/src/assets/images/event_mehendi_1797711272339.jpg',
      imageAlt: 'Evening Mehendi courtyard decorated with burgundy silk drapes, antique brass urli bowl of petals, and warm hanging lanterns',
      entrance: 'from-left',
      dressNote: 'Festive Traditional · Jewel Tones',
    },
    {
      id: 'sangeet',
      title: 'Sangeet & Cocktail Evening',
      dateLabel: '13 February 2027',
      timeLabel: '7:00 PM – 11:30 PM',
      venueLabel: 'Palace Colonnade (Editable)',
      description:
        'A twilight evening of music, family performances, and lantern-lit camaraderie celebrating both families coming together.',
      image: '/src/assets/images/gallery_prewedding_1797711274917.jpg',
      imageAlt: 'Couple walking beneath lantern-lit palace arches scattered with red rose petals at twilight',
      entrance: 'from-right',
      dressNote: 'Evening Glamour · Velvet & Gold',
    },
    {
      id: 'ceremony',
      title: 'Wedding Ceremony',
      dateLabel: '14 February 2027',
      timeLabel: '6:30 PM – 9:00 PM',
      venueLabel: 'Main Mandap Stage (Editable)',
      description:
        'Beneath a carved gold mandap draped in deep burgundy velvet and dark red roses, Akhil and Riya exchange sacred vows by glowing brass diyas.',
      image: '/src/assets/images/event_ceremony_1797711273273.jpg',
      imageAlt: 'Opulent carved gold Indian wedding mandap framed by burgundy velvet curtains, crimson roses, and flickering diyas',
      entrance: 'from-bottom-left',
      dressNote: 'Royal Ethnic · Crimson, Ivory & Gold',
    },
    {
      id: 'reception',
      title: 'Grand Reception',
      dateLabel: '14 February 2027',
      timeLabel: '9:30 PM Onwards',
      venueLabel: 'Grand Ballroom (Editable)',
      description:
        'A candlelit royal banquet featuring long velvet-dressed tables, antique gold candelabras, curated courses, toasts, and dancing into the night.',
      image: '/src/assets/images/event_reception_1797711274697.jpg',
      imageAlt: 'Candlelit wedding reception table with burgundy velvet runner, gold charger plates, crystal glasses, and crimson roses',
      entrance: 'from-bottom-right',
      dressNote: 'Formal Attire · Black Tie & Couture',
    },
  ] as WeddingEvent[],
  gallery: [
    {
      id: 'couple-arch',
      title: 'Under the Archway',
      category: 'Couple Portrait',
      caption: 'Akhil & Riya framed in carved gold and deep velvet.',
      image: '/src/assets/images/couple_portrait_1797711273649.jpg',
      imageAlt: 'Akhil and Riya standing beneath an ornate burgundy and gold wedding archway',
      span: 'tall',
    },
    {
      id: 'grand-hall',
      title: 'The Grand Ballroom',
      category: 'Venue',
      caption: 'Crystal chandeliers reflecting over polished marble and roses.',
      image: '/src/assets/images/venue_grand_hall_1797711272679.jpg',
      imageAlt: 'Wide architectural view of the candlelit grand wedding ballroom',
      span: 'wide',
    },
    {
      id: 'prewedding-walk',
      title: 'Lantern-Lit Twilight',
      category: 'Pre-Wedding',
      caption: 'A quiet walk beneath sandstone colonnades at dusk.',
      image: '/src/assets/images/gallery_prewedding_1797711274917.jpg',
      imageAlt: 'Couple holding hands walking along a palace colonnade with glowing lanterns',
      span: 'standard',
    },
    {
      id: 'mandap-stage',
      title: 'The Sacred Mandap',
      category: 'Decor',
      caption: 'Carved antique gold pillars draped in burgundy silk and jasmine.',
      image: '/src/assets/images/event_ceremony_1797711273273.jpg',
      imageAlt: 'Wedding mandap stage draped in burgundy velvet with sacred fire and diyas',
      span: 'standard',
    },
    {
      id: 'mehendi-courtyard',
      title: 'Mehendi Evening',
      category: 'Celebrations',
      caption: 'Floating rose petals, brass urlis, and warm courtyard lanterns.',
      image: '/src/assets/images/event_mehendi_1797711272339.jpg',
      imageAlt: 'Mehendi celebration courtyard with silk drapes and brass urli bowl',
      span: 'standard',
    },
    {
      id: 'reception-table',
      title: 'Candlelit Banquet',
      category: 'Decor',
      caption: 'Gold candelabras, velvet runners, and deep crimson garden roses.',
      image: '/src/assets/images/event_reception_1797711274697.jpg',
      imageAlt: 'Luxury reception banquet table setting with candles and red roses',
      span: 'standard',
    },
    {
      id: 'invitation-seal',
      title: 'The Velvet Seal',
      category: 'Invitation',
      caption: 'The closed embossed invitation carrying the A & R wax seal.',
      image: '/frames/frame_000.webp',
      imageAlt: 'Closed burgundy velvet wedding invitation with A&R wax seal and gold corners',
      span: 'standard',
    },
    {
      id: 'invitation-reveal',
      title: 'The Inner Reveal',
      category: 'Invitation',
      caption: 'The illuminated floral interior unveiling Akhil & Riya.',
      image: '/frames/frame_239.webp',
      imageAlt: 'Open burgundy wedding invitation revealing Akhil and Riya framed by red roses',
      span: 'standard',
    },
  ] as GalleryPhoto[],
};
