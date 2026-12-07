export interface PhotoAsset {
  id: string;
  src: string;
  caption: string;
  aspectHint: 'landscape' | 'portrait' | 'square';
  storyId: string;
  storyTitle: string;
  sectionId: SectionId;
  sectionLabel: string;
  kicker: string;
}

export type SectionId =
  | 'cover-story'
  | 'campus'
  | 'arts'
  | 'wellbeing'
  | 'sports'
  | 'parents'
  | 'trips';

export interface StoryItem {
  id: string;
  sectionId: SectionId;
  kicker: string;
  title: string;
  grades: string;
  paragraphs: string[];
  pullQuote?: string;
  highlights?: string[];
  photos: PhotoAsset[];
}

export interface ChapterSection {
  id: SectionId;
  number: string;
  title: string;
  subtitle: string;
  stories: StoryItem[];
}

export interface KeyMetric {
  value: string;
  label: string;
  context: string;
}

export const EDITION_META = {
  school: 'The Choice School',
  department: 'Preparatory Section',
  publication: 'Preparatory Post',
  edition: 'Edition 1',
  academicYear: 'Academic Year 2026–27',
  themeHeadline: 'A season of stories, songs and sport',
  tagline: 'Celebrating curiosity, creativity and community',
  coverImage: '/assets/aistudio/Precious_Moments_with_Uncle_JT_77e1895b.png',
  gratitudeQuote:
    'To every parent, teacher and expert who gave their time this season: thank you for making learning memorable.',
};

export const KEY_METRICS: KeyMetric[] = [
  {
    value: '20',
    label: 'Young singers mentored',
    context: 'Weekly Grade 5 vocal programme',
  },
  {
    value: '3',
    label: 'Parent-doctors on campus',
    context: 'Grade 3 Doctors’ Day dialogue',
  },
  {
    value: '7',
    label: 'Star Search events',
    context: 'Stage & visual arts showcase',
  },
  {
    value: '2',
    label: 'Marine field trips',
    context: 'KUFOS Panangad & CMFRI',
  },
];

function makePhoto(
  id: string,
  file: string,
  caption: string,
  aspectHint: 'landscape' | 'portrait' | 'square',
  storyId: string,
  storyTitle: string,
  sectionId: SectionId,
  sectionLabel: string,
  kicker: string
): PhotoAsset {
  return {
    id,
    src: `/assets/newsletter/${file}`,
    caption,
    aspectHint,
    storyId,
    storyTitle,
    sectionId,
    sectionLabel,
    kicker,
  };
}

export const COVER_STORY: StoryItem = {
  id: 'uncle-jt',
  sectionId: 'cover-story',
  kicker: 'Cover Story',
  title: 'Precious Moments with Uncle JT',
  grades: 'Grades 3 & 4',
  paragraphs: [
    'The school came alive with joy as our beloved Founder and Chairman, Mr Jose Thomas, fondly known as “Uncle JT,” visited the campus, to the delight of children who deeply admire him.',
    'Students offered a handmade welcome card and a creatively crafted paper ball, while Grades 3 and 4 sang songs dedicated to him, filling the afternoon with warmth and cheer.',
  ],
  photos: [
    makePhoto(
      'p-33',
      'photo_33.jpg',
      'Grades 3 and 4 dedicating songs with acoustic accompaniment during Uncle JT’s visit.',
      'landscape',
      'uncle-jt',
      'Precious Moments with Uncle JT',
      'cover-story',
      'Cover Story',
      'Founder’s Visit'
    ),
    makePhoto(
      'p-9',
      'photo_9.jpg',
      'Founder and Chairman Mr Jose Thomas (“Uncle JT”) interacting warmly with students.',
      'landscape',
      'uncle-jt',
      'Precious Moments with Uncle JT',
      'cover-story',
      'Cover Story',
      'Founder’s Visit'
    ),
  ],
};

