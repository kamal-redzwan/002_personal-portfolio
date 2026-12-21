/*
 * Service pages: one entry per service, with English and Malay copy.
 * English pages live at /services/<slug>/, Malay at /ms/perkhidmatan/<ms.slug>/.
 * `articles` and `projects` are collection ids; the Malay pages list the same
 * (English) articles under a note that they're in English.
 */

import type { Lang } from '../i18n';
export type { Lang };

export interface ServiceCopy {
  slug: string;
  /* short name used on cards and in the navigation trail */
  name: string;
  /* <title>, written for search */
  seoTitle: string;
  /* meta description */
  description: string;
  /* page heading */
  heading: string;
  lede: string;
  forWho: string[];
  included: string[];
  faqs: { q: string; a: string }[];
}

export interface Service {
  id: string;
  /* dithered icon name from scripts/service-icons.ts */
  icon: string;
  /* value of the "What do you need?" option in the contact form */
  formType: string;
  articles: string[];
  projects: string[];
  en: ServiceCopy;
  ms: ServiceCopy;
}

export const services: Service[] = [
  {
    id: 'company-websites',
    icon: 'company',
    formType: 'Company website',
    articles: [
      'why-a-facebook-page-is-not-enough',
      'what-a-website-costs-in-malaysia',
      'how-to-choose-a-web-designer-malaysia',
    ],
    projects: ['brainwave-communications', 'servis-paip-kilat', 'fine-coffee-flowers'],
    en: {
      slug: 'company-websites',
      name: 'Company websites',
      seoTitle: 'Company website design in Malaysia',
      description:
        'Company websites for Malaysian businesses, designed and built by one person in Ampang, Selangor. Clear pages, fast loading and enquiries by WhatsApp or email.',
      heading: 'Company websites that turn visits into enquiries',
      lede: 'A clear, fast site that explains what you do, answers what customers ask before they call, and makes it easy to get in touch. Written, designed and built by the same person from the first call to launch.',
      forWho: [
        'Businesses that rely on a Facebook page or a Google listing and want a proper home of their own',
        'Companies whose current site is hard to update or no longer says what they do',
        'Service businesses whose customers compare a few options before they call',
        'Teams that want one contact, not an agency, a designer and a developer who have never met',
      ],
      included: [
        'A short discovery call and a sitemap that sets out every page before design starts',
        'Copy written with you, in English, Bahasa Malaysia or both',
        'A design made for your business, not a reused theme',
        'A hand-coded site that loads fast on phones and has no plugins to patch',
        'Contact by WhatsApp, email or a form on every page',
        'SEO groundwork: page titles, descriptions, structured data, a sitemap and Google Search Console',
        'A walkthrough at handover so your team can make simple changes',
      ],
      faqs: [
        {
          q: 'How many pages does a company website need?',
          a: 'Most small and medium businesses need five to eight: home, services, about, a few pages of work or products, and contact. The sitemap we agree at the start sets the exact list, and it goes into the written proposal.',
        },
        {
          q: 'Can I update the website myself?',
          a: 'Yes. Text, photos, prices and news can be set up so you can change them without touching code, and I show you how at handover. Bigger changes can go through a care plan.',
        },
        {
          q: 'Do I own the website?',
          a: 'Yes. Once the balance is paid, the site, the code and the content are yours. The domain is registered in your business’s name.',
        },
      ],
    },
    ms: {
      slug: 'laman-web-syarikat',
      name: 'Laman web syarikat',
      seoTitle: 'Buat laman web syarikat di Malaysia',
      description:
        'Laman web syarikat untuk perniagaan di Malaysia, direka dan dibina oleh seorang pereka di Ampang, Selangor. Jelas, laju, dan mudah dihubungi melalui WhatsApp atau e-mel.',
      heading: 'Laman web syarikat yang membawa pertanyaan',
      lede: 'Laman web yang jelas dan laju, menerangkan apa yang anda buat, menjawab soalan pelanggan sebelum mereka menelefon, dan memudahkan mereka menghubungi anda. Ditulis, direka dan dibina oleh orang yang sama, dari panggilan pertama hingga pelancaran.',
      forWho: [
        'Perniagaan yang bergantung pada halaman Facebook atau Google dan mahu laman web sendiri',
        'Syarikat yang laman webnya susah dikemas kini atau tidak lagi menerangkan perniagaan dengan betul',
        'Perniagaan servis yang pelanggannya membandingkan beberapa pilihan sebelum menghubungi',
        'Pemilik yang mahu berurusan dengan seorang sahaja, bukan agensi, pereka dan pembangun yang berasingan',
      ],
      included: [
        'Perbincangan ringkas dan peta laman yang menyenaraikan setiap halaman sebelum reka bentuk bermula',
        'Teks ditulis bersama anda, dalam Bahasa Malaysia, Bahasa Inggeris atau kedua-duanya',
        'Reka bentuk khas untuk perniagaan anda, bukan tema terpakai',
        'Laman web dikod sendiri yang laju di telefon, tanpa plugin yang perlu ditampal',
        'Butang WhatsApp, e-mel atau borang di setiap halaman',
        'Asas SEO: tajuk halaman, penerangan, data berstruktur, sitemap dan Google Search Console',
        'Sesi tunjuk ajar semasa serahan supaya pasukan anda boleh membuat perubahan mudah',
      ],
      faqs: [
        {
          q: 'Berapa banyak halaman yang diperlukan?',
          a: 'Kebanyakan perniagaan kecil dan sederhana memerlukan lima hingga lapan halaman: utama, servis, tentang kami, beberapa halaman hasil kerja atau produk, dan hubungi. Senarai tepat ditetapkan dalam peta laman dan cadangan bertulis.',
        },
        {
          q: 'Boleh saya kemas kini laman web sendiri?',
          a: 'Boleh. Teks, gambar, harga dan berita boleh disediakan supaya anda boleh ubah tanpa menyentuh kod, dan saya tunjukkan caranya semasa serahan. Perubahan lebih besar boleh dibuat melalui pelan penjagaan.',
        },
        {
          q: 'Adakah laman web itu milik saya?',
          a: 'Ya. Setelah baki dibayar, laman web, kod dan kandungannya milik anda. Domain didaftarkan atas nama perniagaan anda.',
        },
      ],
    },
  },
  {
    id: 'redesigns',
    icon: 'redesign',
    formType: 'Redesign',
    articles: [
      'pretty-websites-dont-always-sell',
      'get-found-in-ai-search',
      'after-you-pay-a-web-designer',
    ],
    projects: ['cose-coffee', 'fine-coffee-flowers', 'brainwave-communications'],
    en: {
      slug: 'redesigns',
      name: 'Redesigns',
      seoTitle: 'Website redesign in Malaysia',
      description:
        'Website redesigns for Malaysian businesses: a clearer structure, a fresh design and faster pages, with your content moved across and every old link redirected.',
      heading: 'Website redesigns that keep what works',
      lede: 'A fresh look and a better structure for the site you already have. Your content moves across, every old page address redirects to its new one, and your domain and email stay where they are.',
      forWho: [
        'Sites that look dated or don’t work well on phones',
        'Sites built on page builders that have become slow or hard to update',
        'Businesses that have changed what they offer since the site was made',
        'Sites that get visits but few enquiries',
      ],
      included: [
        'A review of the current site: what visitors use, what ranks and what gets in the way',
        'A new sitemap and page structure, agreed before design starts',
        'Your existing content moved across, rewritten where it needs it',
        'A new design and a hand-coded build that loads fast on phones',
        'A redirect from every old page address, so search rankings and bookmarks carry over',
        'A launch with no downtime, keeping your domain and email exactly where they are',
      ],
      faqs: [
        {
          q: 'Will a redesign hurt my Google rankings?',
          a: 'Not if it’s done carefully. Every old page address redirects to its new one, page titles and content that rank are kept, and the new site is submitted to Google Search Console at launch.',
        },
        {
          q: 'Do I need to move my domain or email?',
          a: 'No. Your domain and email can stay with your current provider. Only the website’s hosting changes, and the switch is planned so email keeps working throughout.',
        },
        {
          q: 'Can you reuse my current content?',
          a: 'Yes. Everything worth keeping moves across. Pages that are out of date or repeat each other are rewritten or merged, with your approval.',
        },
      ],
    },
    ms: {
      slug: 'reka-semula-laman-web',
      name: 'Reka semula laman web',
      seoTitle: 'Reka semula laman web di Malaysia',
      description:
        'Reka semula laman web untuk perniagaan di Malaysia: struktur lebih jelas, reka bentuk baharu dan halaman lebih laju, dengan kandungan dipindahkan dan pautan lama dihalakan semula.',
      heading: 'Reka semula laman web tanpa kehilangan apa yang berkesan',
      lede: 'Wajah baharu dan struktur yang lebih baik untuk laman web sedia ada. Kandungan anda dipindahkan, setiap alamat halaman lama dihalakan ke halaman baharu, dan domain serta e-mel anda kekal di tempat yang sama.',
      forWho: [
        'Laman web yang nampak lapuk atau tidak sesuai di telefon',
        'Laman web daripada page builder yang sudah perlahan atau susah dikemas kini',
        'Perniagaan yang servisnya sudah berubah sejak laman web dibuat',
        'Laman web yang ada pelawat tetapi kurang pertanyaan',
      ],
      included: [
        'Semakan laman web sedia ada: apa yang digunakan pelawat, apa yang berada di carian Google, dan apa yang menghalang',
        'Peta laman dan struktur halaman baharu, dipersetujui sebelum reka bentuk bermula',
        'Kandungan sedia ada dipindahkan, dan ditulis semula jika perlu',
        'Reka bentuk baharu dan laman web dikod sendiri yang laju di telefon',
        'Setiap alamat halaman lama dihalakan semula, supaya kedudukan carian dan penanda buku tidak hilang',
        'Pelancaran tanpa gangguan, dengan domain dan e-mel kekal seperti sedia ada',
      ],
      faqs: [
        {
          q: 'Adakah reka semula akan menjejaskan kedudukan Google saya?',
          a: 'Tidak, jika dibuat dengan teliti. Setiap alamat lama dihalakan ke halaman baharu, tajuk dan kandungan yang sudah berada di carian dikekalkan, dan laman baharu dihantar ke Google Search Console semasa pelancaran.',
        },
        {
          q: 'Perlukah saya pindahkan domain atau e-mel?',
          a: 'Tidak perlu. Domain dan e-mel boleh kekal dengan penyedia sedia ada. Hanya hosting laman web yang bertukar, dan pertukaran dirancang supaya e-mel terus berfungsi.',
        },
        {
          q: 'Boleh guna semula kandungan sedia ada?',
          a: 'Boleh. Semua yang masih berguna dipindahkan. Halaman yang lapuk atau berulang ditulis semula atau digabungkan, dengan persetujuan anda.',
        },
      ],
    },
  },
  {
    id: 'landing-pages',
    icon: 'landing',
    formType: 'Landing page',
    articles: [
      'landing-page-vs-website',
      'whatsapp-on-your-website',
      'pretty-websites-dont-always-sell',
    ],
    projects: ['honda-shah-alam', 'aetherion-studio', 'servis-paip-kilat'],
    en: {
      slug: 'landing-pages',
      name: 'Landing pages',
      seoTitle: 'Landing page design in Malaysia',
      description:
        'Landing pages for launches, promotions and ad campaigns in Malaysia: one focused page built around a single action, with WhatsApp and click tracking ready for your ads.',
      heading: 'Landing pages built around one action',
      lede: 'One focused page for a launch, a promotion or an ad campaign. Everything on it points at the single thing you want visitors to do, whether that’s a WhatsApp message, a booking or a sign-up.',
      forWho: [
        'Businesses running Facebook, Instagram or Google ads that send people to a generic homepage',
        'Product launches, events and seasonal promotions that need a page fast',
        'Sales advisors, agents and consultants who sell one thing and need one page for it',
        'Businesses testing a new service before building a full site',
      ],
      included: [
        'A page plan built around one goal and the questions buyers ask before acting',
        'Headline and copy written to match the ad or post that brings people in',
        'A design that loads fast on phones, where most ad clicks land',
        'WhatsApp, booking or sign-up buttons, with the first message pre-filled',
        'Click tracking set up so you can see which ads bring enquiries',
        'A clear handover, so you can change offers and dates yourself',
      ],
      faqs: [
        {
          q: 'Do I need a landing page or a full website?',
          a: 'If you are promoting one thing to one audience, a landing page is usually enough. If customers need to compare several services or learn about the business first, a full site fits better. The article linked below walks through the difference.',
        },
        {
          q: 'Can a landing page live on my existing domain?',
          a: 'Yes. It can sit at an address like yourdomain.com/promo, or on its own subdomain, without changing your current site.',
        },
        {
          q: 'Will it work with my ads?',
          a: 'Yes. The page carries the tracking your ad platform needs, and each button is tracked, so you can see which campaigns lead to messages and bookings.',
        },
      ],
    },
    ms: {
      slug: 'landing-page',
      name: 'Landing page',
      seoTitle: 'Buat landing page di Malaysia',
      description:
        'Landing page untuk pelancaran, promosi dan iklan di Malaysia: satu halaman fokus untuk satu tindakan, dengan butang WhatsApp dan penjejakan klik untuk iklan anda.',
      heading: 'Landing page yang fokus pada satu tindakan',
      lede: 'Satu halaman fokus untuk pelancaran, promosi atau kempen iklan. Semua di halaman itu menghala kepada satu perkara yang anda mahu pelawat lakukan, sama ada mesej WhatsApp, tempahan atau pendaftaran.',
      forWho: [
        'Perniagaan yang menjalankan iklan Facebook, Instagram atau Google tetapi menghantar pelawat ke halaman utama biasa',
        'Pelancaran produk, acara dan promosi bermusim yang perlukan halaman dengan cepat',
        'Penasihat jualan, ejen dan perunding yang menjual satu perkara dan perlukan satu halaman',
        'Perniagaan yang mahu menguji servis baharu sebelum membina laman web penuh',
      ],
      included: [
        'Pelan halaman untuk satu matlamat, menjawab soalan pembeli sebelum mereka bertindak',
        'Tajuk dan teks yang sepadan dengan iklan atau hantaran yang membawa pelawat',
        'Reka bentuk yang laju di telefon, tempat kebanyakan klik iklan berlaku',
        'Butang WhatsApp, tempahan atau pendaftaran, dengan mesej pertama sudah diisi',
        'Penjejakan klik supaya anda nampak iklan mana yang membawa pertanyaan',
        'Serahan yang jelas, supaya anda boleh tukar tawaran dan tarikh sendiri',
      ],
      faqs: [
        {
          q: 'Saya perlukan landing page atau laman web penuh?',
          a: 'Jika anda mempromosikan satu perkara kepada satu kumpulan pelanggan, landing page biasanya mencukupi. Jika pelanggan perlu membandingkan beberapa servis atau mengenali perniagaan dahulu, laman web penuh lebih sesuai.',
        },
        {
          q: 'Boleh landing page diletakkan di domain sedia ada?',
          a: 'Boleh. Ia boleh berada di alamat seperti domainanda.com/promo, atau di subdomain sendiri, tanpa mengubah laman web sedia ada.',
        },
        {
          q: 'Adakah ia sesuai dengan iklan saya?',
          a: 'Ya. Halaman itu dipasang dengan penjejakan yang diperlukan oleh platform iklan, dan setiap butang dijejak, supaya anda nampak kempen mana yang membawa mesej dan tempahan.',
        },
      ],
    },
  },
  {
    id: 'portfolios',
    icon: 'portfolio',
    formType: 'Portfolio',
    articles: [
      'how-to-choose-a-web-designer-malaysia',
      'get-found-in-ai-search',
      'google-business-profile-guide',
    ],
    projects: ['aetherion-studio', 'cose-coffee', 'fine-coffee-flowers'],
    en: {
      slug: 'portfolios',
      name: 'Portfolios',
      seoTitle: 'Portfolio website design in Malaysia',
      description:
        'Portfolio websites for architects, designers, photographers and consultants in Malaysia: your work presented properly, with room for the story behind each project.',
      heading: 'Portfolio websites that let the work speak',
      lede: 'For architects, interior designers, photographers and consultants. Your work presented properly, with large images, room for the story behind each project, and an easy way for the right clients to get in touch.',
      forWho: [
        'Architects and interior designers whose projects live in PDFs and Instagram posts',
        'Photographers and creatives who want more control than a template gives',
        'Consultants and freelancers who need a credible place to send prospects',
        'Studios that win work on reputation and want a site that matches it',
      ],
      included: [
        'A structure for your projects, from a single gallery to full case studies',
        'Image handling that keeps photos sharp without slowing the page down',
        'Project write-ups drafted with you, covering the brief, the approach and the result',
        'A layout that you can add new projects to yourself',
        'An about page and enquiry form that help the right clients reach you',
        'SEO groundwork, so your name and studio show up when people search for them',
      ],
      faqs: [
        {
          q: 'Can I add new projects myself?',
          a: 'Yes. New projects follow a set layout, so adding one is a matter of filling in the text and uploading photos. I show you how at handover.',
        },
        {
          q: 'Will large photos make the site slow?',
          a: 'No. Every image is resized and compressed automatically for each screen size, so photos stay sharp and pages still load quickly on phones.',
        },
        {
          q: 'I only have a few projects. Is that enough?',
          a: 'Yes. Three to six well-presented projects usually say more than a long grid. The layout is built to grow as you add work.',
        },
      ],
    },
    ms: {
      slug: 'laman-web-portfolio',
      name: 'Laman web portfolio',
      seoTitle: 'Buat laman web portfolio di Malaysia',
      description:
        'Laman web portfolio untuk arkitek, pereka, jurugambar dan perunding di Malaysia: hasil kerja dipaparkan dengan baik, dengan ruang untuk cerita di sebalik setiap projek.',
      heading: 'Laman web portfolio yang menonjolkan hasil kerja',
      lede: 'Untuk arkitek, pereka dalaman, jurugambar dan perunding. Hasil kerja dipaparkan dengan baik, dengan gambar besar, ruang untuk cerita setiap projek, dan cara mudah untuk pelanggan yang sesuai menghubungi anda.',
      forWho: [
        'Arkitek dan pereka dalaman yang projeknya hanya ada dalam PDF dan Instagram',
        'Jurugambar dan kreatif yang mahu lebih kawalan daripada templat',
        'Perunding dan pekerja bebas yang perlukan tempat yang meyakinkan untuk bakal pelanggan',
        'Studio yang mendapat kerja melalui reputasi dan mahu laman web yang setanding',
      ],
      included: [
        'Struktur untuk projek anda, daripada satu galeri hingga kajian kes penuh',
        'Gambar yang kekal tajam tanpa memperlahankan halaman',
        'Penerangan projek ditulis bersama anda: taklimat, pendekatan dan hasilnya',
        'Susun atur yang membolehkan anda menambah projek baharu sendiri',
        'Halaman tentang dan borang pertanyaan untuk pelanggan yang sesuai',
        'Asas SEO, supaya nama dan studio anda muncul apabila dicari',
      ],
      faqs: [
        {
          q: 'Boleh saya tambah projek baharu sendiri?',
          a: 'Boleh. Projek baharu mengikut susun atur yang sama, jadi anda hanya perlu isi teks dan muat naik gambar. Saya tunjukkan caranya semasa serahan.',
        },
        {
          q: 'Adakah gambar besar akan melambatkan laman web?',
          a: 'Tidak. Setiap gambar diubah saiz dan dimampatkan secara automatik mengikut skrin, jadi gambar kekal tajam dan halaman tetap laju di telefon.',
        },
        {
          q: 'Saya hanya ada beberapa projek. Cukupkah?',
          a: 'Cukup. Tiga hingga enam projek yang dipaparkan dengan baik selalunya lebih berkesan daripada galeri yang panjang. Susun atur dibina untuk berkembang apabila anda menambah kerja.',
        },
      ],
    },
  },
  {
    id: 'product-and-startup-sites',
    icon: 'product',
    formType: 'Product or startup site',
    articles: [
      'landing-page-vs-website',
      'shopify-vs-custom-website',
      'going-digital-small-business-2026',
    ],
    projects: ['brainwave-communications', 'honda-shah-alam', 'aetherion-studio'],
    en: {
      slug: 'product-and-startup-sites',
      name: 'Product and startup sites',
      seoTitle: 'Startup and product website design in Malaysia',
      description:
        'Websites for startups and new products in Malaysia: explain the product in plain words, show it working, and collect sign-ups or demo requests from day one.',
      heading: 'Product and startup sites that explain it plainly',
      lede: 'Explain a new product in plain words, show it working, and collect sign-ups or demo requests from day one. Built so you can keep changing the message as you learn what customers respond to.',
      forWho: [
        'Startups preparing for a launch, a pitch or a first round of customers',
        'Software and app teams that need a marketing site separate from the product',
        'Businesses launching a new product line that needs its own home',
        'Founders who want to test a message before spending on ads',
      ],
      included: [
        'Positioning and copy that explain what the product does in one or two sentences',
        'Pages for features, pricing, FAQs and sign-up or demo requests',
        'Screenshots and product visuals presented clearly, on any screen',
        'Sign-up, waitlist or demo forms connected to your email or tools',
        'Click and sign-up tracking from launch, so you can see what works',
        'A structure that is easy to extend as the product grows',
      ],
      faqs: [
        {
          q: 'Can you build the product itself?',
          a: 'This service covers the marketing website. Small tools, such as calculators, booking flows or forms connected to your systems, can be scoped into the proposal.',
        },
        {
          q: 'Can we change the copy as we learn?',
          a: 'Yes. Headlines, features and pricing are set up to be easy to update, so you can test new messages without a rebuild.',
        },
        {
          q: 'Should we use Shopify instead?',
          a: 'If you mainly sell physical products online, Shopify is often the better choice. The article linked below compares the two.',
        },
      ],
    },
    ms: {
      slug: 'laman-web-produk-dan-startup',
      name: 'Laman web produk dan startup',
      seoTitle: 'Laman web untuk startup dan produk baharu di Malaysia',
      description:
        'Laman web untuk startup dan produk baharu di Malaysia: terangkan produk dengan mudah, tunjukkan cara ia berfungsi, dan kumpul pendaftaran atau permintaan demo dari hari pertama.',
      heading: 'Laman web produk dan startup yang mudah difahami',
      lede: 'Terangkan produk baharu dengan bahasa mudah, tunjukkan cara ia berfungsi, dan kumpul pendaftaran atau permintaan demo dari hari pertama. Dibina supaya anda boleh terus mengubah mesej apabila anda belajar apa yang menarik minat pelanggan.',
      forWho: [
        'Startup yang bersedia untuk pelancaran, pembentangan atau pelanggan pertama',
        'Pasukan perisian dan aplikasi yang perlukan laman pemasaran berasingan daripada produk',
        'Perniagaan yang melancarkan rangkaian produk baharu yang perlukan halaman sendiri',
        'Pengasas yang mahu menguji mesej sebelum berbelanja untuk iklan',
      ],
      included: [
        'Kedudukan dan teks yang menerangkan fungsi produk dalam satu atau dua ayat',
        'Halaman ciri, harga, soalan lazim dan pendaftaran atau permintaan demo',
        'Tangkapan skrin dan visual produk dipaparkan dengan jelas di semua skrin',
        'Borang pendaftaran, senarai menunggu atau demo yang disambung ke e-mel atau sistem anda',
        'Penjejakan klik dan pendaftaran dari hari pelancaran',
        'Struktur yang mudah ditambah apabila produk berkembang',
      ],
      faqs: [
        {
          q: 'Boleh anda bina produk itu sendiri?',
          a: 'Servis ini meliputi laman web pemasaran. Alat kecil seperti kalkulator, sistem tempahan atau borang yang disambung ke sistem anda boleh dimasukkan dalam cadangan.',
        },
        {
          q: 'Boleh kami ubah teks kemudian?',
          a: 'Boleh. Tajuk, ciri dan harga disediakan supaya mudah dikemas kini, jadi anda boleh menguji mesej baharu tanpa membina semula.',
        },
        {
          q: 'Patutkah kami guna Shopify sahaja?',
          a: 'Jika anda terutamanya menjual produk fizikal dalam talian, Shopify selalunya pilihan yang lebih baik.',
        },
      ],
    },
  },
  {
    id: 'care-plans',
    icon: 'care',
    formType: 'Care plan',
    articles: [
      'after-you-pay-a-web-designer',
      'google-business-profile-guide',
      'get-found-in-ai-search',
    ],
    projects: ['brainwave-communications', 'servis-paip-kilat', 'honda-shah-alam'],
    en: {
      slug: 'care-plans',
      name: 'Care after launch',
      seoTitle: 'Website care plans: hosting, updates and support in Malaysia',
      description:
        'Monthly website care plans for Malaysian businesses: hosting, updates and small changes with no long contract, so your site stays fast, secure and current.',
      heading: 'Care after launch, with no long contract',
      lede: 'Hosting, updates and small changes on a monthly plan, so the site stays fast and current. No long contract: stay as long as it’s useful.',
      forWho: [
        'Businesses that want someone on hand for changes without hiring in-house',
        'Sites I’ve built that need regular updates, new photos or seasonal offers',
        'Owners who would rather not deal with hosting and renewals',
      ],
      included: [
        'Hosting on a fast, secure platform, with renewals handled for you',
        'Small changes each month: text, photos, prices, opening hours and offers',
        'Checks that the site, forms and WhatsApp buttons keep working',
        'Help with your domain, Google Search Console and Google Business Profile',
        'Replies on WhatsApp or email, in plain language',
        'Bigger additions, like new pages or features, quoted before any work starts',
      ],
      faqs: [
        {
          q: 'Is there a minimum contract?',
          a: 'No. The plan runs month to month, and you can stop at any time.',
        },
        {
          q: 'Can you look after a site you didn’t build?',
          a: 'Sometimes. It depends on how the site was built. I take a look first and tell you honestly whether a care plan or a redesign makes more sense.',
        },
        {
          q: 'What counts as a small change?',
          a: 'Updates to existing pages, such as new text, photos, prices or offers. New pages and features are quoted separately, so there are no surprises on the bill.',
        },
      ],
    },
    ms: {
      slug: 'penjagaan-laman-web',
      name: 'Penjagaan selepas pelancaran',
      seoTitle: 'Pelan penjagaan laman web: hosting, kemas kini dan sokongan',
      description:
        'Pelan penjagaan laman web bulanan untuk perniagaan di Malaysia: hosting, kemas kini dan perubahan kecil tanpa kontrak panjang, supaya laman web anda kekal laju, selamat dan terkini.',
      heading: 'Penjagaan selepas pelancaran, tanpa kontrak panjang',
      lede: 'Hosting, kemas kini dan perubahan kecil dalam pelan bulanan, supaya laman web kekal laju dan terkini. Tiada kontrak panjang: teruskan selagi ia berguna.',
      forWho: [
        'Perniagaan yang mahu seseorang sedia membantu tanpa mengambil pekerja sendiri',
        'Laman web yang saya bina dan perlukan kemas kini, gambar baharu atau tawaran bermusim',
        'Pemilik yang tidak mahu menguruskan hosting dan pembaharuan',
      ],
      included: [
        'Hosting di platform yang laju dan selamat, dengan pembaharuan diuruskan',
        'Perubahan kecil setiap bulan: teks, gambar, harga, waktu operasi dan tawaran',
        'Semakan supaya laman web, borang dan butang WhatsApp terus berfungsi',
        'Bantuan untuk domain, Google Search Console dan Google Business Profile',
        'Balasan melalui WhatsApp atau e-mel, dalam bahasa yang mudah',
        'Tambahan lebih besar seperti halaman atau ciri baharu diberi sebut harga dahulu',
      ],
      faqs: [
        {
          q: 'Ada kontrak minimum?',
          a: 'Tiada. Pelan ini berjalan bulan demi bulan, dan anda boleh berhenti bila-bila masa.',
        },
        {
          q: 'Boleh jaga laman web yang bukan anda bina?',
          a: 'Kadang-kadang. Ia bergantung pada cara laman web itu dibina. Saya semak dahulu dan beritahu dengan jujur sama ada pelan penjagaan atau reka semula lebih sesuai.',
        },
        {
          q: 'Apa yang dikira perubahan kecil?',
          a: 'Kemas kini pada halaman sedia ada, seperti teks, gambar, harga atau tawaran baharu. Halaman dan ciri baharu diberi sebut harga berasingan, jadi tiada kejutan pada bil.',
        },
      ],
    },
  },
];

