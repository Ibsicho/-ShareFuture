import React, { useState, useEffect } from 'react';
import { 
  Languages, 
  Sparkles, 
  Volume2, 
  VolumeX, 
  Globe2, 
  HelpCircle, 
  Check, 
  Radio, 
  Layers, 
  X,
  Mic,
  MessageSquare
} from 'lucide-react';

export interface HubLanguage {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
  hub: string;
  speechVoiceCode: string;
}

export const HUB_LANGUAGES: HubLanguage[] = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🌐', hub: 'Global Lingua Franca', speechVoiceCode: 'en-US' },
  { code: 'om', name: 'Afaan Oromoo', nativeName: 'Afaan Oromoo', flag: '🇪🇹', hub: 'Addis Ababa Gadaa Council', speechVoiceCode: 'om-ET' },
  { code: 'am', name: 'Amharic', nativeName: 'አማርኛ', flag: '🇪🇹', hub: 'Addis Ababa Pan-African Cradle', speechVoiceCode: 'am-ET' },
  { code: 'so', name: 'Somali', nativeName: 'Af-Soomaali', flag: '🇸🇴', hub: 'Horn of Africa Peace Council', speechVoiceCode: 'so-SO' },
  { code: 'sw', name: 'Swahili', nativeName: 'Kiswahili', flag: '🇰🇪', hub: 'Nairobi Peace Builders', speechVoiceCode: 'sw' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', flag: '🇪🇬', hub: 'Cairo & Addis Nile Basin Dialogue', speechVoiceCode: 'ar-SA' },
  { code: 'zh', name: 'Chinese (Mainland)', nativeName: '中文 (简体)', flag: '🇨🇳', hub: 'Mainland China & Crossroads', speechVoiceCode: 'zh-CN' },
  { code: 'ru', name: 'Russian', nativeName: 'Русский', flag: '🇷🇺', hub: 'Eurasian De-escalation & UN Peace', speechVoiceCode: 'ru-RU' },
  { code: 'fr', name: 'French', nativeName: 'Français', flag: '🇨🇭', hub: 'Geneva Diplomatic Bridge', speechVoiceCode: 'fr-FR' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', flag: '🇨🇴', hub: 'Bogotá Cordillera Council', speechVoiceCode: 'es-ES' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português', flag: '🇧🇷', hub: 'São Paulo Eco-Solidarity', speechVoiceCode: 'pt-BR' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語', flag: '🇯🇵', hub: 'Tokyo-Seoul Youth Bridge', speechVoiceCode: 'ja-JP' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳', hub: 'Mumbai Interfaith Harmony', speechVoiceCode: 'hi-IN' },
  { code: 'de', name: 'German', nativeName: 'Deutsch', flag: '🇩🇪', hub: 'Berlin Pan-European Healing', speechVoiceCode: 'de-DE' },
  { code: 'la', name: 'Latin', nativeName: 'Lingua Latina', flag: '🏛️', hub: 'Classical Pax & Universal Concord', speechVoiceCode: 'la' }
];

