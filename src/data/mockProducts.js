export const initialCategories = [
  { id: 'all', name: 'الكل', storyName: 'الكل' },
  {
    id: 'mens-shoes',
    name: 'أحذية وجزمات رجالية',
    storyName: 'رجالي',
    subtitle: 'تشكيلة قسم الرجالي (POOLOO & Rolang) جلد طبيعي ولوفرز مريحة بألوان متعددة من فرع إب شارع العدين',
    image: '/images/shoes/real-mens-rolang-camel.jpg'
  },
  {
    id: 'womens-shoes',
    name: 'أحذية نسائية وكعب',
    storyName: 'نسائي وكعب',
    subtitle: 'أرقى كعوب Jimmy Choo وZARA وMANGO وشباشب وفلاتات الدانتيل للسهرات والمناسبات',
    image: '/images/shoes/real-womens-jimmy-ivory-gold.jpg'
  },
  {
    id: 'sneakers',
    name: 'كوتشات رياضية وكاجوال',
    storyName: 'كوتشات',
    subtitle: 'كوتشات سكيتشرز الأصلي بضمان سنة (12,000 ر.ي بدل 35,000) وكوتشات شبابية وعملية مريحة',
    image: '/images/shoes/fb-sneakers-skechers-poster.jpg'
  },
  {
    id: 'sandals',
    name: 'صنادل وشباشب فاخرة',
    storyName: 'صنادل',
    subtitle: 'صنادل R.D.T الرجالية الجلدية وكلاركس الأصلي وسليبرات N.R وLV النسائية الفاخرة',
    image: '/images/shoes/real-sandal-rdt-tan-toe.jpg'
  },
  {
    id: 'boots',
    name: 'بواتي وجزمات المعرض',
    storyName: 'بواتي والمعرض',
    subtitle: 'بواتي وجزمات شتوية ورياضية من جدار العرض الرئيسي في فرع الحبيشي إب — عرض الثلاثية',
    image: '/images/shoes/fb-showroom-boots-sneakers.jpg'
  },
  {
    id: 'kids-shoes',
    name: 'أحذية أطفال (ولادي وبناتي)',
    storyName: 'ولادي وبناتي',
    subtitle: 'تشكيلة القسم الولادي والبناتي والكوتشات ضمن عرض الثلاثية: اشتري قطعتين والثالثة مجاناً',
    image: '/images/shoes/fb-showroom-triple-offer.jpg'
  },
  {
    id: 'luxury-gift',
    name: 'طقومات وهدايا ونقش خاص',
    storyName: 'طقومات وهدايا',
    subtitle: 'طقومات حذاء مع حقيبة Chrisbella وMango وJimmy Choo بتغليف هدية ملكي ونقش الاسم مجاناً',
    image: '/images/shoes/fb-womens-black-set.jpg'
  },
  {
    id: 'offers',
    name: 'العروض والتخفيضات',
    storyName: 'تحطيم الأسعار',
    subtitle: 'عروض تحطيم الأسعار حتى 50% وعرض الثلاثية (اشتري قطعتين والثالثة هدية من اختيارك)',
    image: '/images/banners/real-promo-banner.jpg'
  }
];

