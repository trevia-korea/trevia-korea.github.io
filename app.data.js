/* tvi트비 · Korea Inbound — UI strings (EN / JA / ZH / ES / KO) + FAQ + constants */
window.TVI_DATA = (function () {
  'use strict';

  var PRICE_HARIM = 120000;
  var HARIM_MIN = 1, HARIM_MAX = 10, INQ_MAX = 30;
  var DATES = [
    '2027-02-03', '2027-02-10', '2027-02-17', '2027-02-24',
    '2027-03-03', '2027-03-10', '2027-03-17', '2027-03-24', '2027-03-31',
    '2027-04-07', '2027-04-14', '2027-04-21', '2027-04-28'
  ];
  var DESK_EMAIL = 'all@trevia.co.kr';
  var KAKAO_URL = 'https://pf.kakao.com/_xixjNQl';
  /* Official Instagram profile (TREVIA, handle treviatour). Leave '' to show the coming-soon toast. */
  var INSTAGRAM_URL = 'https://www.instagram.com/treviatour/';
  /* Form intake endpoint — Google Apps Script web app (doPost) that appends each request to the
     [tvi트비 인바운드 접수·바우처 관리] spreadsheet. Source: mini-apps/tvi-homepage/apps-script/Code.gs.
     Leave '' to hand requests over by email instead. */
  var FORM_ENDPOINT = 'https://script.google.com/macros/s/AKfycbzaCI07R-wosihfQok7ICv5ipUsBq9QjlrPMHQShWkiucOPuPDZdBKwfmd18429N1Xc5A/exec';
  /* Shared token that Code.gs checks (must match TOKEN there). */
  var FORM_TOKEN = '477b31962635de512abc3e20';
  /* Optional access key for third-party endpoints that need one (e.g. Web3Forms access_key). */
  var FORM_KEY = '';

  var STR = {
    /* ============================ ENGLISH (default) ============================ */
    en: {
      'brand.aria': 'tvi트비 home',
      'nav.aria': 'Main menu',
      'nav.programs': 'Programs',
      'nav.myeongin': 'Artisans Road',
      'nav.vip': 'VIP Concierge',
      'nav.goods': 'Goods',
      'nav.support': 'Support',
      'nav.my': 'My requests',
      'lang.aria': 'Language',

      'hero.label': 'tvi트비 · Korea Inbound · Est. 2011',
      'hero.h1': '<span class="h1-main">Korea, opened with grace</span><span class="hl">Official inbound for families, schools &amp; embassy VIPs</span>',
      'hero.lead': 'Since 2011 — Harim K-Food factory tours, Iksan artisan heritage, and private VIP & embassy concierge, curated by TREVIA Co., Ltd.',
      'hero.cta1': 'View programs',
      'hero.cta2': 'Request a quote',
      'hero.note': 'No upfront payment — we reply within 24 hours (KST)',
      'hero.imgAlt': 'tvi트비 brand banner — K-Food Factory & Media Tour · Artisans Road · Travel Music',
      'hero.figcap': 'tvi트비 — K-Food Factory & Media Tour · Artisans Road · Travel Music',
      'hero.badge1': 'Est. 2011 · TREVIA Co., Ltd.',
      'hero.badge2': '15 years of global & group tours',
      'hero.badge3': 'Maldives · honeymoon specialists',
      'hero.soundOn': 'Sound on',
      'hero.soundOff': 'Mute',

      'catalog.title': 'tvi트비 Programs',
      'catalog.sub': 'Four ways to experience Korea — a factory and media tour for young learners, a heritage and artisan road, private VIP concierge, and a Myeongdong mud spa with 10% off for tvi트비 guests.',
      'catalog.tabsAria': 'Program categories',
      'catalog.all': 'All',
      'catalog.kfood': 'K-Food Factory & Media',
      'catalog.myeongin': 'K-Master Artisans Road',
      'catalog.vip': 'VIP & Embassy',
      'catalog.wellness': 'K-Wellness & Spa',
      'catalog.empty': 'No programs in this category yet.',

      'steps.title': 'How it works',
      'steps.sub': 'Three steps from choosing a program to a secure payment link.',
      'steps.1.t': 'Choose a date & group size',
      'steps.1.d': 'For the K-Food tour, pick a Wednesday departure and the number of guests — the total in KRW, with an indicative USD guide, updates automatically.',
      'steps.2.t': 'Send a seat request or quote inquiry',
      'steps.2.d': 'Leave your dates, group size and contact details. Our team reviews every request and replies within 24 hours (KST) with a tailored itinerary and quotation.',
      'steps.3.t': 'Confirmation & secure payment',
      'steps.3.d': 'After you confirm the itinerary, we send a secure payment link (Visa, Mastercard, JCB, Amex, PayPal) or an official B2G wire-transfer invoice. No upfront payment is taken on this page.',

      'cs.title': 'Support',
      'cs.sub': 'Multilingual support in English, 日本語, 中文, Español and 한국어 — answers for international guests, from meeting points and visas to B2G invoices.',
      'cs.faqTitle': 'Frequently asked questions',
      'cs.formTitle': '1:1 Inquiry',
      'cs.badge': 'Reply within 24h',
      'cs.formNote': 'Our multilingual team (English · 日本語 · 中文 · Español · 한국어) reviews every inquiry and replies within 24 hours (KST). For urgent matters, call +82-2-1644-6681, email all@trevia.co.kr, or chat on KakaoTalk.',
      'cs.catLabel': 'Topic',
      'cs.cat0': 'Booking · payment',
      'cs.cat1': 'K-Food tour · groups',
      'cs.cat2': 'Artisans Road · custom tour',
      'cs.cat3': 'VIP · embassy · B2G invoice',
      'cs.cat4': 'Other',
      'cs.titleLabel': 'Subject',
      'cs.titlePh': 'Subject of your inquiry',
      'cs.contactLabel': 'Contact (email or phone)',
      'cs.contactPh': 'Email or phone with country code',
      'cs.bodyLabel': 'Message',
      'cs.bodyPh': 'Tell us your dates, group size, country and what you would like to know.',
      'cs.submit': 'Send inquiry',
      'cs.recentTitle': 'Recent inquiries',
      'cs.recentEmpty': 'No inquiries yet.',
      'cs.statusReceived': 'Received',
      'cs.contactTitle': 'Contact',
      'cs.phoneLabel': 'International line · TREVIA Co., Ltd.',
      'cs.emailLabel': 'Email',
      'cs.ytLabel': 'tvi트비 on YouTube',
      'cs.company': 'tvi트비 is the Korea inbound brand of TREVIA Co., Ltd. (Seoul). Phone, email and KakaoTalk reach the company’s main desk.',
      'cs.kakaoLabel': 'KakaoTalk Inquiry',
      'cs.kakaoName': 'TREVIA Travel · 트레비아여행사',
      'cs.kakaoQuick': 'Chat on KakaoTalk',
      'cs.errTitle': 'Please enter a subject.',
      'cs.errContact': 'Please enter an email or phone number.',
      'cs.errBody': 'Please enter your message.',
      'cs.successTitle': 'Inquiry received',
      'cs.successBody': 'Our team will reply within 24 hours (KST). You can review this inquiry under My requests.',
      'cs.viewMy': 'View my inquiries',

      'common.close': 'Close',
      'common.required': 'Required',

      'guides.title': 'Meet our guides & mascots',
      'guides.sub': 'tvi트비 travels with an AI narrator and two mascots — Daon, Pyobi and Kkabi. They lead every tour, explain what you are seeing, and bring a little humour along the way.',
      'guides.daon.name': 'Daon',
      'guides.daon.role': 'AI Narrator & Guide',
      'guides.daon.desc': 'The voice and face of tvi트비 — an AI narrator who introduces Korea’s flavours, artisans and night views.',
      'guides.pyobi.name': 'Pyobi',
      'guides.pyobi.role': 'Mascot · Black Panther',
      'guides.pyobi.desc': 'A cheerful black panther with the Big Dipper on his side — a snack-loving explorer who turns every stop into an adventure.',
      'guides.kkabi.name': 'Kkabi',
      'guides.kkabi.role': 'Mascot · Magpie',
      'guides.kkabi.desc': 'A sharp-witted magpie who knows every route and every fact — the crew’s walking guidebook and reality check.',
      'guides.lineupAlt': 'The tvi트비 crew — Pyobi, Kkabi and Daon in hanbok and travel looks',
      'guides.lineupCap': 'Pyobi, Kkabi and Daon — in hanbok for the K-Master Artisans Road and in travel wear for the K-Food tour.',

      'goods.title': 'Official Goods',
      'goods.sub': 'Character goods of Pyobi and Kkabi, and the tvi트비 crest — small keepsakes of your Korea trip. Pre-order or ask us for a quote.',
      'goods.tag': 'Inquire / Pre-order',
      'goods.cta': 'Details',
      'goods.specTitle': 'Proposed specification',
      'goods.notice': 'Price is confirmed with your order — this is a pre-order inquiry, and no payment is taken on this page. Tell us the item, quantity and delivery country, and our team replies within 24 hours (KST).',
      'goods.kakaoBtn': 'Ask on KakaoTalk',
      'goods.mailBtn': 'Inquire by email',
      'goods.mailSubject': 'tvi트비 · Official goods inquiry',
      'goods.mailBody': 'Hello tvi트비 team,\n\nI would like to inquire about / pre-order: {item}\n\n- Quantity:\n- Delivery country:\n\nThank you.',
      'goods.bannerTitle': 'Pre-order & group inquiries',
      'goods.bannerSub': 'Keepsakes for K-Food tour students, welcome kits for K-Master Road groups, or a single souvenir — message us on KakaoTalk or by email and we will confirm availability and price.',

      'footer.desc': 'Korea inbound by TREVIA Co., Ltd. (Est. 2011) — K-Food factory & media tours, Iksan heritage & artisan road, and VIP & embassy private concierge for international guests.',
      'footer.phone': 'International line · TREVIA Co., Ltd.',
      'footer.email': 'Email',
      'footer.ytSmall': 'Official YouTube channel',
      'footer.kakao': 'KakaoTalk Inquiry',
      'footer.companyInfo': 'TREVIA Co., Ltd. · CEO Lim Hee-sung · Business Reg. No. 109-86-28731 · 14F-7, Seongwoo Bldg., 49 Mapo-daero, Mapo-gu, Seoul, Korea',
      'footer.disclaimer': 'tvi트비 is the Korea inbound travel brand of TREVIA Co., Ltd. (est. 2011). Prices shown are indicative and are confirmed in your written quotation. No payment is taken on this page: after itinerary confirmation, we send a secure payment link (Visa · Mastercard · JCB · Amex · PayPal) or an official B2G wire-transfer invoice.',
      'footer.pay': 'Payment methods: Visa · Mastercard · JCB · Amex · PayPal · Wire Transfer (B2G)',
      'footer.credits': 'Photo credits: Mireuksaji Stone Pagoda — LandAndTree (CC BY-SA 4.0, Wikimedia Commons, cropped & resized) · Gwangandaegyo — lumoplank (CC0 1.0) · Haeundae — 최경이 (KOGL Type 1) · Marine City — Jeena Paradies (CC BY 2.0) · Harim site & brand images — TREVIA Co., Ltd. · tvi트비',

      'dock.aria': 'Quick menu',
      'dock.programs': 'Programs',
      'dock.support': 'Support',
      'dock.my': 'My requests',
      'dock.call': 'Call',
      'dock.kakao': 'KakaoTalk',

      'my.title': 'My requests & inquiries',

      "lk.title": "Check status in real time",

      "lk.sub": "Already sent a request? Enter your reference number and the email or phone you used — the current status comes straight from our register.",

      "lk.refLabel": "Reference no. / voucher code",

      "lk.refPh": "e.g. TVI-MUD-20261229-A1B2",

      "lk.contactLabel": "Email or phone",

      "lk.contactPh": "Email or phone you entered",

      "lk.btn": "Check status",

      "lk.checking": "Checking…",

      "lk.errRef": "Please enter your reference number.",

      "lk.errContact": "Please enter the email or phone you used.",

      "lk.notFound": "No request matches that reference number and contact. Please check both and try again.",

      "lk.netErr": "Could not check the status right now. Please try again in a moment.",

      "lk.voucherKind": "MyeongDong Mud Spa · 10% voucher",

      "lk.bookingKind": "Reservation / quote request",

      "lk.ref": "Reference",

      "lk.date": "Preferred date",

      "lk.people": "Guests",

      "lk.total": "Amount",

      "lk.pending": "Quote after review",

      "lk.sNotVisited": "Not visited yet",

      "lk.sVisited": "Visited",

      "lk.sCancelled": "Cancelled",

      "lk.sNew": "Received",

      "lk.sQuoteSent": "Quote sent",

      "lk.sConfirmed": "Confirmed",

      "lk.sDone": "Completed",

      "lk.sHold": "On hold",

      "lk.sChecking": "Under review",
      'my.tabBookings': 'Requests',
      'my.tabInquiries': 'Quotes',
      'my.tabCs': '1:1',
      'my.tabVouchers': 'Vouchers',
      'my.emptyVouchers': 'No vouchers yet. Issue a 10% discount voucher from the MyeongDong Mud Spa program.',
      'my.noVoucher': 'Voucher No.',
      'my.viewVoucher': 'View voucher',
      'my.statusIssued': 'Issued',
      'my.course': 'Course',
      'my.visitDate': 'Visit date',
      'my.note': 'This list shows the requests saved on this device. A booking is confirmed only when our team sends your itinerary and secure payment link.',
      'my.emptyBookings': 'No seat requests yet.',
      'my.emptyInquiries': 'No quote inquiries yet.',
      'my.emptyCs': 'No 1:1 inquiries yet.',
      'my.go': 'Browse programs',
      'my.statusReceived': 'Received',
      'my.statusCancelled': 'Cancelled',
      'my.cancel': 'Cancel request',
      'my.cancelQ': 'Cancel this request? Its status will change to Cancelled and cannot be undone.',
      'my.cancelYes': 'Yes, cancel',
      'my.cancelNo': 'Keep it',
      'my.cancelToast': 'Request cancelled.',
      'my.noBook': 'Booking No.',
      'my.noInq': 'Inquiry No.',
      'my.noCs': 'Request No.',
      'my.product': 'Program',
      'my.date': 'Departure',
      'my.people': 'Guests',
      'my.total': 'Total',
      'my.orderer': 'Lead guest',
      'my.contact': 'Contact',
      'my.created': 'Received',
      'my.requests': 'Requests',
      'my.wishDate': 'Preferred date',
      'my.vtype': 'Visitor type',
      'my.pay': 'Billing',
      'my.affil': 'Organisation',
      'my.category': 'Topic',
      'my.titleL': 'Subject',
      'my.bodyL': 'Message',
      'my.noneDate': 'Not set',
      'my.email': 'Email',
      'my.grade': 'Grade',

      'd.formBadge': 'Reply within 24h',
      'd.payNote': 'No upfront online payment is required on this page. After itinerary confirmation, we send a secure payment link (Visa · Mastercard · JCB · Amex · PayPal) or an official B2G wire-transfer invoice.',
      'd.payMethodsLabel': 'Payment methods',
      'd.payMethods': 'Visa · Mastercard · JCB · Amex · PayPal · Wire Transfer (B2G)',
      'd.indicative': 'indicative',
      'd.totalLabel': 'Total',
      'd.nameLabelBook': 'Lead guest name',
      'd.nameLabelInq': 'Name',
      'd.phoneLabel': 'Phone (with country code)',
      'd.contactLabel': 'Contact (email or phone)',
      'd.emailLabel': 'Email',
      'd.gradeLabel': 'Participant grade (optional)',
      'd.gradeOpt': 'Not selected',
      'd.grade0': 'Grade 5',
      'd.grade1': 'Grade 6',
      'd.grade2': 'Grade 7',
      'd.grade3': 'Grade 8',
      'd.grade4': 'Grade 9',
      'd.grade5': 'Mixed',
      'd.noteLabel': 'Requests (optional)',
      'd.notePhBook': 'Allergies, dietary needs, accessibility or anything else we should know.',
      'd.notePhInq': 'Preferred course, dates, meal or vehicle requests, interpretation language — anything you would like.',
      'd.submitBook': 'Submit seat request',
      'd.submitInq': 'Request quote',
      'd.wishDateLabel': 'Preferred date (optional)',
      'd.vtypeLabel': 'Visitor type',
      'd.vtype0': 'Individual traveller',
      'd.vtype1': 'Family · friends group',
      'd.vtype2': 'School · education group',
      'd.vtype3': 'Travel agency · institution',
      'd.payLabel': 'Billing type',
      'd.pay0': 'B2G Official',
      'd.pay1': 'B2C Private',
      'd.pay2': 'Decide after consultation',
      'd.affilLabel': 'Organisation (optional)',
      'd.affilPh': 'Embassy, ministry or organisation',
      'd.chooseOpt': 'Please select',
      'd.errName': 'Please enter a name.',
      'd.errPhone': 'Please enter a phone number with country code.',
      'd.errContact': 'Please enter a valid email or phone number.',
      'd.errEmail': 'Please check the email address.',
      'd.errDate': 'Please choose a departure date.',
      'd.errBody': 'Please describe your request.',
      'd.successBookTitle': 'Seat request received',
      'd.successBookBody': 'Our team will email you within 24 hours (KST) with confirmation and a secure payment link. You can review or cancel this request under My requests.',
      'd.successInqTitle': 'Quote request received',
      'd.successInqBody': 'Our team will reply within 24 hours (KST) with a tailored itinerary and quotation. You can review this request under My requests.',
      'd.viewMy': 'View my requests',
      'd.continue': 'Keep browsing',
      'd.galleryTitle': 'Gallery',
      'd.peopleUnit': 'guests',
      'cs.successTitleMail': 'Inquiry ready',
      'cs.successBodyMail': 'Your inquiry has been saved on this device. Tap the button below to send it to our team — we reply within 24 hours (KST).',
      'd.successBookTitleMail': 'Seat request ready',
      'd.successBookBodyMail': 'Your request has been saved on this device. Tap the button below to send it to our team — we reply within 24 hours (KST) with confirmation and a secure payment link.',
      'd.successInqTitleMail': 'Quote request ready',
      'd.successInqBodyMail': 'Your request has been saved on this device. Tap the button below to send it to our team — we reply within 24 hours (KST) with a tailored itinerary and quotation.',
      'mail.btn': 'Send by email',
      'nav.board': 'Board',
      'video.play': 'Play video',
      'video.watchOnYt': 'Watch on YouTube',
      'video.heroKicker': 'tvi트비 film',
      'video.heroCap': 'K-Food Factory & Media Tour — Harim Chicken Road (tvi트비 official film)',
      'video.heroPosterAlt': 'Harim Chicken Road tour — tvi트비 film cover',
      'video.channelTitle': 'tvi트비 on YouTube',
      'video.channelSub': 'Busan Year-End Night Jazz — the latest short on the tvi트비 channel.',
      'video.channelPosterAlt': 'Busan Year-End Night Jazz — tvi트비 short film cover',
      'video.visitChannel': 'Visit the tvi트비 channel',
      'film.kicker': 'Official Film',
      'film.title': 'K-Food Factory & Media Tour',
      'film.sub': 'A day inside Harim Group with the tvi트비 film crew — from the chicken road to the family table.',
      'channels.aria': 'Official social channels',
      'channels.kicker': 'Official Channels',
      'channels.sub': 'Daily clips, travel stories and announcements on our official channels.',
      'channels.instagram': 'Instagram',
      'channels.blog': 'Naver Blog',
      'channels.youtube1': 'YouTube · tvi트비',
      'channels.youtube2': 'YouTube · TREVIA TV',
      'channels.kakao': 'KakaoTalk',
      'channels.clip': 'Naver Clip',
      'channels.soonTag': 'Soon',
      'channels.instaSoon': 'Official Instagram link coming soon — please contact us via KakaoTalk or email.',
      'channels.instaAria': 'TREVIA official Instagram (coming soon)',
      'float.top': 'Back to top',
      'hotels.kicker': 'Stay & Resorts',
      'hotels.title': 'Official Hotel & Resort Channels',
      'hotels.sub': 'Honeymoon and luxury resort journeys, operated directly by TREVIA — explore our official hotel and resort channels.',
      'hotels.cta': 'Visit Official Channel',
      'hotels.t1.eyebrow': 'Official Website',
      'hotels.t1.title': 'TREVIA Official',
      'hotels.t1.desc': 'Honeymoon & luxury resort journeys — Maldives · Cancun · Hawaii · Bali · Koh Samui — on the official TREVIA website.',
      'hotels.t2.eyebrow': 'Maldives Specialist',
      'hotels.t2.title': 'Hi Maldives',
      'hotels.t2.desc': 'TREVIA’s official channel for Maldives hotels and resorts — resort guides, water villas and packages.',
      'hotels.t3.eyebrow': 'Official Blog',
      'hotels.t3.title': 'Hi Maldives Blog',
      'hotels.t3.desc': 'Real visits and reviews of new resorts and water villas, written by our team on the official Hi Maldives blog.',
      'board.title': 'Notice & Stories',
      'board.sub': 'Official announcements, travel guides and the latest news from tvi트비.',
      'board.write': 'Write Inquiry',
      'board.tabsAria': 'Board categories',
      'board.tabAll': 'All',
      'board.tabNotice': 'Notice',
      'board.tabReview': 'Review',
      'board.tabInfo': 'Travel Info',
      'board.empty': 'No posts in this category yet.',
      'board.readMore': 'Read more',
      'board.related': 'Related link',
      'board.inquiry': 'Ask about this',
      'board.about': 'Details',
      'board.linkCardTitle': 'TREVIA official reviews',
      'board.linkCardSub': 'Read travel reviews on the official TREVIA website',
      'board.typeNotice': 'Notice',
      'board.typeReview': 'Review',
      'board.typeInfo': 'Travel Info',
      'hotels.partnersKicker': 'Global Partners',
      'hotels.partnersTitle': 'Global Partner Hotel Chains',
      'hotels.partnersSub': 'Global hotel brands for resort and honeymoon itineraries — tap a card to enlarge.',
      'hotels.partnersAria': 'Global partner hotel chains',
      'hotels.zoomHint': 'View',
      'cs.phone2Label': 'Overseas direct line',
      'ny.eyebrow': '2027 · Year of the Red Sheep',
      'ny.title': '2027 New Year Greeting',
      'ny.sub': 'Wishing you joy, good health, and a wonderful journey in Korea.',
      'ny.date': 'December 31, 2026',
      'ny.viewCard': 'View the 2027 New Year card',
      'ny.dialogLabel': 'tvi트비 · TREVIA KOREA — 2027 New Year Greeting',
      'ny.imgAlt': 'tvi트비 · TREVIA KOREA 2027 New Year card — Happy New Year, Year of the Red Sheep',
      'ny.hideToday': "Don't show again today"
    },

    /* ============================ SPANISH ============================ */
    es: {
      'brand.aria': 'Inicio de tvi트비',
      'nav.aria': 'Menú principal',
      'nav.programs': 'Programas',
      'nav.myeongin': 'Ruta de Artesanos',
      'nav.vip': 'Concierge VIP',
      'nav.goods': 'Tienda',
      'nav.support': 'Ayuda',
      'nav.board': 'Novedades',
      'nav.my': 'Mis solicitudes',
      'lang.aria': 'Idioma',
      'hero.label': 'tvi트비 · Korea Inbound · Desde 2011',
      'hero.h1': '<span class="h1-main">Corea, abierta con elegancia</span><span class="hl">Inbound oficial para familias, escuelas y VIP de embajadas</span>',
      'hero.lead': 'Desde 2011 — tours a la fábrica K-Food de Harim, patrimonio y artesanos de Iksan y concierge privado VIP y de embajadas, de TREVIA Co., Ltd.',
      'hero.cta1': 'Ver programas',
      'hero.cta2': 'Pedir cotización',
      'hero.note': 'Sin pago previo: respondemos en menos de 24 horas (KST)',
      'hero.imgAlt': 'Banner de marca de tvi트비 — K-Food Factory & Media Tour · Ruta de Artesanos · Música de viaje',
      'hero.figcap': 'tvi트비 — K-Food Factory & Media Tour · Ruta de Artesanos · Música de viaje',
      'hero.badge1': 'Fundada en 2011 · TREVIA Co., Ltd.',
      'hero.badge2': '15 años de tours globales y en grupo',
      'hero.badge3': 'Maldivas · especialistas en lunas de miel',
      'hero.soundOn': 'Activar sonido',
      'hero.soundOff': 'Silenciar',
      'catalog.title': 'Programas de tvi트비',
      'catalog.sub': 'Cuatro formas de vivir Corea: un tour de fábrica y medios para jóvenes estudiantes, una ruta de patrimonio y artesanos, un concierge privado VIP y un spa de barro en Myeongdong con un 10 % de descuento para huéspedes de tvi트비.',
      'catalog.tabsAria': 'Categorías de programas',
      'catalog.all': 'Todos',
      'catalog.kfood': 'K-Food: fábrica y medios',
      'catalog.myeongin': 'Ruta de Maestros K',
      'catalog.vip': 'VIP y embajadas',
      'catalog.wellness': 'K-Wellness y spa',
      'catalog.empty': 'Todavía no hay programas en esta categoría.',
      'steps.title': 'Cómo funciona',
      'steps.sub': 'Tres pasos desde elegir un programa hasta un enlace de pago seguro.',
      'steps.1.t': 'Elige fecha y número de personas',
      'steps.1.d': 'Para el tour K-Food, elige una salida de miércoles y el número de personas: el total en KRW, con una referencia en USD, se actualiza automáticamente.',
      'steps.2.t': 'Envía una solicitud de plaza o de cotización',
      'steps.2.d': 'Indícanos fechas, número de personas y datos de contacto. Nuestro equipo revisa cada solicitud y responde en menos de 24 horas (KST) con un itinerario y una cotización a medida.',
      'steps.3.t': 'Confirmación y pago seguro',
      'steps.3.d': 'Cuando confirmes el itinerario, te enviamos un enlace de pago seguro (Visa, Mastercard, JCB, Amex, PayPal) o una factura oficial B2G para transferencia. En esta página no se realiza ningún pago por adelantado.',
      'cs.title': 'Atención al cliente',
      'cs.sub': 'Atención multilingüe en English, 日本語, 中文, Español y 한국어: respuestas para huéspedes internacionales, desde el punto de encuentro y los visados hasta las facturas B2G.',
      'cs.faqTitle': 'Preguntas frecuentes',
      'cs.formTitle': 'Consulta 1:1',
      'cs.badge': 'Respuesta en 24 h',
      'cs.formNote': 'Nuestro equipo multilingüe (English · 日本語 · 中文 · Español · 한국어) revisa cada consulta y responde en menos de 24 horas (KST). Para asuntos urgentes, llama al +82-2-1644-6681, escribe a all@trevia.co.kr o chatea por KakaoTalk.',
      'cs.catLabel': 'Tema',
      'cs.cat0': 'Reserva · pago',
      'cs.cat1': 'Tour K-Food · grupos',
      'cs.cat2': 'Ruta de Artesanos · tour a medida',
      'cs.cat3': 'VIP · embajadas · factura B2G',
      'cs.cat4': 'Otros',
      'cs.titleLabel': 'Asunto',
      'cs.titlePh': 'Asunto de tu consulta',
      'cs.contactLabel': 'Contacto (correo o teléfono)',
      'cs.contactPh': 'Correo o teléfono con prefijo internacional',
      'cs.bodyLabel': 'Mensaje',
      'cs.bodyPh': 'Cuéntanos tus fechas, número de personas, país y qué te gustaría saber.',
      'cs.submit': 'Enviar consulta',
      'cs.recentTitle': 'Consultas recientes',
      'cs.recentEmpty': 'Aún no hay consultas.',
      'cs.statusReceived': 'Recibida',
      'cs.contactTitle': 'Contacto',
      'cs.phoneLabel': 'Línea internacional · TREVIA Co., Ltd.',
      'cs.emailLabel': 'Correo',
      'cs.phone2Label': 'Línea directa internacional',
      'cs.ytLabel': 'tvi트비 en YouTube',
      'cs.company': 'tvi트비 es la marca de Korea inbound de TREVIA Co., Ltd. (Seúl). El teléfono, el correo y KakaoTalk conectan con la central de la empresa.',
      'cs.kakaoLabel': 'Consulta por KakaoTalk',
      'cs.kakaoName': 'TREVIA Travel · 트레비아여행사',
      'cs.kakaoQuick': 'Chatear por KakaoTalk',
      'cs.errTitle': 'Introduce un asunto.',
      'cs.errContact': 'Introduce un correo o un número de teléfono.',
      'cs.errBody': 'Introduce tu mensaje.',
      'cs.successTitle': 'Consulta recibida',
      'cs.successBody': 'Nuestro equipo te responderá en menos de 24 horas (KST). Puedes revisar esta consulta en Mis solicitudes.',
      'cs.viewMy': 'Ver mis consultas',
      'common.close': 'Cerrar',
      'common.required': 'Obligatorio',
      'guides.title': 'Conoce a nuestros guías y mascotas',
      'guides.sub': 'tvi트비 viaja con una narradora de IA y dos mascotas: Daon, Pyobi y Kkabi. Ellos guían cada tour, explican lo que ves y añaden una pizca de humor.',
      'guides.daon.name': 'Daon',
      'guides.daon.role': 'Narradora y guía de IA',
      'guides.daon.desc': 'La voz y el rostro de tvi트비: una narradora de IA que presenta los sabores, los artesanos y las vistas nocturnas de Corea.',
      'guides.pyobi.name': 'Pyobi',
      'guides.pyobi.role': 'Mascota · Pantera negra',
      'guides.pyobi.desc': 'Una alegre pantera negra con la Osa Mayor en el costado: una exploradora amante de los snacks que convierte cada parada en una aventura.',
      'guides.kkabi.name': 'Kkabi',
      'guides.kkabi.role': 'Mascota · Urraca',
      'guides.kkabi.desc': 'Una urraca ingeniosa que conoce cada ruta y cada dato: la guía ambulante del equipo y su toque de realidad.',
      'guides.lineupAlt': 'El equipo de tvi트비: Pyobi, Kkabi y Daon con hanbok y ropa de viaje',
      'guides.lineupCap': 'Pyobi, Kkabi y Daon: con hanbok en la Ruta de Maestros K y con ropa de viaje en el tour K-Food.',
      'goods.title': 'Productos oficiales',
      'goods.sub': 'Productos de personajes de Pyobi y Kkabi, y el emblema de tvi트비: pequeños recuerdos de tu viaje a Corea. Haz un pedido anticipado o pídenos una cotización.',
      'goods.tag': 'Consulta / reserva',
      'goods.cta': 'Detalles',
      'goods.specTitle': 'Especificación propuesta',
      'goods.notice': 'El precio se confirma con tu pedido: esto es una consulta de reserva anticipada y en esta página no se realiza ningún pago. Indícanos el artículo, la cantidad y el país de entrega, y nuestro equipo responderá en menos de 24 horas (KST).',
      'goods.kakaoBtn': 'Preguntar por KakaoTalk',
      'goods.mailBtn': 'Consultar por correo',
      'goods.mailSubject': 'tvi트비 · Consulta sobre productos oficiales',
      'goods.mailBody': 'Hola equipo de tvi트비:\n\nMe gustaría consultar sobre / reservar: {item}\n\n- Cantidad:\n- País de entrega:\n\nGracias.',
      'goods.bannerTitle': 'Reservas anticipadas y consultas de grupo',
      'goods.bannerSub': 'Recuerdos para estudiantes del tour K-Food, kits de bienvenida para grupos de la Ruta de Maestros K o un solo souvenir: escríbenos por KakaoTalk o por correo y te confirmaremos disponibilidad y precio.',
      'footer.desc': 'Korea inbound de TREVIA Co., Ltd. (fundada en 2011): tours de fábricas y medios K-Food, ruta de patrimonio y artesanos de Iksan y concierge privado VIP y para embajadas, para huéspedes internacionales.',
      'footer.phone': 'Línea internacional · TREVIA Co., Ltd.',
      'footer.email': 'Correo',
      'footer.ytSmall': 'Canal oficial de YouTube',
      'footer.kakao': 'Consulta por KakaoTalk',
      'footer.companyInfo': 'TREVIA Co., Ltd. · CEO Lim Hee-sung · N.º de registro mercantil 109-86-28731 · 14F-7, Seongwoo Bldg., 49 Mapo-daero, Mapo-gu, Seúl, Corea',
      'footer.disclaimer': 'tvi트비 es la marca de viajes Korea inbound de TREVIA Co., Ltd. (fundada en 2011). Los precios mostrados son orientativos y se confirman en tu cotización por escrito. En esta página no se realiza ningún pago: tras confirmar el itinerario, enviamos un enlace de pago seguro (Visa · Mastercard · JCB · Amex · PayPal) o una factura oficial B2G para transferencia bancaria.',
      'footer.pay': 'Medios de pago: Visa · Mastercard · JCB · Amex · PayPal · Wire Transfer (B2G)',
      'footer.credits': 'Créditos de imagen: Pagoda de piedra de Mireuksaji — LandAndTree (CC BY-SA 4.0, Wikimedia Commons, recortada y redimensionada) · Gwangandaegyo — lumoplank (CC0 1.0) · Haeundae — 최경이 (KOGL Type 1) · Marine City — Jeena Paradies (CC BY 2.0) · Imágenes de Harim y de marca — TREVIA Co., Ltd. · tvi트비',
      'dock.aria': 'Menú rápido',
      'dock.programs': 'Programas',
      'dock.support': 'Ayuda',
      'dock.my': 'Solicitudes',
      'dock.call': 'Llamar',
      'dock.kakao': 'KakaoTalk',
      'my.title': 'Mis solicitudes y consultas',
      "lk.title": "Consulta el estado en tiempo real",
      "lk.sub": "¿Ya enviaste tu solicitud? Introduce tu número de referencia y el correo o teléfono que usaste para ver el estado actualizado.",
      "lk.refLabel": "N.º de referencia / código de vale",
      "lk.refPh": "Ej. TVI-MUD-20261229-A1B2",
      "lk.contactLabel": "Correo o teléfono",
      "lk.contactPh": "El correo o teléfono que indicaste",
      "lk.btn": "Consultar estado",
      "lk.checking": "Consultando…",
      "lk.errRef": "Introduce tu número de referencia.",
      "lk.errContact": "Introduce el correo o teléfono que usaste.",
      "lk.notFound": "No encontramos ninguna solicitud con ese número y contacto. Revísalos e inténtalo de nuevo.",
      "lk.netErr": "No se pudo consultar el estado ahora mismo. Inténtalo de nuevo en un momento.",
      "lk.voucherKind": "MyeongDong Mud Spa · vale de 10 %",
      "lk.bookingKind": "Solicitud de reserva / cotización",
      "lk.ref": "Referencia",
      "lk.date": "Fecha preferida",
      "lk.people": "Personas",
      "lk.total": "Importe",
      "lk.pending": "Cotización tras revisión",
      "lk.sNotVisited": "Aún sin visitar",
      "lk.sVisited": "Visitado",
      "lk.sCancelled": "Cancelado",
      "lk.sNew": "Recibido",
      "lk.sQuoteSent": "Cotización enviada",
      "lk.sConfirmed": "Confirmado",
      "lk.sDone": "Completado",
      "lk.sHold": "En espera",
      "lk.sChecking": "En revisión",
      'my.tabBookings': 'Solicitudes',
      'my.tabInquiries': 'Cotizaciones',
      'my.tabCs': '1:1',
      'my.tabVouchers': 'Vales',
      'my.emptyVouchers': 'Aún no tienes vales. Emite un vale de descuento del 10 % desde el programa MyeongDong Mud Spa.',
      'my.noVoucher': 'N.º de vale',
      'my.viewVoucher': 'Ver vale',
      'my.statusIssued': 'Emitido',
      'my.course': 'Curso',
      'my.visitDate': 'Fecha de visita',
      'my.note': 'Esta lista muestra las solicitudes guardadas en este dispositivo. Una reserva queda confirmada solo cuando nuestro equipo te envía el itinerario y un enlace de pago seguro.',
      'my.emptyBookings': 'Aún no hay solicitudes de plaza.',
      'my.emptyInquiries': 'Aún no hay consultas de cotización.',
      'my.emptyCs': 'Aún no hay consultas 1:1.',
      'my.go': 'Ver programas',
      'my.statusReceived': 'Recibida',
      'my.statusCancelled': 'Cancelada',
      'my.cancel': 'Cancelar solicitud',
      'my.cancelQ': '¿Cancelar esta solicitud? Su estado pasará a Cancelada y no se puede deshacer.',
      'my.cancelYes': 'Sí, cancelar',
      'my.cancelNo': 'Mantenerla',
      'my.cancelToast': 'Solicitud cancelada.',
      'my.noBook': 'N.º de reserva',
      'my.noInq': 'N.º de consulta',
      'my.noCs': 'N.º de solicitud',
      'my.product': 'Programa',
      'my.date': 'Salida',
      'my.people': 'Personas',
      'my.total': 'Total',
      'my.orderer': 'Titular',
      'my.contact': 'Contacto',
      'my.created': 'Recibida',
      'my.requests': 'Peticiones',
      'my.wishDate': 'Fecha preferida',
      'my.vtype': 'Tipo de visitante',
      'my.pay': 'Facturación',
      'my.affil': 'Organización',
      'my.category': 'Tema',
      'my.titleL': 'Asunto',
      'my.bodyL': 'Mensaje',
      'my.noneDate': 'Sin definir',
      'my.email': 'Correo',
      'my.grade': 'Curso',
      'd.formBadge': 'Respuesta en 24 h',
      'd.payNote': 'En esta página no se requiere ningún pago en línea por adelantado. Tras confirmar el itinerario, enviamos un enlace de pago seguro (Visa · Mastercard · JCB · Amex · PayPal) o una factura oficial B2G para transferencia bancaria.',
      'd.payMethodsLabel': 'Medios de pago',
      'd.payMethods': 'Visa · Mastercard · JCB · Amex · PayPal · Wire Transfer (B2G)',
      'd.indicative': 'orientativo',
      'd.totalLabel': 'Total',
      'd.nameLabelBook': 'Nombre del titular',
      'd.nameLabelInq': 'Nombre',
      'd.phoneLabel': 'Teléfono (con prefijo internacional)',
      'd.contactLabel': 'Contacto (correo o teléfono)',
      'd.emailLabel': 'Correo',
      'd.gradeLabel': 'Curso del participante (opcional)',
      'd.gradeOpt': 'Sin seleccionar',
      'd.grade0': '5.º grado',
      'd.grade1': '6.º grado',
      'd.grade2': '7.º grado',
      'd.grade3': '8.º grado',
      'd.grade4': '9.º grado',
      'd.grade5': 'Mixto',
      'd.noteLabel': 'Peticiones (opcional)',
      'd.notePhBook': 'Alergias, necesidades alimentarias, accesibilidad o cualquier otra cosa que debamos saber.',
      'd.notePhInq': 'Curso preferido, fechas, peticiones de comida o vehículo, idioma de interpretación: lo que desees.',
      'd.submitBook': 'Enviar solicitud de plaza',
      'd.submitInq': 'Solicitar cotización',
      'd.wishDateLabel': 'Fecha preferida (opcional)',
      'd.vtypeLabel': 'Tipo de visitante',
      'd.vtype0': 'Viajero individual',
      'd.vtype1': 'Grupo de familiares · amigos',
      'd.vtype2': 'Grupo escolar · educativo',
      'd.vtype3': 'Agencia de viajes · institución',
      'd.payLabel': 'Tipo de facturación',
      'd.pay0': 'B2G Official',
      'd.pay1': 'B2C Private',
      'd.pay2': 'Decidir tras consulta',
      'd.affilLabel': 'Organización (opcional)',
      'd.affilPh': 'Embajada, ministerio u organización',
      'd.chooseOpt': 'Selecciona una opción',
      'd.errName': 'Introduce un nombre.',
      'd.errPhone': 'Introduce un teléfono con prefijo internacional.',
      'd.errContact': 'Introduce un correo o un teléfono válido.',
      'd.errEmail': 'Revisa la dirección de correo.',
      'd.errDate': 'Elige una fecha de salida.',
      'd.errBody': 'Describe tu solicitud.',
      'd.successBookTitle': 'Solicitud de plaza recibida',
      'd.successBookBody': 'Nuestro equipo te escribirá en menos de 24 horas (KST) con la confirmación y un enlace de pago seguro. Puedes revisar o cancelar esta solicitud en Mis solicitudes.',
      'd.successInqTitle': 'Solicitud de cotización recibida',
      'd.successInqBody': 'Nuestro equipo responderá en menos de 24 horas (KST) con un itinerario y una cotización a medida. Puedes revisar esta solicitud en Mis solicitudes.',
      'd.viewMy': 'Ver mis solicitudes',
      'd.continue': 'Seguir explorando',
      'd.galleryTitle': 'Galería',
      'd.peopleUnit': 'personas',
      'cs.successTitleMail': 'Consulta lista',
      'cs.successBodyMail': 'Tu consulta se ha guardado en este dispositivo. Pulsa el botón de abajo para enviarla a nuestro equipo: respondemos en menos de 24 horas (KST).',
      'd.successBookTitleMail': 'Solicitud de plaza lista',
      'd.successBookBodyMail': 'Tu solicitud se ha guardado en este dispositivo. Pulsa el botón de abajo para enviarla a nuestro equipo: respondemos en menos de 24 horas (KST) con la confirmación y un enlace de pago seguro.',
      'd.successInqTitleMail': 'Solicitud de cotización lista',
      'd.successInqBodyMail': 'Tu solicitud se ha guardado en este dispositivo. Pulsa el botón de abajo para enviarla a nuestro equipo: respondemos en menos de 24 horas (KST) con un itinerario y una cotización a medida.',
      'mail.btn': 'Enviar por correo',
      'video.play': 'Reproducir vídeo',
      'video.watchOnYt': 'Ver en YouTube',
      'video.heroKicker': 'tvi트비 film',
      'video.heroCap': 'K-Food Factory & Media Tour — Harim Chicken Road (tvi트비 official film)',
      'video.heroPosterAlt': 'Harim Chicken Road tour — tvi트비 film cover',
      'video.channelTitle': 'tvi트비 on YouTube',
      'video.channelSub': 'Busan Year-End Night Jazz — the latest short on the tvi트비 channel.',
      'video.channelPosterAlt': 'Busan Year-End Night Jazz — tvi트비 short film cover',
      'video.visitChannel': 'Visit the tvi트비 channel',
      'film.kicker': 'Film oficial',
      'film.title': 'Tour de fábrica y medios K-Food',
      'film.sub': 'Un día dentro del grupo Harim con el equipo de tvi트비: del corral de pollos a la mesa familiar.',
      'channels.aria': 'Canales oficiales de redes sociales',
      'channels.kicker': 'Canales oficiales',
      'channels.sub': 'Vídeos diarios, historias de viaje y avisos en nuestros canales oficiales.',
      'channels.instagram': 'Instagram',
      'channels.blog': 'Blog de Naver',
      'channels.youtube1': 'YouTube · tvi트비',
      'channels.youtube2': 'YouTube · TREVIA TV',
      'channels.kakao': 'KakaoTalk',
      'channels.clip': 'Naver Clip',
      'channels.soonTag': 'Pronto',
      'channels.instaSoon': 'El enlace oficial de Instagram estará disponible pronto; contáctanos por KakaoTalk o correo.',
      'channels.instaAria': 'Instagram oficial de TREVIA (próximamente)',
      'float.top': 'Volver arriba',
      'hotels.kicker': 'Estancias y resorts',
      'hotels.title': 'Canales oficiales de hoteles y resorts',
      'hotels.sub': 'Viajes de luna de miel y resorts de lujo operados directamente por TREVIA: descubre nuestros canales oficiales de hoteles y resorts.',
      'hotels.cta': 'Visitar canal oficial',
      'hotels.t1.eyebrow': 'Sitio oficial',
      'hotels.t1.title': 'TREVIA Official',
      'hotels.t1.desc': 'Viajes de luna de miel y resorts de lujo — Maldivas · Cancún · Hawái · Bali · Koh Samui — en la web oficial de TREVIA.',
      'hotels.t2.eyebrow': 'Especialista en Maldivas',
      'hotels.t2.title': 'Hi Maldives',
      'hotels.t2.desc': 'El canal oficial de TREVIA para hoteles y resorts de Maldivas: guías de resort, villas sobre el agua y paquetes.',
      'hotels.t3.eyebrow': 'Blog oficial',
      'hotels.t3.title': 'Hi Maldives Blog',
      'hotels.t3.desc': 'Visitas reales y reseñas de nuevos resorts y villas sobre el agua, en el blog oficial Hi Maldives.',
      'board.title': 'Novedades e historias',
      'board.sub': 'Anuncios oficiales, guías de viaje y las últimas novedades de tvi트비.',
      'board.write': 'Escribir consulta',
      'board.tabsAria': 'Categorías del tablero',
      'board.tabAll': 'Todo',
      'board.tabNotice': 'Avisos',
      'board.tabReview': 'Reseñas',
      'board.tabInfo': 'Info de viaje',
      'board.empty': 'Todavía no hay publicaciones en esta categoría.',
      'board.readMore': 'Leer más',
      'board.related': 'Enlace relacionado',
      'board.inquiry': 'Preguntar sobre esto',
      'board.about': 'Información',
      'board.linkCardTitle': 'TREVIA official reviews',
      'board.linkCardSub': 'Read travel reviews on the official TREVIA website',
      'board.typeNotice': 'Aviso',
      'board.typeReview': 'Reseña',
      'board.typeInfo': 'Info de viaje',
      'hotels.partnersKicker': 'Socios globales',
      'hotels.partnersTitle': 'Cadenas hoteleras asociadas globales',
      'hotels.partnersSub': 'Marcas hoteleras globales para itinerarios de resort y luna de miel: toca una tarjeta para ampliar.',
      'hotels.partnersAria': 'Cadenas hoteleras asociadas globales',
      'hotels.zoomHint': 'Ampliar',
      'ny.eyebrow': '2027 · Año de la Oveja Roja',
      'ny.title': 'Felicitación de Año Nuevo 2027',
      'ny.sub': 'Le deseamos alegría, buena salud y un maravilloso viaje por Corea.',
      'ny.date': '31 de diciembre de 2026',
      'ny.viewCard': 'Ver la tarjeta de Año Nuevo 2027',
      'ny.dialogLabel': 'tvi트비 · TREVIA KOREA — Felicitación de Año Nuevo 2027',
      'ny.imgAlt': 'Tarjeta de Año Nuevo 2027 de tvi트비 · TREVIA KOREA — Feliz Año Nuevo, Año de la Oveja Roja',
      'ny.hideToday': 'No mostrar hoy'
    },

    /* ============================ JAPANESE ============================ */
    ja: {
      'brand.aria': 'tvi트비 ホーム',
      'nav.aria': 'メインメニュー',
      'nav.programs': 'プログラム',
      'nav.myeongin': 'K-名人ロード',
      'nav.vip': 'VIPコンシェルジュ',
      'nav.goods': 'グッズ',
      'nav.support': 'サポート',
      'nav.my': 'お申込み',
      'lang.aria': '言語',

      'hero.label': 'tvi트비 · 韓国インバウンド · 2011年設立',
      'hero.h1': '<span class="h1-main">品格でひらく、韓国の旅</span><span class="hl">家族・教育団体・大使館VIPの公式インバウンド</span>',
      'hero.lead': '2011年設立 — ハリム Kフード工場・メディア見学、益山の歴史と伝統職人、VIP・大使館専用コンシェルジュを (株)トレビアがご案内します。',
      'hero.cta1': 'プログラムを見る',
      'hero.cta2': '見積りを依頼',
      'hero.note': '事前のお支払いは不要 · 24時間以内（KST）にご返信します',
      'hero.imgAlt': 'tvi트비 ブランドバナー — Kフード 工場・メディアツアー・K-名人ロード・旅の音楽',
      'hero.figcap': 'tvi트비 — Kフード 工場・メディアツアー · K-名人ロード · 旅の音楽',
      'hero.badge1': '2011年設立 · (株)トレビア',
      'hero.badge2': '海外・団体ツアー15年の実績',
      'hero.badge3': 'モルディブ・ハネムーン専門',
      'hero.soundOn': '音を出す',
      'hero.soundOff': 'ミュート',

      'catalog.title': 'tvi트비 プログラム',
      'catalog.sub': '韓国を体験する四つのプログラム — 次世代のための工場・メディア見学、歴史と伝統職人のロード、VIPプライベートコンシェルジュ、そしてtvi트비のお客様が10%オフになる明洞マッドスパ。',
      'catalog.tabsAria': 'プログラムのカテゴリ',
      'catalog.all': 'すべて',
      'catalog.kfood': 'Kフード 工場・メディア',
      'catalog.myeongin': 'K-名人ロード',
      'catalog.vip': 'VIP・大使館',
      'catalog.wellness': 'Kウェルネス・スパ',
      'catalog.empty': 'このカテゴリのプログラムは準備中です。',

      'steps.title': 'ご利用の流れ',
      'steps.sub': 'プログラム選びから安全なお支払いまで、3ステップ。',
      'steps.1.t': '日程・人数を選ぶ',
      'steps.1.d': 'Kフードツアーは水曜の出発日と人数を選ぶと、合計金額（KRW・参考USD併記）が自動計算されます。',
      'steps.2.t': 'お席のリクエスト・見積り依頼を送る',
      'steps.2.d': 'ご希望の日程・人数・連絡先をご記入ください。担当者がすべてのご依頼を確認し、24時間以内（KST）にオーダーメイドの日程とお見積りをご案内します。',
      'steps.3.t': 'ご確認・安全なお支払い',
      'steps.3.d': '日程をご確認いただいた後、安全な決済リンク（Visa / Mastercard / JCB / Amex・PayPal）またはB2G向けの正式な請求書（銀行振込）をお送りします。このページでの事前決済は不要です。',

      'cs.title': 'サポート',
      'cs.sub': '英語・日本語・中国語・スペイン語・韓国語の多言語サポート — 集合場所やビザからB2Gの請求書まで、海外のお客様のご質問にお答えします。',
      'cs.faqTitle': 'よくある質問',
      'cs.formTitle': '1:1 お問い合わせ',
      'cs.badge': '24時間以内に返信',
      'cs.formNote': '英語・日本語・中国語・スペイン語・韓国語の多言語チームがすべてのお問い合わせを確認し、24時間以内（KST）にご返信します。お急ぎの場合は +82-2-1644-6681、all@trevia.co.kr、または KakaoTalk までご連絡ください。',
      'cs.catLabel': 'お問い合わせ種別',
      'cs.cat0': '予約・決済',
      'cs.cat1': 'Kフードツアー・団体',
      'cs.cat2': 'K-名人ロード・カスタムツアー',
      'cs.cat3': 'VIP・大使館・B2G請求書',
      'cs.cat4': 'その他',
      'cs.titleLabel': '件名',
      'cs.titlePh': 'お問い合わせの件名をご記入ください',
      'cs.contactLabel': '連絡先（メールまたは電話）',
      'cs.contactPh': 'メールまたは国番号付き電話番号',
      'cs.bodyLabel': 'お問い合わせ内容',
      'cs.bodyPh': 'ご希望の日程・人数・国名・ご質問をご記入ください。',
      'cs.submit': 'お問い合わせを送信',
      'cs.recentTitle': '最近のお問い合わせ',
      'cs.recentEmpty': 'まだお問い合わせはありません。',
      'cs.statusReceived': '受付済み',
      'cs.contactTitle': 'お問い合わせ先',
      'cs.phoneLabel': '国際電話 · (株)トレビア',
      'cs.emailLabel': 'メール',
      'cs.ytLabel': 'tvi트비 YouTube',
      'cs.company': 'tvi트비は(株)トレビア（ソウル）が運営する韓国インバウンドブランドです。電話・メール・KakaoTalkは会社の代表窓口につながります。',
      'cs.kakaoLabel': 'KakaoTalk お問い合わせ',
      'cs.kakaoName': 'トレビア旅行 · 트레비아여행사',
      'cs.kakaoQuick': 'KakaoTalkで相談',
      'cs.errTitle': '件名をご記入ください。',
      'cs.errContact': 'メールアドレスまたは電話番号をご記入ください。',
      'cs.errBody': 'お問い合わせ内容をご記入ください。',
      'cs.successTitle': 'お問い合わせを受付しました',
      'cs.successBody': '24時間以内（KST）に担当者よりご返信します。「お申込み」から内容を確認できます。',
      'cs.viewMy': 'お問い合わせ履歴を見る',

      'common.close': '閉じる',
      'common.required': '必須',

      'guides.title': 'ガイド＆マスコット紹介',
      'guides.sub': 'tvi트비 の旅には、AIナレーターのダオンと2匹のマスコット、ピョビ・カビが同行します。ツアーを案内し、見どころを伝え、ちょっとした笑いも添えてくれます。',
      'guides.daon.name': 'ダオン',
      'guides.daon.role': 'AIナレーター・ガイド',
      'guides.daon.desc': 'tvi트비 の声と顔。韓国の食、職人、夜景を紹介するAIナレーターです。',
      'guides.pyobi.name': 'ピョビ',
      'guides.pyobi.role': 'マスコット · クロヒョウ',
      'guides.pyobi.desc': '北斗七星が目印の元気なクロヒョウ。おやつ大好きな冒険家で、立ち寄る場所すべてを冒険に変えます。',
      'guides.kkabi.name': 'カビ',
      'guides.kkabi.role': 'マスコット · カササギ',
      'guides.kkabi.desc': '抜け目のないカササギ。ルートも情報も知り尽くした、一行の歩くガイドブック兼ツッコミ役です。',
      'guides.lineupAlt': 'tvi트비 クルー — ピョビ、カビ、そして韓服と旅姿のダオン',
      'guides.lineupCap': 'ピョビ、カビ、ダオン。K-名人ロードでは韓服、Kフードツアーでは旅装で登場します。',

      'goods.title': 'オフィシャルグッズ',
      'goods.sub': 'ピョビ・カビのキャラクターグッズと tvi트비 クレスト。韓国の旅の小さな記念に。ご予約・お見積りはお気軽にお問い合わせください。',
      'goods.tag': 'お問い合わせ / 予約',
      'goods.cta': '詳細',
      'goods.specTitle': '仕様（案）',
      'goods.notice': '価格はご注文時に確定します。このページは予約・お問い合わせのみで、決済は発生しません。商品名・数量・お届け先の国をご記入いただければ、24時間以内（KST）に担当者よりご連絡します。',
      'goods.kakaoBtn': 'KakaoTalkで問い合わせ',
      'goods.mailBtn': 'メールで問い合わせ',
      'goods.mailSubject': 'tvi트비 · オフィシャルグッズのお問い合わせ',
      'goods.mailBody': 'tvi트비 チームのみなさま\n\n以下について問い合わせ・予約を希望します：{item}\n\n- 数量：\n- お届け先の国：\n\nよろしくお願いいたします。',
      'goods.bannerTitle': 'ご予約・団体のお問い合わせ',
      'goods.bannerSub': 'Kフードツアーに参加する学生への記念品、K-名人ロード団体向けのウェルカムキット、ひとつだけの記念品まで。KakaoTalkまたはメールでご連絡ください。在庫と価格を確認してご案内します。',

      'footer.desc': '(株)トレビア（2011年設立）の韓国インバウンドブランド。海外からのお客様へ、Kフード 工場・メディアツアー、益山の歴史と伝統職人のロード、VIP・大使館プライベートコンシェルジュをご案内します。',
      'footer.phone': '国際電話 · (株)トレビア',
      'footer.email': 'メールでのお問い合わせ',
      'footer.ytSmall': '公式YouTubeチャンネル',
      'footer.kakao': 'KakaoTalk お問い合わせ',
      'footer.companyInfo': '(株)トレビア · 代表 イム・ヒソン · 事業者登録番号 109-86-28731 · ソウル市麻浦区麻浦大路49 ソンウビルディング14階7号',
      'footer.disclaimer': 'tvi트비は(株)トレビア（2011年設立）の韓国インバウンドブランドです。表示価格は参考値であり、正式なお見積書にて確定します。このページでは決済は発生しません。日程確定後、安全な決済リンク（Visa · Mastercard · JCB · Amex · PayPal）またはB2G向けの正式な請求書（銀行振込）をお送りします。',
      'footer.pay': '決済方法：Visa · Mastercard · JCB · Amex · PayPal · Wire Transfer（B2G）',
      'footer.credits': '写真出典：弥勒寺址 石塔 — LandAndTree（CC BY-SA 4.0, Wikimedia Commons, トリミング・リサイズ）・広安大橋 — lumoplank（CC0 1.0）・海雲台 — チェ・ギョンイ（KOGL第1類型）・マリンシティ — Jeena Paradies（CC BY 2.0）・ハリム現場およびブランド画像 — (株)トレビア・tvi트비',

      'dock.aria': 'クイックメニュー',
      'dock.programs': 'プログラム',
      'dock.support': 'サポート',
      'dock.my': 'お申込み',
      'dock.call': '電話',
      'dock.kakao': 'KakaoTalk',

      'my.title': 'お申込み・お問い合わせ',

      "lk.title": "現在のステータスを確認",

      "lk.sub": "お申込み済みの方は、受付番号とご入力のメールアドレスまたは電話番号で最新のステータスを確認できます。",

      "lk.refLabel": "受付番号 / バウチャー番号",

      "lk.refPh": "例：TVI-MUD-20261229-A1B2",

      "lk.contactLabel": "メールアドレスまたは電話番号",

      "lk.contactPh": "ご入力のメールアドレス・電話番号",

      "lk.btn": "ステータスを確認",

      "lk.checking": "確認中…",

      "lk.errRef": "受付番号を入力してください。",

      "lk.errContact": "ご入力のメールアドレスまたは電話番号を入力してください。",

      "lk.notFound": "受付番号と連絡先が一致するお申込みが見つかりませんでした。ご確認のうえ、もう一度お試しください。",

      "lk.netErr": "現在ステータスを確認できません。しばらくしてから再度お試しください。",

      "lk.voucherKind": "MyeongDong Mud Spa · 10%割引バウチャー",

      "lk.bookingKind": "予約・見積もりお申込み",

      "lk.ref": "受付番号",

      "lk.date": "ご希望日",

      "lk.people": "人数",

      "lk.total": "金額",

      "lk.pending": "内容確認後に見積もり",

      "lk.sNotVisited": "未訪問",

      "lk.sVisited": "来店済み",

      "lk.sCancelled": "キャンセル",

      "lk.sNew": "受付済み",

      "lk.sQuoteSent": "見積もり送付済み",

      "lk.sConfirmed": "確定",

      "lk.sDone": "完了",

      "lk.sHold": "保留",

      "lk.sChecking": "確認中",
      'my.tabBookings': '予約',
      'my.tabInquiries': '見積',
      'my.tabCs': '1:1',
      'my.tabVouchers': 'バウチャー',
      'my.emptyVouchers': 'まだバウチャーはありません。MyeongDong Mud Spa プログラムから10%割引バウチャーを発行できます。',
      'my.noVoucher': 'バウチャー番号',
      'my.viewVoucher': 'バウチャーを見る',
      'my.statusIssued': '発行済み',
      'my.course': 'コース',
      'my.visitDate': 'ご希望日',
      'my.note': 'この一覧はこの端末に保存されたご依頼の履歴です。担当者が日程と安全なお支払いリンクをお送りした時点で予約が確定します。',
      'my.emptyBookings': 'まだお申込みはありません。',
      'my.emptyInquiries': 'まだ見積お問い合わせはありません。',
      'my.emptyCs': 'まだ1:1お問い合わせはありません。',
      'my.go': 'プログラムを見る',
      'my.statusReceived': '受付済み',
      'my.statusCancelled': 'キャンセル済み',
      'my.cancel': 'お申込みをキャンセル',
      'my.cancelQ': 'このお申込みをキャンセルしますか？ステータスが「キャンセル済み」に変わり、元に戻せません。',
      'my.cancelYes': 'キャンセルする',
      'my.cancelNo': 'そのままにする',
      'my.cancelToast': 'お申込みをキャンセルしました。',
      'my.noBook': '予約番号',
      'my.noInq': 'お問い合わせ番号',
      'my.noCs': '受付番号',
      'my.product': 'プログラム',
      'my.date': '出発日',
      'my.people': '人数',
      'my.total': '合計金額',
      'my.orderer': 'ご予約者名',
      'my.contact': '連絡先',
      'my.created': '受付日時',
      'my.requests': 'ご要望',
      'my.wishDate': 'ご希望日',
      'my.vtype': '訪問タイプ',
      'my.pay': '決済区分',
      'my.affil': '所属',
      'my.category': 'お問い合わせ種別',
      'my.titleL': '件名',
      'my.bodyL': '内容',
      'my.noneDate': '未定',
      'my.email': 'メール',
      'my.grade': '学年',

      'd.formBadge': '24時間以内に返信',
      'd.payNote': 'このページでの事前のオンライン決済は不要です。日程確定後、安全な決済リンク（Visa · Mastercard · JCB · Amex · PayPal）またはB2G向けの正式な請求書（銀行振込）をお送りします。',
      'd.payMethodsLabel': '決済方法',
      'd.payMethods': 'Visa · Mastercard · JCB · Amex · PayPal · Wire Transfer（B2G）',
      'd.indicative': '参考値',
      'd.totalLabel': '合計金額',
      'd.nameLabelBook': 'ご予約者名',
      'd.nameLabelInq': 'お名前',
      'd.phoneLabel': '電話番号（国番号付き）',
      'd.contactLabel': '連絡先（メールまたは電話）',
      'd.emailLabel': 'メール',
      'd.gradeLabel': '参加者の学年（任意）',
      'd.gradeOpt': '選択しない',
      'd.grade0': '小5',
      'd.grade1': '小6',
      'd.grade2': '中1',
      'd.grade3': '中2',
      'd.grade4': '中3',
      'd.grade5': '混合',
      'd.noteLabel': 'ご要望（任意）',
      'd.notePhBook': 'アレルギー、食事制限、バリアフリーなど、お知らせいただきたい内容をご記入ください。',
      'd.notePhInq': 'ご希望のコース、日程、食事・車両のご要望、通訳言語などをご記入ください。',
      'd.submitBook': 'お席をリクエスト',
      'd.submitInq': '見積りを依頼',
      'd.wishDateLabel': 'ご希望日（任意）',
      'd.vtypeLabel': '訪問タイプ',
      'd.vtype0': '個人旅行者',
      'd.vtype1': '家族・友人グループ',
      'd.vtype2': '学校・教育団体',
      'd.vtype3': '旅行会社・機関',
      'd.payLabel': '決済区分',
      'd.pay0': 'B2G Official（公務）',
      'd.pay1': 'B2C Private（私費）',
      'd.pay2': '相談して決定',
      'd.affilLabel': '所属（任意）',
      'd.affilPh': '大使館・省庁・機関名',
      'd.chooseOpt': '選択してください',
      'd.errName': 'お名前をご記入ください。',
      'd.errPhone': '国番号付きの電話番号をご記入ください。',
      'd.errContact': '有効なメールアドレスまたは電話番号をご記入ください。',
      'd.errEmail': 'メールアドレスの形式をご確認ください。',
      'd.errDate': '出発日を選択してください。',
      'd.errBody': 'ご要望をご記入ください。',
      'd.successBookTitle': 'お席のリクエストを受付しました',
      'd.successBookBody': '24時間以内（KST）に、確定のご案内と安全な決済リンクをメールでお送りします。「お申込み」から内容の確認・キャンセルができます。',
      'd.successInqTitle': '見積りのご依頼を受付しました',
      'd.successInqBody': '24時間以内（KST）に、オーダーメイドの日程とお見積りをご返信します。「お申込み」から内容を確認できます。',
      'd.viewMy': 'お申込みを見る',
      'd.continue': '続けて受付する',
      'd.galleryTitle': 'ギャラリー',
      'd.peopleUnit': '名',
      'cs.successTitleMail': 'お問い合わせの準備ができました',
      'cs.successBodyMail': 'お問い合わせ内容はこの端末に保存されました。下のボタンから担当者へ送信してください。24時間以内（KST）にご返信します。',
      'd.successBookTitleMail': 'お席のリクエストの準備ができました',
      'd.successBookBodyMail': 'リクエストはこの端末に保存されました。下のボタンから担当者へ送信してください。24時間以内（KST）に確定のご案内と安全な決済リンクをお送りします。',
      'd.successInqTitleMail': '見積りのご依頼の準備ができました',
      'd.successInqBodyMail': 'ご依頼内容はこの端末に保存されました。下のボタンから担当者へ送信してください。24時間以内（KST）にオーダーメイドの日程とお見積りをご返信します。',
      'mail.btn': 'メールで送信',
      'nav.board': 'お知らせ',
      'video.play': '動画を再生',
      'video.watchOnYt': 'YouTubeで見る',
      'video.heroKicker': 'tvi트비 フィルム',
      'video.heroCap': 'Kフード 工場・メディアツアー — ハリム チキンロード（tvi트비 公式フィルム）',
      'video.heroPosterAlt': 'ハリム チキンロード見学 — tvi트비 フィルムのカバー',
      'video.channelTitle': 'YouTubeのtvi트비',
      'video.channelSub': '釜山の年末夜景ジャズ — tvi트비 チャンネルの最新ショート。',
      'video.channelPosterAlt': '釜山の年末夜景ジャズ — tvi트비 ショートのカバー',
      'video.visitChannel': 'tvi트비 チャンネルへ',
      'film.kicker': '公式フィルム',
      'film.title': 'Kフード 工場・メディアツアー',
      'film.sub': 'tvi트비 取材チームと歩くハリムグループの一日 — チキンロードから食卓まで。',
      'channels.aria': '公式SNSチャンネル',
      'channels.kicker': '公式チャンネル',
      'channels.sub': '公式チャンネルで最新のクリップ、旅の便り、お知らせを配信中。',
      'channels.instagram': 'Instagram',
      'channels.blog': 'NAVERブログ',
      'channels.youtube1': 'YouTube · tvi트비',
      'channels.youtube2': 'YouTube · トレビアTV',
      'channels.kakao': 'KakaoTalk',
      'channels.clip': 'NAVERクリップ',
      'channels.soonTag': '準備中',
      'channels.instaSoon': '公式Instagramは準備中です — KakaoTalkまたはメールでお問い合わせください。',
      'channels.instaAria': 'TREVIA 公式Instagram（準備中）',
      'float.top': 'ページの先頭へ',
      'hotels.kicker': 'ステイ＆リゾート',
      'hotels.title': '公式ホテル・リゾートチャンネル',
      'hotels.sub': 'トレビアが直接運営するハネムーン・ラグジュアリーリゾートの旅 — 公式ホテル・リゾートチャンネルをご覧ください。',
      'hotels.cta': '公式チャンネルへ',
      'hotels.t1.eyebrow': '公式サイト',
      'hotels.t1.title': 'TREVIA Official',
      'hotels.t1.desc': 'ハネムーン・ラグジュアリーリゾート（モルディブ・カンクン・ハワイ・バリ・サムイ島）の公式サイト。',
      'hotels.t2.eyebrow': 'モルディブ専門',
      'hotels.t2.title': 'Hi Maldives',
      'hotels.t2.desc': 'トレビアが運営するモルディブの公式ホテル・リゾート専門チャンネル。',
      'hotels.t3.eyebrow': '公式ブログ',
      'hotels.t3.title': 'Hi Maldives Blog',
      'hotels.t3.desc': '新鋭リゾートやウォーターヴィラの実際の訪問記を綴るハイモルディブ公式ブログ。',
      'board.title': 'お知らせ・旅の便り',
      'board.sub': 'tvi트비の公式お知らせ、旅のガイド、最新ニュース。',
      'board.write': 'お問い合わせを書く',
      'board.tabsAria': '掲示板カテゴリ',
      'board.tabAll': 'すべて',
      'board.tabNotice': 'お知らせ',
      'board.tabReview': 'レビュー',
      'board.tabInfo': '旅の情報',
      'board.empty': 'このカテゴリの投稿はまだありません。',
      'board.readMore': '続きを読む',
      'board.related': '関連リンク',
      'board.inquiry': 'これについて問い合わせる',
      'board.about': '詳細',
      'board.linkCardTitle': 'TREVIA 公式レビュー',
      'board.linkCardSub': 'TREVIA 公式サイトで旅行レビューを見る',
      'board.typeNotice': 'お知らせ',
      'board.typeReview': 'レビュー',
      'board.typeInfo': '旅の情報',
      'hotels.partnersKicker': 'グローバルパートナー',
      'hotels.partnersTitle': 'グローバル提携ホテルチェーン',
      'hotels.partnersSub': 'リゾート・ハネムーン日程のためのグローバルホテルブランド — カードをタップすると拡大表示します。',
      'hotels.partnersAria': 'グローバル提携ホテルチェーン',
      'hotels.zoomHint': '拡大',
      'cs.phone2Label': '海外直通',
      'ny.eyebrow': '2027 · 赤い羊の年',
      'ny.title': '2027年 新年のご挨拶',
      'ny.sub': '皆さまの喜びと健康、そして韓国での素晴らしい旅を心よりお祈り申し上げます。',
      'ny.date': '2026年12月31日',
      'ny.viewCard': '2027年 新年カードを見る',
      'ny.dialogLabel': 'tvi트비 · TREVIA KOREA — 2027年 新年のご挨拶',
      'ny.imgAlt': 'tvi트비 · TREVIA KOREA 2027年 新年カード — Happy New Year（赤い羊の年）',
      'ny.hideToday': '今日はもう表示しない'
    },

    /* ============================ CHINESE (Simplified) ============================ */
    zh: {
      'brand.aria': 'tvi트비 首页',
      'nav.aria': '主菜单',
      'nav.programs': '行程项目',
      'nav.myeongin': 'K-名人之路',
      'nav.vip': 'VIP 礼宾',
      'nav.goods': '周边',
      'nav.support': '客服中心',
      'nav.my': '我的申请',
      'lang.aria': '语言',

      'hero.label': 'tvi트비 · 韩国入境游 · 2011年创立',
      'hero.h1': '<span class="h1-main">以格调，开启韩国之旅</span><span class="hl">家庭·教育团体·使馆贵宾的官方入境游</span>',
      'hero.lead': '始于2011年 — TREVIA 股份有限公司为您安排 Harim K-Food 工厂参观、益山历史与匠人之路，以及 VIP 与使馆专属礼宾服务。',
      'hero.cta1': '查看行程',
      'hero.cta2': '申请报价',
      'hero.note': '无需预付 · 24小时内（KST）回复',
      'hero.imgAlt': 'tvi트비 品牌横幅 — K-Food 工厂与媒体之旅 · K-名人之路 · 旅行音乐',
      'hero.figcap': 'tvi트비 — K-Food 工厂与媒体之旅 · K-名人之路 · 旅行音乐',
      'hero.badge1': '2011年创立 · TREVIA 股份有限公司',
      'hero.badge2': '15年全球及团体旅游运营经验',
      'hero.badge3': '马尔代夫 · 蜜月旅行专家',
      'hero.soundOn': '开启声音',
      'hero.soundOff': '静音',

      'catalog.title': 'tvi트비 行程项目',
      'catalog.sub': '四种体验韩国的方式 — 面向青少年的工厂与媒体之旅、历史与传统匠人之路、VIP 私人礼宾服务，以及 tvi트비 宾客可享九折的明洞泥浆水疗。',
      'catalog.tabsAria': '行程类别',
      'catalog.all': '全部',
      'catalog.kfood': 'K-Food 工厂与媒体',
      'catalog.myeongin': 'K-名人之路',
      'catalog.vip': 'VIP 与使馆',
      'catalog.wellness': 'K-康养与水疗',
      'catalog.empty': '该类别暂无行程。',

      'steps.title': '预订流程',
      'steps.sub': '从选择行程到安全支付，只需三步。',
      'steps.1.t': '选择日期与人数',
      'steps.1.d': 'K-Food 之旅选择周三出发日期与人数后，总金额（韩元，附美元参考）会自动计算。',
      'steps.2.t': '提交席位申请或询价',
      'steps.2.d': '请留下日期、人数与联系方式。团队会逐一查看每份申请，并在24小时内（KST）回复定制行程与报价。',
      'steps.3.t': '确认与安全支付',
      'steps.3.d': '行程确认后，我们会发送安全支付链接（Visa · Mastercard · JCB · Amex · PayPal）或 B2G 正式发票（银行转账）。本页面不收取任何预付款。',

      'cs.title': '客服中心',
      'cs.sub': '提供英语、日语、中文、西班牙语与韩语多语种支持 — 从集合地点、签证到 B2G 发票，为海外客户解答疑问。',
      'cs.faqTitle': '常见问题',
      'cs.formTitle': '一对一咨询',
      'cs.badge': '24小时内回复',
      'cs.formNote': '英语、日语、中文、西班牙语与韩语多语种团队会查看每一条咨询，并在24小时内（KST）回复。如有急事，请致电 +82-2-1644-6681、发送邮件至 all@trevia.co.kr，或通过 KakaoTalk 咨询。',
      'cs.catLabel': '咨询类型',
      'cs.cat0': '预订与支付',
      'cs.cat1': 'K-Food 之旅与团体',
      'cs.cat2': 'K-名人之路与定制游',
      'cs.cat3': 'VIP · 使馆 · B2G 发票',
      'cs.cat4': '其他',
      'cs.titleLabel': '主题',
      'cs.titlePh': '请填写咨询主题',
      'cs.contactLabel': '联系方式（邮箱或电话）',
      'cs.contactPh': '邮箱或带国家区号的电话',
      'cs.bodyLabel': '留言内容',
      'cs.bodyPh': '请告知日期、人数、国家及您想了解的内容。',
      'cs.submit': '提交咨询',
      'cs.recentTitle': '最近提交记录',
      'cs.recentEmpty': '暂无咨询记录。',
      'cs.statusReceived': '已受理',
      'cs.contactTitle': '联系方式',
      'cs.phoneLabel': '国际电话 · TREVIA 股份有限公司',
      'cs.emailLabel': '电子邮箱',
      'cs.ytLabel': 'tvi트비 YouTube',
      'cs.company': 'tvi트비 是 TREVIA 股份有限公司（首尔）运营的韩国入境游品牌。电话、邮箱与 KakaoTalk 直达公司总台。',
      'cs.kakaoLabel': 'KakaoTalk 咨询',
      'cs.kakaoName': 'TREVIA 旅行 · 트레비아여행사',
      'cs.kakaoQuick': '通过 KakaoTalk 咨询',
      'cs.errTitle': '请填写主题。',
      'cs.errContact': '请填写邮箱或电话号码。',
      'cs.errBody': '请填写留言内容。',
      'cs.successTitle': '咨询已受理',
      'cs.successBody': '团队将在24小时内（KST）回复。您可在「我的申请」中查看该咨询。',
      'cs.viewMy': '查看我的咨询记录',

      'common.close': '关闭',
      'common.required': '必填',

      'guides.title': '认识我们的向导与吉祥物',
      'guides.sub': 'tvi트비 的旅程由 AI 解说员 Daon 和两位吉祥物 Pyobi、Kkabi 陪伴。他们带领每一项行程，讲解沿途见闻，也带来一点小小的幽默。',
      'guides.daon.name': 'Daon',
      'guides.daon.role': 'AI 解说员 · 向导',
      'guides.daon.desc': 'tvi트비 的声音与面孔——介绍韩国美食、匠人与夜景的 AI 解说员。',
      'guides.pyobi.name': 'Pyobi',
      'guides.pyobi.role': '吉祥物 · 黑豹',
      'guides.pyobi.desc': '身上带着北斗七星的快乐黑豹——爱吃零食的小探险家，把每一站都变成冒险。',
      'guides.kkabi.name': 'Kkabi',
      'guides.kkabi.role': '吉祥物 · 喜鹊',
      'guides.kkabi.desc': '机灵的喜鹊，熟知每一条路线和每一个知识点——团队里的活体指南与冷静担当。',
      'guides.lineupAlt': 'tvi트비 伙伴 — Pyobi、Kkabi，以及韩服与旅行装扮的 Daon',
      'guides.lineupCap': 'Pyobi、Kkabi 与 Daon——K-名人之路着韩服，K-Food 之旅换旅行装。',

      'goods.title': '官方周边',
      'goods.sub': 'Pyobi 与 Kkabi 的角色周边，以及 tvi트비 徽标——为您的韩国之旅留下小小纪念。欢迎预订或向我们询价。',
      'goods.tag': '咨询 / 预订',
      'goods.cta': '详情',
      'goods.specTitle': '规格（方案）',
      'goods.notice': '价格以下单时确认为准——本页仅为预订咨询，不产生支付。请告知商品、数量与配送国家，我们将在24小时内（KST）回复。',
      'goods.kakaoBtn': '通过 KakaoTalk 咨询',
      'goods.mailBtn': '通过邮箱咨询',
      'goods.mailSubject': 'tvi트비 · 官方周边咨询',
      'goods.mailBody': 'tvi트비 团队您好，\n\n我想咨询／预订：{item}\n\n- 数量：\n- 配送国家：\n\n谢谢。',
      'goods.bannerTitle': '预订与团体咨询',
      'goods.bannerSub': '无论是给参加 K-Food 之旅学生的纪念品、K-名人之路团体的欢迎礼包，还是单独一件留念，都欢迎通过 KakaoTalk 或邮箱联系我们，我们会确认库存与价格。',

      'footer.desc': 'TREVIA 股份有限公司（2011年创立）的韩国入境游品牌。为海外客人提供 K-Food 工厂与媒体之旅、益山历史与传统匠人之路，以及 VIP 与使馆私人礼宾服务。',
      'footer.phone': '国际电话 · TREVIA 股份有限公司',
      'footer.email': '电子邮箱',
      'footer.ytSmall': '官方 YouTube 频道',
      'footer.kakao': 'KakaoTalk 咨询',
      'footer.companyInfo': 'TREVIA 股份有限公司 · 代表 Lim Hee-sung · 营业执照号 109-86-28731 · 首尔特别市麻浦区麻浦大路49 星宇大厦14层7号',
      'footer.disclaimer': 'tvi트비 是 TREVIA 股份有限公司（创立于2011年）的韩国入境游品牌。所示价格为参考价，以书面报价为准。本页面不产生实际支付：行程确认后，我们会发送安全支付链接（Visa · Mastercard · JCB · Amex · PayPal）或 B2G 正式发票（银行转账）。',
      'footer.pay': '支付方式：Visa · Mastercard · JCB · Amex · PayPal · Wire Transfer（B2G）',
      'footer.credits': '图片来源：弥勒寺址石塔 — LandAndTree（CC BY-SA 4.0，Wikimedia Commons，裁切与缩放）· 广安大桥 — lumoplank（CC0 1.0）· 海云台 — 최경이（KOGL 第1类）· Marine City — Jeena Paradies（CC BY 2.0）· Harim 现场及品牌图片 — TREVIA 股份有限公司 · tvi트비',

      'dock.aria': '快捷菜单',
      'dock.programs': '行程',
      'dock.support': '客服',
      'dock.my': '我的申请',
      'dock.call': '电话',
      'dock.kakao': 'KakaoTalk',

      'my.title': '我的申请与咨询',

      "lk.title": "实时查询申请状态",

      "lk.sub": "已提交申请的客人，请输入受理编号和提交时填写的邮箱或电话，即可查询最新状态。",

      "lk.refLabel": "受理编号 / 优惠券编号",

      "lk.refPh": "例：TVI-MUD-20261229-A1B2",

      "lk.contactLabel": "邮箱或电话",

      "lk.contactPh": "提交时填写的邮箱或电话",

      "lk.btn": "查询状态",

      "lk.checking": "查询中…",

      "lk.errRef": "请输入受理编号。",

      "lk.errContact": "请输入提交时填写的邮箱或电话。",

      "lk.notFound": "未找到编号与联系方式一致的申请。请核对后重试。",

      "lk.netErr": "暂时无法查询状态，请稍后再试。",

      "lk.voucherKind": "MyeongDong Mud Spa · 9折优惠券",

      "lk.bookingKind": "预订 / 报价申请",

      "lk.ref": "受理编号",

      "lk.date": "意向日期",

      "lk.people": "人数",

      "lk.total": "金额",

      "lk.pending": "审核后报价",

      "lk.sNotVisited": "未到店",

      "lk.sVisited": "已到店",

      "lk.sCancelled": "已取消",

      "lk.sNew": "已受理",

      "lk.sQuoteSent": "已发送报价",

      "lk.sConfirmed": "已确认",

      "lk.sDone": "已完成",

      "lk.sHold": "暂缓",

      "lk.sChecking": "审核中",
      'my.tabBookings': '预订',
      'my.tabInquiries': '报价',
      'my.tabCs': '1:1',
      'my.tabVouchers': '优惠券',
      'my.emptyVouchers': '暂无优惠券。可在 MyeongDong Mud Spa 项目中领取九折优惠券。',
      'my.noVoucher': '优惠券编号',
      'my.viewVoucher': '查看优惠券',
      'my.statusIssued': '已发放',
      'my.course': '疗程',
      'my.visitDate': '到访日期',
      'my.note': '此列表为保存在本设备上的申请记录。只有团队发送行程与安全支付链接后，预订才算确认。',
      'my.emptyBookings': '暂无席位申请。',
      'my.emptyInquiries': '暂无报价咨询。',
      'my.emptyCs': '暂无一对一咨询记录。',
      'my.go': '查看行程项目',
      'my.statusReceived': '已受理',
      'my.statusCancelled': '已取消',
      'my.cancel': '取消申请',
      'my.cancelQ': '确定取消此申请吗？状态将变为「已取消」，且无法恢复。',
      'my.cancelYes': '确认取消',
      'my.cancelNo': '保留',
      'my.cancelToast': '申请已取消。',
      'my.noBook': '预订编号',
      'my.noInq': '咨询编号',
      'my.noCs': '受理编号',
      'my.product': '行程',
      'my.date': '出发日期',
      'my.people': '人数',
      'my.total': '总金额',
      'my.orderer': '预订人',
      'my.contact': '联系方式',
      'my.created': '提交时间',
      'my.requests': '特殊要求',
      'my.wishDate': '意向日期',
      'my.vtype': '访客类型',
      'my.pay': '结算类型',
      'my.affil': '所属机构',
      'my.category': '咨询类型',
      'my.titleL': '主题',
      'my.bodyL': '内容',
      'my.noneDate': '待定',
      'my.email': '电子邮箱',
      'my.grade': '年级',

      'd.formBadge': '24小时内回复',
      'd.payNote': '本页面无需预先在线支付。行程确认后，我们会发送安全支付链接（Visa · Mastercard · JCB · Amex · PayPal）或 B2G 正式发票（银行转账）。',
      'd.payMethodsLabel': '支付方式',
      'd.payMethods': 'Visa · Mastercard · JCB · Amex · PayPal · Wire Transfer（B2G）',
      'd.indicative': '参考',
      'd.totalLabel': '总金额',
      'd.nameLabelBook': '预订人姓名',
      'd.nameLabelInq': '姓名',
      'd.phoneLabel': '电话（含国家区号）',
      'd.contactLabel': '联系方式（邮箱或电话）',
      'd.emailLabel': '电子邮箱',
      'd.gradeLabel': '参加者年级（选填）',
      'd.gradeOpt': '不选择',
      'd.grade0': '小学5年',
      'd.grade1': '小学6年',
      'd.grade2': '初中1年',
      'd.grade3': '初中2年',
      'd.grade4': '初中3年',
      'd.grade5': '混合',
      'd.noteLabel': '特殊要求（选填）',
      'd.notePhBook': '过敏、饮食限制、无障碍需求或其他需要我们了解的事项。',
      'd.notePhInq': '意向路线、日期、餐饮或车辆需求、需要的翻译语言等。',
      'd.submitBook': '提交席位申请',
      'd.submitInq': '申请报价',
      'd.wishDateLabel': '意向日期（选填）',
      'd.vtypeLabel': '访客类型',
      'd.vtype0': '个人旅客',
      'd.vtype1': '家庭 · 朋友团体',
      'd.vtype2': '学校 · 教育团体',
      'd.vtype3': '旅行社 · 机构',
      'd.payLabel': '结算类型',
      'd.pay0': 'B2G Official（公务）',
      'd.pay1': 'B2C Private（自费）',
      'd.pay2': '咨询后决定',
      'd.affilLabel': '所属机构（选填）',
      'd.affilPh': '使馆、部门或机构名称',
      'd.chooseOpt': '请选择',
      'd.errName': '请填写姓名。',
      'd.errPhone': '请填写含国家区号的电话号码。',
      'd.errContact': '请填写有效的邮箱或电话号码。',
      'd.errEmail': '请检查邮箱格式。',
      'd.errDate': '请选择出发日期。',
      'd.errBody': '请填写您的需求。',
      'd.successBookTitle': '席位申请已受理',
      'd.successBookBody': '团队将在24小时内（KST）通过邮件发送确认信息与安全支付链接。您可在「我的申请」中查看或取消此申请。',
      'd.successInqTitle': '报价申请已受理',
      'd.successInqBody': '团队将在24小时内（KST）回复定制行程与报价。您可在「我的申请」中查看此申请。',
      'd.viewMy': '查看我的申请',
      'd.continue': '继续提交',
      'd.galleryTitle': '图库',
      'd.peopleUnit': '人',
      'cs.successTitleMail': '咨询已准备好',
      'cs.successBodyMail': '咨询内容已保存在本设备上。请点击下方按钮发送给团队 — 我们将在24小时内（KST）回复。',
      'd.successBookTitleMail': '席位申请已准备好',
      'd.successBookBodyMail': '申请已保存在本设备上。请点击下方按钮发送给团队 — 我们将在24小时内（KST）回复确认信息与安全支付链接。',
      'd.successInqTitleMail': '报价申请已准备好',
      'd.successInqBodyMail': '申请已保存在本设备上。请点击下方按钮发送给团队 — 我们将在24小时内（KST）回复定制行程与报价。',
      'mail.btn': '通过邮件发送',
      'nav.board': '公告',
      'video.play': '播放视频',
      'video.watchOnYt': '在 YouTube 观看',
      'video.heroKicker': 'tvi트비 影片',
      'video.heroCap': 'K-Food 工厂与媒体之旅 — Harim 炸鸡之路（tvi트비 官方影片）',
      'video.heroPosterAlt': 'Harim 炸鸡之路参观 — tvi트비 影片封面',
      'video.channelTitle': 'tvi트비 YouTube 频道',
      'video.channelSub': '釜山年末夜景爵士 — tvi트비 频道最新短片。',
      'video.channelPosterAlt': '釜山年末夜景爵士 — tvi트비 短片封面',
      'video.visitChannel': '前往 tvi트비 频道',
      'film.kicker': '官方影像',
      'film.title': 'K-Food 工厂与媒体之旅',
      'film.sub': '随 tvi트비 摄制组走进 Harim 集团的一天 — 从养殖场到家庭餐桌。',
      'channels.aria': '官方社交媒体频道',
      'channels.kicker': '官方频道',
      'channels.sub': '在官方频道关注最新短视频、旅行故事与公告。',
      'channels.instagram': 'Instagram',
      'channels.blog': 'Naver 博客',
      'channels.youtube1': 'YouTube · tvi트비',
      'channels.youtube2': 'YouTube · TREVIA TV',
      'channels.kakao': 'KakaoTalk',
      'channels.clip': 'Naver Clip',
      'channels.soonTag': '即将上线',
      'channels.instaSoon': '官方 Instagram 即将上线 — 请通过 KakaoTalk 或邮件联系我们。',
      'channels.instaAria': 'TREVIA 官方 Instagram（即将上线）',
      'float.top': '返回顶部',
      'hotels.kicker': '住宿与度假村',
      'hotels.title': '官方酒店与度假村频道',
      'hotels.sub': '由 TREVIA 直接运营的蜜月与奢华度假村之旅 — 欢迎浏览官方酒店与度假村频道。',
      'hotels.cta': '前往官方频道',
      'hotels.t1.eyebrow': '官方网站',
      'hotels.t1.title': 'TREVIA Official',
      'hotels.t1.desc': '蜜月与奢华度假村之旅——马尔代夫、坎昆、夏威夷、巴厘岛、苏梅岛——TREVIA 官方网站。',
      'hotels.t2.eyebrow': '马尔代夫专门频道',
      'hotels.t2.title': 'Hi Maldives',
      'hotels.t2.desc': 'TREVIA 运营的马尔代夫官方酒店与度假村专门频道。',
      'hotels.t3.eyebrow': '官方博客',
      'hotels.t3.title': 'Hi Maldives Blog',
      'hotels.t3.desc': '由团队亲访撰写的新开业度假村与水屋游记 — Hi Maldives 官方博客。',
      'board.title': '公告与旅行资讯',
      'board.sub': 'tvi트비 官方公告、旅行指南与最新消息。',
      'board.write': '写咨询',
      'board.tabsAria': '公告分类',
      'board.tabAll': '全部',
      'board.tabNotice': '公告',
      'board.tabReview': '评价',
      'board.tabInfo': '旅行信息',
      'board.empty': '该分类暂无文章。',
      'board.readMore': '阅读全文',
      'board.related': '相关链接',
      'board.inquiry': '就此事咨询',
      'board.about': '详细内容',
      'board.linkCardTitle': 'TREVIA 官方评价',
      'board.linkCardSub': '在 TREVIA 官方网站查看旅行评价',
      'board.typeNotice': '公告',
      'board.typeReview': '评价',
      'board.typeInfo': '旅行信息',
      'hotels.partnersKicker': '全球合作伙伴',
      'hotels.partnersTitle': '全球合作酒店集团',
      'hotels.partnersSub': '面向度假村与蜜月行程的全球酒店品牌 — 点击卡片可放大查看。',
      'hotels.partnersAria': '全球合作酒店集团',
      'hotels.zoomHint': '放大查看',
      'cs.phone2Label': '海外直拨',
      'ny.eyebrow': '2027 · 红羊之年',
      'ny.title': '2027 新年问候',
      'ny.sub': '愿您喜乐安康，在韩国的旅途美好而难忘。',
      'ny.date': '2026年12月31日',
      'ny.viewCard': '查看 2027 新年贺卡',
      'ny.dialogLabel': 'tvi트비 · TREVIA KOREA — 2027 新年问候',
      'ny.imgAlt': 'tvi트비 · TREVIA KOREA 2027 新年贺卡 — Happy New Year（红羊之年）',
      'ny.hideToday': '今天不再显示'
    },

    /* ============================ KOREAN ============================ */
    ko: {
      'brand.aria': 'tvi트비 홈',
      'nav.aria': '주 메뉴',
      'nav.programs': '프로그램',
      'nav.myeongin': 'K-명인로드',
      'nav.vip': 'VIP 컨시어지',
      'nav.goods': '굿즈',
      'nav.support': '고객센터',
      'nav.my': '내 신청',
      'lang.aria': '언어 선택',

      'hero.label': 'tvi트비 · 한국 인바운드 · 2011년 설립',
      'hero.h1': '<span class="h1-main">한국의 품격을 여는 여정</span><span class="hl">방한 가족·교육단체·대사관 VIP 공식 인바운드</span>',
      'hero.lead': '2011년 설립 — 하림 K-푸드 공장 투어, 익산 명인 로드, VIP·대사관 프라이빗 컨시어지를 (주)트레비아가 안내합니다.',
      'hero.cta1': '프로그램 보기',
      'hero.cta2': '견적 문의',
      'hero.note': '사전 결제 없음 · 24시간(KST) 이내 답변',
      'hero.imgAlt': 'tvi트비 브랜드 배너 — K-푸드 공장·미디어 투어 · K-명인로드 · 여행음악',
      'hero.figcap': 'tvi트비 — K-푸드 공장·미디어 투어 · K-명인로드 · 여행음악',
      'hero.badge1': '2011년 설립 · (주)트레비아',
      'hero.badge2': '15년차 해외·단체 여행 운영',
      'hero.badge3': '몰디브 · 허니문 전문',
      'hero.soundOn': '소리 켜기',
      'hero.soundOff': '소리 끄기',

      'catalog.title': 'tvi트비 프로그램',
      'catalog.sub': '한국을 경험하는 네 가지 방법 — 청소년을 위한 공장·미디어 투어, 역사와 전통장인의 로드, VIP 프라이빗 컨시어지, 그리고 tvi트비 고객 10% 할인 명동머드 스파.',
      'catalog.tabsAria': '상품 카테고리',
      'catalog.all': '전체',
      'catalog.kfood': 'K-푸드 공장·미디어',
      'catalog.myeongin': 'K-명인로드',
      'catalog.vip': 'VIP · 대사관',
      'catalog.wellness': 'K-웰니스 · 스파',
      'catalog.empty': '해당 카테고리의 상품을 준비 중입니다.',

      'steps.title': '이용 절차',
      'steps.sub': '상품 선택부터 안전한 결제까지, 세 단계면 충분합니다.',
      'steps.1.t': '회차·인원 선택',
      'steps.1.d': 'K-푸드 투어는 수요일 출발일과 인원을 고르면 총 금액(원화·참고용 달러 병기)이 자동으로 계산됩니다.',
      'steps.2.t': '좌석 신청·견적 요청 접수',
      'steps.2.d': '희망 일정과 인원, 연락처를 남겨 주세요. 담당자가 모든 요청을 확인해 24시간(KST) 이내 맞춤 일정과 견적으로 답변드립니다.',
      'steps.3.t': '일정 확정 · 안전한 결제',
      'steps.3.d': '일정을 확정하시면 안전한 결제 링크(Visa · Mastercard · JCB · Amex · PayPal) 또는 B2G 공식 인보이스(해외 송금)를 보내드립니다. 이 페이지에서는 사전 결제가 이루어지지 않습니다.',

      'cs.title': '고객센터',
      'cs.sub': '영어·일본어·중국어·스페인어·한국어 5개 국어 지원 — 집결지·비자부터 B2G 인보이스까지, 해외 고객의 문의에 답변합니다.',
      'cs.faqTitle': '자주 묻는 질문',
      'cs.formTitle': '1:1 문의',
      'cs.badge': '24시간 내 답변',
      'cs.formNote': '영어·일본어·중국어·스페인어·한국어 다국어 팀이 모든 문의를 확인하고 24시간(KST) 이내 답변드립니다. 급한 문의는 +82-2-1644-6681, all@trevia.co.kr 또는 카카오톡으로 연락 주세요.',
      'cs.catLabel': '문의 유형',
      'cs.cat0': '예약 · 결제',
      'cs.cat1': 'K-푸드 투어 · 단체',
      'cs.cat2': 'K-명인로드 · 맞춤 투어',
      'cs.cat3': 'VIP · 대사관 · B2G 인보이스',
      'cs.cat4': '기타',
      'cs.titleLabel': '제목',
      'cs.titlePh': '문의 제목을 적어 주세요',
      'cs.contactLabel': '연락처 (이메일 또는 전화)',
      'cs.contactPh': '이메일 또는 국가번호 포함 전화번호',
      'cs.bodyLabel': '문의 내용',
      'cs.bodyPh': '희망 일정, 인원, 국가, 궁금한 내용을 적어 주세요.',
      'cs.submit': '문의 접수',
      'cs.recentTitle': '최근 문의 내역',
      'cs.recentEmpty': '아직 접수한 문의가 없습니다.',
      'cs.statusReceived': '접수됨',
      'cs.contactTitle': '연락처',
      'cs.phoneLabel': '국제 전화 · (주)트레비아',
      'cs.emailLabel': '이메일',
      'cs.ytLabel': 'tvi트비 유튜브',
      'cs.company': 'tvi트비는 (주)트레비아(서울)가 운영하는 한국 인바운드 브랜드입니다. 전화·이메일·카카오톡은 회사 대표 창구로 연결됩니다.',
      'cs.kakaoLabel': '카카오톡 문의',
      'cs.kakaoName': '트레비아여행사',
      'cs.kakaoQuick': '카카오톡으로 문의하기',
      'cs.errTitle': '제목을 입력해 주세요.',
      'cs.errContact': '이메일 또는 전화번호를 입력해 주세요.',
      'cs.errBody': '문의 내용을 입력해 주세요.',
      'cs.successTitle': '문의가 접수되었습니다',
      'cs.successBody': '담당자가 24시간(KST) 이내에 답변드립니다. ‘내 신청’에서 문의 내용을 확인할 수 있습니다.',
      'cs.viewMy': '내 문의 내역 보기',

      'common.close': '닫기',
      'common.required': '필수',

      'guides.title': '가이드 & 마스코트를 소개합니다',
      'guides.sub': 'tvi트비의 여행에는 AI 내레이터 다온과 마스코트 표비·까비가 함께합니다. 모든 투어를 안내하고, 보이는 것을 설명하며, 한 줄 웃음도 더합니다.',
      'guides.daon.name': '다온',
      'guides.daon.role': 'AI 내레이터 · 가이드',
      'guides.daon.desc': 'tvi트비의 목소리이자 얼굴. 한국의 맛과 장인, 야경을 소개하는 AI 내레이터입니다.',
      'guides.pyobi.name': '표비',
      'guides.pyobi.role': '마스코트 · 흑표범',
      'guides.pyobi.desc': '옆구리에 북두칠성을 품은 씩씩한 흑표범. 간식을 좋아하는 탐험가로, 어느 곳에 서도 모험으로 바꿉니다.',
      'guides.kkabi.name': '까비',
      'guides.kkabi.role': '마스코트 · 까치',
      'guides.kkabi.desc': '길도 정보도 꿰고 있는 똑똑한 까치. 일행의 걸어 다니는 안내서이자 현실 태클 담당입니다.',
      'guides.lineupAlt': 'tvi트비 크루 — 표비, 까비, 한복 차림과 여행 차림의 다온',
      'guides.lineupCap': '표비, 까비, 다온. K-명인로드에서는 한복으로, K-푸드 투어에서는 여행 차림으로 등장합니다.',

      'goods.title': '공식 굿즈',
      'goods.sub': '표비·까비 캐릭터 굿즈와 tvi트비 크레스트. 한국 여행의 작은 기념품입니다. 예약·견적 문의를 받고 있습니다.',
      'goods.tag': '문의 / 예약',
      'goods.cta': '자세히',
      'goods.specTitle': '사양 (안)',
      'goods.notice': '가격은 주문 시 확정됩니다. 이 페이지는 예약 문의만 받으며 결제는 이루어지지 않습니다. 상품, 수량, 받으실 국가를 알려 주시면 24시간(KST) 이내에 답변드립니다.',
      'goods.kakaoBtn': '카카오톡으로 문의하기',
      'goods.mailBtn': '이메일로 문의하기',
      'goods.mailSubject': 'tvi트비 · 공식 굿즈 문의',
      'goods.mailBody': 'tvi트비 담당자님,\n\n다음 상품을 문의·예약하고 싶습니다: {item}\n\n- 수량:\n- 받으실 국가:\n\n감사합니다.',
      'goods.bannerTitle': '예약 · 단체 문의',
      'goods.bannerSub': 'K-푸드 투어에 참여하는 학생 기념품, K-명인로드 단체 웰컴 키트, 하나만의 기념품까지. 카카오톡이나 이메일로 연락 주시면 재고와 가격을 확인해 안내드립니다.',

      'footer.desc': '(주)트레비아(2011년 설립)의 한국 인바운드 브랜드. 해외 고객을 위해 K-푸드 공장·미디어 투어, 익산 역사·전통장인 로드, VIP·대사관 프라이빗 컨시어지를 안내합니다.',
      'footer.phone': '국제 전화 · (주)트레비아',
      'footer.email': '이메일 문의',
      'footer.ytSmall': '공식 유튜브 채널',
      'footer.kakao': '카카오톡 문의',
      'footer.companyInfo': '(주)트레비아 · 대표 임희성 · 사업자등록번호 109-86-28731 · 서울 마포구 마포대로 49 성우빌딩 14층 7호',
      'footer.disclaimer': 'tvi트비는 (주)트레비아(2011년 설립)의 한국 인바운드 브랜드입니다. 표시 금액은 참고가이며 서면 견적으로 확정됩니다. 이 페이지에서는 결제가 이루어지지 않으며, 일정 확정 후 안전한 결제 링크(Visa · Mastercard · JCB · Amex · PayPal) 또는 B2G 공식 인보이스(해외 송금)를 보내드립니다.',
      'footer.pay': '결제 수단: Visa · Mastercard · JCB · Amex · PayPal · Wire Transfer (B2G)',
      'footer.credits': '사진 출처: 미륵사지 석탑 — LandAndTree (CC BY-SA 4.0, Wikimedia Commons, 크롭·리사이즈) · 광안대교 — lumoplank (CC0 1.0) · 해운대 — 최경이 (KOGL 제1유형) · 마린시티 — Jeena Paradies (CC BY 2.0) · 하림 현장 및 브랜드 이미지 — (주)트레비아 · tvi트비',

      'dock.aria': '빠른 메뉴',
      'dock.programs': '프로그램',
      'dock.support': '고객센터',
      'dock.my': '내 신청',
      'dock.call': '전화',
      'dock.kakao': '카톡 문의',

      'my.title': '내 신청 · 문의 내역',

      "lk.title": "실시간 접수 상태 조회",

      "lk.sub": "접수번호와 신청하실 때 적은 이메일 또는 전화번호를 입력하면 현재 처리 상태를 바로 확인할 수 있습니다.",

      "lk.refLabel": "접수번호 · 바우처 코드",

      "lk.refPh": "예: TVI-MUD-20261229-A1B2",

      "lk.contactLabel": "이메일 또는 전화번호",

      "lk.contactPh": "신청할 때 입력한 이메일 · 전화번호",

      "lk.btn": "상태 조회",

      "lk.checking": "조회 중…",

      "lk.errRef": "접수번호를 입력해 주세요.",

      "lk.errContact": "신청하실 때 적은 이메일 또는 전화번호를 입력해 주세요.",

      "lk.notFound": "접수번호와 연락처가 일치하는 신청 내역이 없습니다. 다시 확인해 주세요.",

      "lk.netErr": "지금은 상태를 조회할 수 없습니다. 잠시 뒤 다시 시도해 주세요.",

      "lk.voucherKind": "명동머드 스파 · 10% 할인 바우처",

      "lk.bookingKind": "예약 · 견적 신청",

      "lk.ref": "접수번호",

      "lk.date": "희망일",

      "lk.people": "인원",

      "lk.total": "금액",

      "lk.pending": "검토 후 견적 안내",

      "lk.sNotVisited": "미방문",

      "lk.sVisited": "방문완료",

      "lk.sCancelled": "취소",

      "lk.sNew": "접수",

      "lk.sQuoteSent": "견적 발송",

      "lk.sConfirmed": "확정",

      "lk.sDone": "완료",

      "lk.sHold": "보류",

      "lk.sChecking": "확인 중",
      'my.tabBookings': '예약',
      'my.tabInquiries': '견적',
      'my.tabCs': '1:1',
      'my.tabVouchers': '바우처',
      'my.emptyVouchers': '아직 발급한 바우처가 없습니다. 명동머드 스파 프로그램에서 10% 할인 바우처를 발급받을 수 있습니다.',
      'my.noVoucher': '바우처 번호',
      'my.viewVoucher': '바우처 보기',
      'my.statusIssued': '발급 완료',
      'my.course': '코스',
      'my.visitDate': '방문 희망일',
      'my.note': '이 목록은 이 기기에 저장된 신청 내역입니다. 담당자가 일정과 안전한 결제 링크를 보내드린 시점에 예약이 확정됩니다.',
      'my.emptyBookings': '아직 좌석 신청 내역이 없습니다.',
      'my.emptyInquiries': '아직 맞춤 견적 문의 내역이 없습니다.',
      'my.emptyCs': '아직 1:1 문의 내역이 없습니다.',
      'my.go': '프로그램 둘러보기',
      'my.statusReceived': '접수됨',
      'my.statusCancelled': '취소됨',
      'my.cancel': '신청 취소',
      'my.cancelQ': '이 신청을 취소할까요? 상태가 ‘취소됨’으로 바뀌며 되돌릴 수 없습니다.',
      'my.cancelYes': '취소하기',
      'my.cancelNo': '유지하기',
      'my.cancelToast': '신청이 취소되었습니다.',
      'my.noBook': '예약번호',
      'my.noInq': '문의번호',
      'my.noCs': '접수번호',
      'my.product': '프로그램',
      'my.date': '출발일',
      'my.people': '인원',
      'my.total': '총 금액',
      'my.orderer': '대표 예약자',
      'my.contact': '연락처',
      'my.created': '접수 시각',
      'my.requests': '요청사항',
      'my.wishDate': '희망 일정',
      'my.vtype': '방문 유형',
      'my.pay': '결제 구분',
      'my.affil': '소속',
      'my.category': '문의 유형',
      'my.titleL': '제목',
      'my.bodyL': '내용',
      'my.noneDate': '미정',
      'my.email': '이메일',
      'my.grade': '참여 학년',

      'd.formBadge': '24시간 내 답변',
      'd.payNote': '이 페이지에서는 사전 온라인 결제가 필요하지 않습니다. 일정 확정 후 안전한 결제 링크(Visa · Mastercard · JCB · Amex · PayPal) 또는 B2G 공식 인보이스(해외 송금)를 보내드립니다.',
      'd.payMethodsLabel': '결제 수단',
      'd.payMethods': 'Visa · Mastercard · JCB · Amex · PayPal · Wire Transfer (B2G)',
      'd.indicative': '참고용',
      'd.totalLabel': '총 금액',
      'd.nameLabelBook': '대표 예약자 성함',
      'd.nameLabelInq': '성함',
      'd.phoneLabel': '연락처 (국가번호 포함)',
      'd.contactLabel': '연락처 (이메일 또는 전화)',
      'd.emailLabel': '이메일',
      'd.gradeLabel': '참여 자녀 학년 (선택)',
      'd.gradeOpt': '선택 안 함',
      'd.grade0': '초5',
      'd.grade1': '초6',
      'd.grade2': '중1',
      'd.grade3': '중2',
      'd.grade4': '중3',
      'd.grade5': '혼합',
      'd.noteLabel': '요청사항 (선택)',
      'd.notePhBook': '알레르기, 식이 제한, 접근성 등 알려 주실 내용을 적어 주세요.',
      'd.notePhInq': '희망 코스, 일정, 식사·차량 요청, 통역 언어 등 자유롭게 적어 주세요.',
      'd.submitBook': '좌석 신청하기',
      'd.submitInq': '견적 요청하기',
      'd.wishDateLabel': '희망 일정 (선택)',
      'd.vtypeLabel': '방문 유형',
      'd.vtype0': '개인 여행자',
      'd.vtype1': '가족 · 친구 단체',
      'd.vtype2': '학교 · 교육단체',
      'd.vtype3': '여행사 · 기관',
      'd.payLabel': '결제 구분',
      'd.pay0': 'B2G Official (공무)',
      'd.pay1': 'B2C Private (자비)',
      'd.pay2': '상담 후 결정',
      'd.affilLabel': '소속 (선택)',
      'd.affilPh': '대사관 · 부처 · 기관명',
      'd.chooseOpt': '선택해 주세요',
      'd.errName': '성함을 입력해 주세요.',
      'd.errPhone': '국가번호를 포함한 전화번호를 입력해 주세요.',
      'd.errContact': '유효한 이메일 또는 전화번호를 입력해 주세요.',
      'd.errEmail': '이메일 형식을 확인해 주세요.',
      'd.errDate': '출발일을 선택해 주세요.',
      'd.errBody': '요청사항을 입력해 주세요.',
      'd.successBookTitle': '좌석 신청이 접수되었습니다',
      'd.successBookBody': '담당자가 24시간(KST) 이내에 확정 안내와 안전한 결제 링크를 이메일로 보내드립니다. ‘내 신청’에서 확인하거나 취소할 수 있습니다.',
      'd.successInqTitle': '견적 요청이 접수되었습니다',
      'd.successInqBody': '담당자가 24시간(KST) 이내에 맞춤 일정과 견적으로 답변드립니다. ‘내 신청’에서 내용을 확인할 수 있습니다.',
      'd.viewMy': '내 신청 보기',
      'd.continue': '계속 접수',
      'd.galleryTitle': '현장 사진',
      'd.peopleUnit': '명',
      'cs.successTitleMail': '문의가 준비되었습니다',
      'cs.successBodyMail': '문의 내용이 이 기기에 저장되었습니다. 아래 버튼을 눌러 담당자에게 보내 주세요 — 24시간(KST) 이내에 답변드립니다.',
      'd.successBookTitleMail': '좌석 신청이 준비되었습니다',
      'd.successBookBodyMail': '신청 내용이 이 기기에 저장되었습니다. 아래 버튼을 눌러 담당자에게 보내 주세요 — 24시간(KST) 이내에 확정 안내와 안전한 결제 링크를 보내드립니다.',
      'd.successInqTitleMail': '견적 요청이 준비되었습니다',
      'd.successInqBodyMail': '요청 내용이 이 기기에 저장되었습니다. 아래 버튼을 눌러 담당자에게 보내 주세요 — 24시간(KST) 이내에 맞춤 일정과 견적으로 답변드립니다.',
      'mail.btn': '이메일로 보내기',
      'nav.board': '게시판',
      'video.play': '영상 재생',
      'video.watchOnYt': '유튜브에서 보기',
      'video.heroKicker': 'tvi트비 영상',
      'video.heroCap': 'K-푸드 공장·미디어 투어 — 하림 치킨로드 (tvi트비 공식 영상)',
      'video.heroPosterAlt': '하림 치킨로드 견학 — tvi트비 영상 커버',
      'video.channelTitle': 'tvi트비 유튜브',
      'video.channelSub': '부산 연말 야경 재즈 — tvi트비 채널의 최신 쇼츠.',
      'video.channelPosterAlt': '부산 연말 야경 재즈 — tvi트비 쇼츠 커버',
      'video.visitChannel': 'tvi트비 채널 바로가기',
      'film.kicker': '공식 영상',
      'film.title': 'K-푸드 공장·미디어 투어',
      'film.sub': 'tvi트비 취재팀과 함께하는 하림그룹의 하루 — 치킨로드에서 가족의 식탁까지.',
      'channels.aria': '공식 SNS 채널',
      'channels.kicker': '공식 채널',
      'channels.sub': '공식 채널에서 최신 영상과 여행 소식, 공지를 확인하세요.',
      'channels.instagram': '인스타그램',
      'channels.blog': '네이버 블로그',
      'channels.youtube1': '유튜브 · tvi트비',
      'channels.youtube2': '유튜브 · 트레비아TV',
      'channels.kakao': '카카오톡',
      'channels.clip': '네이버 클립',
      'channels.soonTag': '준비중',
      'channels.instaSoon': '공식 인스타그램은 준비 중입니다 — 카카오톡이나 이메일로 문의해 주세요.',
      'channels.instaAria': '트레비아 공식 인스타그램 (준비중)',
      'float.top': '맨 위로',
      'hotels.kicker': '스테이 & 리조트',
      'hotels.title': '공식 호텔·리조트 채널',
      'hotels.sub': '트레비아가 직접 운영하는 허니문·럭셔리 리조트 여행 — 공식 호텔·리조트 채널에서 확인하세요.',
      'hotels.cta': '공식 채널 방문',
      'hotels.t1.eyebrow': '공식 홈페이지',
      'hotels.t1.title': 'TREVIA Official',
      'hotels.t1.desc': '허니문·럭셔리 리조트(몰디브·칸쿤·하와이·발리·코사무이) 공식 홈페이지.',
      'hotels.t2.eyebrow': '몰디브 전문 채널',
      'hotels.t2.title': 'Hi Maldives (하이몰디브)',
      'hotels.t2.desc': '트레비아가 운영하는 몰디브 공식 호텔·리조트 전문 채널.',
      'hotels.t3.eyebrow': '공식 블로그',
      'hotels.t3.title': '하이몰디브 공식 블로그',
      'hotels.t3.desc': '신상 리조트·워터빌라 실방문 후기를 전하는 하이몰디브 공식 블로그.',
      'board.title': '공지·여행소식',
      'board.sub': 'tvi트비의 공식 공지와 여행 안내, 최신 소식을 전합니다.',
      'board.write': '문의 글 남기기',
      'board.tabsAria': '게시판 분류',
      'board.tabAll': '전체',
      'board.tabNotice': '공지',
      'board.tabReview': '후기',
      'board.tabInfo': '여행 정보',
      'board.empty': '이 분류의 게시글이 아직 없습니다.',
      'board.readMore': '자세히 보기',
      'board.related': '관련 링크',
      'board.inquiry': '이 내용 문의하기',
      'board.about': '내용',
      'board.linkCardTitle': '트레비아 공식 후기',
      'board.linkCardSub': '트레비아 공식 사이트에서 여행 후기 보기',
      'board.typeNotice': '공지',
      'board.typeReview': '후기',
      'board.typeInfo': '여행 정보',
      'hotels.partnersKicker': '글로벌 파트너',
      'hotels.partnersTitle': '글로벌 파트너 호텔 체인',
      'hotels.partnersSub': '리조트·허니문 일정에 연결되는 글로벌 호텔 브랜드 — 카드를 누르면 크게 볼 수 있습니다.',
      'hotels.partnersAria': '글로벌 파트너 호텔 체인',
      'hotels.zoomHint': '크게 보기',
      'cs.phone2Label': '해외 직통',
      'ny.eyebrow': '2027 · 붉은 양의 해',
      'ny.title': '2027 새해 인사',
      'ny.sub': '새해 복 많이 받으시고, 올 한 해 기쁨과 건강, 그리고 한국에서의 멋진 여행이 함께하시길 바랍니다.',
      'ny.date': '2026년 12월 31일',
      'ny.viewCard': '2027 신년 카드 보기',
      'ny.dialogLabel': 'tvi트비 · TREVIA KOREA — 2027 새해 인사',
      'ny.imgAlt': 'tvi트비 · TREVIA KOREA 2027 신년 카드 — Happy New Year, Year of the Red Sheep',
      'ny.hideToday': '오늘 하루 보지 않기'
    }
  };

  /* ---------------- Official goods (Pyobi & Kkabi character goods · tvi트비 crest) ---------------- */
  /* Pre-order / inquiry only — no confirmed prices are published. */
  var GOODS = [
    {
      id: 'keyring', img: 'assets/goods-keyring.webp',
      i18n: {
        en: {
          cat: 'Keyring set',
          name: 'Pyobi & Kkabi Acrylic Keyring Set',
          desc: 'Two transparent acrylic keyrings — Pyobi and Kkabi — each die-cut around the character, with a silver split ring and short chain.',
          alt: 'Pyobi and Kkabi acrylic keyrings with silver rings and chains',
          specs: [['Material', 'Transparent acrylic 3 mm · silver split ring + short chain'], ['Size', 'Approx. 50 × 50 mm each'], ['Set', '2 designs — Pyobi, Kkabi · clear OPP sleeve']]
        },
        es: {
          cat: 'Llavero',
          name: 'Llavero acrílico de Pyobi y Kkabi (set)',
          desc: 'Dos llaveros de acrílico transparente —Pyobi y Kkabi— troquelados con la forma del personaje, con anilla partida plateada y cadena corta.',
          alt: 'Llaveros acrílicos de Pyobi y Kkabi con anillas y cadenas plateadas',
          specs: [["Material", "Acrílico transparente de 3 mm · anilla partida plateada + cadena corta"], ["Tamaño", "Aprox. 50 × 50 mm cada uno"], ["Set", "2 diseños — Pyobi, Kkabi · funda OPP transparente"]]
        },
        ja: {
          cat: 'キーホルダーセット',
          name: 'ピョビ・カビ アクリルキーホルダー 2種セット',
          desc: 'ピョビとカビの透明アクリルキーホルダー2種。キャラクターの形にダイカットし、シルバーのナスカンとショートチェーンを付けています。',
          alt: 'シルバーのリングとチェーンが付いたピョビ・カビのアクリルキーホルダー',
          specs: [['素材', '透明アクリル3mm · シルバーのナスカン＋ショートチェーン'], ['サイズ', '各約50 × 50mm'], ['セット内容', '2種（ピョビ・カビ）· OPP袋入り']]
        },
        zh: {
          cat: '钥匙扣套装',
          name: 'Pyobi 与 Kkabi 亚克力钥匙扣（2 款套装）',
          desc: 'Pyobi 与 Kkabi 两款透明亚克力钥匙扣，沿角色轮廓模切，配银色开口环与短链。',
          alt: '配银色环与链条的 Pyobi、Kkabi 亚克力钥匙扣',
          specs: [['材质', '3 mm 透明亚克力 · 银色开口环与短链'], ['尺寸', '每款约 50 × 50 mm'], ['套装', '2 款 — Pyobi、Kkabi · OPP 透明袋包装']]
        },
        ko: {
          cat: '키링 세트',
          name: '표비·까비 아크릴 키링 2종 세트',
          desc: '표비와 까비, 투명 아크릴 키링 2종. 캐릭터 외곽을 따라 다이컷하고 실버 분할링과 숏체인을 달았습니다.',
          alt: '실버 링과 체인이 달린 표비·까비 아크릴 키링',
          specs: [['재질', '투명 아크릴 3mm · 실버 분할링 + 숏체인'], ['크기', '각 약 50 × 50 mm'], ['구성', '2종 — 표비, 까비 · OPP 개별 포장']]
        }
      }
    },
    {
      id: 'ecobag-mug', img: 'assets/goods-ecobag-mug.webp',
      i18n: {
        en: {
          cat: 'Eco bag & mug',
          name: 'Deep Forest Eco Bag & Cream Mug Set',
          desc: 'A deep forest green canvas tote printed with Pyobi, Kkabi and the cream crest, paired with a cream ceramic mug bearing the same crest.',
          alt: 'Deep forest green eco bag with Pyobi and Kkabi, beside a cream mug',
          specs: [['Eco bag', '12 oz canvas · approx. 370 × 380 mm · deep forest green'], ['Mug', '350 ml cream ceramic · deep forest crest · 8 × 8 cm print'], ['Set', 'Eco bag + mug']]
        },
        es: {
          cat: 'Bolsa ecológica y taza',
          name: 'Set de bolsa ecológica Deep Forest y taza crema',
          desc: 'Bolsa tote de lona verde Deep Forest impresa con Pyobi, Kkabi y el emblema crema, junto a una taza de cerámica crema con el mismo emblema.',
          alt: 'Bolsa ecológica verde Deep Forest con Pyobi y Kkabi, junto a una taza crema',
          specs: [["Bolsa", "Lona de 12 oz · aprox. 370 × 380 mm · verde Deep Forest"], ["Taza", "350 ml de cerámica crema · emblema Deep Forest · impresión de 8 × 8 cm"], ["Set", "Bolsa ecológica + taza"]]
        },
        ja: {
          cat: 'エコバッグ＆マグ',
          name: 'ディープフォレスト エコバッグ＆クリーム マグカップ セット',
          desc: 'ディープフォレストのキャンバス エコバッグにピョビ・カビとクリーム色のクレストをプリント。同じクレストをあしらったクリーム色のセラミック マグカップをセットにしました。',
          alt: 'ピョビとカビがプリントされたディープフォレストのエコバッグとクリーム色のマグカップ',
          specs: [['エコバッグ', '12ozキャンバス · 約370 × 380mm · ディープフォレスト'], ['マグカップ', '350ml クリーム色セラミック · ディープフォレスト クレスト · 約8 × 8cm印刷'], ['セット', 'エコバッグ＋マグカップ']]
        },
        zh: {
          cat: '环保袋与马克杯',
          name: '深森林绿环保袋与奶油色马克杯套装',
          desc: '深森林绿帆布环保袋印有 Pyobi、Kkabi 与奶油色徽标，搭配同款徽标的奶油色陶瓷马克杯。',
          alt: '印有 Pyobi、Kkabi 的深森林绿环保袋与奶油色马克杯',
          specs: [['环保袋', '12 oz 帆布 · 约 370 × 380 mm · 深森林绿'], ['马克杯', '350 ml 奶油色陶瓷 · 深森林徽标 · 8 × 8 cm 印制'], ['套装', '环保袋 + 马克杯']]
        },
        ko: {
          cat: '에코백 & 머그컵',
          name: '딥 포레스트 에코백 & 크림 머그컵 세트',
          desc: '딥 포레스트 캔버스 에코백에 표비·까비와 크림 크레스트를 프린트하고, 같은 크레스트를 담은 크림 세라믹 머그컵을 세트로 묶었습니다.',
          alt: '표비·까비가 프린트된 딥 포레스트 에코백과 크림 머그컵',
          specs: [['에코백', '12oz 캔버스 · 약 370 × 380 mm · 딥 포레스트'], ['머그컵', '350ml 크림 세라믹 · 딥 포레스트 크레스트 · 8 × 8 cm 인쇄'], ['세트', '에코백 + 머그컵']]
        }
      }
    },
    {
      id: 'stickers', img: 'assets/goods-stickers.webp',
      i18n: {
        en: {
          cat: 'Sticker sheet',
          name: 'Pyobi & Kkabi Die-cut Sticker Sheet — 8 designs',
          desc: 'Eight matte vinyl stickers on one A5 sheet — Pyobi and Kkabi travelling, eating chicken and tteokbokki, peeking over a hanok roof, and the tvi트비 crest.',
          alt: 'Sheet of eight die-cut Pyobi and Kkabi stickers',
          specs: [['Sheet', 'A5 (148 × 210 mm) · 8 die-cut stickers'], ['Finish', 'Matte vinyl · 2–3 mm white border'], ['Designs', 'Travel · K-food · tvi트비 crest']]
        },
        es: {
          cat: 'Hoja de pegatinas',
          name: 'Hoja de pegatinas troqueladas de Pyobi y Kkabi — 8 diseños',
          desc: 'Ocho pegatinas de vinilo mate en una hoja A5: Pyobi y Kkabi de viaje, comiendo pollo y tteokbokki, asomándose por un tejado hanok y el emblema de tvi트비.',
          alt: 'Hoja de ocho pegatinas troqueladas de Pyobi y Kkabi',
          specs: [["Hoja", "A5 (148 × 210 mm) · 8 pegatinas troqueladas"], ["Acabado", "Vinilo mate · borde blanco de 2–3 mm"], ["Diseños", "Viaje · K-food · emblema de tvi트비"]]
        },
        ja: {
          cat: 'ステッカーシート',
          name: 'ピョビ・カビ ダイカットステッカーシート 8種',
          desc: 'A5シート1枚に8種類のマットビニールステッカー。旅をするピョビとカビ、チキンやトッポッキを食べる姿、韓屋の屋根からのぞく2匹、そして tvi트비 クレスト。',
          alt: 'ピョビとカビのダイカットステッカー8種が並ぶシート',
          specs: [['サイズ', 'A5（148 × 210mm）· ダイカットステッカー8種'], ['仕上げ', 'マットビニール · 白フチ2〜3mm'], ['デザイン', '旅 · Kフード · tvi트비 クレスト']]
        },
        zh: {
          cat: '贴纸套装',
          name: 'Pyobi 与 Kkabi 模切贴纸套装（8 款）',
          desc: '一张 A5 贴纸含 8 款哑光乙烯基贴纸——旅途中、吃炸鸡与炒年糕、从韩屋屋顶探头张望的 Pyobi 和 Kkabi，以及 tvi트비 徽标。',
          alt: '含 8 款 Pyobi 与 Kkabi 模切贴纸的贴纸页',
          specs: [['尺寸', 'A5（148 × 210 mm）· 8 款模切贴纸'], ['材质', '哑光乙烯基 · 2–3 mm 白边'], ['图案', '旅行 · K-Food · tvi트비 徽标']]
        },
        ko: {
          cat: '스티커 시트',
          name: '표비·까비 다이컷 스티커 시트 8종',
          desc: 'A5 한 장에 담긴 무광 비닐 스티커 8종. 여행하는 표비·까비, 치킨과 떡볶이를 먹는 모습, 한옥 지붕 너머로 엿보는 콤비, 그리고 tvi트비 크레스트.',
          alt: '표비·까비 다이컷 스티커 8종이 담긴 시트',
          specs: [['시트', 'A5(148 × 210 mm) · 다이컷 스티커 8종'], ['마감', '무광 비닐 · 흰 테두리 2~3 mm'], ['디자인', '여행 · K-푸드 · tvi트비 크레스트']]
        }
      }
    },
    {
      id: 'ecobag-t', img: 'assets/goods-ecobag-t.webp',
      i18n: {
        en: {
          cat: 'Mini eco bag',
          name: 'Mini Eco Bag — T Crest',
          desc: 'A compact deep forest green bag with a single cream round crest on the front — the quietest way to carry tvi트비.',
          alt: 'Deep forest mini eco bag with the round T crest',
          specs: [['Color', 'Deep forest green'], ['Print', 'One-point cream round crest (front)'], ['Style', 'Mini canvas tote · one of three designs']]
        },
        es: {
          cat: 'Mini bolsa ecológica',
          name: 'Mini bolsa ecológica — Emblema T',
          desc: 'Una bolsa compacta verde Deep Forest con un solo emblema redondo crema en el frente: la forma más discreta de llevar tvi트비.',
          alt: 'Mini bolsa ecológica Deep Forest con el emblema redondo T',
          specs: [["Color", "Verde Deep Forest"], ["Estampado", "Emblema redondo crema de un punto (frente)"], ["Estilo", "Mini tote de lona · uno de tres diseños"]]
        },
        ja: {
          cat: 'ミニ エコバッグ',
          name: 'ミニ エコバッグ — Tクレスト',
          desc: 'フロントにクリーム色の円形クレストをひとつだけ。控えめに tvi트비 を持ち歩けるコンパクトなディープフォレストのバッグ。',
          alt: '円形のTクレストが入ったディープフォレストのミニ エコバッグ',
          specs: [['カラー', 'ディープフォレスト'], ['プリント', 'クリーム色の円形クレスト 1点（フロント）'], ['タイプ', 'ミニ キャンバス トート · 全3種']]
        },
        zh: {
          cat: '迷你环保袋',
          name: '迷你环保袋 — T 徽标',
          desc: '深森林绿小号布袋，正面仅一枚奶油色圆形徽标——最低调地带着 tvi트비 出门。',
          alt: '印有圆形 T 徽标的深森林绿迷你环保袋',
          specs: [['颜色', '深森林绿'], ['印花', '奶油色圆形徽标一处（正面）'], ['款式', '迷你帆布托特包 · 共 3 款']]
        },
        ko: {
          cat: '미니 에코백',
          name: '미니 에코백 — T 크레스트',
          desc: '앞면에 크림 원형 크레스트 하나만 얹은 콤팩트한 딥 포레스트 가방. 가장 조용하게 tvi트비를 들고 다니는 방법입니다.',
          alt: '원형 T 크레스트가 들어간 딥 포레스트 미니 에코백',
          specs: [['컬러', '딥 포레스트'], ['프린트', '크림 원형 크레스트 원포인트 (앞면)'], ['스타일', '미니 캔버스 토트 · 3종 중 1']]
        }
      }
    },
    {
      id: 'ecobag-pyobi', img: 'assets/goods-ecobag-pyobi.webp',
      i18n: {
        en: {
          cat: 'Mini eco bag',
          name: 'Mini Eco Bag — Pyobi',
          desc: 'Deep forest green bag with a single Pyobi print on the front — the black panther with the cream T on his chest.',
          alt: 'Deep forest mini eco bag printed with Pyobi',
          specs: [['Color', 'Deep forest green'], ['Print', 'One-point Pyobi print (front)'], ['Style', 'Mini canvas tote · one of three designs']]
        },
        es: {
          cat: 'Mini bolsa ecológica',
          name: 'Mini bolsa ecológica — Pyobi',
          desc: 'Bolsa verde Deep Forest con un solo estampado de Pyobi en el frente: la pantera negra con la T crema en el pecho.',
          alt: 'Mini bolsa ecológica Deep Forest con Pyobi impreso',
          specs: [["Color", "Verde Deep Forest"], ["Estampado", "Pyobi de un punto (frente)"], ["Estilo", "Mini tote de lona · uno de tres diseños"]]
        },
        ja: {
          cat: 'ミニ エコバッグ',
          name: 'ミニ エコバッグ — ピョビ',
          desc: 'フロントにピョビをひとりだけプリント。胸にクリーム色のTを抱えたクロヒョウのミニ エコバッグ。',
          alt: 'ピョビがプリントされたディープフォレストのミニ エコバッグ',
          specs: [['カラー', 'ディープフォレスト'], ['プリント', 'ピョビ 1点（フロント）'], ['タイプ', 'ミニ キャンバス トート · 全3種']]
        },
        zh: {
          cat: '迷你环保袋',
          name: '迷你环保袋 — Pyobi',
          desc: '深森林绿布袋，正面只印一只 Pyobi——胸口带奶油色 T 的黑豹。',
          alt: '印有 Pyobi 的深森林绿迷你环保袋',
          specs: [['颜色', '深森林绿'], ['印花', 'Pyobi 一处（正面）'], ['款式', '迷你帆布托特包 · 共 3 款']]
        },
        ko: {
          cat: '미니 에코백',
          name: '미니 에코백 — 표비',
          desc: '앞면에 표비 하나만 프린트한 딥 포레스트 가방. 가슴에 크림 T를 얹은 흑표범입니다.',
          alt: '표비가 프린트된 딥 포레스트 미니 에코백',
          specs: [['컬러', '딥 포레스트'], ['프린트', '표비 원포인트 (앞면)'], ['스타일', '미니 캔버스 토트 · 3종 중 1']]
        }
      }
    },
    {
      id: 'ecobag-kkabi', img: 'assets/goods-ecobag-kkabi.webp',
      i18n: {
        en: {
          cat: 'Mini eco bag',
          name: 'Mini Eco Bag — Kkabi',
          desc: 'Deep forest green bag with a single Kkabi print on the front — the magpie with the T on its white chest.',
          alt: 'Deep forest mini eco bag printed with Kkabi',
          specs: [['Color', 'Deep forest green'], ['Print', 'One-point Kkabi print (front)'], ['Style', 'Mini canvas tote · one of three designs']]
        },
        es: {
          cat: 'Mini bolsa ecológica',
          name: 'Mini bolsa ecológica — Kkabi',
          desc: 'Bolsa verde Deep Forest con un solo estampado de Kkabi en el frente: la urraca con la T en el pecho blanco.',
          alt: 'Mini bolsa ecológica Deep Forest con Kkabi impresa',
          specs: [["Color", "Verde Deep Forest"], ["Estampado", "Kkabi de un punto (frente)"], ["Estilo", "Mini tote de lona · uno de tres diseños"]]
        },
        ja: {
          cat: 'ミニ エコバッグ',
          name: 'ミニ エコバッグ — カビ',
          desc: 'フロントにカビをひとりだけプリント。白い胸にTを抱えたカササギのミニ エコバッグ。',
          alt: 'カビがプリントされたディープフォレストのミニ エコバッグ',
          specs: [['カラー', 'ディープフォレスト'], ['プリント', 'カビ 1点（フロント）'], ['タイプ', 'ミニ キャンバス トート · 全3種']]
        },
        zh: {
          cat: '迷你环保袋',
          name: '迷你环保袋 — Kkabi',
          desc: '深森林绿布袋，正面只印一只 Kkabi——白色胸口带 T 的喜鹊。',
          alt: '印有 Kkabi 的深森林绿迷你环保袋',
          specs: [['颜色', '深森林绿'], ['印花', 'Kkabi 一处（正面）'], ['款式', '迷你帆布托特包 · 共 3 款']]
        },
        ko: {
          cat: '미니 에코백',
          name: '미니 에코백 — 까비',
          desc: '앞면에 까비 하나만 프린트한 딥 포레스트 가방. 하얀 가슴에 T를 품은 까치입니다.',
          alt: '까비가 프린트된 딥 포레스트 미니 에코백',
          specs: [['컬러', '딥 포레스트'], ['프린트', '까비 원포인트 (앞면)'], ['스타일', '미니 캔버스 토트 · 3종 중 1']]
        }
      }
    }
  ];

  /* ---------------- FAQ for international guests ---------------- */
  var FAQ = [
    {
      q: {
        en: 'Where is the meeting point for the K-Food tour, and is hotel pickup available?',
        ja: 'Kフードツアーの集合場所は？ホテル送迎はありますか？',
        zh: 'K-Food 之旅在哪里集合？提供酒店接送吗？',
        ko: 'K-푸드 투어 집결지와 호텔 픽업이 가능한가요?',
        es: '¿Dónde es el punto de encuentro del tour K-Food y hay recogida en el hotel?'
      },
      a: {
        en: 'Every session of the K-Food Factory & Media Tour departs from Pangyo Station at 08:00 and dismisses there at 19:00 (about 11 hours), with a chartered coach and a tour leader throughout. Hotel pickup is not included in the standard package; private groups and VIP concierge can arrange transfers in their quote.',
        ja: 'Kフード 工場・メディアツアーは、毎回08:00に板橋（パンギョ）駅を出発し、19:00に同駅で解散します（約11時間）。貸切バスと添乗員が同行します。通常プランにはホテル送迎は含まれません。団体・VIPコンシェルジュの場合は、お見積りに合わせて送迎を手配できます。',
        zh: 'K-Food 工厂与媒体之旅每期于 08:00 从板桥站（Pangyo Station）出发，19:00 在同一地点解散（约 11 小时），全程配备包车与领队。标准行程不含酒店接送；团体行程及 VIP 礼宾服务可在报价中安排接送。',
        ko: 'K-푸드 공장·미디어 투어는 회차마다 08:00 판교역에서 출발해 19:00 판교역에서 해산합니다(약 11시간). 전세버스와 인솔자가 동행합니다. 기본 상품에는 호텔 픽업이 포함되지 않으며, 단체·VIP 컨시어지는 견적에 맞춰 픽업을 조율할 수 있습니다.',
        es: 'Cada sesión del K-Food Factory & Media Tour sale de la estación de Pangyo a las 08:00 y se disuelve allí a las 19:00 (unas 11 horas), con autobús chárter y jefe de tour durante todo el recorrido. La recogida en el hotel no está incluida en el paquete estándar; los grupos privados y el concierge VIP pueden organizar traslados en su cotización.'
      }
    },
    {
      q: {
        en: 'Do I need a visa, and is travel insurance included?',
        ja: 'ビザは必要ですか？旅行保険は含まれますか？',
        zh: '需要办理签证吗？是否包含旅行保险？',
        ko: '비자가 필요한가요? 여행자 보험은 포함되나요?',
        es: '¿Necesito visado? ¿Está incluido el seguro de viaje?'
      },
      a: {
        en: 'Visa requirements depend on your nationality and length of stay — please check with the Korean embassy or the Korea Visa Portal (visa.go.kr) before booking. Our tours do not include travel insurance, so we recommend arranging comprehensive cover for your trip. TREVIA Co., Ltd. is a registered travel agency (Business Reg. No. 109-86-28731).',
        ja: 'ビザの要否は国籍と滞在期間によって異なります。ご予約前に韓国大使館または韓国ビザポータル（visa.go.kr）でご確認ください。ツアーには旅行保険が含まれませんので、包括的な保険へのご加入をおすすめします。(株)トレビアは登録旅行業者（事業者登録番号 109-86-28731）です。',
        zh: '签证要求因国籍与停留时间而异，请在预订前向韩国使领馆或韩国签证门户（visa.go.kr）确认。行程不含旅行保险，建议您自行购买全面保障。TREVIA 股份有限公司为注册旅行社（营业执照号 109-86-28731）。',
        ko: '비자 요건은 국적과 체류 기간에 따라 다르므로 예약 전에 한국대사관 또는 한국 비자포털(visa.go.kr)에서 확인해 주세요. 투어에는 여행자 보험이 포함되지 않으므로 종합 보험 가입을 권장합니다. (주)트레비아는 종합여행업 등록 업체(사업자등록번호 109-86-28731)입니다.',
        es: 'Los requisitos de visado dependen de tu nacionalidad y duración de la estancia: consulta con la embajada de Corea o el portal de visados de Corea (visa.go.kr) antes de reservar. Nuestros tours no incluyen seguro de viaje, por lo que recomendamos contratar una cobertura completa. TREVIA Co., Ltd. es una agencia de viajes registrada (N.º de registro mercantil 109-86-28731).'
      }
    },
    {
      q: {
        en: 'Can you accommodate dietary needs or allergies?',
        ja: '食事制限やアレルギーに対応できますか？',
        zh: '可以安排特殊饮食或过敏需求吗？',
        ko: '식이 제한이나 알레르기 대응이 가능한가요?',
        es: '¿Pueden adaptarse a necesidades alimentarias o alergias?'
      },
      a: {
        en: 'Lunch on the K-Food tour is a Burger Fresh hamburger set (fresh chicken patty of the day, drink included) and dinner is served at the in-house cafeteria. Note any allergies or dietary requirements in the Requests field when booking — our team reviews them in advance and will advise what can be arranged. Halal or vegetarian options for groups can be discussed in your quote.',
        ja: 'Kフードツアーの昼食はバーガーフレッシュのハンバーガーセット（当日処理の鶏肉パティ、ドリンク付き）、夕食は社員食堂です。アレルギーや食事制限がある場合は、ご予約時にお問い合わせ欄へご記入ください。事前に確認のうえ、対応可能な内容をご案内します。団体のハラール・ベジタリアン対応はお見積り時にご相談いただけます。',
        zh: 'K-Food 之旅午餐为 Burger Fresh 汉堡套餐（当日鲜鸡肉饼，含饮品），晚餐在员工食堂用餐。如有过敏或饮食限制，请在预订时填写在「特殊要求」栏中，我们会提前查看并告知可安排的内容。团体的清真或素食需求可在报价时商议。',
        ko: 'K-푸드 투어 점심은 버거 프레시 햄버거 세트(당일 잡은 육계 패티, 음료 포함)이고 저녁은 구내식당입니다. 알레르기나 식이 제한은 예약 시 요청사항에 적어 주시면 사전에 확인해 안내드립니다. 단체의 할랄·채식 요청은 견적 시 협의할 수 있습니다.',
        es: 'El almuerzo del tour K-Food es un menú de hamburguesa de Burger Fresh (filete de pollo fresco del día, bebida incluida) y la cena se sirve en el comedor interno. Indica alergias o requisitos alimentarios en el campo de Peticiones al reservar: nuestro equipo los revisa de antemano y te indicará qué se puede organizar. Las opciones halal o vegetarianas para grupos se pueden tratar en tu cotización.'
      }
    },
    {
      q: {
        en: 'Is online payment required on this page? How do I pay?',
        ja: 'このページでオンライン決済は必要ですか？支払い方法は？',
        zh: '本页面需要在线付款吗？如何支付？',
        ko: '이 페이지에서 온라인 결제를 해야 하나요? 결제는 어떻게 하나요?',
        es: '¿Hace falta pagar en línea en esta página? ¿Cómo pago?'
      },
      a: {
        en: 'No upfront online payment is required on this page. After itinerary confirmation, we send a secure payment link (Visa · Mastercard · JCB · Amex · PayPal) or an official B2G wire-transfer invoice. Payment is only due once you have received and accepted the written quotation.',
        ja: 'このページでの事前のオンライン決済は不要です。日程確定後、安全な決済リンク（Visa · Mastercard · JCB · Amex · PayPal）またはB2G向けの正式な請求書（銀行振込）をお送りします。お支払いは書面のお見積りをご確認・ご承諾いただいた後に発生します。',
        zh: '本页面无需预先在线付款。行程确认后，我们会发送安全支付链接（Visa · Mastercard · JCB · Amex · PayPal）或 B2G 正式发票（银行转账）。付款在您收到并确认书面报价后才需要支付。',
        ko: '이 페이지에서는 사전 온라인 결제를 하지 않습니다. 일정이 확정되면 안전한 결제 링크(Visa · Mastercard · JCB · Amex · PayPal) 또는 B2G 공식 인보이스(해외 송금)를 보내드립니다. 결제는 서면 견적을 받아 보시고 확정하신 뒤에 이루어집니다.',
        es: 'En esta página no se requiere ningún pago en línea por adelantado. Tras confirmar el itinerario, enviamos un enlace de pago seguro (Visa · Mastercard · JCB · Amex · PayPal) o una factura oficial B2G para transferencia. El pago solo vence una vez que has recibido y aceptado la cotización por escrito.'
      }
    },
    {
      q: {
        en: 'What is the cancellation and refund policy?',
        ja: 'キャンセル・返金の規定はどうなっていますか？',
        zh: '取消与退款政策是怎样的？',
        ko: '취소·환불 규정은 어떻게 되나요?',
        es: '¿Cuál es la política de cancelación y reembolso?'
      },
      a: {
        en: 'Cancellation fees follow the Korea Fair Trade Commission’s Consumer Dispute Resolution Standards for domestic travel. Registration closes 3 days before departure. A K-Food session is confirmed when at least 20 guests register; we review numbers as of 18:00 on Saturday 9 January 2027 and, if a session falls short, offer a full refund or a switch to 10 February or a March session. No payment is taken on this page — after your itinerary is confirmed, we send a secure payment link or an official invoice.',
        ja: 'キャンセル料は公正取引委員会の消費者紛争解決基準（国内旅行）に準じます。申込締切は出発の3日前です。Kフードの各回は最少催行20名に達すると確定し、2027年1月9日（土）18:00を基準に人数を確認します。未達の場合は全額返金、または2月10日・3月の回への振替をご案内します。このページでは決済は発生しません。日程確定後、安全な決済リンクまたは正式な請求書をお送りします。',
        zh: '取消手续费依照韩国公平交易委员会的消费者纠纷解决标准（国内旅游）执行。报名截止为出发前 3 天。K-Food 每期至少 20 人成行；我们以 2027 年 1 月 9 日（周六）18:00 为准统计人数，未达成团人数时可全额退款，或改至 2 月 10 日及 3 月团期。本页面不产生实际支付：行程确认后，我们会发送安全支付链接或正式发票。',
        ko: '취소 수수료는 공정거래위원회 소비자분쟁해결기준(국내여행)에 따릅니다. 신청 마감은 출발 3일 전이며, K-푸드 회차는 최소 20명이 모이면 확정됩니다. 2027-01-09(토) 18:00 기준으로 인원을 확인해, 미달 시 전액 환불 또는 2027-02-10·3월 회차 전환을 안내드립니다. 이 페이지에서는 결제가 이루어지지 않으며, 일정 확정 후 안전한 결제 링크 또는 공식 인보이스를 보내드립니다.',
        es: 'Los cargos por cancelación siguen las Normas de resolución de disputas de consumo de la Comisión de Comercio Justo de Corea para viajes nacionales. La inscripción cierra 3 días antes de la salida. Una sesión K-Food se confirma cuando se inscriben al menos 20 personas; revisamos las cifras a las 18:00 del sábado 9 de enero de 2027 y, si una sesión no llega al mínimo, ofrecemos un reembolso completo o el cambio al 10 de febrero o a una sesión de marzo. En esta página no se realiza ningún pago: tras confirmar tu itinerario, enviamos un enlace de pago seguro o una factura oficial.'
      }
    },
    {
      q: {
        en: 'Do you issue invoices for embassies and public institutions (B2G)? Which payments are accepted?',
        ja: '大使館・公共機関向けの請求書（B2G）の発行は可能ですか？利用できる決済手段は？',
        zh: '可以为使馆和公共机构开具发票（B2G）吗？支持哪些支付方式？',
        ko: '대사관·공공기관용 인보이스(B2G) 발행과 결제 수단은?',
        es: '¿Emiten facturas para embajadas e instituciones públicas (B2G)? ¿Qué pagos aceptan?'
      },
      a: {
        en: 'Yes. For embassies, ministries and public institutions we quote and invoice separately as B2G Official, while private guests use B2C Private billing. We accept Visa, Mastercard, JCB and Amex, PayPal, and wire transfer for B2G. After itinerary confirmation we send a secure payment link, or for B2G an official invoice with bank details. For an invoice or a formal quotation, send your request through the VIP & Embassy Concierge form or the 1:1 inquiry form.',
        ja: 'はい。大使館・省庁・公共機関にはB2G Official（公務）として別途お見積り・請求書を発行し、個人のお客様はB2C Private（私費）としてご案内します。Visa / Mastercard / JCB / Amex、PayPal、B2G向けWire Transferに対応しています。日程確定後、安全な決済リンク、B2Gの場合は振込先を記載した正式な請求書をお送りします。請求書や正式なお見積りは、VIP・大使館コンシェルジュフォームまたは1:1お問い合わせフォームからご依頼ください。',
        zh: '可以。为使馆、政府部门和公共机构，我们以 B2G Official（公务）方式单独报价并开具发票；个人客户则使用 B2C Private（自费）结算。我们接受 Visa、Mastercard、JCB、Amex、PayPal 以及 B2G 电汇（Wire Transfer）。行程确认后，我们会发送安全支付链接，B2G 则发送附带银行账户信息的正式发票。如需发票或正式报价，请通过 VIP 与使馆礼宾表单或一对一咨询表单提交需求。',
        ko: '네. 대사관·부처·공공기관에는 B2G Official(공무)로 별도 견적·인보이스를 발행하고, 개인은 B2C Private(자비) 결제로 안내합니다. Visa / Mastercard / JCB / Amex, PayPal, B2G Wire Transfer를 이용하실 수 있으며, 일정 확정 후 안전한 결제 링크 또는 B2G 공식 인보이스(송금 계좌 정보 포함)를 보내드립니다. 인보이스나 공식 견적서는 VIP·대사관 컨시어지 또는 1:1 문의 양식으로 요청해 주세요.',
        es: 'Sí. Para embajadas, ministerios e instituciones públicas cotizamos y facturamos por separado como B2G Official, mientras que los huéspedes privados usan la facturación B2C Private. Aceptamos Visa, Mastercard, JCB y Amex, PayPal y transferencia bancaria para B2G. Tras confirmar el itinerario enviamos un enlace de pago seguro o, para B2G, una factura oficial con los datos bancarios. Para una factura o una cotización formal, envía tu solicitud mediante el formulario de Concierge VIP y de embajadas o el formulario de consulta 1:1.'
      }
    }
  ];

  /* ---------------- Board posts (#board) ---------------- */
  var BOARD = [
  {
    "id": "p1",
    "type": "notice",
    "date": "2026-12-28",
    "pinned": true,
    "i18n": {
      "en": {
        "title": "tvi트비 Korea Inbound official platform is now open",
        "excerpt": "Five languages, three programs and one place to plan a Korea trip — meet the new official homepage of TREVIA Co., Ltd.",
        "body": [
          "tvi트비 is the official Korea inbound platform of TREVIA Co., Ltd. (est. 2011). This homepage brings our Korea programs, guides and multilingual support together in five languages: English, 日本語, 中文, Español and 한국어.",
          "From the K-Food Factory & Media Tour (Harim Group) and the K-Master Artisans Road in Iksan to VIP & Embassy concierge, official goods and our official hotel & resort channels — request a seat or a quote directly on each program page.",
          "No payment is taken on this page. After your itinerary is confirmed, our team sends a secure payment link or an official B2G invoice."
        ]
      },
      "ja": {
        "title": "tvi트비 韓国インバウンド公式プラットフォームがオープン",
        "excerpt": "5言語・3つのプログラムをひとつの場所で — (株)トレビアの新しい公式ホームページがオープンしました。",
        "body": [
          "tvi트비は、2011年設立の(株)トレビアが運営する韓国インバウンド公式プラットフォームです。このホームページでは、韓国のプログラム・ガイド・多言語サポートを英語・日本語・中国語・スペイン語・韓国語の5言語で一か所にまとめました。",
          "Kフード 工場・メディアツアー（ハリムグループ）、益山のK-名人ロード、VIP・大使館コンシェルジュ、公式グッズ、公式ホテル・リゾートチャンネルまで、各プログラムページから座席申込みや見積り依頼ができます。",
          "このページでは決済は行われません。日程確定後、担当者より安全な決済リンクまたはB2G正式請求書をお送りします。"
        ]
      },
      "zh": {
        "title": "tvi트비 韩国入境官方平台正式上线",
        "excerpt": "五种语言、三大行程，一站式规划韩国之旅 — TREVIA 全新官方网站上线。",
        "body": [
          "tvi트비 是 TREVIA 股份有限公司（创立于2011年）运营的韩国入境游官方平台。本网站将韩国行程、向导与多语言客服汇聚一处，提供英语、日语、中文、西班牙语与韩语五种语言。",
          "从 K-Food 工厂与媒体之旅（Harim 集团）、益山 K-名人之路，到 VIP 与使馆礼宾、官方周边及官方酒店与度假村频道，每个行程页面都可直接提交座位申请或询价。",
          "本页面不进行支付。行程确认后，团队将发送安全支付链接或 B2G 正式发票。"
        ]
      },
      "ko": {
        "title": "tvi트비 한국 인바운드 공식 플랫폼 오픈",
        "excerpt": "5개 국어, 3가지 프로그램, 한 곳에서 한국 여행을 계획하세요 — (주)트레비아의 새 공식 홈페이지가 열렸습니다.",
        "body": [
          "tvi트비는 2011년 설립한 (주)트레비아가 운영하는 한국 인바운드 공식 플랫폼입니다. 이번 홈페이지는 한국 상품과 가이드, 다국어 고객센터를 영어·일본어·중국어·스페인어·한국어 5개 국어로 한 곳에 모았습니다.",
          "K-푸드 공장·미디어 투어(하림그룹), 익산 K-명인로드, VIP·대사관 컨시어지, 공식 굿즈와 공식 호텔·리조트 채널까지 각 프로그램 페이지에서 바로 좌석 신청이나 견적 요청을 하실 수 있습니다.",
          "이 페이지에서는 결제가 이루어지지 않습니다. 일정이 확정되면 담당자가 안전한 결제 링크 또는 B2G 공식 인보이스를 보내드립니다."
        ]
      },
      "es": {
        "title": "La plataforma oficial tvi트비 Korea Inbound ya está abierta",
        "excerpt": "Cinco idiomas, tres programas y un solo lugar para planificar tu viaje a Corea: la nueva web oficial de TREVIA Co., Ltd.",
        "body": [
          "tvi트비 es la plataforma oficial de Korea inbound de TREVIA Co., Ltd. (fundada en 2011). Esta web reúne nuestros programas, guías y atención multilingüe en cinco idiomas: English, 日本語, 中文, Español y 한국어.",
          "Desde el K-Food Factory & Media Tour (Harim Group) y la K-Master Artisans Road de Iksan hasta el concierge VIP y de embajadas, los productos oficiales y nuestros canales oficiales de hoteles y resorts: solicita plaza o cotización directamente en cada página de programa.",
          "En esta página no se realiza ningún pago. Tras confirmar tu itinerario, nuestro equipo envía un enlace de pago seguro o una factura oficial B2G."
        ]
      }
    }
  },
  {
    "id": "p2",
    "type": "notice",
    "date": "2026-12-28",
    "pinned": true,
    "i18n": {
      "en": {
        "title": "Harim Group industry-site career tour — Azaschool (A1797922418) now open · first departure 3 Feb 2027",
        "excerpt": "A career tour inside food production, distribution and broadcasting — 13 Wednesday sessions, KRW 120,000 per person, max 35 guests, min 20.",
        "body": [
          "The Harim Group (Harim · Harim Foods · NS Home Shopping) industry-site career tour is now listed on Azaschool under product code A1797922418. The first departure is Wednesday 3 February 2027, with 13 sessions every Wednesday until 28 April.",
          "08:00 Pangyo Station → Harim Chicken Road (4 courses) → Harim Foods First Kitchen Kitchen Road → NS Home Shopping TV Road → 19:00 dismissal at Pangyo Station, about 11 hours. A chartered coach and tour leader accompany the group; lunch is a Burger Fresh hamburger set and dinner is served at the staff cafeteria.",
          "For grades 5–9 (ages 11–15). KRW 120,000 per person, max 35 guests, minimum 20 to confirm. Registration closes 3 days before departure; if fewer than 20 register by 18:00 on Saturday 9 January 2027, you may choose a full refund or a switch to 10 February or a March session."
        ]
      },
      "ja": {
        "title": "ハリムグループ産業現場 進路体験 — アジャスクール（A1797922418）正式オープン・2027年2月3日 初出発",
        "excerpt": "食品の生産・流通・放送の一日を間近で見る進路体験。毎週水曜・全13回、1人12万ウォン、定員35名・最少催行20名。",
        "body": [
          "ハリムグループ（ハリム・ハリム食品・NSホームショッピング）産業現場の進路体験が、アジャスクール商品番号 A1797922418 で正式にオープンしました。初出発は2027年2月3日（水）、4月28日まで毎週水曜・全13回で実施します。",
          "08:00 板橋（パンギョ）駅 出発 → ハリム チキンロード 4コース → ハリム食品ファーストキッチン キッチンロード → NSホームショッピング TVロード → 19:00 板橋駅 解散、約11時間の日程です。貸切バスと添乗員が同行し、昼食はバーガーフレッシュのハンバーガーセット、夕食は社員食堂です。",
          "対象は小学5年〜中学3年（11〜15歳）、1人120,000ウォン、定員35名・最少催行20名。申込締切は出発の3日前で、2027年1月9日（土）18:00時点で20名に満たない場合は全額返金、または2月10日・3月の回への振替をご案内します。"
        ]
      },
      "zh": {
        "title": "Harim 集团产业现场职业体验 — Azaschool（A1797922418）正式开放 · 2027年2月3日首发",
        "excerpt": "走进食品生产、流通与广播的一天。每周三共 13 期，每人 12 万韩元，上限 35 人、最少 20 人。",
        "body": [
          "Harim 集团（Harim · Harim 食品 · NS Home Shopping）产业现场职业体验已在 Azaschool 以商品编号 A1797922418 正式上线。首发日期为 2027 年 2 月 3 日（周三），至 4 月 28 日每周三共 13 期。",
          "08:00 板桥站出发 → Harim 炸鸡之路 4 条路线 → Harim 食品 First Kitchen 厨房之路 → NS Home Shopping TV 之路 → 19:00 板桥站解散，全程约 11 小时。全程配备包车与领队；午餐为 Burger Fresh 汉堡套餐，晚餐在员工食堂。",
          "面向小学 5 年级至初中 3 年级（11–15 岁）。每人 120,000 韩元，上限 35 人、最少 20 人成行。报名于出发前 3 天截止；若截至 2027 年 1 月 9 日（周六）18:00 未满 20 人，可选择全额退款或改期至 2 月 10 日及 3 月团期。"
        ]
      },
      "ko": {
        "title": "하림그룹 산업현장 진로탐방 — 아자스쿨(A1797922418) 정식 오픈 · 2027년 2월 3일 첫 출발",
        "excerpt": "식품 생산·유통·방송의 하루를 직접 보는 진로탐방. 매주 수요일 13회차, 1인 12만 원, 정원 35명 · 최소 20명.",
        "body": [
          "하림그룹(하림 · 하림식품 · NS홈쇼핑) 산업현장 진로탐방이 아자스쿨 상품 번호 A1797922418로 정식 오픈했습니다. 첫 출발은 2027년 2월 3일(수)이며, 4월 28일까지 매주 수요일 모두 13회차로 운영됩니다.",
          "08:00 판교역 출발 → 하림 치킨로드 4코스 → 하림식품 퍼스트키친 키친로드 → NS홈쇼핑 TV로드 → 19:00 판교역 해산, 약 11시간 일정입니다. 전세버스와 인솔자가 동행하며, 점심은 버거 프레시 햄버거 세트, 저녁은 구내식당입니다.",
          "참가 대상은 초5~중3(11~15세), 1인 120,000원, 정원 35명 · 최소 20명. 신청은 출발 3일 전 마감이며, 2027년 1월 9일(토) 18:00 기준 20명이 차지 않으면 전액 환불 또는 2월 10일·3월 회차로 전환하실 수 있습니다."
        ]
      },
      "es": {
        "title": "Tour de orientación laboral en Harim Group — Azaschool (A1797922418) ya abierto · primera salida el 3 de feb de 2027",
        "excerpt": "Un tour de orientación dentro de la producción, la distribución y la emisión de alimentos: 13 sesiones de miércoles, KRW 120.000 por persona, máx. 35 personas, mín. 20.",
        "body": [
          "El tour de orientación laboral en las sedes industriales de Harim Group (Harim · Harim Foods · NS Home Shopping) ya está publicado en Azaschool con el código de producto A1797922418. La primera salida es el miércoles 3 de febrero de 2027, con 13 sesiones cada miércoles hasta el 28 de abril.",
          "08:00 Estación de Pangyo → Harim Chicken Road (4 recorridos) → Harim Foods First Kitchen Kitchen Road → NS Home Shopping TV Road → disolución a las 19:00 en la estación de Pangyo, unas 11 horas. Autobús chárter y jefe de tour acompañan al grupo; el almuerzo es un menú de hamburguesa de Burger Fresh y la cena se sirve en el comedor del personal.",
          "Para grados 5.º a 9.º (11–15 años). KRW 120.000 por persona, máx. 35 personas, mínimo 20 para confirmar. La inscripción cierra 3 días antes de la salida; si no se llega a 20 personas a las 18:00 del sábado 9 de enero de 2027, puedes elegir reembolso completo o cambio al 10 de febrero o a una sesión de marzo."
        ]
      }
    }
  },
  {
    "id": "p3",
    "type": "info",
    "date": "2026-12-27",
    "i18n": {
      "en": {
        "title": "K-Food career tour day route — Harim Chicken Road · First Kitchen · NS Home Shopping",
        "excerpt": "The Plan A timetable at a glance — about 11 hours from 08:00 Pangyo Station to 19:00 dismissal.",
        "body": [
          "08:00 Meet at Pangyo Station · Depart — board the chartered coach for Iksan with your tour leader.",
          "10:45 – 11:45 Harim Chicken Road, 4 courses — Egg Theater · Fresh Gallery · Secret Road · Secret Kitchen (Iksan)",
          "11:45 – 13:20 Lunch · transfer — Burger Fresh hamburger set (fresh chicken patty of the day, drink included)",
          "13:20 – 14:50 Harim Foods First Kitchen, Kitchen Road — tour the food production floor",
          "14:50 – 17:30 Return to Pangyo — rest stop on the way",
          "17:30 – 18:00 NS Home Shopping TV Road — broadcast studio · shopping hosts · broadcast cameras",
          "18:00 – 18:45 Dinner at the staff cafeteria — 19:00 dismissal at Pangyo Station"
        ]
      },
      "ja": {
        "title": "Kフード進路体験（ハリム チキンロード・キッチンロード・NSホームショッピング）1日のルート案内",
        "excerpt": "08:00 板橋駅出発から19:00 板橋駅解散まで、約11時間のプランAタイムテーブルを一覧で。",
        "body": [
          "08:00 板橋駅集合・出発 — 貸切バスと添乗員と一緒に益山へ向かいます。",
          "10:45〜11:45 ハリム チキンロード 4コース — エッグシアター・フレッシュギャラリー・シークレットロード・シークレットキッチン（益山）",
          "11:45〜13:20 昼食・移動 — バーガーフレッシュのハンバーガーセット（当日処理の鶏肉パティ、ドリンク付き）",
          "13:20〜14:50 ハリム食品ファーストキッチン キッチンロード — 食品生産現場の見学",
          "14:50〜17:30 板橋へ戻る — 途中で休憩所に停車",
          "17:30〜18:00 NSホームショッピング TVロード — 放送スタジオ・ショッピングホスト・放送カメラ",
          "18:00〜18:45 社員食堂で夕食 — 19:00 板橋駅解散"
        ]
      },
      "zh": {
        "title": "K-Food 职业体验一日路线（Harim 炸鸡之路 · 厨房之路 · NS Home Shopping）",
        "excerpt": "从 08:00 板桥站出发到 19:00 板桥站解散，约 11 小时的 Plan A 时间表一览。",
        "body": [
          "08:00 板桥站集合 · 出发 — 与包车、领队一同前往益山。",
          "10:45–11:45 Harim 炸鸡之路 4 条路线 — Egg Theater · Fresh Gallery · Secret Road · Secret Kitchen（益山）",
          "11:45–13:20 午餐 · 转场 — Burger Fresh 汉堡套餐（当日鲜鸡肉饼，含饮品）",
          "13:20–14:50 Harim 食品 First Kitchen 厨房之路 — 参观食品生产现场",
          "14:50–17:30 返回板桥 — 途中服务区休息",
          "17:30–18:00 NS Home Shopping TV 之路 — 广播现场演播室 · 购物主持人 · 广播摄像机",
          "18:00–18:45 员工食堂晚餐 — 19:00 板桥站解散"
        ]
      },
      "ko": {
        "title": "K-푸드 진로탐방(하림 치킨로드 · 키친로드 · NS홈쇼핑) 하루 동선 안내",
        "excerpt": "08:00 판교역 출발부터 19:00 판교역 해산까지, 약 11시간의 A안 시간표를 한눈에.",
        "body": [
          "08:00 판교역 집결 · 출발 — 전세버스와 인솔자가 함께 익산으로 이동합니다.",
          "10:45~11:45 하림 치킨로드 4코스 — 에그씨어터 · 프레시갤러리 · 시크릿로드 · 시크릿키친 (익산)",
          "11:45~13:20 점심 · 이동 — 버거 프레시 햄버거 세트(당일 잡은 육계 패티, 음료 포함)",
          "13:20~14:50 하림식품 퍼스트키친 키친로드 — 식품 생산 현장 견학",
          "14:50~17:30 판교로 복귀 — 휴게소 정차",
          "17:30~18:00 NS홈쇼핑 TV로드 — 방송 현장 스튜디오 · 쇼핑호스트 · 방송카메라",
          "18:00~18:45 구내식당 저녁 — 19:00 판교역 해산"
        ]
      },
      "es": {
        "title": "Ruta de un día del tour K-Food — Harim Chicken Road · First Kitchen · NS Home Shopping",
        "excerpt": "El horario del Plan A de un vistazo: unas 11 horas desde las 08:00 en la estación de Pangyo hasta la disolución a las 19:00.",
        "body": [
          "08:00 Encuentro en la estación de Pangyo · Salida: sube al autobús chárter rumbo a Iksan con tu jefe de tour.",
          "10:45 – 11:45 Harim Chicken Road, 4 recorridos: Egg Theater · Fresh Gallery · Secret Road · Secret Kitchen (Iksan)",
          "11:45 – 13:20 Almuerzo · traslado: menú de hamburguesa de Burger Fresh (filete de pollo fresco del día, bebida incluida)",
          "13:20 – 14:50 Harim Foods First Kitchen, Kitchen Road: visita la planta de producción",
          "14:50 – 17:30 Regreso a Pangyo: parada de descanso en el camino",
          "17:30 – 18:00 NS Home Shopping TV Road: estudio de emisión · presentadores de ventas · cámaras de televisión",
          "18:00 – 18:45 Cena en el comedor del personal: 19:00 disolución en la estación de Pangyo"
        ]
      }
    }
  },
  {
    "id": "p4",
    "type": "info",
    "date": "2026-12-27",
    "i18n": {
      "en": {
        "title": "K-Master Artisans Road, Iksan — UNESCO heritage & traditional craft",
        "excerpt": "From the 1,400-year Baekje legacy of Mireuksa to the workshops of masters who carry on family craft — a course tailored to your group.",
        "body": [
          "Mireuksa Temple Site (Baekje Historic Areas · UNESCO World Heritage) — the legend of Seodong and Princess Seonhwa and the largest temple site in East Asia, 1,400 years old.",
          "Lunch — Iksan’s signature dishes at a local restaurant, agreed with the itinerary.",
          "Afternoon — meet traditional masters in the workshops that carry on their craft across generations and experience their work up close.",
          "Closing — shopping, rest and the return to Seoul are arranged to your group’s request.",
          "Share your dates, group size and requests — we reply within 24 hours (KST) with a tailored itinerary and quotation."
        ]
      },
      "ja": {
        "title": "K-名人ロード 益山 — ユネスコ遺産と伝統職人体験のご案内",
        "excerpt": "1,400年の百済・弥勒寺址から家業を継ぐ職人の工房まで、団体の日程に合わせたオーダーメイドコース。",
        "body": [
          "弥勒寺址（百済歴史遺跡地区・ユネスコ世界文化遺産）— 薯童（ソドン）と善花公主（ソンファ）の伝説が1,400年を超えて息づく、東アジア最大級の寺院跡です。",
          "昼食 — 益山の名物を、日程に合わせて地元の食堂で。",
          "午後 — 代々受け継がれてきた伝統職人の工房で、職人を訪ねて仕事を間近で体験します。",
          "締めくくり — ショッピング・休憩・ソウルへの帰路は団体のご要望に合わせて調整します。",
          "希望日・人数・ご要望をお知らせいただければ、24時間以内（KST）にオーダーメイドの日程とお見積りでご返信します。"
        ]
      },
      "zh": {
        "title": "K-名人之路 益山 — 联合国教科文组织遗产与传统匠人体验指南",
        "excerpt": "从 1,400 年百济弥勒寺址到传承家业的匠人工坊，为您团体量身定制的路线。",
        "body": [
          "弥勒寺址（百济历史遗迹地区 · 联合国教科文组织世界文化遗产）— 薯童与善花公主的传说延续 1,400 年，东亚规模最大的寺院遗址。",
          "午餐 — 按行程安排在本地餐厅品尝益山代表美食。",
          "下午 — 走进代代相传的传统匠人工坊，与匠人面对面，近距离体验其工艺。",
          "收尾 — 购物、休息与返回首尔，按团体需求协调安排。",
          "告诉我们日期、人数与需求，团队将在24小时内（KST）回复定制行程与报价。"
        ]
      },
      "ko": {
        "title": "K-명인로드 익산 — 유네스코 유산과 전통장인 체험 안내",
        "excerpt": "1,400년 백제의 미륵사지부터 가업을 이어온 장인의 작업실까지, 단체 일정에 맞춘 맞춤 코스.",
        "body": [
          "미륵사지(백제역사유적지구 · 유네스코 세계문화유산) — 서동과 선화공주의 전설이 1,400년을 건너온 동아시아 최대 규모의 사찰 터입니다.",
          "점심 — 익산의 대표 음식을 일정에 맞춰 현지 식당에서.",
          "오후 — 대를 이어 온 전통장인 작업실에서 장인을 만나 작업을 가까이서 체험합니다.",
          "마무리 — 쇼핑과 휴식, 서울로의 복귀는 단체 요청에 맞춰 조율합니다.",
          "날짜·인원·요청사항을 알려 주시면 24시간(KST) 이내에 맞춤 일정과 견적으로 답변드립니다."
        ]
      },
      "es": {
        "title": "K-Master Artisans Road, Iksan: patrimonio de la UNESCO y artesanía tradicional",
        "excerpt": "Desde la herencia Baekje de 1.400 años de Mireuksa hasta los talleres de maestros que continúan el oficio familiar: un recorrido a medida para tu grupo.",
        "body": [
          "Templo de Mireuksa (Zonas históricas Baekje · Patrimonio Mundial de la UNESCO): la leyenda de Seodong y la princesa Seonhwa y el mayor complejo de templos de Asia Oriental, con 1.400 años de historia.",
          "Almuerzo: los platos típicos de Iksan en un restaurante local, acordados con el itinerario.",
          "Tarde: conoce a maestros tradicionales en los talleres que transmiten su oficio de generación en generación y vive su trabajo de cerca.",
          "Cierre: las compras, el descanso y el regreso a Seúl se organizan según la petición de tu grupo.",
          "Comparte fechas, tamaño del grupo y peticiones: respondemos en menos de 24 horas (KST) con un itinerario y una cotización a medida."
        ]
      }
    }
  },
  {
    "id": "p5",
    "type": "notice",
    "date": "2026-12-26",
    "i18n": {
      "en": {
        "title": "Embassy & VIP private concierge (B2G / B2C) — inquiries now open",
        "excerpt": "A dedicated manager designs the day: interpretation, protocol, bespoke shopping and dining. From KRW 1,000,000 per person per day, dining included.",
        "body": [
          "Private concierge inquiries are now open for embassies in Korea, state and VIP guests and delegations. A dedicated manager designs the day, including interpretation, protocol, bespoke shopping and dining.",
          "The base rate starts at KRW 1,000,000 per person per day, dining included. B2G Official (embassies, ministries and public institutions) and B2C Private billing are quoted and invoiced separately.",
          "B2G Official receives an official quotation and invoice with bank-transfer details; B2C Private receives a secure payment link (Visa · Mastercard · JCB · Amex · PayPal) after confirmation. We reply to inquiries within 24 hours (KST)."
        ]
      },
      "ja": {
        "title": "駐韓大使館・VIPプライベートコンシェルジュ（B2G/B2C）お問い合わせ受付のご案内",
        "excerpt": "通訳・儀礼・オーダーメイドのショッピング・ダイニングまで、専任マネージャーが一日を設計。1人1日100万ウォンから、食事込み。",
        "body": [
          "駐韓大使館、国賓・VIPのお客様、代表団のためのプライベートコンシェルジュのお問い合わせを正式に受け付けます。専任マネージャーが、通訳・儀礼・オーダーメイドのショッピング・ダイニングを含む一日の日程を設計します。",
          "基本料金は1人1日100万ウォンからで、食事を含みます。B2G Official（大使館・省庁・公共機関）とB2C Private（私費）は、お見積りと請求書を別々に発行します。",
          "B2G Officialには振込先を記載した正式な見積書・請求書を、B2C Privateには確定後に安全な決済リンク（Visa · Mastercard · JCB · Amex · PayPal）をお送りします。お問い合わせには24時間以内（KST）にご返信します。"
        ]
      },
      "zh": {
        "title": "驻韩使馆与 VIP 私人礼宾（B2G/B2C）咨询开放公告",
        "excerpt": "专属经理为您设计一天：翻译、礼宾、定制购物与餐饮。每人每天 100 万韩元起，含餐。",
        "body": [
          "我们正式受理驻韩使馆、国宾与 VIP 贵宾及代表团的私人礼宾咨询。专属经理为您设计包含翻译、礼仪、定制购物与餐饮在内的一日行程。",
          "基础费率为每人每天 100 万韩元起，含餐饮。B2G Official（使馆、部门与公共机构）与 B2C Private（自费）分别报价并单独开具发票。",
          "B2G Official 提供载明银行转账信息的正式报价与发票；B2C Private 在确认后发送安全支付链接（Visa · Mastercard · JCB · Amex · PayPal）。咨询将在24小时内（KST）回复。"
        ]
      },
      "ko": {
        "title": "주한 대사관·VIP 프라이빗 컨시어지(B2G/B2C) 문의 운영 안내",
        "excerpt": "통역·의전·맞춤 쇼핑·다이닝까지 전담 매니저가 하루를 설계합니다. 1인 1일 100만 원부터, 식사 포함.",
        "body": [
          "주한 대사관과 국가·VIP 손님, 대표단을 위한 프라이빗 컨시어지 문의를 정식으로 받습니다. 전담 매니저가 통역, 의전, 맞춤 쇼핑과 다이닝을 포함한 하루 일정을 설계합니다.",
          "기본 요율은 1인 1일 100만 원부터이며 식사가 포함됩니다. B2G Official(대사관·부처·공공기관)과 B2C Private(자비)는 견적과 인보이스를 별도로 발행합니다.",
          "B2G Official은 송금 계좌가 기재된 공식 견적서와 인보이스를, B2C Private는 확정 후 안전한 결제 링크(Visa · Mastercard · JCB · Amex · PayPal)를 보내드립니다. 문의는 24시간(KST) 이내에 답변드립니다."
        ]
      },
      "es": {
        "title": "Concierge privado para embajadas y VIP (B2G / B2C): consultas abiertas",
        "excerpt": "Un gestor dedicado diseña el día: interpretación, protocolo, compras a medida y gastronomía. Desde KRW 1.000.000 por persona y día, comidas incluidas.",
        "body": [
          "Quedan abiertas las consultas de concierge privado para embajadas en Corea, invitados de Estado y VIP, y delegaciones. Un gestor dedicado diseña el día, con interpretación, protocolo, compras a medida y gastronomía.",
          "La tarifa base comienza en KRW 1.000.000 por persona y día, con comidas incluidas. B2G Official (embajadas, ministerios e instituciones públicas) y B2C Private se cotizan y facturan por separado.",
          "B2G Official recibe una cotización y factura oficiales con datos de transferencia bancaria; B2C Private recibe un enlace de pago seguro (Visa · Mastercard · JCB · Amex · PayPal) tras la confirmación. Respondemos a las consultas en menos de 24 horas (KST)."
        ]
      }
    }
  },
  {
    "id": "p6",
    "type": "review",
    "date": "2026-12-28",
    "link": "https://www.trevia.co.kr/?s1=review",
    "linkTitleKey": "board.linkCardTitle",
    "linkSubKey": "board.linkCardSub",
    "i18n": {
      "en": {
        "title": "Official travel reviews are available on the TREVIA website",
        "excerpt": "We do not publish made-up reviews. Read real travel reviews and stories on the official TREVIA website.",
        "body": [
          "tvi트비 does not publish invented reviews. Real traveller reviews and stories can be read on the review page of the official TREVIA Co., Ltd. website.",
          "If you would like references or a quotation for a specific program, contact us through the 1:1 inquiry form or KakaoTalk and our team will assist you."
        ]
      },
      "ja": {
        "title": "公式の旅行レビューはトレビア公式サイトでご覧いただけます",
        "excerpt": "作り話のレビューは掲載しません。実際の旅行レビューと体験談は、トレビア公式サイトでご確認ください。",
        "body": [
          "tvi트비は、作り上げたレビューは掲載しません。実際のお客様の旅行レビューや体験談は、(株)トレビア公式サイトのレビューページでご覧いただけます。",
          "プログラムごとの実績やお見積りが必要な場合は、1:1お問い合わせフォームまたはKakaoTalkまでご連絡ください。担当者が確認してご案内します。"
        ]
      },
      "zh": {
        "title": "官方旅行评价请在 TREVIA 官方网站查看",
        "excerpt": "我们不发布虚构评价。真实旅行评价与故事，请在 TREVIA 官方网站查看。",
        "body": [
          "tvi트비 不发布编造的评价。真实旅客的评价与故事，可在 TREVIA 股份有限公司官方网站的评价页面查看。",
          "如需某个行程的参考案例或报价，请通过 1:1 咨询表单或 KakaoTalk 联系我们，团队将为您确认并说明。"
        ]
      },
      "ko": {
        "title": "공식 여행 후기는 트레비아 공식 사이트에서 확인하실 수 있습니다",
        "excerpt": "꾸며낸 후기는 올리지 않습니다. 실제 여행 후기와 이야기는 트레비아 공식 사이트에서 직접 확인해 주세요.",
        "body": [
          "tvi트비는 만들어 낸 후기를 게시하지 않습니다. 실제 고객의 여행 후기와 이야기는 (주)트레비아 공식 사이트의 후기 페이지에서 확인하실 수 있습니다.",
          "프로그램별 레퍼런스나 견적이 필요하시면 1:1 문의나 카카오톡으로 연락 주세요. 담당자가 확인해 안내드립니다."
        ]
      },
      "es": {
        "title": "Las reseñas oficiales de viaje están en la web de TREVIA",
        "excerpt": "No publicamos reseñas inventadas. Lee reseñas y experiencias reales en la web oficial de TREVIA.",
        "body": [
          "tvi트비 no publica reseñas inventadas. Las reseñas y experiencias reales de viajeros se pueden leer en la página de reseñas de la web oficial de TREVIA Co., Ltd.",
          "Si necesitas referencias o una cotización para un programa concreto, escríbenos mediante el formulario de consulta 1:1 o KakaoTalk y nuestro equipo te ayudará."
        ]
      }
    }
  }
];

  /* ---------------- Global partner hotel chains (#hotels) ---------------- */
  var HOTEL_CHAINS = [
  {
    "id": "hyatt",
    "img": "assets/chain-hyatt.webp",
    "name": "World of Hyatt",
    "desc": {
      "en": "Hyatt’s global hotel portfolio — from Park Hyatt and Andaz to Hyatt Place and Caption by Hyatt.",
      "ja": "ハイアットのグローバルホテルポートフォリオ — パークハイアット、アンダーズからハイアットプレイス、キャプションまで。",
      "zh": "凯悦全球酒店组合 — 从柏悦、安达仕到凯悦嘉轩与 Hyatt Caption。",
      "ko": "하얏트의 글로벌 호텔 포트폴리오 — 파크 하얏트, 안다즈부터 하얏트 플레이스, 캡션까지.",
      "es": "La cartera global de hoteles de Hyatt: de Park Hyatt y Andaz a Hyatt Place y Caption by Hyatt."
    }
  },
  {
    "id": "minor",
    "img": "assets/chain-minor.webp",
    "name": "Minor Hotels",
    "desc": {
      "en": "Global hotel group with more than 550 hotels — Anantara, Avani, NH Hotels, Tivoli, Oaks and more.",
      "ja": "アナンタラ、アヴァニ、NHホテルズ、ティボリ、オークスなど、世界550以上のホテルを展開するグローバルホテルグループ。",
      "zh": "旗下拥有安纳塔拉、Avani、NH 酒店、蒂沃利、Oaks 等超过 550 家酒店的国际酒店集团。",
      "ko": "아난타라, 아바니, NH호텔, 티볼리, 오크스 등 전 세계 550개 이상의 호텔을 운영하는 글로벌 호텔 그룹.",
      "es": "Grupo hotelero global con más de 550 hoteles: Anantara, Avani, NH Hotels, Tivoli, Oaks y más."
    }
  },
  {
    "id": "ihg",
    "img": "assets/chain-ihg.webp",
    "name": "IHG Hotels & Resorts",
    "desc": {
      "en": "One of the world’s largest hotel groups — Six Senses, Regent, InterContinental, Kimpton, Holiday Inn and IHG One Rewards.",
      "ja": "シックスセンシズ、リージェント、インターコンチネンタル、キンプトン、ホリデイ・インなど、世界最大級のホテルグループ。",
      "zh": "全球规模最大的酒店集团之一 — 六善、丽晶、洲际、Kimpton、假日酒店及 IHG One Rewards。",
      "ko": "식스센스, 리젠트, 인터컨티넨탈, 킴프턴, 홀리데이 인 등 세계 최대 규모의 호텔 그룹 중 하나.",
      "es": "Uno de los mayores grupos hoteleros del mundo: Six Senses, Regent, InterContinental, Kimpton, Holiday Inn e IHG One Rewards."
    }
  },
  {
    "id": "accor",
    "img": "assets/chain-accor.webp",
    "name": "ALL Accor",
    "desc": {
      "en": "Accor’s global brand portfolio and loyalty programme — Raffles, Fairmont, Sofitel, Pullman, Novotel, ibis and beyond.",
      "ja": "ラッフルズ、フェアモント、ソフィテル、プルマン、ノボテル、イビスなど、アコーのグローバルブランドとロイヤルティプログラム。",
      "zh": "雅高全球品牌组合与忠诚计划 — 莱佛士、费尔蒙、索菲特、铂尔曼、诺富特、宜必思等。",
      "ko": "래플스, 페어몬트, 소피텔, 풀먼, 노보텔, 이비스 등 아코르의 글로벌 브랜드 포트폴리오.",
      "es": "La cartera global de marcas de Accor y su programa de fidelización: Raffles, Fairmont, Sofitel, Pullman, Novotel, ibis y más."
    }
  },
  {
    "id": "marriott",
    "img": "assets/chain-marriott.webp",
    "name": "Marriott Bonvoy",
    "desc": {
      "en": "Marriott’s travel programme and brands — The Ritz-Carlton, St. Regis, W Hotels, Sheraton, Westin, Courtyard and more.",
      "ja": "リッツ・カールトン、セントレジス、W、シェラトン、ウェスティン、コートヤードなど、マリオットのブランドと旅のプログラム。",
      "zh": "万豪旗下品牌与旅行计划 — 丽思卡尔顿、瑞吉、W 酒店、喜来登、威斯汀、万怡等。",
      "ko": "리츠칼튼, 세인트레지스, W, 쉐라톤, 웨스틴, 코트야드 등 매리어트의 글로벌 호텔 브랜드.",
      "es": "Las marcas y el programa de viaje de Marriott: The Ritz-Carlton, St. Regis, W Hotels, Sheraton, Westin, Courtyard y más."
    }
  }
];

  return {
    STR: STR, FAQ: FAQ, GOODS: GOODS, BOARD: BOARD, HOTEL_CHAINS: HOTEL_CHAINS, DATES: DATES, PRICE_HARIM: PRICE_HARIM,
    HARIM_MIN: HARIM_MIN, HARIM_MAX: HARIM_MAX, INQ_MAX: INQ_MAX, DESK_EMAIL: DESK_EMAIL, KAKAO_URL: KAKAO_URL, INSTAGRAM_URL: INSTAGRAM_URL, FORM_ENDPOINT: FORM_ENDPOINT, FORM_TOKEN: FORM_TOKEN, FORM_KEY: FORM_KEY,
    LANGS: ['en', 'ja', 'zh', 'es', 'ko'], DEFAULT_LANG: 'en'
  };
})();