// Rich multilingual translation dictionary for key terminology across the hub languages
export const TRANSLATION_MAP: Record<string, Record<string, string>> = {
  om: {
    'in-person': 'Qaamaan Walarguun',
    'online': 'Toora Interneetii',
    'hybrid': 'Walmakaa (Qaamaafi Toora)',
    'Registered Community Circles': 'Koree Qunnamtii fi Marii Hawaasaa',
    'Click any circle to access member chat, discussion archive, or calendar sync': 'Marii miseensotaa, kuusaa marii fi qophii kalendaraa argachuuf tuqi',
    'Sort circles:': 'Koree tartiibessi:',
    'Default Order': 'Tartiiba Idilee',
    'Member Count (High-to-Low)': 'Baay’ina Miseensaa (Guddaarraa gara Xiqqaa)',
    'Proximity to Current Location': 'Dhiheenya Bakka Ammaarraa',
    'The Rule of Six: Intimate, Safe, Accountable': 'Heera Ja’aa: Dhihoo, Nageenya fi Ittigaafatamummaa (Safuu)',
    'Check-in': 'Galmee Argamaa (QR)',
    'Scan Member QR Code (Check-in)': 'Koodii QR Skani godhi (Argama)',
    'Quick Notes': 'Yaadannoo Dhuunfaa',
    'Get Reminders': 'Yaadachiisa Fudhadhu',
    'Reminders On': 'Yaadachiisaan Banameera',
    'Host': 'Keessummeessaa',
    'Joined': 'Miseensa Taateetta',
    'Join Circle': 'Koreetti Dabalami',
    'Details': 'Bal’ina',
    'Upcoming Agenda & Points': 'Ajandaa fi Qabxii Marii Ittiaanu',
    'Upload Transcript': 'Barreeffama Marii Olkaa’i (AI)',
    'Coffee': 'Buna 1-fi-1',
    'Library': 'Kuusaa Yaadaa',
    'Metrics': 'Safartuuwwan',
    'Chat': 'Marii (Waliin-haasaa)',
    'Logs': 'Galmee Seenaa',
    'Focus': 'Xiyyeeffannoo',
    'Indigenous Gadaa Democracy, Safuu Moral Ethics & Araara Mediation': 'Dimokraasii Gadaa Ganamaa, Safuu fi Araara Jaarsummaa',
    'Historical Healing & Resource Cooperation': 'Fayina Seenaa fi Waliin-jireenya Qabeenyaa',
    'Great Power Dialogue & Ceasefire Protocols': 'Marii Humnoota Gurguddoo fi Dhaabbachuu Loltuu',
    'US–China Positive Competition & Tech Governance': 'Dorgommii Qajeelaa fi Bulchiinsa Teeknoolojii',
    'Amazon Commons Protection & Fair Trade Reset': 'Eegumsa Qabeenya Uumamaa fi Daldala Haqa-qabeessa'
  },
  am: {
    'in-person': 'በአካል',
    'online': 'በበይነመረብ (ኦንላይን)',
    'hybrid': 'ድብልቅ (በአካልና ኦንላይን)',
    'Registered Community Circles': 'የተመዘገቡ የማህበረሰብ ውይይት ክበቦች',
    'Click any circle to access member chat, discussion archive, or calendar sync': 'የአባላት ውይይት፣ መዝገብ ወይም የቀን መቁጠሪያ ለማግኘት ክበቡን ጠቅ ያድርጉ',
    'Sort circles:': 'ክበቦችን ደርድር:',
    'Default Order': 'ነባር ቅደም ተከተል',
    'Member Count (High-to-Low)': 'የአባላት ብዛት (ከፍተኛ ወደ ዝቅተኛ)',
    'Proximity to Current Location': 'ከአሁን ቦታ ያለ ቅርበት',
    'The Rule of Six: Intimate, Safe, Accountable': 'የስድስቱ ሕግ: ቅርበት፣ ደህንነት እና ተጠያቂነት (ሳፉ)',
    'Check-in': 'የመገኘት ማረጋገጫ (QR)',
    'Scan Member QR Code (Check-in)': 'የQR ኮድ ስካን አድርግ',
    'Quick Notes': 'የግል ማስታወሻ',
    'Get Reminders': 'ማስታወሻዎችን አብራ',
    'Reminders On': 'ማስታወሻ በርቷል',
    'Host': 'አስተናጋጅ',
    'Joined': 'ተቀላቅለዋል',
    'Join Circle': 'ክበቡን ተቀላቀል',
    'Details': 'ዝርዝሮች',
    'Upcoming Agenda & Points': 'ቀጣይ አጀንዳ እና ውይይቶች',
    'Upload Transcript': 'የውይይት ጽሑፍ ጫን (AI ማጠቃለያ)',
    'Coffee': 'የ1-ለ-1 ቡና',
    'Library': 'ቤተ-መጽሐፍት',
    'Metrics': 'መለኪያዎች',
    'Chat': 'ውይይት',
    'Logs': 'መዛግብት',
    'Focus': 'ትኩረት',
    'Indigenous Gadaa Democracy, Safuu Moral Ethics & Araara Mediation': 'የገዳ ሥርዓት ዴሞክራሲ፣ የሳፉ የሥነ-ምግባር እሴት እና የእርቅ ሽምግልና',
    'Historical Healing & Resource Cooperation': 'የታሪክ ቁስል ፈውስ እና የሀብት ትብብር',
    'Great Power Dialogue & Ceasefire Protocols': 'የታላላቅ ኃይላት ውይይት እና የተኩስ አቁም ስምምነቶች',
    'US–China Positive Competition & Tech Governance': 'የአዎንታዊ ፉክክር እና የቴክኖሎጂ አስተዳደር',
    'Amazon Commons Protection & Fair Trade Reset': 'የአማዞን ተፋሰስ ጥበቃ እና ፍትሐዊ ንግድ'
  },
  so: {
    'in-person': 'Qof ahaan',
    'online': 'Khadka tooska ah',
    'hybrid': 'Isku-dhafan',
    'Registered Community Circles': 'Gollayaasha Wada-tashiga Bulshada ee Diiwaangashan',
    'Click any circle to access member chat, discussion archive, or calendar sync': 'Guji goob kasta si aad u hesho sheekada xubnaha ama diiwaanka',
    'Sort circles:': 'Kala saar wareegyada:',
    'Default Order': 'Isku-xigxiga caadiga ah',
    'Member Count (High-to-Low)': 'Tirada Xubnaha (Sare ilaa Hoose)',
    'Proximity to Current Location': 'Ku dhowaanshaha goobtaada',
    'The Rule of Six: Intimate, Safe, Accountable': 'Xeerka Lixda: Is-aamin, Nabadgelyo iyo Masuuliyad',
    'Check-in': 'Xaadirin (QR)',
    'Scan Member QR Code (Check-in)': 'Iskaan garee QR code',
    'Quick Notes': 'Qoraallada Gaarka ah',
    'Get Reminders': 'Hel Xusuusin',
    'Reminders On': 'Xusuusinta waa Shidan tahay',
    'Host': 'Martigeliyaha',
    'Joined': 'Wad ku biirtay',
    'Join Circle': 'Ku biir Golaha',
    'Details': 'Faahfaahin',
    'Upcoming Agenda & Points': 'Ajandaha Soo Socda',
    'Upload Transcript': 'Soo Geli Qoraalka Kulanka (AI)',
    'Coffee': 'Bun 1-iyo-1 ah',
    'Library': 'Maktabad',
    'Metrics': 'Halbeegyo',
    'Chat': 'Sheeko',
    'Logs': 'Diiwaanka',
    'Focus': 'Dulucda',
    'Indigenous Gadaa Democracy, Safuu Moral Ethics & Araara Mediation': 'Dimuqraadiyadda Gadaa, Anshaxa Safuu iyo Heshiisiinta Araara'
  },
  sw: {
    'in-person': 'Mkutano wa Ana kwa Ana',
    'online': 'Mtandaoni Duniani',
    'hybrid': 'Mchanganyiko wa Eneo',
    'Registered Community Circles': 'Miduara ya Mazungumzo ya Jamii Iliyosajiliwa',
    'Click any circle to access member chat, discussion archive, or calendar sync': 'Bonyeza duara lolote kupata mazungumzo ya wanachama, kumbukumbu, au kalenda',
    'Sort circles:': 'Panga miduara:',
    'Default Order': 'Mpangilio wa Kawaida',
    'Member Count (High-to-Low)': 'Idadi ya Wanachama (Juu hadi Chini)',
    'Proximity to Current Location': 'Ukaribu na Eneo Lako',
    'The Rule of Six: Intimate, Safe, Accountable': 'Kanuni ya Watu Sita: Ukaribu, Usalama na Uwajibikaji',
    'Check-in': 'Thibitisha Mahudhurio',
    'Scan Member QR Code (Check-in)': 'Changanua Msimbo wa QR (Mahudhurio)',
    'Quick Notes': 'Vidokezo Binafsi',
    'Get Reminders': 'Pata Vikumbusho',
    'Reminders On': 'Vikumbusho Wamewashwa',
    'Host': 'Mwenyeji',
    'Joined': 'Umejiunga',
    'Join Circle': 'Jiunge na Duara',
    'Details': 'Maelezo Zaidi',
    'Upcoming Agenda & Points': 'Ajenda ya Mkutano Ujao',
    'Upload Transcript': 'Pakia Nakala ya Mkutano (AI)',
    'Coffee': 'Kahawa ya 1-kwa-1',
    'Library': 'Maktaba',
    'Metrics': 'Vipimo',
    'Chat': 'Soga',
    'Logs': 'Kumbukumbu',
    'Focus': 'Mwelekeo',
    'Indigenous Gadaa Democracy, Safuu Moral Ethics & Araara Mediation': 'Demokrasia ya Asili ya Gadaa, Maadili ya Safuu na Upatanisho wa Araara',
    'Historical Healing & Resource Cooperation': 'Uponyaji wa Kihistoria na Ushirikiano wa Maliasili',
    'Great Power Dialogue & Ceasefire Protocols': 'Mazungumzo ya Mataifa Makuu na Itifaki za Kusitisha Mapigano',
    'US–China Positive Competition & Tech Governance': 'Ushindani Chanya na Utawala wa Kiteknolojia',
    'Amazon Commons Protection & Fair Trade Reset': 'Ulinzi wa Misitu ya Amazon na Biashara ya Haki'
  },
  ru: {
    'in-person': 'Очно',
    'online': 'Онлайн',
    'hybrid': 'Гибридный формат',
    'Registered Community Circles': 'Зарегистрированные диалоговые круги сообществ',
    'Click any circle to access member chat, discussion archive, or calendar sync': 'Нажмите на круг для доступа к чату участников, архиву или календарю',
    'Sort circles:': 'Сортировка кругов:',
    'Default Order': 'По умолчанию',
    'Member Count (High-to-Low)': 'По числу участников (убывание)',
    'Proximity to Current Location': 'Близость к текущему местоположению',
    'The Rule of Six: Intimate, Safe, Accountable': 'Правило шестерых: доверие, безопасность, ответственность',
    'Check-in': 'Отметка явки (QR)',
    'Scan Member QR Code (Check-in)': 'Сканировать QR-код (явка)',
    'Quick Notes': 'Личные заметки',
    'Get Reminders': 'Напоминания',
    'Reminders On': 'Напоминания включены',
    'Host': 'Ведущий',
    'Joined': 'Участник',
    'Join Circle': 'Вступить в круг',
    'Details': 'Подробнее',
    'Upcoming Agenda & Points': 'Повестка и ключевые темы',
    'Upload Transcript': 'Загрузить стенограмму (ИИ)',
    'Coffee': 'Кофе тет-а-тет',
    'Library': 'Библиотека',
    'Metrics': 'Метрики',
    'Chat': 'Чат',
    'Logs': 'Протоколы',
    'Focus': 'Тема',
    'Indigenous Gadaa Democracy, Safuu Moral Ethics & Araara Mediation': 'Традиционная демократия Гадаа, этика Сафуу и медиация Араара',
    'Historical Healing & Resource Cooperation': 'Историческое примирение и водное сотрудничество',
    'Great Power Dialogue & Ceasefire Protocols': 'Диалог великих держав и протоколы прекращения огня'
  },
  la: {
    'in-person': 'Coram (Praesens)',
    'online': 'Per rete',
    'hybrid': 'Mixtum',
    'Registered Community Circles': 'Circuli Dialogi Communitatis Adscripti',
    'Click any circle to access member chat, discussion archive, or calendar sync': 'Preme circulum ad colloquium sodalium vel acta capienda',
    'Sort circles:': 'Ordinare circulos:',
    'Default Order': 'Ordo communis',
    'Member Count (High-to-Low)': 'Numerus sodalium (a summo)',
    'Proximity to Current Location': 'Proximitas ad locum',
    'The Rule of Six: Intimate, Safe, Accountable': 'Lex Senaria: intima, fida, fidelis',
    'Check-in': 'Adscriptio praesentiae (QR)',
    'Scan Member QR Code (Check-in)': 'Scandere codicem QR',
    'Quick Notes': 'Annotationes privatae',
    'Get Reminders': 'Monitiones accipere',
    'Reminders On': 'Monitiones activae',
    'Host': 'Hospes / Moderator',
    'Joined': 'Adscriptus',
    'Join Circle': 'Circulum inire',
    'Details': 'Singula',
    'Upcoming Agenda & Points': 'Agenda proxima et capita',
    'Upload Transcript': 'Acta Colloquii Immittere',
    'Coffee': 'Colloquium unius cum uno',
    'Library': 'Bibliotheca',
    'Metrics': 'Mensurae',
    'Chat': 'Colloquium',
    'Logs': 'Acta',
    'Focus': 'Nodum argumenti',
    'Indigenous Gadaa Democracy, Safuu Moral Ethics & Araara Mediation': 'Democratia Gadaa antiqua, Ethica Safuu et Concordia Araara'
  },
  fr: {
    'in-person': 'En personne',
    'online': 'En ligne',
    'hybrid': 'Hybride',
    'Registered Community Circles': 'Cercles de Dialogue Communautaires Enregistrés',
    'Click any circle to access member chat, discussion archive, or calendar sync': 'Cliquez sur un cercle pour accéder au chat, aux archives ou au calendrier',
    'Sort circles:': 'Trier les cercles :',
    'Default Order': 'Ordre par défaut',
    'Member Count (High-to-Low)': 'Nombre de membres (décroissant)',
    'Proximity to Current Location': 'Proximité de ma position',
    'The Rule of Six: Intimate, Safe, Accountable': 'La règle des six : intime, sécurisée, responsable',
    'Check-in': 'Émargement QR',
    'Scan Member QR Code (Check-in)': 'Scanner le QR code (Présence)',
    'Quick Notes': 'Notes privées',
    'Get Reminders': 'Recevoir rappels',
    'Reminders On': 'Rappels activés',
    'Host': 'Hôte',
    'Joined': 'Membre',
    'Join Circle': 'Rejoindre le cercle',
    'Details': 'Détails',
    'Upcoming Agenda & Points': 'Ordre du jour & points clés',
    'Upload Transcript': 'Importer une transcription (IA)',
    'Coffee': 'Café 1-à-1',
    'Library': 'Bibliothèque',
    'Metrics': 'Indicateurs',
    'Chat': 'Échanges',
    'Logs': 'Archives',
    'Focus': 'Thématique',
    'Indigenous Gadaa Democracy, Safuu Moral Ethics & Araara Mediation': 'Démocratie autochtone Gadaa, éthique Safuu et médiation Araara'
  },
  es: {
    'in-person': 'Presencial',
    'online': 'Virtual / En línea',
    'hybrid': 'Híbrido',
    'Registered Community Circles': 'Círculos de Diálogo Comunitarios Registrados',
    'Click any circle to access member chat, discussion archive, or calendar sync': 'Haga clic en un círculo para acceder al chat, archivo o sincronización',
    'Sort circles:': 'Ordenar círculos:',
    'Default Order': 'Orden predeterminado',
    'Member Count (High-to-Low)': 'Número de miembros (mayor a menor)',
    'Proximity to Current Location': 'Proximidad a mi ubicación',
    'The Rule of Six: Intimate, Safe, Accountable': 'La Regla de Seis: íntima, segura y corresponsable',
    'Check-in': 'Confirmar asistencia',
    'Scan Member QR Code (Check-in)': 'Escanear código QR (Asistencia)',
    'Quick Notes': 'Notas privadas',
    'Get Reminders': 'Recordatorios',
    'Reminders On': 'Recordatorios activos',
    'Host': 'Anfitrión',
    'Joined': 'Unido',
    'Join Circle': 'Unirse al círculo',
    'Details': 'Detalles',
    'Upcoming Agenda & Points': 'Agenda y temas del próximo encuentro',
    'Upload Transcript': 'Subir transcripción (IA)',
    'Coffee': 'Café 1-a-1',
    'Library': 'Biblioteca',
    'Metrics': 'Métricas',
    'Chat': 'Chat',
    'Logs': 'Actas',
    'Focus': 'Enfoque',
    'Indigenous Gadaa Democracy, Safuu Moral Ethics & Araara Mediation': 'Democracia ancestral Gadaa, ética de Safuu y mediación Araara'
  },
  pt: {
    'in-person': 'Presencial',
    'online': 'Online / Virtual',
    'hybrid': 'Híbrido',
    'Registered Community Circles': 'Círculos Comunitários de Diálogo Registrados',
    'Sort circles:': 'Classificar círculos:',
    'Default Order': 'Ordem padrão',
    'Member Count (High-to-Low)': 'Número de membros (maior para menor)',
    'Proximity to Current Location': 'Proximidade geográfica',
    'The Rule of Six: Intimate, Safe, Accountable': 'A Regra dos Seis: íntima, segura e corresponsável',
    'Check-in': 'Check-in QR',
    'Scan Member QR Code (Check-in)': 'Escanear QR Code (Presença)',
    'Quick Notes': 'Anotações privadas',
    'Get Reminders': 'Lembretes',
    'Reminders On': 'Lembretes ativos',
    'Host': 'Anfitrião',
    'Joined': 'Participando',
    'Join Circle': 'Participar do Círculo',
    'Details': 'Detalhes',
    'Upcoming Agenda & Points': 'Pauta e tópicos da reunião',
    'Upload Transcript': 'Enviar transcrição (IA)',
    'Coffee': 'Café 1-a-1',
    'Library': 'Biblioteca',
    'Metrics': 'Métricas',
    'Chat': 'Chat',
    'Logs': 'Registros',
    'Focus': 'Foco',
    'Indigenous Gadaa Democracy, Safuu Moral Ethics & Araara Mediation': 'Democracia ancestral Gadaa, ética Safuu e mediação Araara'
  },
  zh: {
    'in-person': '线下聚会',
    'online': '线上全球',
    'hybrid': '线上+线下结合',
    'Registered Community Circles': '已注册的全球对话小组',
    'Sort circles:': '排序方式:',
    'Default Order': '默认顺序',
    'Member Count (High-to-Low)': '成员数量 (从高到低)',
    'Proximity to Current Location': '距离当前位置最近',
    'The Rule of Six: Intimate, Safe, Accountable': '六人准则：亲密、安全、互信负责',
    'Check-in': '现场签到',
    'Scan Member QR Code (Check-in)': '扫描二维码 (签到出勤)',
    'Quick Notes': '私密笔记',
    'Get Reminders': '开启提醒',
    'Reminders On': '已开启推送',
    'Host': '发起人',
    'Joined': '已加入',
    'Join Circle': '加入小组',
    'Details': '查看详情',
    'Upcoming Agenda & Points': '下期讨论议程与提议',
    'Upload Transcript': '上传会议记录 (AI总结)',
    'Coffee': '一对一咖啡',
    'Library': '资料库',
    'Metrics': '数据指标',
    'Chat': '群组讨论',
    'Logs': '历史记录',
    'Focus': '核心议题',
    'Indigenous Gadaa Democracy, Safuu Moral Ethics & Araara Mediation': '原生态伽达民主体系、萨富道德伦理与阿拉拉长者调解'
  },
  ar: {
    'in-person': 'حضوري',
    'online': 'عبر الإنترنت',
    'hybrid': 'هجين (حضوري وعبر الإنترنت)',
    'Registered Community Circles': 'دوائر الحوار المجتمعية المسجلة',
    'Sort circles:': 'ترتيب الدوائر:',
    'Default Order': 'الترتيب الافتراضي',
    'Member Count (High-to-Low)': 'عدد الأعضاء (من الأكثر للأقل)',
    'Proximity to Current Location': 'الأقرب إلى موقعك الحالي',
    'The Rule of Six: Intimate, Safe, Accountable': 'قاعدة الستة: ثقة عميقة، مساحة آمنة ومسؤولية مشتركة',
    'Check-in': 'تسجيل الحضور QR',
    'Scan Member QR Code (Check-in)': 'مسح رمز الاستجابة السريعة (الحضور)',
    'Quick Notes': 'ملاحظاتي الخاصة',
    'Get Reminders': 'تفعيل التنبيهات',
    'Reminders On': 'التنبيهات مفعلة',
    'Host': 'المُيسّر',
    'Joined': 'منضم',
    'Join Circle': 'الانضمام للدائرة',
    'Details': 'التفاصيل',
    'Upcoming Agenda & Points': 'جدول الأعمال والنقاط القادمة',
    'Upload Transcript': 'رفع نص الجلسة (تلخيص AI)',
    'Coffee': 'جلسة تعارف 1-إلى-1',
    'Library': 'المكتبة',
    'Metrics': 'المؤشرات',
    'Chat': 'المحادثة',
    'Logs': 'السجلات',
    'Focus': 'محور الحوار',
    'Indigenous Gadaa Democracy, Safuu Moral Ethics & Araara Mediation': 'ديمقراطية نظام غادا الأصيل، أخلاقيات سافو ووساطة أرارا المجتمعية'
  },
  ja: {
    'in-person': '対面開催',
    'online': 'オンライン',
    'hybrid': 'ハイブリッド',
    'Registered Community Circles': '登録済みグローバル対話サークル',
    'Sort circles:': '並び替え:',
    'Default Order': '標準順',
    'Member Count (High-to-Low)': 'メンバー数順（多い順）',
    'Proximity to Current Location': '現在地から近い順',
    'The Rule of Six: Intimate, Safe, Accountable': '6人の法則：親密で安全、確かな信頼関係',
    'Check-in': 'QR出席確認',
    'Scan Member QR Code (Check-in)': 'QRコードをスキャン（出席確認）',
    'Quick Notes': '個人メモ',
    'Get Reminders': 'リマインダー通知',
    'Reminders On': '通知設定済み',
    'Host': 'ホスト',
    'Joined': '参加中',
    'Join Circle': 'サークルに参加',
    'Details': '詳細を見る',
    'Upcoming Agenda & Points': '次回のアジェンダと提案',
    'Upload Transcript': '議事録をアップロード (AI要約)',
    'Coffee': '1対1対話',
    'Library': '資料ライブラリ',
    'Metrics': '活動指標',
    'Chat': 'チャット',
    'Logs': '活動記録',
    'Focus': '対話テーマ'
  },
  hi: {
    'in-person': 'प्रत्यक्ष संवाद (व्यक्तिगत)',
    'online': 'ऑनलाइन / डिजिटल',
    'hybrid': 'हाइब्रिड (दोनों माध्यम)',
    'Registered Community Circles': 'पंजीकृत सामुदायिक संवाद समूह',
    'Sort circles:': 'क्रमबद्ध करें:',
    'Default Order': 'डिफ़ॉल्ट क्रम',
    'Member Count (High-to-Low)': 'सदस्य संख्या (अधिक से कम)',
    'Proximity to Current Location': 'वर्तमान स्थान से निकटता',
    'The Rule of Six: Intimate, Safe, Accountable': 'छह का नियम: आत्मीय, सुरक्षित और उत्तरदायी',
    'Check-in': 'उपस्थिति चेक-इन',
    'Scan Member QR Code (Check-in)': 'क्यूआर कोड स्कैन करें (उपस्थिति)',
    'Quick Notes': 'व्यक्तिगत नोट्स',
    'Get Reminders': 'रिमाइंडर प्राप्त करें',
    'Reminders On': 'रिमाइंडर चालू',
    'Host': 'आयोजक',
    'Joined': 'जुड़े हुए हैं',
    'Join Circle': 'समूह में शामिल हों',
    'Details': 'विवरण',
    'Upcoming Agenda & Points': 'आगामी एजेंडा और मुख्य बिंदु',
    'Upload Transcript': 'बैठक ट्रांसक्रिप्ट अपलोड करें (AI)',
    'Coffee': '1-से-1 संवाद',
    'Library': 'पुस्तकालय',
    'Metrics': 'प्रगति मेट्रिक्स',
    'Chat': 'चैट',
    'Logs': 'अभिलेख',
    'Focus': 'मुख्य विषय'
  },
  de: {
    'in-person': 'Präsenz',
    'online': 'Online',
    'hybrid': 'Hybrid',
    'Registered Community Circles': 'Registrierte Dialogkreise',
    'Sort circles:': 'Kreise sortieren:',
    'Default Order': 'Standardreihenfolge',
    'Member Count (High-to-Low)': 'Mitgliederanzahl (absteigend)',
    'Proximity to Current Location': 'Entfernung zum Standort',
    'The Rule of Six: Intimate, Safe, Accountable': 'Die Sechser-Regel: vertraut, sicher, verbindlich',
    'Check-in': 'QR-Einchecken',
    'Scan Member QR Code (Check-in)': 'QR-Code scannen (Anwesenheit)',
    'Quick Notes': 'Private Notizen',
    'Get Reminders': 'Erinnerungen aktivieren',
    'Reminders On': 'Erinnerungen aktiv',
    'Host': 'Gastgeber',
    'Joined': 'Beigetreten',
    'Join Circle': 'Kreis beitreten',
    'Details': 'Details',
    'Upcoming Agenda & Points': 'Nächste Agenda & Themen',
    'Upload Transcript': 'Transkript hochladen (KI)',
    'Coffee': '1-zu-1 Kaffee',
    'Library': 'Bibliothek',
    'Metrics': 'Metriken',
    'Chat': 'Chat',
    'Logs': 'Protokolle',
    'Focus': 'Schwerpunkt'
  }
};