export const initialProducts = [
  // =========================================================================
  // 1. قسم الرجالي — أحذية وجزمات رجالية (100% Facebook hobishishoes)
  // =========================================================================
  {
    id: 1,
    name: 'لوفر POOLOO رجالي جلد طبيعي بنعل مساج مريح - بني داكن',
    category: 'mens-shoes',
    price: 14500,
    originalPrice: 21000,
    rating: 5.0,
    reviewsCount: 118,
    primaryMediaType: 'image',
    primaryImageIndex: 0,
    image: '/images/shoes/real-mens-pooloo-brown.jpg',
    video: '/videos/fb-mens-comeback.mp4',
    images: [
      '/images/shoes/real-mens-pooloo-brown.jpg',
      '/images/shoes/real-mens-loafer-black.jpg',
      '/images/shoes/real-mens-loafer-espresso.jpg'
    ],
    description: 'حذاء لوفر رجالي أصلي من ماركة POOLOO العالمية المتوفرة في قسم الرجالي بمعرض الحبيشي (إب – شارع العدين)، مصنوع من الجلد الطبيعي مع فرش داخلي طبي بارز لمساج القدم وخياطة محيطة متينة تضمن أقصى راحة طوال اليوم.',
    inStock: true,
    tags: ['#قسم_الرجالي', '#POOLOO', '#لوفر_جلد', '#الأكثر_مبيعاً', '#عرض_الثلاثية'],
    hasCustomName: true,
    availableSizes: ['40', '41', '42', '43', '44', '45'],
    availableColors: [
      { name: 'بني شوكولاتة', hex: '#4A2C1D', imageUrl: '/images/shoes/real-mens-pooloo-brown.jpg', imageIndex: 0 },
      { name: 'أسود ملكي بنعل عسلي', hex: '#111827', imageUrl: '/images/shoes/real-mens-loafer-black.jpg', imageIndex: 1 },
      { name: 'أسود مبطن بنعل بني', hex: '#1F2937', imageUrl: '/images/shoes/real-mens-loafer-espresso.jpg', imageIndex: 2 }
    ],
    reviews: [
      { id: 101, author: 'أحمد العوامي', rating: 5, date: '2026-08-22', comment: 'جلد POOLOO أصلي ومريح جداً للمشي والدوام، نفس تصوير معرض إب بالضبط.' },
      { id: 102, author: 'طارق المحمدي', rating: 5, date: '2026-08-29', comment: 'الخياطة متينة والنعل الطبي فرق معي كثير، تعامل راقٍ وتغليف ممتاز.' }
    ]
  },
  {
    id: 2,
    name: 'جزمة Rolang رجالية كاجوال برباط ونعل مخيط - جملي',
    category: 'mens-shoes',
    price: 15500,
    originalPrice: 22500,
    rating: 4.95,
    reviewsCount: 94,
    primaryMediaType: 'image',
    primaryImageIndex: 0,
    image: '/images/shoes/real-mens-rolang-camel.jpg',
    video: '/videos/fb-store-display-tour.mp4',
    images: [
      '/images/shoes/real-mens-rolang-camel.jpg',
      '/images/shoes/real-mens-rolang-cognac.jpg',
      '/images/shoes/real-mens-derby-black-taupe.jpg'
    ],
    description: 'حذاء ديربي كاجوال رجالي من تشكيلة Rolang الحصرية في معرض الحبيشي، يتميز برباط عملي مرن وحياكة بارزة على الأطراف ونعل خفيف مقاوم للانزلاق يناسب الإطلالة اليومية والدوام.',
    inStock: true,
    tags: ['#Rolang', '#أحذية_رجالية', '#كاجوال_فاخر', '#الأكثر_مبيعاً'],
    hasCustomName: false,
    availableSizes: ['40', '41', '42', '43', '44', '45'],
    availableColors: [
      { name: 'بني جملي', hex: '#B45309', imageUrl: '/images/shoes/real-mens-rolang-camel.jpg', imageIndex: 0 },
      { name: 'بني كونياك', hex: '#9A3412', imageUrl: '/images/shoes/real-mens-rolang-cognac.jpg', imageIndex: 1 },
      { name: 'أسود نوبوك بنعل رمادي', hex: '#1F2937', imageUrl: '/images/shoes/real-mens-derby-black-taupe.jpg', imageIndex: 2 }
    ],
    reviews: [
      { id: 201, author: 'ماجد المقطري', rating: 5, date: '2026-08-25', comment: 'اللون الجملي أنيق جداً مع الثوب والكاجوال والخامة عالية الجودة.' }
    ]
  },
  {
    id: 3,
    name: 'حذاء رجالي Rolang كلاسيك برباط وخياطة أنيقة - بني كونياك',
    category: 'mens-shoes',
    price: 15000,
    originalPrice: 22000,
    rating: 4.9,
    reviewsCount: 73,
    primaryMediaType: 'image',
    primaryImageIndex: 0,
    image: '/images/shoes/real-mens-rolang-cognac.jpg',
    images: [
      '/images/shoes/real-mens-rolang-cognac.jpg',
      '/images/shoes/real-mens-mahogany-derby.jpg',
      '/images/shoes/real-mens-rolang-camel.jpg'
    ],
    description: 'تصميم رجالي عملي وفاخر بدرجة الكونياك الساحرة من Rolang، مزود ببطانة داخلية ناعمة ونعل طبي مبطن يتحمل المشي لساعات طويلة مع ثبات كامل.',
    inStock: true,
    tags: ['#Rolang', '#كونياك', '#جزمات_رجالية', '#راحة_تدوم'],
    hasCustomName: false,
    availableSizes: ['40', '41', '42', '43', '44'],
    availableColors: [
      { name: 'بني كونياك', hex: '#9A3412', imageUrl: '/images/shoes/real-mens-rolang-cognac.jpg', imageIndex: 0 },
      { name: 'عنابي فاخر', hex: '#7F1D1D', imageUrl: '/images/shoes/real-mens-mahogany-derby.jpg', imageIndex: 1 },
      { name: 'بني جملي', hex: '#B45309', imageUrl: '/images/shoes/real-mens-rolang-camel.jpg', imageIndex: 2 }
    ],
    reviews: [
      { id: 301, author: 'ياسر الحميري', rating: 5, date: '2026-08-27', comment: 'خفيف ومريح جداً، وصلني خلال 24 ساعة في تعز مع التغليف.' }
    ]
  },
  {
    id: 4,
    name: 'حذاء رسمي وكاجوال جلد مبطن مخيط - عنابي داكن',
    category: 'mens-shoes',
    price: 14000,
    originalPrice: 20000,
    rating: 4.88,
    reviewsCount: 64,
    primaryMediaType: 'image',
    primaryImageIndex: 0,
    image: '/images/shoes/real-mens-mahogany-derby.jpg',
    images: [
      '/images/shoes/real-mens-mahogany-derby.jpg',
      '/images/shoes/real-mens-derby-allblack.jpg',
      '/images/shoes/real-mens-rolang-cognac.jpg'
    ],
    description: 'حذاء جلد رجالي فخم بتفاصيل خياطة دائرية ولون عنابي كلاسيكي من تصوير قسم الرجالي بمعرض الحبيشي، مناسب للأعياد والمناسبات والدوام المكتبي.',
    inStock: true,
    tags: ['#جزمات_رسمية', '#قسم_الرجالي', '#جلد_طبيعي'],
    hasCustomName: false,
    availableSizes: ['40', '41', '42', '43', '44', '45'],
    availableColors: [
      { name: 'عنابي داكن', hex: '#7F1D1D', imageUrl: '/images/shoes/real-mens-mahogany-derby.jpg', imageIndex: 0 },
      { name: 'أسود لامع', hex: '#111827', imageUrl: '/images/shoes/real-mens-derby-allblack.jpg', imageIndex: 1 }
    ],
    reviews: []
  },
  {
    id: 5,
    name: 'لوفر سليب أون شمواه أسود بنعل عسلي مخيط - من صفحة الرجالي',
    category: 'mens-shoes',
    price: 13500,
    originalPrice: 19500,
    rating: 4.92,
    reviewsCount: 57,
    primaryMediaType: 'image',
    primaryImageIndex: 0,
    image: '/images/shoes/real-mens-loafer-black.jpg',
    images: [
      '/images/shoes/real-mens-loafer-black.jpg',
      '/images/shoes/real-mens-loafer-espresso.jpg',
      '/images/shoes/real-mens-pooloo-brown.jpg'
    ],
    description: 'حذاء سليب أون عملي فوري الارتداء بدون أربطة من الشمواه الأسود مع بطانة داخلية مريحة ونعل عسلي بخياطة متينة، مثالي للسفر والتنقل اليومي.',
    inStock: true,
    tags: ['#لوفر_أسود', '#مريح', '#سليب_أون'],
    hasCustomName: true,
    availableSizes: ['40', '41', '42', '43', '44'],
    availableColors: [
      { name: 'أسود شمواه', hex: '#111827', imageUrl: '/images/shoes/real-mens-loafer-black.jpg', imageIndex: 0 },
      { name: 'بني شوكولاتة', hex: '#4A2C1D', imageUrl: '/images/shoes/real-mens-pooloo-brown.jpg', imageIndex: 2 }
    ],
    reviews: []
  },
  {
    id: 6,
    name: 'جزمة رجالية نوبوك أربطة بنعل ثنائي اللون متين - أسود',
    category: 'mens-shoes',
    price: 13000,
    originalPrice: 18500,
    rating: 4.86,
    reviewsCount: 49,
    primaryMediaType: 'image',
    primaryImageIndex: 0,
    image: '/images/shoes/real-mens-derby-black-taupe.jpg',
    images: [
      '/images/shoes/real-mens-derby-black-taupe.jpg',
      '/images/shoes/real-mens-derby-allblack.jpg'
    ],
    description: 'تصميم عصري يجمع بين الجلد الأسود النوبوك غير اللامع والنعل الطبي السميك المرن باللون البيج الرمادي، خفيف على القدم ويمنحك ثباتاً طوال اليوم.',
    inStock: true,
    tags: ['#كاجوال_رجالي', '#جلد_نوبوك', '#عرض_الثلاثية'],
    hasCustomName: false,
    availableSizes: ['40', '41', '42', '43', '44', '45'],
    availableColors: [
      { name: 'أسود / نعل رمادي بيج', hex: '#374151', imageUrl: '/images/shoes/real-mens-derby-black-taupe.jpg', imageIndex: 0 },
      { name: 'أسود / نعل بني', hex: '#111827', imageUrl: '/images/shoes/real-mens-derby-allblack.jpg', imageIndex: 1 }
    ],
    reviews: []
  },
  {
    id: 7,
    name: 'ديربي رجالي جلد حُبيبي مبطن بخياطة دائرية - أسود × كراميل',
    category: 'mens-shoes',
    price: 14000,
    originalPrice: 19500,
    rating: 4.89,
    reviewsCount: 62,
    primaryMediaType: 'image',
    primaryImageIndex: 0,
    image: '/images/shoes/real-mens-derby-allblack.jpg',
    images: [
      '/images/shoes/real-mens-derby-allblack.jpg',
      '/images/shoes/real-mens-loafer-espresso.jpg'
    ],
    description: 'حذاء ديربي رجالي من الجلد الحُبيبي الفاخر ونعل عسلي كراميل مخيط بدقة من قسم الأحذية الرجالية بمعرض الحبيشي.',
    inStock: true,
    tags: ['#رسمي', '#قسم_الرجالي', '#جلد_حبيبي'],
    hasCustomName: false,
    availableSizes: ['40', '41', '42', '43', '44'],
    availableColors: [
      { name: 'أسود لامع', hex: '#0F172A', imageUrl: '/images/shoes/real-mens-derby-allblack.jpg', imageIndex: 0 },
      { name: 'أسود مبطن بخطوط', hex: '#1E293B', imageUrl: '/images/shoes/real-mens-loafer-espresso.jpg', imageIndex: 1 }
    ],
    reviews: []
  },
  {
    id: 8,
    name: 'جولة قسم الرجالي وأحذية POOLOO والـ Casual بالفيديو — من فيسبوك',
    category: 'mens-shoes',
    price: 12500,
    originalPrice: 18500,
    rating: 5.0,
    reviewsCount: 83,
    primaryMediaType: 'video',
    primaryImageIndex: 0,
    image: '/images/shoes/fb-mens-comeback-front.jpg',
    video: '/videos/fb-mens-comeback.mp4',
    images: [
      '/images/shoes/fb-mens-comeback-front.jpg',
      '/images/shoes/real-mens-loafer-espresso.jpg',
      '/images/shoes/real-mens-rolang-camel.jpg'
    ],
    description: 'شاهد التشكيلة الرجالية والنسائية المتجددة يومياً في معرض الحبيشي لماركات الأحذية بشارع العدين الرئيسي في إب، مع خامات أصلية وتوصيل لكل المحافظات.',
    inStock: true,
    tags: ['#فيديو_المعرض', '#رجالي', '#الحبيشي_إب'],
    hasCustomName: false,
    availableSizes: ['40', '41', '42', '43', '44'],
    availableColors: [
      { name: 'تشكيلة المعرض الرجالية', hex: '#78350F', imageUrl: '/images/shoes/fb-mens-comeback-front.jpg', imageIndex: 0 }
    ],
    reviews: []
  },

  // =========================================================================
  // 2. قسم النسائي والكعب والفلاتات — 100% Facebook Photos & Reels
  // =========================================================================
  {
    id: 9,
    name: 'كعب Jimmy Choo سهرة دانتيل ومقدمة ذهبية - 5 ألوان من فيسبوك',
    category: 'womens-shoes',
    price: 18500,
    originalPrice: 27000,
    rating: 5.0,
    reviewsCount: 152,
    primaryMediaType: 'image',
    primaryImageIndex: 0,
    image: '/images/shoes/real-womens-jimmy-ivory-gold.jpg',
    video: '/videos/fb-womens-offer.mp4',
    images: [
      '/images/shoes/real-womens-jimmy-ivory-gold.jpg',
      '/images/shoes/fb-womens-jimmy-white-gold.jpg',
      '/images/shoes/fb-womens-jimmy-pink-gold.jpg',
      '/images/shoes/fb-womens-jimmy-ruby-gold.jpg',
      '/images/shoes/fb-womens-jimmy-black-gold.jpg'
    ],
    description: 'أفخم كعوب السهرة النسائية بتوقيع Jimmy Choo الدانتيل الراقي مع طوق ذهبي لامع على المقدمة وحزام كاحل أنثوي متناسق، مصور مباشرة من قسم النسائي بمعرض الحبيشي بألوانه الخمسة الساحرة.',
    inStock: true,
    tags: ['#JimmyChoo', '#كعب_عالي', '#قسم_النسائي', '#الأكثر_مبيعاً'],
    hasCustomName: true,
    availableSizes: ['36', '37', '38', '39', '40', '41'],
    availableColors: [
      { name: 'عاجي × ذهبي', hex: '#F5E6CA', imageUrl: '/images/shoes/real-womens-jimmy-ivory-gold.jpg', imageIndex: 0 },
      { name: 'أبيض ناصع × ذهبي', hex: '#F8FAFC', imageUrl: '/images/shoes/fb-womens-jimmy-white-gold.jpg', imageIndex: 1 },
      { name: 'وردي ناعم × ذهبي', hex: '#F9A8D4', imageUrl: '/images/shoes/fb-womens-jimmy-pink-gold.jpg', imageIndex: 2 },
      { name: 'أحمر ياقوتي × ذهبي', hex: '#991B1B', imageUrl: '/images/shoes/fb-womens-jimmy-ruby-gold.jpg', imageIndex: 3 },
      { name: 'أسود دانتيل × ذهبي', hex: '#111827', imageUrl: '/images/shoes/fb-womens-jimmy-black-gold.jpg', imageIndex: 4 }
    ],
    reviews: [
      { id: 901, author: 'فاطمة السقاف', rating: 5, date: '2026-08-29', comment: 'الوردي والعاجي على الطبيعة فخامة لا توصف، ناعم ومريح في اللبس!' },
      { id: 902, author: 'ندى المتوكل', rating: 5, date: '2026-09-02', comment: 'أخذت الأسود والأبيض بمناسبة زواج وكان أرقى من الصور بكثير.' }
    ]
  },
  {
    id: 10,
    name: 'كعب MANGO دانتيل شبكي وفيونكة سهرة - أبيض وعنابي',
    category: 'womens-shoes',
    price: 14500,
    originalPrice: 21500,
    rating: 4.96,
    reviewsCount: 89,
    primaryMediaType: 'image',
    primaryImageIndex: 0,
    image: '/images/shoes/fb-womens-mango-white-bow.jpg',
    video: '/videos/fb-womens-showroom.mp4',
    images: [
      '/images/shoes/fb-womens-mango-white-bow.jpg',
      '/images/shoes/fb-womens-mango-burgundy-bow.jpg'
    ],
    description: 'حذاء سهرة عصري من MANGO بشبك مطرز وفيونكة رقيقة وكعب مريح متوسط الارتفاع بتفاصيل أنثوية خالصة من معرض الحبيشي النسائي.',
    inStock: true,
    tags: ['#MANGO', '#فيونكة', '#كعب_مريح', '#جديد_فيسبوك'],
    hasCustomName: false,
    availableSizes: ['36', '37', '38', '39', '40', '41'],
    availableColors: [
      { name: 'أبيض دانتيل', hex: '#F8FAFC', imageUrl: '/images/shoes/fb-womens-mango-white-bow.jpg', imageIndex: 0 },
      { name: 'عنابي ملكي', hex: '#7F1D1D', imageUrl: '/images/shoes/fb-womens-mango-burgundy-bow.jpg', imageIndex: 1 }
    ],
    reviews: []
  },
  {
    id: 11,
    name: 'فلات ماري جين نسائي مطرز بالورود - أبيض / أسود / وردي',
    category: 'womens-shoes',
    price: 10500,
    originalPrice: 15500,
    rating: 4.93,
    reviewsCount: 95,
    primaryMediaType: 'image',
    primaryImageIndex: 0,
    image: '/images/shoes/fb-womens-maryjane-pink.jpg',
    images: [
      '/images/shoes/fb-womens-maryjane-pink.jpg',
      '/images/shoes/fb-womens-maryjane-white.jpg',
      '/images/shoes/fb-womens-maryjane-black.jpg'
    ],
    description: 'فلات نسائي أنيق من قماش التول الشبكي المطرز بالزهور الهادئة مع حزام بإبزيم ذهبي للراحة اليومية والخروج الراقي دون إجهاد.',
    inStock: true,
    tags: ['#فلات_نسائي', '#مطرز', '#مريح', '#عرض_الثلاثية'],
    hasCustomName: false,
    availableSizes: ['36', '37', '38', '39', '40', '41'],
    availableColors: [
      { name: 'وردي ناعم', hex: '#FBCFE8', imageUrl: '/images/shoes/fb-womens-maryjane-pink.jpg', imageIndex: 0 },
      { name: 'أبيض عاجي', hex: '#F8FAFC', imageUrl: '/images/shoes/fb-womens-maryjane-white.jpg', imageIndex: 1 },
      { name: 'أسود مطرز', hex: '#111827', imageUrl: '/images/shoes/fb-womens-maryjane-black.jpg', imageIndex: 2 }
    ],
    reviews: []
  },
  {
    id: 12,
    name: 'مول ZARA كروشيه مفتوح الخلف - بني شوكولاتة فخم',
    category: 'womens-shoes',
    price: 13500,
    originalPrice: 19500,
    rating: 4.91,
    reviewsCount: 68,
    primaryMediaType: 'image',
    primaryImageIndex: 0,
    image: '/images/shoes/real-womens-zara-crochet-brown.jpg',
    images: [
      '/images/shoes/real-womens-zara-crochet-brown.jpg',
      '/images/shoes/fb-womens-mango-burgundy-bow.jpg'
    ],
    description: 'كعب مول نسائي بتصميم ZARA المشغول بالكروشيه الدقيق مع كعب مريح باللون الشوكولاتة الغني، قطعة فريدة من صفحة الحبيشي الرسمية.',
    inStock: true,
    tags: ['#ZARA', '#كعب_كروشيه', '#بني_شوكولاتة'],
    hasCustomName: false,
    availableSizes: ['36', '37', '38', '39', '40'],
    availableColors: [
      { name: 'بني شوكولاتة', hex: '#4A2C1D', imageUrl: '/images/shoes/real-womens-zara-crochet-brown.jpg', imageIndex: 0 }
    ],
    reviews: []
  },
  {
    id: 13,
    name: 'كعب Jimmy Choo ياقوتي وأسود سهرة دانتيل بمشبك كاحل ذهبي',
    category: 'womens-shoes',
    price: 18500,
    originalPrice: 27000,
    rating: 4.97,
    reviewsCount: 74,
    primaryMediaType: 'image',
    primaryImageIndex: 0,
    image: '/images/shoes/fb-womens-jimmy-ruby-gold.jpg',
    images: [
      '/images/shoes/fb-womens-jimmy-ruby-gold.jpg',
      '/images/shoes/fb-womens-jimmy-black-gold.jpg',
      '/images/shoes/fb-womens-jimmy-pink-gold.jpg'
    ],
    description: 'إصدار السهرات الملكية بألوان الياقوتي والأحمر الدموي والأسود الفاخر، بطانة ناعمة وتفاصيل دانتيل مطرز ومقدمة مذهّبة تخطف الأنظار.',
    inStock: true,
    tags: ['#سهرة', '#أحمر_ياقوتي', '#JimmyChoo'],
    hasCustomName: false,
    availableSizes: ['36', '37', '38', '39', '40'],
    availableColors: [
      { name: 'أحمر ياقوتي', hex: '#991B1B', imageUrl: '/images/shoes/fb-womens-jimmy-ruby-gold.jpg', imageIndex: 0 },
      { name: 'أسود فاخر', hex: '#111827', imageUrl: '/images/shoes/fb-womens-jimmy-black-gold.jpg', imageIndex: 1 },
      { name: 'وردي زاهي', hex: '#F472B6', imageUrl: '/images/shoes/fb-womens-jimmy-pink-gold.jpg', imageIndex: 2 }
    ],
    reviews: []
  },
  {
    id: 14,
    name: 'عروض 50% وجولة القسم النسائي بالصوت والصورة — من ريلز فيسبوك',
    category: 'womens-shoes',
    price: 11500,
    originalPrice: 23000,
    rating: 5.0,
    reviewsCount: 114,
    primaryMediaType: 'video',
    primaryImageIndex: 0,
    image: '/images/shoes/fb-womens-offer-poster.jpg',
    video: '/videos/fb-womens-offer.mp4',
    images: [
      '/images/shoes/fb-womens-offer-poster.jpg',
      '/images/shoes/fb-womens-shelves-heels.jpg'
    ],
    description: 'تخفيضات 50% وعرض الثلاثية (قطعتين والثالثة مجاناً) على أرقى تشكيلة كعوب وصنادل القسم النسائي في معرض الحبيشي — شاهد الفيديو التوضيحي الكامل من فيسبوك.',
    inStock: true,
    tags: ['#عروض_50%', '#فيديو_نسائي', '#عرض_الثلاثية'],
    hasCustomName: false,
    availableSizes: ['36', '37', '38', '39', '40', '41'],
    availableColors: [
      { name: 'تشكيلة عروض القسم النسائي', hex: '#B45309', imageUrl: '/images/shoes/fb-womens-offer-poster.jpg', imageIndex: 0 }
    ],
    reviews: []
  },

  // =========================================================================
  // 3. كوتشات رياضية وسكيتشرز الأصلي — 100% Facebook Videos & Wall Frames
  // =========================================================================
  {
    id: 15,
    name: 'كوتش SKECHERS Air-Cooled الأصلي (ضمان سنة) — رمادي وكحلي بالـفيديو',
    category: 'sneakers',
    price: 12000,
    originalPrice: 25000,
    rating: 5.0,
    reviewsCount: 215,
    primaryMediaType: 'video',
    primaryImageIndex: 0,
    image: '/images/shoes/fb-sneakers-skechers-poster.jpg',
    video: '/videos/fb-mens-skechers.mp4',
    images: [
      '/images/shoes/fb-sneakers-skechers-poster.jpg',
      '/images/shoes/fb-sneakers-skechers-navy.jpg',
      '/images/shoes/fb-sneakers-wall-prices.jpg'
    ],
    description: 'العرض الذهبي من صفحة الحبيشي على فيسبوك: سكيتشرز Air-Cooled Memory Foam وArch Fit الأصلي بضمان سنة كاملة بسعر تحطيم الأسعار 12,000 ريال يمني فقط!',
    inStock: true,
    tags: ['#SKECHERS', '#تحطيم_الأسعار', '#ضمان_سنة', '#فيديو'],
    hasCustomName: false,
    availableSizes: ['39', '40', '41', '42', '43', '44', '45'],
    availableColors: [
      { name: 'رمادي شبكي مريح', hex: '#475569', imageUrl: '/images/shoes/fb-sneakers-skechers-poster.jpg', imageIndex: 0 },
      { name: 'كحلي Arch Fit', hex: '#1E3A8A', imageUrl: '/images/shoes/fb-sneakers-skechers-navy.jpg', imageIndex: 1 }
    ],
    reviews: [
      { id: 1501, author: 'صالح الجرادي', rating: 5, date: '2026-09-01', comment: 'سكيتشرز مريح بشكل خيالي وسعر 12 ألف فرصة حقيقية مقارنة بالسوق.' }
    ]
  },
  {
    id: 16,
    name: 'تشكيلة الكوتشات الشبابية والرياضية (9,000 – 13,000 ر.ي) — ريلز المعرض',
    category: 'sneakers',
    price: 10500,
    originalPrice: 15500,
    rating: 4.92,
    reviewsCount: 98,
    primaryMediaType: 'image',
    primaryImageIndex: 0,
    image: '/images/shoes/fb-sneakers-wall-prices.jpg',
    video: '/videos/fb-mens-skechers.mp4',
    images: [
      '/images/shoes/fb-sneakers-wall-prices.jpg',
      '/images/shoes/fb-sneakers-skechers-poster.jpg',
      '/images/shoes/fb-sneakers-skechers-navy.jpg'
    ],
    description: 'مجموعة واسعة من الكوتشات الشبابية والرياضية بأوزان خفيفة ونعل مرن مضاد للصدمات، متوفرة برفوف معرض الحبيشي بألوان الأبيض والكحلي والرمادي والبيج.',
    inStock: true,
    tags: ['#كوتشات_شبابية', '#مريح', '#عرض_الثلاثية'],
    hasCustomName: false,
    availableSizes: ['38', '39', '40', '41', '42', '43', '44'],
    availableColors: [
      { name: 'أبيض وألوان متعددة', hex: '#E2E8F0', imageUrl: '/images/shoes/fb-sneakers-wall-prices.jpg', imageIndex: 0 }
    ],
    reviews: []
  },
  {
    id: 17,
    name: 'كوتشات نسائية وبناتية عصرية بنعل Chunky مريح — جولة رفوف المعرض',
    category: 'sneakers',
    price: 11000,
    originalPrice: 16000,
    rating: 4.94,
    reviewsCount: 84,
    primaryMediaType: 'image',
    primaryImageIndex: 0,
    image: '/images/shoes/fb-womens-sneakers-shelves.jpg',
    video: '/videos/fb-womens-shelves.mp4',
    images: [
      '/images/shoes/fb-womens-sneakers-shelves.jpg',
      '/images/shoes/fb-showroom-triple-offer.jpg'
    ],
    description: 'رفوف متكاملة من الكوتشات النسائية والبناتية بتصاميم كاجوال وعصرية وأرضيات مبطنة مريحة للجامعة والمشاوير، من ريلز معرض الحبيشي النسائي.',
    inStock: true,
    tags: ['#كوتشات_نسائية', '#موضة', '#فيديو'],
    hasCustomName: false,
    availableSizes: ['36', '37', '38', '39', '40', '41'],
    availableColors: [
      { name: 'أبيض وبيج مبطن', hex: '#F1F5F9', imageUrl: '/images/shoes/fb-womens-sneakers-shelves.jpg', imageIndex: 0 }
    ],
    reviews: []
  },

  // =========================================================================
  // 4. صنادل وشباشب فاخرة (R.D.T الرجالي + N.R/LV النسائي — 100% Facebook)
  // =========================================================================
  {
    id: 18,
    name: 'صندل R.D.T رجالي طبي جلد طبيعي بإصبعي مريح - جملي دافئ',
    category: 'sandals',
    price: 8500,
    originalPrice: 12500,
    rating: 4.96,
    reviewsCount: 118,
    primaryMediaType: 'image',
    primaryImageIndex: 0,
    image: '/images/shoes/real-sandal-rdt-tan-toe.jpg',
    video: '/videos/fb-triple-offer.mp4',
    images: [
      '/images/shoes/real-sandal-rdt-tan-toe.jpg',
      '/images/shoes/real-sandal-rdt-beige.jpg',
      '/images/shoes/real-sandal-rdt-buckle-brown.jpg'
    ],
    description: 'صندل R.D.T الرجالي الأصلي بتصميم طبي يحاكي تقوس القدم ومصنوع من الجلد المرن الفخم باللون الجملي الدافئ مع فرش مبطن مضاد للتعرق والانزلاق.',
    inStock: true,
    tags: ['#RDT', '#صنادل_رجالية', '#صندل_طبي', '#الأكثر_مبيعاً'],
    hasCustomName: false,
    availableSizes: ['40', '41', '42', '43', '44', '45'],
    availableColors: [
      { name: 'بني جملي', hex: '#B45309', imageUrl: '/images/shoes/real-sandal-rdt-tan-toe.jpg', imageIndex: 0 },
      { name: 'بيج رملي', hex: '#D6D3D1', imageUrl: '/images/shoes/real-sandal-rdt-beige.jpg', imageIndex: 1 },
      { name: 'بني إسبريسو', hex: '#451A03', imageUrl: '/images/shoes/real-sandal-rdt-buckle-brown.jpg', imageIndex: 2 }
    ],
    reviews: [
      { id: 1801, author: 'ناصر الإبي', rating: 5, date: '2026-08-29', comment: 'ممتاز ومريح جداً للثوب والزينة، جلد R.D.T أصلي لا يتقشر.' }
    ]
  },
  {
    id: 19,
    name: 'صندل R.D.T رجالي بسيرين طبي مخيط - جملي فاتح / أسود',
    category: 'sandals',
    price: 8500,
    originalPrice: 12000,
    rating: 4.91,
    reviewsCount: 79,
    primaryMediaType: 'image',
    primaryImageIndex: 0,
    image: '/images/shoes/real-sandal-rdt-double-tan.jpg',
    images: [
      '/images/shoes/real-sandal-rdt-double-tan.jpg',
      '/images/shoes/real-sandal-rdt-black-taupe.jpg'
    ],
    description: 'صندل R.D.T بسيرين متوازيين وخياطة دائرية متماسكة لثبات مضاعف مع وسادة قدم طبية ممتصة للصدمات ومثالية لأوقات الصيف والمشي الطويل.',
    inStock: true,
    tags: ['#RDT', '#صندل_بسيرين', '#رجالي'],
    hasCustomName: false,
    availableSizes: ['40', '41', '42', '43', '44', '45'],
    availableColors: [
      { name: 'بني جملي', hex: '#B45309', imageUrl: '/images/shoes/real-sandal-rdt-double-tan.jpg', imageIndex: 0 },
      { name: 'أسود / بيج', hex: '#1F2937', imageUrl: '/images/shoes/real-sandal-rdt-black-taupe.jpg', imageIndex: 1 }
    ],
    reviews: []
  },
  {
    id: 20,
    name: 'سليبر رجالي طبي بمشبك مزدوج مبطن - كاكي بيج / أبيض ثلجي',
    category: 'sandals',
    price: 6500,
    originalPrice: 9500,
    rating: 4.9,
    reviewsCount: 68,
    primaryMediaType: 'image',
    primaryImageIndex: 0,
    image: '/images/shoes/fb-sandal-comfort-taupe.jpg',
    images: [
      '/images/shoes/fb-sandal-comfort-taupe.jpg',
      '/images/shoes/fb-sandal-comfort-white.jpg'
    ],
    description: 'صندل وسليبر طبي مزدوج الحزام بخامة مرنة وسهلة اللبس ونعل مخيط خفيف الوزن من صفحة الحبيشي الرجالية على فيسبوك.',
    inStock: true,
    tags: ['#صندل_طبي', '#مريح', '#عرض_الثلاثية'],
    hasCustomName: false,
    availableSizes: ['40', '41', '42', '43', '44', '45'],
    availableColors: [
      { name: 'كاكي بيج دافئ', hex: '#A89F91', imageUrl: '/images/shoes/fb-sandal-comfort-taupe.jpg', imageIndex: 0 },
      { name: 'أبيض ناصع', hex: '#F8FAFC', imageUrl: '/images/shoes/fb-sandal-comfort-white.jpg', imageIndex: 1 }
    ],
    reviews: []
  },
  {
    id: 21,
    name: 'سليبر نسائي N.R / LV مبطن ميتالك لامع - أسود وعنابي فاخر',
    category: 'sandals',
    price: 9500,
    originalPrice: 13500,
    rating: 4.95,
    reviewsCount: 91,
    primaryMediaType: 'image',
    primaryImageIndex: 0,
    image: '/images/shoes/fb-womens-nr-slide-black.jpg',
    video: '/videos/fb-womens-shelves.mp4',
    images: [
      '/images/shoes/fb-womens-nr-slide-black.jpg',
      '/images/shoes/fb-womens-nr-slide-burgundy.jpg'
    ],
    description: 'شباشب وصنادل نسائية راقية بخامة مبطنة مريحة ونقشة كلاسيكية بارزة بمقدمة مربعة ومقاسات كاملة من معرض الحبيشي النسائي.',
    inStock: true,
    tags: ['#سليبر_نسائي', '#NR', '#عنابي_أسود'],
    hasCustomName: false,
    availableSizes: ['36', '37', '38', '39', '40', '41'],
    availableColors: [
      { name: 'أسود لاكر لامع', hex: '#111827', imageUrl: '/images/shoes/fb-womens-nr-slide-black.jpg', imageIndex: 0 },
      { name: 'عنابي لاكر فاخر', hex: '#7F1D1D', imageUrl: '/images/shoes/fb-womens-nr-slide-burgundy.jpg', imageIndex: 1 }
    ],
    reviews: []
  },

  // =========================================================================
  // 5. بواتي وجزمات المعرض — 100% Facebook Showroom Wall & Video Tour
  // =========================================================================
  {
    id: 22,
    name: 'بواتي تشيلسي وجزمات جدار العرض الرئيسي — معرض الحبيشي إب',
    category: 'boots',
    price: 16500,
    originalPrice: 23500,
    rating: 4.94,
    reviewsCount: 61,
    primaryMediaType: 'image',
    primaryImageIndex: 0,
    image: '/images/shoes/fb-showroom-boots-sneakers.jpg',
    video: '/videos/fb-store-display-tour.mp4',
    images: [
      '/images/shoes/fb-showroom-boots-sneakers.jpg',
      '/images/shoes/fb-mens-comeback-front.jpg'
    ],
    description: 'مجموعة البواتي الشتوية والهاف بوت الجلدية الرجالية والشبابية المعروضة على الواجهة العليا لمعرض الحبيشي لماركات الأحذية، مع إمكانية الطلب ضمن عرض الثلاثية.',
    inStock: true,
    tags: ['#بواتي', '#معرض_إب', '#فيديو', '#شتوية'],
    hasCustomName: false,
    availableSizes: ['40', '41', '42', '43', '44', '45'],
    availableColors: [
      { name: 'تشكيلة بواتي المعرض', hex: '#78350F', imageUrl: '/images/shoes/fb-showroom-boots-sneakers.jpg', imageIndex: 0 }
    ],
    reviews: []
  },
  {
    id: 23,
    name: 'جولة البواتي والأحذية الكاملة بالفيديو — ريلز صفحة الحبيشي',
    category: 'boots',
    price: 15000,
    originalPrice: 21500,
    rating: 4.92,
    reviewsCount: 53,
    primaryMediaType: 'video',
    primaryImageIndex: 0,
    image: '/images/shoes/fb-mens-comeback-front.jpg',
    video: '/videos/fb-store-display-tour.mp4',
    images: [
      '/images/shoes/fb-mens-comeback-front.jpg',
      '/images/shoes/fb-showroom-boots-sneakers.jpg'
    ],
    description: 'جولة مباشرة داخل أقسام المعرض لاستعراض الموديلات الجديدة في قسم البواتي والأحذية الرسمية والكوتشات مع الأسعار والتوصيل السريع.',
    inStock: true,
    tags: ['#جولة_المعرض', '#فيديو', '#بواتي'],
    hasCustomName: false,
    availableSizes: ['40', '41', '42', '43', '44'],
    availableColors: [
      { name: 'تشكيلة المعرض الكاملة', hex: '#451A03', imageUrl: '/images/shoes/fb-mens-comeback-front.jpg', imageIndex: 0 }
    ],
    reviews: []
  },

  // =========================================================================
  // 6. أحذية أطفال (ولادي وبناتي) وعرض الثلاثية — 100% Facebook Triple Offer Reels
  // =========================================================================
  {
    id: 24,
    name: 'عرض الثلاثية (ولادي وبناتي) — اشتري قطعتين والثالثة مجاناً بالفيديو',
    category: 'kids-shoes',
    price: 9000,
    originalPrice: 13500,
    rating: 4.98,
    reviewsCount: 109,
    primaryMediaType: 'video',
    primaryImageIndex: 0,
    image: '/images/shoes/fb-showroom-triple-offer.jpg',
    video: '/videos/fb-triple-offer.mp4',
    images: [
      '/images/shoes/fb-showroom-triple-offer.jpg',
      '/images/shoes/fb-sneakers-wall-prices.jpg',
      '/images/shoes/fb-womens-sneakers-shelves.jpg'
    ],
    description: 'أحذية وكوتشات القسم الولادي والبناتي والشبابي في عرض الثلاثية الأقوى من معرض الحبيشي على فيسبوك: اختر قطعتين واحصل على الثالثة مجاناً من اختيارك!',
    inStock: true,
    tags: ['#ولادي_بناتي', '#عرض_الثلاثية', '#فيديو', '#أطفال'],
    hasCustomName: true,
    availableSizes: ['26', '28', '30', '32', '34', '36', '38'],
    availableColors: [
      { name: 'ولادي × أبيض وكحلي', hex: '#1D4ED8', imageUrl: '/images/shoes/fb-showroom-triple-offer.jpg', imageIndex: 0 },
      { name: 'بناتي × ألوان زاهية', hex: '#F472B6', imageUrl: '/images/shoes/fb-womens-sneakers-shelves.jpg', imageIndex: 2 }
    ],
    reviews: [
      { id: 2401, author: 'أبو حمزة اليافعي', rating: 5, date: '2026-09-01', comment: 'أخذت لأولادي ضمن عرض الثلاثية وكانت الجودة ممتازة والخدمة سريعة.' }
    ]
  },
  {
    id: 25,
    name: 'كوتشات ولادي وبناتي مبطنة بالأسعار المخفضة (7,500–9,500 ر.ي)',
    category: 'kids-shoes',
    price: 8500,
    originalPrice: 12000,
    rating: 4.9,
    reviewsCount: 64,
    primaryMediaType: 'image',
    primaryImageIndex: 0,
    image: '/images/shoes/fb-sneakers-wall-prices.jpg',
    video: '/videos/fb-triple-offer.mp4',
    images: [
      '/images/shoes/fb-sneakers-wall-prices.jpg',
      '/images/shoes/fb-womens-sneakers-shelves.jpg'
    ],
    description: 'تشكيلة عملية مريحة للأولاد والبنات بأرضية مرنة وخياطة متينة للمدارس والأعياد والطلعات اليومية.',
    inStock: true,
    tags: ['#أطفال', '#مدارس', '#ولادي', '#بناتي'],
    hasCustomName: false,
    availableSizes: ['28', '30', '32', '34', '36'],
    availableColors: [
      { name: 'تشكيلة الولادي والبناتي', hex: '#0284C7', imageUrl: '/images/shoes/fb-sneakers-wall-prices.jpg', imageIndex: 0 }
    ],
    reviews: []
  },

  // =========================================================================
  // 7. طقومات وهدايا ونقش خاص — 100% Facebook Handbag + Heel Sets
  // =========================================================================
  {
    id: 26,
    name: 'طقم MANGO + Chrisbella الملكي (كعب دانتيل + شنطة منقوشة) - أسود',
    category: 'luxury-gift',
    price: 24500,
    originalPrice: 36000,
    rating: 5.0,
    reviewsCount: 141,
    primaryMediaType: 'video',
    primaryImageIndex: 0,
    image: '/images/shoes/fb-womens-black-set.jpg',
    video: '/videos/fb-womens-black-set.mp4',
    images: [
      '/images/shoes/fb-womens-black-set.jpg',
      '/images/shoes/fb-womens-champagne-set.jpg',
      '/images/shoes/fb-womens-shelves-heels.jpg'
    ],
    description: 'طقم متكامل يجمع كعب MANGO الدانتيل الأسود مع شنطة Chrisbella المنقوشة الفاخرة، جاهز كهدية ملكية مع تغليف فاخر ونقش مجاني من صفحة الحبيشي على فيسبوك.',
    inStock: true,
    tags: ['#Chrisbella', '#MANGO', '#طقم_هدية', '#فيديو', '#الأكثر_مبيعاً'],
    hasCustomName: true,
    availableSizes: ['36', '37', '38', '39', '40'],
    availableColors: [
      { name: 'أسود ملكي × ذهبي', hex: '#111827', imageUrl: '/images/shoes/fb-womens-black-set.jpg', imageIndex: 0 },
      { name: 'شمبانيا لؤلؤي', hex: '#F3E8D2', imageUrl: '/images/shoes/fb-womens-champagne-set.jpg', imageIndex: 1 }
    ],
    reviews: [
      { id: 2601, author: 'سمر الدبعي', rating: 5, date: '2026-09-02', comment: 'الطقم وصل بتغليف مبهر والشنطة والكعب نفس فيديو صفحة فيسبوك تماماً.' }
    ]
  },
  {
    id: 27,
    name: 'طقم Jimmy Choo + Chrisbella اللؤلؤي (كعب سهرة + حقيبة فاخرة)',
    category: 'luxury-gift',
    price: 25000,
    originalPrice: 37000,
    rating: 5.0,
    reviewsCount: 119,
    primaryMediaType: 'image',
    primaryImageIndex: 0,
    image: '/images/shoes/fb-womens-champagne-set.jpg',
    video: '/videos/fb-womens-showroom.mp4',
    images: [
      '/images/shoes/fb-womens-champagne-set.jpg',
      '/images/shoes/fb-womens-black-set.jpg',
      '/images/shoes/real-womens-jimmy-ivory-gold.jpg'
    ],
    description: 'أرقى أطقم العرائس والمناسبات الكبرى: حذاء Jimmy Choo مطرز باللؤلؤ وطوق ذهبي مع حقيبة Chrisbella بيج كريمي متناغمة بالكامل.',
    inStock: true,
    tags: ['#طقم_عرائس', '#Chrisbella', '#JimmyChoo', '#هدية_فاخرة'],
    hasCustomName: true,
    availableSizes: ['36', '37', '38', '39', '40'],
    availableColors: [
      { name: 'عاجي لؤلؤي × ذهبي', hex: '#E7E5E4', imageUrl: '/images/shoes/fb-womens-champagne-set.jpg', imageIndex: 0 },
      { name: 'أسود ملكي', hex: '#111827', imageUrl: '/images/shoes/fb-womens-black-set.jpg', imageIndex: 1 }
    ],
    reviews: []
  },
  {
    id: 28,
    name: 'أرفف الكعوب وحقائب Chrisbella والماركات النسائية — ريلز المعرض',
    category: 'luxury-gift',
    price: 19500,
    originalPrice: 28000,
    rating: 4.96,
    reviewsCount: 77,
    primaryMediaType: 'image',
    primaryImageIndex: 0,
    image: '/images/shoes/fb-womens-shelves-heels.jpg',
    video: '/videos/fb-womens-shelves.mp4',
    images: [
      '/images/shoes/fb-womens-shelves-heels.jpg',
      '/images/shoes/fb-womens-offer-poster.jpg'
    ],
    description: 'تشكيلة كاملة من الحقائب النسائية الفاخرة وكعوب السهرة المعروضة في فرع الحبيشي النسائي مع خيار اختيار لونك المفضل وتغليف الهدية مجاناً.',
    inStock: true,
    tags: ['#حقائب_نسائية', '#طاقم', '#معرض_الحبيشي'],
    hasCustomName: true,
    availableSizes: ['36', '37', '38', '39', '40'],
    availableColors: [
      { name: 'تشكيلة المعرض النسائية', hex: '#92400E', imageUrl: '/images/shoes/fb-womens-shelves-heels.jpg', imageIndex: 0 }
    ],
    reviews: []
  }
];