export const CHAPTERS: ChapterSection[] = [
  {
    id: 'campus',
    number: '01',
    title: 'Campus Moments',
    subtitle: 'Cultivating lifelong readers through shared stories and reflection',
    stories: [
      {
        id: 'reading-tree',
        sectionId: 'campus',
        kicker: 'Reading Week',
        title: 'The Reading Tree Blossoms',
        grades: 'Grades 3, 4 & 5',
        paragraphs: [
          'Our learners came together for a joyful Reading Tree Celebration that honoured books, imagination and the love of reading. It began with a lively Book Talk Circle where students shared favourite books, spoke about memorable characters and recommended stories that had captured their hearts.',
          'The highlight was the Reading Tree itself. Each learner wrote the title of a favourite book on a colourful paper leaf and added it to the tree after introducing the book to the class. The tree blossomed into a vibrant display of stories, and children left with fresh titles for their future reading lists.',
        ],
        pullQuote:
          'Every book shared has the power to inspire another child to turn the next page.',
        photos: [
          makePhoto(
            'p-45',
            'photo_45.jpg',
            'The Reading Tree blossoming with student book recommendations on paper leaves.',
            'square',
            'reading-tree',
            'The Reading Tree Blossoms',
            'campus',
            '01 Campus Moments',
            'Reading Week'
          ),
          makePhoto(
            'p-49',
            'photo_49.jpg',
            'Book Talk Circle where students introduced beloved characters to classmates.',
            'portrait',
            'reading-tree',
            'The Reading Tree Blossoms',
            'campus',
            '01 Campus Moments',
            'Reading Week'
          ),
          makePhoto(
            'p-53',
            'photo_53.jpg',
            'Learners pairing up to explore illustrated adventures during Reading Week.',
            'landscape',
            'reading-tree',
            'The Reading Tree Blossoms',
            'campus',
            '01 Campus Moments',
            'Reading Week'
          ),
          makePhoto(
            'p-57',
            'photo_57.jpg',
            'Quiet classroom reading hour filled with curiosity and focus.',
            'landscape',
            'reading-tree',
            'The Reading Tree Blossoms',
            'campus',
            '01 Campus Moments',
            'Reading Week'
          ),
          makePhoto(
            'p-61',
            'photo_61.jpg',
            'Exchanging fresh titles for future reading lists across the room.',
            'landscape',
            'reading-tree',
            'The Reading Tree Blossoms',
            'campus',
            '01 Campus Moments',
            'Reading Week'
          ),
          makePhoto(
            'p-65',
            'photo_65.jpg',
            'Vayanadinam literary display celebrating Malayalam reading heritage.',
            'square',
            'reading-tree',
            'The Reading Tree Blossoms',
            'campus',
            '01 Campus Moments',
            'Reading Week'
          ),
        ],
      },
    ],
  },
  {
    id: 'arts',
    number: '02',
    title: 'Arts & Culture',
    subtitle: 'Music, mindful movement, and seven disciplines of young creative talent',
    stories: [
      {
        id: 'yoga-music-day',
        sectionId: 'arts',
        kicker: 'World Music Day · International Yoga Day',
        title: 'Harmonising Body and Mind',
        grades: 'Grades 5A & 5B',
        paragraphs: [
          'Students of Grades 5A and 5B held a vibrant special assembly in the school quadrangle, before parents, teachers and classmates, beautifully blending music, dance and yoga. The graceful Surya Namaskara highlighted yoga’s value for physical and mental well-being, and students shared insights into the positive influence of music therapy on emotions.',
        ],
        pullQuote:
          'Music nourishes the soul, while yoga strengthens the body and calms the mind.',
        photos: [
          makePhoto(
            'p-69',
            'photo_69.jpg',
            'Graceful Surya Namaskara formations performed in unison on the quadrangle.',
            'portrait',
            'yoga-music-day',
            'Harmonising Body and Mind',
            'arts',
            '02 Arts & Culture',
            'Yoga & Music Day'
          ),
          makePhoto(
            'p-73',
            'photo_73.jpg',
            'Grades 5A and 5B uniting calm breathwork and expressive choreography.',
            'portrait',
            'yoga-music-day',
            'Harmonising Body and Mind',
            'arts',
            '02 Arts & Culture',
            'Yoga & Music Day'
          ),
          makePhoto(
            'p-77',
            'photo_77.jpg',
            'Student narrators reflecting on how music therapy nurtures emotional balance.',
            'portrait',
            'yoga-music-day',
            'Harmonising Body and Mind',
            'arts',
            '02 Arts & Culture',
            'Yoga & Music Day'
          ),
        ],
      },
      {
        id: 'jerry-amaldev',
        sectionId: 'arts',
        kicker: 'Music Mentorship',
        title: 'Aayiram Kannumay… A Thousand Dreams in Harmony',
        grades: 'Grade 5 · 20 Singers',
        paragraphs: [
          'Twenty talented Grade 5 singers took part in an impromptu interactive session with renowned music composer Mr Jerry Amaldev, who introduced the fundamentals of phonetics: pronunciation, diction and voice clarity.',
          'The initiative now continues as a weekly programme, with Mr Amaldev mentoring the selected students and guiding them towards learning songs as they build confidence, technique and an appreciation for music.',
        ],
        photos: [
          makePhoto(
            'p-92',
            'photo_92.jpg',
            'Renowned composer Mr Jerry Amaldev introducing phonetics and diction to Grade 5.',
            'landscape',
            'jerry-amaldev',
            'Aayiram Kannumay… A Thousand Dreams in Harmony',
            'arts',
            '02 Arts & Culture',
            'Music Mentorship'
          ),
          makePhoto(
            'p-96',
            'photo_96.jpg',
            'Weekly mentorship circle cultivating vocal confidence and musical nuance.',
            'landscape',
            'jerry-amaldev',
            'Aayiram Kannumay… A Thousand Dreams in Harmony',
            'arts',
            '02 Arts & Culture',
            'Music Mentorship'
          ),
        ],
      },
      {
        id: 'hindustani-music',
        sectionId: 'arts',
        kicker: 'Classical Heritage',
        title: 'Introduction to Hindustani Music',
        grades: 'Grades 3 & 4',
        paragraphs: [
          'Grades 3 and 4 joined a Hindustani Music Community Singing session with Tansen Sir, exploring melody, rhythm and vocal expression through traditional melodies and vocal exercises — a delightful glimpse into India’s rich musical heritage.',
        ],
        photos: [
          makePhoto(
            'p-100',
            'photo_100.jpg',
            'Grades 3 and 4 seated together for an immersive Hindustani vocal session.',
            'landscape',
            'hindustani-music',
            'Introduction to Hindustani Music',
            'arts',
            '02 Arts & Culture',
            'Classical Heritage'
          ),
          makePhoto(
            'p-104',
            'photo_104.jpg',
            'Tansen Sir leading community singing exercises in melody and rhythm.',
            'landscape',
            'hindustani-music',
            'Introduction to Hindustani Music',
            'arts',
            '02 Arts & Culture',
            'Classical Heritage'
          ),
        ],
      },
      {
        id: 'star-search',
        sectionId: 'arts',
        kicker: 'Talent Showcase · 7 Events',
        title: 'Star Search: A Spectacular Celebration of Talent',
        grades: 'Grades 3, 4 & 5',
        paragraphs: [
          'The much-awaited Star Search transformed the Preparatory Quadrangle into a celebration of talent. Students of Grades 3, 4 and 5 took part in dance, music, storytelling, recitation, Leaf Art, Art from Waste, and Drawing and Colouring.',
          'Stage performances highlighted rhythm, expression and communication, while the art events brought out imagination, originality and environmental awareness. More than a competition, it was a celebration of creativity and self-expression.',
        ],
        highlights: [
          'Dance',
          'Music',
          'Storytelling',
          'Recitation',
          'Leaf Art',
          'Art from Waste',
          'Drawing & Colouring',
        ],
        photos: [
          makePhoto(
            'p-116',
            'photo_116.jpg',
            'Young performers in vibrant classical attire ahead of their stage showcase.',
            'landscape',
            'star-search',
            'Star Search: A Spectacular Celebration of Talent',
            'arts',
            '02 Arts & Culture',
            'Star Search'
          ),
          makePhoto(
            'p-120',
            'photo_120.jpg',
            'Art from Waste installation crafted from recycled cardboard and natural planters.',
            'portrait',
            'star-search',
            'Star Search: A Spectacular Celebration of Talent',
            'arts',
            '02 Arts & Culture',
            'Star Search'
          ),
          makePhoto(
            'p-124',
            'photo_124.jpg',
            'Detailed crayon landscape from the Drawing and Colouring showcase.',
            'portrait',
            'star-search',
            'Star Search: A Spectacular Celebration of Talent',
            'arts',
            '02 Arts & Culture',
            'Star Search'
          ),
          makePhoto(
            'p-128',
            'photo_128.jpg',
            'Colourful marine world artwork celebrating ocean life.',
            'portrait',
            'star-search',
            'Star Search: A Spectacular Celebration of Talent',
            'arts',
            '02 Arts & Culture',
            'Star Search'
          ),
          makePhoto(
            'p-132',
            'photo_132.jpg',
            'Solo classical dance illuminating the Preparatory Quadrangle stage.',
            'portrait',
            'star-search',
            'Star Search: A Spectacular Celebration of Talent',
            'arts',
            '02 Arts & Culture',
            'Star Search'
          ),
          makePhoto(
            'p-136',
            'photo_136.jpg',
            'Student arranging botanical silhouettes during the Leaf Art event.',
            'portrait',
            'star-search',
            'Star Search: A Spectacular Celebration of Talent',
            'arts',
            '02 Arts & Culture',
            'Star Search'
          ),
          makePhoto(
            'p-140',
            'photo_140.jpg',
            'Expressive portrait illustration created during Drawing and Colouring.',
            'portrait',
            'star-search',
            'Star Search: A Spectacular Celebration of Talent',
            'arts',
            '02 Arts & Culture',
            'Star Search'
          ),
          makePhoto(
            'p-144',
            'photo_144.jpg',
            'Inventive Art from Waste sculpture turning packaging into playful art.',
            'portrait',
            'star-search',
            'Star Search: A Spectacular Celebration of Talent',
            'arts',
            '02 Arts & Culture',
            'Star Search'
          ),
          makePhoto(
            'p-148',
            'photo_148.jpg',
            'Handcrafted memorial model dedicated to Dr. A.P.J. Abdul Kalam.',
            'portrait',
            'star-search',
            'Star Search: A Spectacular Celebration of Talent',
            'arts',
            '02 Arts & Culture',
            'Star Search'
          ),
          makePhoto(
            'p-152',
            'photo_152.jpg',
            'Careful leaf selection and composition in the Preparatory classroom.',
            'portrait',
            'star-search',
            'Star Search: A Spectacular Celebration of Talent',
            'arts',
            '02 Arts & Culture',
            'Star Search'
          ),
        ],
      },
    ],
  },
  {
    id: 'wellbeing',
    number: '03',
    title: 'Health & Wellbeing',
    subtitle: 'Preventive care, emotional awareness, and parent-led medical mentorship',
    stories: [
      {
        id: 'doctors-day',
        sectionId: 'wellbeing',
        kicker: 'Doctors’ Day · 3 Parent-Doctors',
        title: 'Inspiring Young Minds',
        grades: 'Grade 3',
        paragraphs: [
          'Grade 3 celebrated Doctors’ Day with three parent-doctors from our school community. Dr. Shyma Nambiar, Neurologist at Sunrise Hospital, spoke about healthy eating, exercise, sleep and hygiene, and let students hear their own heartbeats through a stethoscope. Dr. Sruthy Mohan, Specialist in Fetal Medicine at Renai Medicity, highlighted first aid and everyday safety. Dr. Shruthy Sudhakaran, Paediatrician at Sunrise Hospital, encouraged healthy habits and preventive healthcare.',
          'Children asked questions, joined in eagerly and thanked the doctors with handmade cards and roses, a wonderful example of how parent participation turns learning into memorable experience.',
        ],
        pullQuote:
          'A child’s best education happens when school and parents work hand in hand.',
        photos: [
          makePhoto(
            'p-162',
            'photo_162.jpg',
            'Listening to a heartbeat through a stethoscope with Dr. Shyma Nambiar.',
            'square',
            'doctors-day',
            'Inspiring Young Minds',
            'wellbeing',
            '03 Health & Wellbeing',
            'Doctors’ Day'
          ),
          makePhoto(
            'p-166',
            'photo_166.jpg',
            'Grade 3 learners engaging in an interactive Q&A on healthy daily routines.',
            'square',
            'doctors-day',
            'Inspiring Young Minds',
            'wellbeing',
            '03 Health & Wellbeing',
            'Doctors’ Day'
          ),
          makePhoto(
            'p-170',
            'photo_170.jpg',
            'Presenting handmade thank-you cards and roses to visiting parent-doctors.',
            'portrait',
            'doctors-day',
            'Inspiring Young Minds',
            'wellbeing',
            '03 Health & Wellbeing',
            'Doctors’ Day'
          ),
          makePhoto(
            'p-174',
            'photo_174.jpg',
            'Exploring first aid, safety, and preventive healthcare principles.',
            'landscape',
            'doctors-day',
            'Inspiring Young Minds',
            'wellbeing',
            '03 Health & Wellbeing',
            'Doctors’ Day'
          ),
        ],
      },
      {
        id: 'all-about-me',
        sectionId: 'wellbeing',
        kicker: 'Wellness Team',
        title: 'All About Me: Celebrating Every Child',
        grades: 'Grade 3',
        paragraphs: [
          'Grade 3 students created and presented an “All About Me” bag, sharing both the qualities others can see and the inner qualities, values and strengths represented by carefully chosen items. In a safe, supportive setting, children built self-confidence and self-awareness and learned to celebrate one another’s differences.',
        ],
        photos: [
          makePhoto(
            'p-184',
            'photo_184.jpg',
            'Sharing treasured objects representing inner strengths from the “All About Me” bag.',
            'square',
            'all-about-me',
            'All About Me: Celebrating Every Child',
            'wellbeing',
            '03 Health & Wellbeing',
            'Wellness Team'
          ),
          makePhoto(
            'p-188',
            'photo_188.jpg',
            'Building confidence and self-awareness in a supportive classroom circle.',
            'square',
            'all-about-me',
            'All About Me: Celebrating Every Child',
            'wellbeing',
            '03 Health & Wellbeing',
            'Wellness Team'
          ),
        ],
      },
      {
        id: 'kindness-inclusion',
        sectionId: 'wellbeing',
        kicker: 'Wellness Team',
        title: 'Building Kindness and Inclusion',
        grades: 'Grade 5',
        paragraphs: [
          'The Wellness Department led a session for Grade 5 on bullying, class sensitivity, social exclusion and loneliness. Through discussion, real-life examples and a reflective activity, students explored the emotional impact of these experiences and the power of empathy, kindness and respect, and were reminded that even small acts of kindness can make a lasting difference.',
        ],
        photos: [
          makePhoto(
            'p-192',
            'photo_192.jpg',
            'Grade 5 exploring empathy and social sensitivity with the Wellness Department.',
            'square',
            'kindness-inclusion',
            'Building Kindness and Inclusion',
            'wellbeing',
            '03 Health & Wellbeing',
            'Wellness Team'
          ),
          makePhoto(
            'p-196',
            'photo_196.jpg',
            'Interactive stage reflection on how inclusion shapes classroom culture.',
            'square',
            'kindness-inclusion',
            'Building Kindness and Inclusion',
            'wellbeing',
            '03 Health & Wellbeing',
            'Wellness Team'
          ),
          makePhoto(
            'p-200',
            'photo_200.jpg',
            'Students sharing thoughts on kindness and standing beside classmates.',
            'square',
            'kindness-inclusion',
            'Building Kindness and Inclusion',
            'wellbeing',
            '03 Health & Wellbeing',
            'Wellness Team'
          ),
        ],
      },
      {
        id: 'eye-checkup',
        sectionId: 'wellbeing',
        kicker: 'Health Camp · 23–24 June',
        title: 'Eye Check-up for Preparatory Students',
        grades: 'Grades 3, 4 & 5',
        paragraphs: [
          'RCM Hospital conducted a two-day Eye Check-up Camp on 23rd and 24th June for Grades 3, 4 and 5. Experienced medical professionals carried out basic vision screenings to identify concerns early and promote awareness of regular eye examinations. Students cooperated beautifully throughout.',
        ],
        photos: [
          makePhoto(
            'p-207',
            'photo_207.jpg',
            'RCM Hospital specialist conducting attentive vision screening.',
            'square',
            'eye-checkup',
            'Eye Check-up for Preparatory Students',
            'wellbeing',
            '03 Health & Wellbeing',
            'Health Camp'
          ),
          makePhoto(
            'p-211',
            'photo_211.jpg',
            'Recording vision check observations calmly during the two-day camp.',
            'landscape',
            'eye-checkup',
            'Eye Check-up for Preparatory Students',
            'wellbeing',
            '03 Health & Wellbeing',
            'Health Camp'
          ),
        ],
      },
    ],
  },
  {
    id: 'sports',
    number: '04',
    title: 'Sports',
    subtitle: 'Team spirit, colourful jerseys, and global unity on the football pitch',
    stories: [
      {
        id: 'fifa-kickoff',
        sectionId: 'sports',
        kicker: 'Football Season',
        title: 'FIFA World Cup Kick-off',
        grades: 'Preparatory & Main School',
        paragraphs: [
          'Dressed in colourful sports jerseys, the campus buzzed as the Sports Department hosted an exciting FIFA World Cup Kick-off for the Preparatory Section and the main school. The event was inaugurated by Rachel Ma’am and Sunny Sir, after which students moved to the football ground for a morning of cheers, laughter and plenty of football action — a memorable start to the season.',
        ],
        photos: [
          makePhoto(
            'p-215',
            'photo_215.jpg',
            'Campus assembly in vibrant international jerseys celebrating football season.',
            'landscape',
            'fifa-kickoff',
            'FIFA World Cup Kick-off',
            'sports',
            '04 Sports',
            'Football Season'
          ),
          makePhoto(
            'p-219',
            'photo_219.jpg',
            'Inaugural kick-off launched by Rachel Ma’am and Sunny Sir on the turf.',
            'landscape',
            'fifa-kickoff',
            'FIFA World Cup Kick-off',
            'sports',
            '04 Sports',
            'Football Season'
          ),
          makePhoto(
            'p-223',
            'photo_223.jpg',
            'Young footballers radiating matchday energy across the field.',
            'landscape',
            'fifa-kickoff',
            'FIFA World Cup Kick-off',
            'sports',
            '04 Sports',
            'Football Season'
          ),
        ],
      },
      {
        id: 'fifa-fever',
        sectionId: 'sports',
        kicker: 'Football Season',
        title: 'FIFA Fever Takes Over The Choice School',
        grades: 'Grades 3, 4 & 5',
        paragraphs: [
          'An engaging assembly by Ms. Bindu for Grades 3, 4 and 5 took students through the tournament’s history, iconic moments, legendary players, host nations and fun facts. Rachel Ma’am then invited everyone to wear the jerseys of their favourite teams, turning the school into a vibrant celebration of sportsmanship, teamwork and global unity.',
        ],
        photos: [
          makePhoto(
            'p-229',
            'photo_229.jpg',
            'Ms. Bindu taking students through World Cup history, legends, and host nations.',
            'portrait',
            'fifa-fever',
            'FIFA Fever Takes Over The Choice School',
            'sports',
            '04 Sports',
            'FIFA Fever'
          ),
          makePhoto(
            'p-233',
            'photo_233.jpg',
            'Students wearing their favourite jerseys in a spirit of sportsmanship.',
            'portrait',
            'fifa-fever',
            'FIFA Fever Takes Over The Choice School',
            'sports',
            '04 Sports',
            'FIFA Fever'
          ),
          makePhoto(
            'p-237',
            'photo_237.jpg',
            'Indoor ball-control drills keeping the World Cup energy alive.',
            'portrait',
            'fifa-fever',
            'FIFA Fever Takes Over The Choice School',
            'sports',
            '04 Sports',
            'FIFA Fever'
          ),
        ],
      },
    ],
  },
  {
    id: 'parents',
    number: '05',
    title: 'Parents as Partners',
    subtitle: '70:30 Parent Engagement Programme uniting family expertise with classroom curiosity',
    stories: [
      {
        id: 'ayurveda-karkidakam',
        sectionId: 'parents',
        kicker: '70:30 Parent Engagement Programme',
        title: 'Ayurveda and Karkidakam, with Dr. Sreedevi',
        grades: 'Grade 3 · Monsoon Fest',
        paragraphs: [
          'The week was infused with the spirit of Monsoon Fest, celebrating Karkidakam as a month of rejuvenation and healing. Dr. Sreedevi, an Ayurvedic doctor and mother of Shivdev (3A), introduced Grade 3 to traditional wellness practices, displayed the Dasapushpam, the ten sacred medicinal plants, with their Ayurvedic significance, and demonstrated the ingredients of Karkidaka Kanji and its health benefits — a glimpse into Kerala’s heritage of traditional health knowledge.',
        ],
        photos: [
          makePhoto(
            'p-241',
            'photo_241.jpg',
            'Freshly curated display of Dasapushpam — the ten sacred medicinal plants.',
            'landscape',
            'ayurveda-karkidakam',
            'Ayurveda and Karkidakam, with Dr. Sreedevi',
            'parents',
            '05 Parents as Partners',
            'Monsoon Fest'
          ),
          makePhoto(
            'p-245',
            'photo_245.jpg',
            'Dr. Sreedevi demonstrating the nourishing ingredients of Karkidaka Kanji.',
            'portrait',
            'ayurveda-karkidakam',
            'Ayurveda and Karkidakam, with Dr. Sreedevi',
            'parents',
            '05 Parents as Partners',
            'Monsoon Fest'
          ),
          makePhoto(
            'p-249',
            'photo_249.jpg',
            'Grade 3 discovering Kerala’s heritage of seasonal healing and nutrition.',
            'portrait',
            'ayurveda-karkidakam',
            'Ayurveda and Karkidakam, with Dr. Sreedevi',
            'parents',
            '05 Parents as Partners',
            'Monsoon Fest'
          ),
        ],
      },
      {
        id: 'befriend-hindi',
        sectionId: 'parents',
        kicker: 'Parent Expert Talk',
        title: 'Aao Hindi Se Dosti Kare (Let’s Befriend Hindi)',
        grades: 'Grade 5',
        paragraphs: [
          'Grade 5 enjoyed a Parent Expert Talk by Dr. Uma Pandey, mother of Chitrani (5F), who holds a Ph.D. in Ancient Indian History. Her aim was to dispel the fear of learning a new language and foster a love for Hindi, using a colourful presentation, interactive activities, a focus on gender in grammar, and a quiz. She even surprised the children with chocolates!',
        ],
        photos: [
          makePhoto(
            'p-255',
            'photo_255.jpg',
            'Dr. Uma Pandey leading an energetic and welcoming Hindi discovery session.',
            'square',
            'befriend-hindi',
            'Aao Hindi Se Dosti Kare (Let’s Befriend Hindi)',
            'parents',
            '05 Parents as Partners',
            'Parent Expert Talk'
          ),
          makePhoto(
            'p-259',
            'photo_259.jpg',
            'Grade 5 students eagerly answering grammar quiz challenges.',
            'square',
            'befriend-hindi',
            'Aao Hindi Se Dosti Kare (Let’s Befriend Hindi)',
            'parents',
            '05 Parents as Partners',
            'Parent Expert Talk'
          ),
          makePhoto(
            'p-263',
            'photo_263.jpg',
            'Interactive language activities designed to build comfort and fluency.',
            'square',
            'befriend-hindi',
            'Aao Hindi Se Dosti Kare (Let’s Befriend Hindi)',
            'parents',
            '05 Parents as Partners',
            'Parent Expert Talk'
          ),
        ],
      },
      {
        id: 'road-to-respect',
        sectionId: 'parents',
        kicker: 'Life Skills & Empathy',
        title: 'Road to Respect',
        grades: 'Preparatory Section',
        paragraphs: [
          'Ms. Amy’s warm, engaging sessions used stories, discussions and activities to help children understand and express emotions, appreciate others’ feelings and recognise the importance of empathy and kindness. The sessions also sensitively introduced good touch and bad touch, empowering students to recognise safe and unsafe situations and speak up with confidence.',
        ],
        pullQuote:
          'Courage is found not only in being brave for ourselves but also in standing up for others.',
        photos: [
          makePhoto(
            'p-267',
            'photo_267.jpg',
            'Collaborative group reflection on feelings, kindness, and empathy.',
            'square',
            'road-to-respect',
            'Road to Respect',
            'parents',
            '05 Parents as Partners',
            'Road to Respect'
          ),
          makePhoto(
            'p-271',
            'photo_271.jpg',
            'Hands-on storytelling activities guiding emotional literacy.',
            'square',
            'road-to-respect',
            'Road to Respect',
            'parents',
            '05 Parents as Partners',
            'Road to Respect'
          ),
          makePhoto(
            'p-275',
            'photo_275.jpg',
            'Ms. Amy empowering learners to recognise boundaries and speak with confidence.',
            'portrait',
            'road-to-respect',
            'Road to Respect',
            'parents',
            '05 Parents as Partners',
            'Road to Respect'
          ),
        ],
      },
    ],
  },
  {
    id: 'trips',
    number: '06',
    title: 'Field Trips',
    subtitle: 'Experiential marine science journeys to KUFOS Panangad and CMFRI',
    stories: [
      {
        id: 'kufos-panangad',
        sectionId: 'trips',
        kicker: 'Grade 3 · Marine Excursion',
        title: 'Diving into Marine Life at KUFOS, Panangad',
        grades: 'Grade 3',
        paragraphs: [
          'Students explored the campus aquarium and examined its diverse collection of fish species. They observed feeding behaviours and studied fish breeding methods, including the stages of marine life cycles, reinforcing classroom concepts and building awareness of marine biology and conservation.',
        ],
        photos: [
          makePhoto(
            'p-281',
            'photo_281.jpg',
            'Observing vibrant aquatic species along the KUFOS Panangad aquarium gallery.',
            'landscape',
            'kufos-panangad',
            'Diving into Marine Life at KUFOS, Panangad',
            'trips',
            '06 Field Trips',
            'Grade 3 · KUFOS'
          ),
          makePhoto(
            'p-285',
            'photo_285.jpg',
            'Student holding illustrated field notes documenting fish species and habitats.',
            'square',
            'kufos-panangad',
            'Diving into Marine Life at KUFOS, Panangad',
            'trips',
            '06 Field Trips',
            'Grade 3 · KUFOS'
          ),
          makePhoto(
            'p-289',
            'photo_289.jpg',
            'Examining traditional fishing boat scale models and marine craft.',
            'landscape',
            'kufos-panangad',
            'Diving into Marine Life at KUFOS, Panangad',
            'trips',
            '06 Field Trips',
            'Grade 3 · KUFOS'
          ),
        ],
      },
      {
        id: 'cmfri-grade4',
        sectionId: 'trips',
        kicker: 'Grade 4 · Marine Research Visit',
        title: 'Grade 4 at CMFRI',
        grades: 'Grade 4',
        paragraphs: [
          'Grade 4 began their visit to the Central Marine Fisheries Research Institute with a documentary on CMFRI’s pioneering work in marine research, sustainable fisheries and marine conservation. In the Marine Museum they were fascinated by the skeleton of a Bryde’s whale and a preserved dugong (sea cow), and the aquarium let them observe marine species up close, deepening their understanding of biodiversity and the importance of preserving our oceans.',
        ],
        photos: [
          makePhoto(
            'p-293',
            'photo_293.jpg',
            'Researcher guiding Grade 4 beside the Bryde’s whale skeleton exhibit.',
            'square',
            'cmfri-grade4',
            'Grade 4 at CMFRI',
            'trips',
            '06 Field Trips',
            'Grade 4 · CMFRI'
          ),
          makePhoto(
            'p-297',
            'photo_297.jpg',
            'Exploring preserved specimens including the rare dugong in the Marine Museum.',
            'landscape',
            'cmfri-grade4',
            'Grade 4 at CMFRI',
            'trips',
            '06 Field Trips',
            'Grade 4 · CMFRI'
          ),
          makePhoto(
            'p-301',
            'photo_301.jpg',
            'Watching the CMFRI documentary on sustainable fisheries and ocean care.',
            'square',
            'cmfri-grade4',
            'Grade 4 at CMFRI',
            'trips',
            '06 Field Trips',
            'Grade 4 · CMFRI'
          ),
          makePhoto(
            'p-305',
            'photo_305.jpg',
            'Smiling Grade 4 cohorts capturing memories from their marine excursion.',
            'square',
            'cmfri-grade4',
            'Grade 4 at CMFRI',
            'trips',
            '06 Field Trips',
            'Grade 4 · CMFRI'
          ),
          makePhoto(
            'p-309',
            'photo_309.jpg',
            'Young explorers outside the Kerala University of Fisheries and Ocean Studies exhibit.',
            'square',
            'cmfri-grade4',
            'Grade 4 at CMFRI',
            'trips',
            '06 Field Trips',
            'Grade 4 · CMFRI'
          ),
          makePhoto(
            'p-313',
            'photo_313.jpg',
            'Discovering marine biodiversity up close with classmates and teachers.',
            'square',
            'cmfri-grade4',
            'Grade 4 at CMFRI',
            'trips',
            '06 Field Trips',
            'Grade 4 · CMFRI'
          ),
        ],
      },
    ],
  },
];

export const ALL_STORIES: StoryItem[] = [
  COVER_STORY,
  ...CHAPTERS.flatMap((chapter) => chapter.stories),
];

export const ALL_PHOTOS: PhotoAsset[] = ALL_STORIES.flatMap((story) => story.photos);