interface AIDynamicTranslationBarProps {
  currentLanguage: string;
  onLanguageChange: (langCode: string) => void;
  isBilingualMode: boolean;
  onToggleBilingual: () => void;
}

/**
 * Automatically detects the user's browser language and matches it
 * to one of the 15+ key Dialogue Hub languages.
 */
export const detectBrowserHubLanguage = (): HubLanguage | null => {
  if (typeof window === 'undefined' || !navigator) return null;
  const candidateLangs: string[] = [];
  if (navigator.languages && navigator.languages.length > 0) {
    candidateLangs.push(...navigator.languages);
  }
  if (navigator.language) {
    candidateLangs.push(navigator.language);
  }

  for (const raw of candidateLangs) {
    if (!raw) continue;
    const clean = raw.toLowerCase().trim();
    const prefix = clean.split('-')[0].split('_')[0];
    const match = HUB_LANGUAGES.find(
      hl => hl.code.toLowerCase() === clean || hl.code.toLowerCase() === prefix
    );
    if (match) return match;
  }
  return null;
};

export const AIDynamicTranslationBar: React.FC<AIDynamicTranslationBarProps> = ({
  currentLanguage,
  onLanguageChange,
  isBilingualMode,
  onToggleBilingual
}) => {
  const [showInfoModal, setShowInfoModal] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [autoDetectedLang, setAutoDetectedLang] = useState<HubLanguage | null>(() => detectBrowserHubLanguage());

  // Auto-detect browser language on mount if user hasn't explicitly locked in a preference
  useEffect(() => {
    const userManuallySet = localStorage.getItem('shared_future_dialogue_lang_user_set');
    const detected = detectBrowserHubLanguage();
    if (detected) {
      setAutoDetectedLang(detected);
      if (!userManuallySet && detected.code !== currentLanguage) {
        onLanguageChange(detected.code);
      }
    }
  }, [currentLanguage, onLanguageChange]);

  const activeHubLang = HUB_LANGUAGES.find(l => l.code === currentLanguage) || HUB_LANGUAGES[0];

  const handleUserSelectLanguage = (code: string) => {
    localStorage.setItem('shared_future_dialogue_lang_user_set', 'true');
    onLanguageChange(code);
  };

  const handleSpeakSample = () => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();

    if (isSpeaking) {
      setIsSpeaking(false);
      return;
    }

    const phrases: Record<string, string> = {
      en: 'Welcome to Dialogue Circles. Six people across opposing identities transforming rivals into partners.',
      om: 'Baga nagaan gara Koree Marii Dhuftan. Namoonni ja’a ilaalcha adda addaa qaban walta’iinsa haaraa fi nageenyaaf wal argu.',
      am: 'እንኳን ወደ ውይይት ክበቦች በደህና መጡ። የተለያየ አመለካከት ያላቸው ስድስት ሰዎች ፉክክርን ወደ የጋራ ትብብር ይቀይራሉ።',
      so: 'Ku soo dhowow wareegyada wada-hadalka. Lix qof oo leh aragtiyo kala duwan oo colaadda u beddelaya iskaashi.',
      sw: 'Karibu kwenye Miduara ya Mazungumzo. Watu sita wenye mitazamo tofauti wakigeuza uhasama kuwa ushirikiano.',
      ar: 'مرحبًا بكم في دوائر الحوار. ستة أشخاص من خلفيات مختلفة يحوّلون الخصومة إلى شراكة.',
      zh: '欢迎参加全球对话小组。跨越不同文化与立场的六人同行，将对手化为合作伙伴。',
      ru: 'Добро пожаловать в диалоговые круги. Шесть человек с противоположными взглядами превращают соперничество в сотрудничество.',
      fr: 'Bienvenue aux Cercles de Dialogue. Six personnes aux identités opposées transformant des rivaux en partenaires.',
      es: 'Bienvenidos a los Círculos de Diálogo. Seis personas con identidades opuestas transformando rivales en socios.',
      pt: 'Bem-vindos aos Círculos de Diálogo. Seis pessoas com identidades opostas transformando rivais em parceiros.',
      ja: '対話サークルへようこそ。異なる立場を持つ6人が集い、対立を協力へと転換します。',
      hi: 'संवाद समूह में आपका स्वागत है। विभिन्न पृष्ठभूमि के छह लोग मतभेदों को साझेदारी में बदल रहे हैं।',
      de: 'Willkommen bei den Dialogkreisen. Sechs Menschen mit unterschiedlichen Identitäten wandeln Rivalität in Partnerschaft.',
      la: 'Bene venistis ad circulos dialogi. Sex cives e diversis partibus aemulationem in concordiam convertunt.'
    };

    const text = phrases[currentLanguage] || phrases.en;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = activeHubLang.speechVoiceCode;
    utterance.rate = 0.95;

    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <>
      <div className="bg-white border border-gray-200 rounded-2xl p-3.5 mb-6 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
        
        {/* Left: AI Language Engine badge & selector */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#0A2463] to-[#1E6091] text-white flex items-center justify-center shadow-xs">
              <Languages className="w-4 h-4 text-[#D4A017]" />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs font-sans font-bold text-[#0A2463]">
                  AI Real-Time Dynamic Translation
                </span>
                <span className="text-[10px] font-mono bg-blue-100 text-blue-800 px-1.5 py-0.2 rounded font-bold">
                  Zero Barrier
                </span>
                {autoDetectedLang && autoDetectedLang.code === currentLanguage && (
                  <span className="text-[10px] font-sans font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-0.2 rounded-full inline-flex items-center gap-1 shadow-2xs">
                    <span>🌐 Browser Auto-Detected</span>
                  </span>
                )}
              </div>
              <p className="text-[11px] text-gray-500 font-sans">
                Native language access for 15+ global &amp; indigenous dialogue hubs without human translators
              </p>
            </div>
          </div>
        </div>

        {/* Right: Controls & Language Picker */}
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          
          {/* Hub Language Dropdown */}
          <div className="relative flex-1 sm:flex-none">
            <select
              value={currentLanguage}
              onChange={(e) => handleUserSelectLanguage(e.target.value)}
              className="w-full sm:w-auto text-xs font-sans font-semibold text-[#0A2463] bg-gray-50 hover:bg-gray-100 border border-gray-300 rounded-xl px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-[#1E6091] cursor-pointer shadow-2xs pr-8"
            >
              {HUB_LANGUAGES.map(lang => (
                <option key={lang.code} value={lang.code}>
                  {lang.flag} {lang.nativeName} ({lang.name} • {lang.hub.split(' ')[0]})
                </option>
              ))}
            </select>
          </div>

          {/* Bilingual Toggle Button */}
          <button
            onClick={onToggleBilingual}
            title="Show translated text alongside original English"
            className={`px-3 py-1.5 rounded-xl text-xs font-sans font-semibold flex items-center gap-1.5 transition-all shadow-2xs ${
              isBilingualMode
                ? 'bg-[#0A2463] text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300'
            }`}
          >
            <Layers className="w-3.5 h-3.5 text-[#D4A017]" />
            <span>{isBilingualMode ? 'Bilingual Mode: ON' : 'Bilingual Mode'}</span>
          </button>

          {/* Text-to-Speech Audio Preview */}
          <button
            onClick={handleSpeakSample}
            title="Listen to native pronunciation sample"
            className="px-2.5 py-1.5 bg-white hover:bg-gray-50 text-[#0A2463] border border-gray-300 rounded-xl text-xs font-semibold flex items-center gap-1 transition-colors shadow-2xs"
          >
            {isSpeaking ? (
              <>
                <VolumeX className="w-3.5 h-3.5 text-red-500 animate-pulse" />
                <span className="text-[11px] text-red-600 font-bold">Stop</span>
              </>
            ) : (
              <>
                <Volume2 className="w-3.5 h-3.5 text-[#1E6091]" />
                <span className="text-[11px]">Audio</span>
              </>
            )}
          </button>

          {/* AI Architecture Explanation Button */}
          <button
            onClick={() => setShowInfoModal(true)}
            title="Learn how AI enables real-time dynamic translation without human interpreters"
            className="p-1.5 text-gray-500 hover:text-[#0A2463] hover:bg-gray-100 rounded-xl border border-gray-300 transition-colors shadow-2xs"
          >
            <HelpCircle className="w-4 h-4 text-amber-600" />
          </button>
        </div>

      </div>

      {/* AI Translation Architecture & Possibilities Modal */}
      {showInfoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-200 p-6 sm:p-7">
            
            <div className="flex items-start justify-between pb-4 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#0A2463] text-white flex items-center justify-center shadow-sm">
                  <Sparkles className="w-5 h-5 text-[#D4A017]" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-xl text-[#0A2463]">
                    AI Real-Time Dynamic Translation Architecture
                  </h3>
                  <p className="text-xs text-gray-500 font-sans">
                    Breaking language barriers across all 15+ global dialogue hubs &amp; indigenous councils
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowInfoModal(false)}
                className="text-gray-400 hover:text-gray-700 p-1 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 my-5 text-xs font-sans text-gray-700 leading-relaxed">
              <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200 text-blue-950 space-y-1.5">
                <h4 className="font-bold text-sm text-[#0A2463] flex items-center gap-1.5">
                  <Globe2 className="w-4 h-4 text-[#1E6091]" />
                  Is real-time translation possible without human translators?
                </h4>
                <p>
                  <strong>Yes, absolutely.</strong> Modern multimodal AI models (such as Gemini 2.5 Flash and Gemini Live) enable sub-second bidirectional translation, culturally nuanced idiom mapping (such as Oromo <em>Safuu</em> &amp; <em>Araara</em>, Swahili <em>Harambee</em>, and Latin <em>Concordia</em>), and real-time voice-to-voice streaming across 100+ languages including regional dialects (Afaan Oromoo and Amharic in Addis Ababa, Sheng/Swahili in Nairobi, Somali in Mogadishu &amp; Jigjiga, Egyptian Arabic in Cairo, Mandarin in Beijing, and Russian in Eurasia).
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-200 space-y-1">
                  <div className="font-bold text-[#0A2463] flex items-center gap-1.5">
                    <Radio className="w-3.5 h-3.5 text-emerald-600" />
                    1. Real-Time Audio Subtitles
                  </div>
                  <p className="text-[11px] text-gray-600">
                    Participants speak in their mother tongue (e.g., Swahili or Arabic); AI transcribes and streams simultaneous captions translated into each listener's preferred device language.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-200 space-y-1">
                  <div className="font-bold text-[#0A2463] flex items-center gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5 text-indigo-600" />
                    2. Dynamic Cross-Language Chat
                  </div>
                  <p className="text-[11px] text-gray-600">
                    Messages posted in French, Portuguese, or Japanese are instantly rendered into English or Swahili inline with bilingual toggle options.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-200 space-y-1">
                  <div className="font-bold text-[#0A2463] flex items-center gap-1.5">
                    <Volume2 className="w-3.5 h-3.5 text-blue-600" />
                    3. Text-to-Speech Oral Inclusivity
                  </div>
                  <p className="text-[11px] text-gray-600">
                    For members with lower literacy or grassroots background, synthesized native audio voices read circle covenants and agenda points aloud.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-200 space-y-1">
                  <div className="font-bold text-[#0A2463] flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                    4. Cultural Nuance &amp; Empathy Engine
                  </div>
                  <p className="text-[11px] text-gray-600">
                    Unlike literal machine translators, empathetic LLMs preserve conversational respect, historical reconciliation sensitivities, and diplomatic terminology.
                  </p>
                </div>
              </div>

              {/* Supported Global Hub Languages List */}
              <div className="border border-gray-200 rounded-xl p-3.5 bg-white">
                <span className="font-bold text-xs text-[#0A2463] block mb-2">
                  Active Regional Dialogue Hub Coverage:
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-[11px]">
                  {HUB_LANGUAGES.map(lang => (
                    <div key={lang.code} className="flex items-center gap-1.5 p-1.5 rounded-lg bg-gray-50">
                      <span>{lang.flag}</span>
                      <span className="font-semibold text-gray-800">{lang.nativeName}</span>
                      <span className="text-gray-400 text-[10px]">({lang.hub.split(' ')[0]})</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-gray-200 flex justify-end">
              <button
                onClick={() => setShowInfoModal(false)}
                className="px-5 py-2 bg-[#0A2463] hover:bg-[#1E6091] text-white rounded-xl text-xs font-sans font-bold transition-all shadow-sm"
              >
                Got It
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
};