export const serviceHref = (s: Service, lang: Lang) =>
  lang === 'en' ? `/services/${s.en.slug}/` : `/ms/perkhidmatan/${s.ms.slug}/`;

/* the steps every project follows, shown on each service page */
export const steps: Record<Lang, { title: string; body: string }[]> = {
  en: [
    { title: 'A short call', body: 'We talk through the business, who the site is for and what it has to do.' },
    { title: 'A written proposal', body: 'You get the pages, schedule and a fixed price in writing before any work starts.' },
    { title: 'Design and build', body: 'Each page is reviewed with you, then built and shared on a private link as it comes together.' },
    { title: 'Launch and handover', body: 'I handle the launch and SEO groundwork, then walk you through running the site.' },
  ],
  ms: [
    { title: 'Perbincangan ringkas', body: 'Kita bincang tentang perniagaan anda, siapa pelanggannya dan apa yang laman web perlu capai.' },
    { title: 'Cadangan bertulis', body: 'Anda terima senarai halaman, jadual dan harga tetap secara bertulis sebelum kerja bermula.' },
    { title: 'Reka bentuk dan pembinaan', body: 'Setiap halaman disemak bersama anda, kemudian dibina dan dikongsi melalui pautan peribadi.' },
    { title: 'Pelancaran dan serahan', body: 'Saya uruskan pelancaran dan asas SEO, kemudian tunjukkan cara mengurus laman web anda.' },
  ],
};
