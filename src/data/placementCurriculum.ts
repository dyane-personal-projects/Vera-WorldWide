export interface QuizQuestion {
  prompt: string;
  context: string;
  spokenAudio?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export type FluencyLevelKey = 'beginner' | 'intermediate' | 'advanced' | 'fluent' | 'native';

interface RawQuestion {
  prompt: string;
  context: string;
  spokenAudio?: string;
  options: string[];
  correctOptionText: string;
  explanation: string;
}

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function prepareRandomizedQuestions(rawList: RawQuestion[]): QuizQuestion[] {
  const shuffledQuestions = shuffleArray(rawList);
  return shuffledQuestions.map((q) => {
    const shuffledOptions = shuffleArray(q.options);
    const correctIdx = shuffledOptions.indexOf(q.correctOptionText);
    return {
      prompt: q.prompt,
      context: q.context,
      spokenAudio: q.spokenAudio,
      options: shuffledOptions,
      correctIndex: correctIdx >= 0 ? correctIdx : 0,
      explanation: q.explanation
    };
  });
}

export function getDialectPlacementQuestions(level: FluencyLevelKey, dialectId: string): QuizQuestion[] {
  const isDarija = dialectId === 'ar-MA';
  const isEgyptian = dialectId.startsWith('ar') && !isDarija;
  const isFr = dialectId.startsWith('fr');
  const isJa = dialectId.startsWith('ja');
  const isPt = dialectId.startsWith('pt');

  // ============================================================================
  // MOROCCAN DARIJA (ar-MA) - MULTI-TIER BANK
  // ============================================================================
  if (isDarija) {
    const banks: Record<FluencyLevelKey, RawQuestion[]> = {
      beginner: [
        {
          prompt: 'How do locals in Casablanca greet each other and ask how everything is going?',
          context: 'Casablanca Street Greeting',
          spokenAudio: 'سلام! لباس عليك؟ كلشي بخير؟',
          options: ['سلام! لباس عليك؟ كلشي بخير؟', 'أريد شراء تذكرة القطار من فضلك', 'كم الساعة الآن يا سيد؟', 'مرحباً أيها السائح الكريم'],
          correctOptionText: 'سلام! لباس عليك؟ كلشي بخير؟',
          explanation: '"Labas 3lik? Kolchi bikhir?" is the foundational Moroccan Darija greeting.'
        },
        {
          prompt: 'How do you politely ask for the check in a Moroccan café?',
          context: 'Café Etiquette',
          spokenAudio: 'الحساب عافاك أ خويا',
          options: ['أعطيني جواز السفر فوراً', 'الحساب عافاك أ خويا', 'الجو جميل جداً اليوم', 'أين توجد المحطة الطرقية؟'],
          correctOptionText: 'الحساب عافاك أ خويا',
          explanation: '"El-7esab 3afak a khoya" (The bill please, my brother) is polite local etiquette.'
        },
        {
          prompt: 'How do you ask someone for directions to the old medina?',
          context: 'Street Navigation',
          spokenAudio: 'فين جات المدينة القديمة عافاك؟',
          options: ['فين جات المدينة القديمة عافاك؟', 'أنا لا أعرف أي كلمة بالدارجة', 'سأبقى في الفندق طوال اليوم', 'العروسة لابسة قفطان زوين'],
          correctOptionText: 'فين جات المدينة القديمة عافاك؟',
          explanation: '"Feyn jat..." is how locals ask where a landmark is located.'
        },
        {
          prompt: 'How do you gracefully decline a persistent vendor in the souk?',
          context: 'Market Etiquette',
          spokenAudio: 'الله يسهل عليك، شكراً',
          options: ['ابتعد عني وإلا ناديت الشرطة', 'الله يسهل عليك، شكراً', 'هذه السلعة مزورة تماماً', 'سأشتري المحل كله غدا'],
          correctOptionText: 'الله يسهل عليك، شكراً',
          explanation: '"Allah yesahel 3lik" is the graceful Moroccan way to decline an offer.'
        }
      ],
      intermediate: [
        {
          prompt: 'What are you ordering at a café if you ask for "واحد قهوة نص نص"?',
          context: 'Café Culture',
          spokenAudio: 'واحد قهوة نص نص عافاك',
          options: ['Half-espresso, half-steamed milk coffee (Nous-Nous).', 'Half a glass of cold tap water.', 'Two pots of green mint tea without sugar.', 'A plate of grilled sardines.'],
          correctOptionText: 'Half-espresso, half-steamed milk coffee (Nous-Nous).',
          explanation: '"Qahwa nous-nous" is Morocco’s signature terrace café coffee.'
        },
        {
          prompt: 'A Petit Taxi driver asks: "عندك الصرف ولا ميكانيزم؟" What is "الصرف"?',
          context: 'Transit & Cash',
          spokenAudio: 'عندك الصرف أ خويا؟',
          options: ['Small change / coins', 'Driver license', 'Luggage in trunk', 'Fuel tank'],
          correctOptionText: 'Small change / coins',
          explanation: '"S-sarf" means small change, essential for Petit Taxis.'
        },
        {
          prompt: 'What does the ubiquitous Moroccan word "صافي" (Safi) mean?',
          context: 'Everyday Reflex',
          spokenAudio: 'صافي، اتفقنا!',
          options: ['Okay / that\'s it / enough / agreed!', 'Very dirty or polluted.', 'Extremely expensive.', 'Where is the exit?'],
          correctOptionText: 'Okay / that\'s it / enough / agreed!',
          explanation: '"Safi" is used constantly for "okay", "done", or "that\'s enough".'
        }
      ],
      advanced: [
        {
          prompt: 'A friend tells you: "ما تبقاش تفلا عليا أ صاحبي!" What is the tone?',
          context: 'Street Banter',
          spokenAudio: 'ما تبقاش تفلا عليا أ صاحبي!',
          options: ['Playful teasing: "Stop messing with me / pulling my leg!"', 'Filing a formal lawsuit', 'Reading a book aloud', 'Medical advice'],
          correctOptionText: 'Playful teasing: "Stop messing with me / pulling my leg!"',
          explanation: '"Tfalla 3liya" means to joke around or pull someone\'s leg.'
        },
        {
          prompt: 'When a Moroccan says "الله يرحم الوالدين", how is it used?',
          context: 'Cultural Gratitude',
          spokenAudio: 'الله يرحم الوالدين، شكراً بزاف!',
          options: ['As the warmest way to say "Thank you so much" or request a kind favor.', 'Only at funerals.', 'To complain about traffic.', 'To ask for vegetable prices.'],
          correctOptionText: 'As the warmest way to say "Thank you so much" or request a kind favor.',
          explanation: 'Literally "May God have mercy on your parents", it is Morocco\'s premier blessing of gratitude.'
        }
      ],
      fluent: [
        {
          prompt: 'What does "طيرتيها وهي طايرة" mean in Casablanca speech?',
          context: 'Sharp Wit Idiom',
          spokenAudio: 'تبارك الله عليك، طيرتيها وهي طايرة!',
          options: ['You caught on immediately / understood the subtext in a flash!', 'You caught a bird in the park.', 'Your flight was canceled.', 'You dropped your teacup.'],
          correctOptionText: 'You caught on immediately / understood the subtext in a flash!',
          explanation: 'Signifies lightning-fast comprehension of a joke or hidden meaning.'
        }
      ],
      native: [
        {
          prompt: 'What is the subtext of the proverb: "اللي عضاتو الحية كيخاف من الحبل"?',
          context: 'Master Proverb',
          spokenAudio: 'اللي عضاتو الحية كيخاف من الحبل',
          options: ['Once bitten, twice shy (Whoever was bitten by a snake fears a rope).', 'Snakes are in the desert.', 'Always carry rope.', 'Never buy rope.'],
          correctOptionText: 'Once bitten, twice shy (Whoever was bitten by a snake fears a rope).',
          explanation: 'Classic Moroccan proverb expressing cautiousness after a bad experience.'
        }
      ]
    };
    return prepareRandomizedQuestions(banks[level] || banks.beginner);
  }

  // ============================================================================
  // EGYPTIAN MASRI (ar-EG) - MULTI-TIER BANK
  // ============================================================================
  if (isEgyptian) {
    const banks: Record<FluencyLevelKey, RawQuestion[]> = {
      beginner: [
        {
          prompt: 'How do Cairo locals warmly greet a friend and ask how everything is going?',
          context: 'Everyday Cairene Greeting',
          spokenAudio: 'إزيك يا باشا؟ عامل إيه؟',
          options: ['إزيك يا باشا؟ عامل إيه؟', 'مرحباً أيها المواطن المحترم', 'أنا أريد الذهاب إلى المتحف', 'كم سعر هذا الخبز الطازج؟'],
          correctOptionText: 'إزيك يا باشا؟ عامل إيه؟',
          explanation: '"Ezzayak ya basha" and "3amel eh" are cornerstone warm greetings of Cairo street life.'
        },
        {
          prompt: 'How do you politely ask for the check at an Egyptian café?',
          context: 'Settling Bill',
          spokenAudio: 'الحساب لو سمحت يا باشا',
          options: ['أعطني ضرائب الحكومة فوراً', 'الحساب لو سمحت يا باشا', 'أنا أمتلك أموالاً كثيرة', 'هل هذه الوجبة مجانية؟'],
          correctOptionText: 'الحساب لو سمحت يا باشا',
          explanation: '"El-hesab law samaht" combined with street titles is standard Cairene manners.'
        }
      ],
      intermediate: [
        {
          prompt: 'When an Egyptian says: "دقائق وكون عندك في السكة", what do they mean?',
          context: 'Cultural Timing',
          spokenAudio: 'دقائق وكون عندك في السكة',
          options: ['Sometime shortly (could be 10-15 minutes in Cairo traffic).', 'Strictly within 60 seconds.', 'They left the country.', 'Meeting cancelled.'],
          correctOptionText: 'Sometime shortly (could be 10-15 minutes in Cairo traffic).',
          explanation: 'In Cairo street cadence, "في السكة" (on the way) expresses warm reassurance.'
        }
      ],
      advanced: [
        {
          prompt: 'A close friend tells you: "ما تستهبلش يا صاحبي!" What is the tone?',
          context: 'Playful Banter',
          spokenAudio: 'ما تستهبلش يا صاحبي!',
          options: ['Affectionate teasing: "Don\'t play dumb bro, you know exactly what I mean!"', 'Filing a formal police complaint', 'Medical hearing test', 'Grammar lesson'],
          correctOptionText: 'Affectionate teasing: "Don\'t play dumb bro, you know exactly what I mean!"',
          explanation: '"Ma testahbelsh" is ubiquitous friendly Cairene teasing.'
        }
      ],
      fluent: [
        {
          prompt: 'What does "لقطتها وهي طايرة" mean in fast Cairo banter?',
          context: 'Sharp Wit',
          spokenAudio: 'عجبني إنك لقطتها وهي طايرة!',
          options: ['I caught on immediately / the penny dropped in a flash!', 'Caught a bird.', 'A fly on coffee.', 'Plane took off.'],
          correctOptionText: 'I caught on immediately / the penny dropped in a flash!',
          explanation: 'Signifies lightning-fast social comprehension.'
        }
      ],
      native: [
        {
          prompt: 'What does the metaphor "بينفخ في قربة مقطوعة" convey?',
          context: 'Classic Metaphor',
          spokenAudio: 'ده بينفخ في قربة مقطوعة!',
          options: ['He is wasting his breath on a futile effort / talking to a brick wall.', 'Playing bagpipes.', 'Tore water container.', 'Inflating balloons.'],
          correctOptionText: 'He is wasting his breath on a futile effort / talking to a brick wall.',
          explanation: 'Blowing into a punctured water-skin is an Egyptian metaphor for futile effort.'
        }
      ]
    };
    return prepareRandomizedQuestions(banks[level] || banks.beginner);
  }

  // ============================================================================
  // DEFAULT SPANISH / FRENCH / JAPANESE / PORTUGUESE BANKS
  // ============================================================================
  const defaultBank: RawQuestion[] = [
    {
      prompt: isFr
        ? 'How do Parisian friends informally greet each other and ask how things are going?'
        : isJa
        ? 'How do Tokyo locals naturally greet a friend and ask how things are going?'
        : isPt
        ? 'How do Rio locals warmly greet someone on the street or beach?'
        : 'How do locals informally say hello and ask how you are doing?',
      context: 'Informal Street Greeting',
      spokenAudio: isFr ? 'Salut ! Ça va ? Ça roule ?' : isJa ? '元気？最近どう？' : isPt ? 'E aí, beleza?' : '¡Qué onda, compa! ¿Todo bien?',
      options: [
        isFr ? 'Salut ! Ça va ? Ça roule ?' : isJa ? '元気？最近どう？' : isPt ? 'E aí, beleza?' : '¡Qué onda, compa! ¿Todo bien?',
        'Estimado ciudadano, reporte su condición formal.',
        'Yo quiero hablar la lengua del país estrictamente.',
        '¿Cuál es la regla gramatical número cinco?'
      ],
      correctOptionText: isFr ? 'Salut ! Ça va ? Ça roule ?' : isJa ? '元気？最近どう？' : isPt ? 'E aí, beleza?' : '¡Qué onda, compa! ¿Todo bien?',
      explanation: 'Everyday greetings use warm conversational slang and natural cadence.'
    },
    {
      prompt: isFr
        ? 'How do you politely ask for the bill at a Parisian bistro?'
        : isJa
        ? 'How do you politely ask for the check at a casual restaurant?'
        : isPt
        ? 'How do you ask for the check politely at a boteco?'
        : 'How do you politely ask for the check at a casual cafe?',
      context: 'Food & Ordering',
      spokenAudio: isFr ? "L'addition s'il vous plaît !" : isJa ? 'お会計お願いします' : isPt ? 'A conta, por favor chefe!' : 'Disculpe, ¿me trae la cuenta, por favor?',
      options: [
        isFr ? "L'addition s'il vous plaît !" : isJa ? 'お会計お願いします' : isPt ? 'A conta, por favor chefe!' : 'Disculpe, ¿me trae la cuenta, por favor?',
        '¡Deme la factura del gobierno federal ahora!',
        'Yo poseo suficiente dinero en papel para su comida.',
        '¿Cuánto dinero tengo que perder hoy aquí?'
      ],
      correctOptionText: isFr ? "L'addition s'il vous plaît !" : isJa ? 'お会計お願いします' : isPt ? 'A conta, por favor chefe!' : 'Disculpe, ¿me trae la cuenta, por favor?',
      explanation: 'Polite, natural phrasing is universally understood across local eateries.'
    }
  ];

  return prepareRandomizedQuestions(defaultBank);
}
