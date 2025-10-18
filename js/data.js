// Portfolio data and configuration

// Background videos - синхронизировано с index.html
const backgroundVideos = [
    'https://media.alyxbabysitter.ru/9%20фон%20и%20музыка/фон/smu9e9.mp4',
    'https://media.alyxbabysitter.ru/9%20фон%20и%20музыка/фон/863ki6.mp4',
    'https://media.alyxbabysitter.ru/9%20фон%20и%20музыка/фон/bbid4p.mp4',
    'https://media.alyxbabysitter.ru/9%20фон%20и%20музыка/фон/sxe1hl.mp4'
];

const cases = [
    {
        slug: 'y2k-portrait',
        title: { ru: 'AI-портрет: Y2K/трэп', en: 'AI Portrait: Y2K/Trap' },
        category: { ru: 'Портреты', en: 'Portraits' },
        cover: 'https://media.alyxbabysitter.ru/1111/y2k/lx45zy/lx45zy.jpg',
        media: [
            { type: 'image', src: 'https://media.alyxbabysitter.ru/1111/y2k/8lqcd8/8lqcd8.jpg' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/1111/y2k/k1oq41/k1oq41.jpg' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/1111/y2k/lx45zy/lx45zy.jpg' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/1111/y2k/nuyn47/nuyn47.jpg' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/1111/y2k/o1ypq6/o1ypq6.jpg' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/1111/y2k/u9l8e7/u9l8e7.jpg' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/1111/y2k/wspc09/wspc09.jpg' }
        ],
        tags: ['Y2K', 'glossy', 'trap'],
        summary: {
            ru: 'Серия AI-портретов под лейбл, глянцевый свет, зерно, кибер-деталь.',
            en: 'A series of AI portraits for a music label, featuring glossy light, grain, and cyber details.'
        },
        whatWasDone: {
            ru: ['Подбор референсов', 'Настройка промптов', 'Генерация серии из 8 кадров', 'Цветокоррекция и финализация'],
            en: ['Reference gathering', 'Prompt setup', 'Generation of an 8-image series', 'Color grading and finalization']
        },
        audience: { ru: 'Артист', en: 'Artist' }
    },
    {
        slug: 'digital-twin',
        title: { ru: 'Цифровой двойник артиста', en: "Artist's Digital Twin" },
        category: { ru: 'Аватары', en: 'Avatars' },
        cover: 'https://media.alyxbabysitter.ru/2222/y2k/trwhvb/trwhvb.jpg',
        media: [
            { type: 'image', src: 'https://media.alyxbabysitter.ru/2222/y2k/0ztpdj/0ztpdj.jpg' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/2222/y2k/18m1id/18m1id.jpg' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/2222/y2k/dkypqp/dkypqp.jpg' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/2222/y2k/gutm3a/gutm3a.jpg' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/2222/y2k/i0kh38/i0kh38.jpg' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/2222/y2k/jf8iye/jf8iye.jpg' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/2222/y2k/kjaf7b/kjaf7b.jpg' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/2222/y2k/s7p5pi/s7p5pi.jpg' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/2222/y2k/trwhvb/trwhvb.jpg' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/2222/y2k/uryy3m/uryy3m.jpg' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/2222/y2k/xy969a/xy969a.jpg' }
        ],
        tags: ['avatar', 'realistic', 'studio', 'AI-model'],
        summary: {
            ru: 'Создание высококачественного цифрового двойника артиста для использования в контенте, клипах и рекламных кампаниях.',
            en: 'Creation of a high-quality digital twin of an artist for use in content, music videos and advertising campaigns.'
        },
        whatWasDone: {
            ru: ['Подбор и обработка датасета из 50+ фотографий', 'Обучение LoRA модели в облаке', 'Тестовые генерации и корректировка', 'Создание 11 финальных изображений', 'Разработка гайда по использованию'],
            en: ['Selection and processing of 50+ photo dataset', 'LoRA model training in the cloud', 'Test generations and adjustments', 'Creation of 11 final images', 'Usage guide development']
        },
        audience: { ru: 'Артист', en: 'Artist' }
    },
    {
        slug: 'ai-snippet',
        title: { ru: 'AI-сниппеты под релиз', en: 'AI Snippets for Release' },
        category: { ru: 'Видео', en: 'Video' },
        cover: 'https://media.alyxbabysitter.ru/44444/y2k/auzsxu/auzsxu.png',
        media: [
            { type: 'video', src: 'https://media.alyxbabysitter.ru/8/y2k/2q9ivm/2q9ivm.mp4' },
            { type: 'video', src: 'https://media.alyxbabysitter.ru/8/y2k/fovpk7/fovpk7.mp4' },
            { type: 'video', src: 'https://media.alyxbabysitter.ru/8/y2k/jc6eko/jc6eko.mp4' },
            { type: 'video', src: 'https://media.alyxbabysitter.ru/8/y2k/o06b31/o06b31.mp4' }
        ],
        tags: ['video', 'cinematic', 'release'],
        summary: {
            ru: 'Кинематографичные короткие ролики 9-15 секунд для TikTok/Reels и музыкальных релизов.',
            en: 'Cinematic short videos (9-15 seconds) for TikTok/Reels and music releases.'
        },
        whatWasDone: {
            ru: ['Разработка сториборда', 'Видеомонтаж', 'Генерация AI-визуала', 'Адаптация под саунд-дизайн', 'Создание серии из 4 роликов'],
            en: ['Storyboard development', 'Video editing', 'AI visual generation', 'Sound design adaptation', 'Creation of a 4-video series']
        },
        audience: { ru: 'Лейбл', en: 'Label' }
    },
    {
        slug: 'cover-design',
        title: { ru: 'Обложка релиза', en: 'Release Cover Art' },
        category: { ru: 'Дизайн', en: 'Design' },
        cover: 'https://media.alyxbabysitter.ru/3333/y2k/vd8zmu/vd8zmu.jpg',
        media: [
            { type: 'image', src: 'https://media.alyxbabysitter.ru/3333/y2k/2b0a7v/2b0a7v.jpg' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/3333/y2k/3lw3r0/3lw3r0.jpg' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/3333/y2k/4cnq7a/4cnq7a.jpg' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/3333/y2k/jnqeuh/jnqeuh.jpg' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/3333/y2k/qelyty/qelyty.jpg' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/3333/y2k/t73o70/t73o70.jpg' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/3333/y2k/vd8zmu/vd8zmu.jpg' }
        ],
        tags: ['design', 'music', 'cover'],
        summary: {
            ru: 'Дизайн обложки для музыкального релиза с использованием AI.',
            en: 'Cover art design for a music release using AI.'
        },
        whatWasDone: {
            ru: ['Анализ брифа', 'Генерация концептов', 'Типографика и вёрстка', 'Подготовка файлов для площадок'],
            en: ['Brief analysis', 'Concept generation', 'Typography and layout', 'File preparation for platforms']
        },
        audience: { ru: 'Артист', en: 'Artist' }
    },
    {
        slug: 'fashion-photoshoot',
        title: { ru: 'AI-фотосессии для брендов', en: 'AI Photoshoots for Brands' },
        category: { ru: 'Фэшн', en: 'Fashion' },
        cover: 'https://media.alyxbabysitter.ru/44444/y2k/a0f0x0/a0f0x0.png',
        media: [
            { type: 'image', src: 'https://media.alyxbabysitter.ru/44444/y2k/0amtrg/0amtrg.png' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/44444/y2k/0fcqwz/0fcqwz.png' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/44444/y2k/0qo92c/0qo92c.png' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/44444/y2k/0ruytp/0ruytp.png' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/44444/y2k/32hkio/32hkio.png' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/44444/y2k/3mbfu3/3mbfu3.png' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/44444/y2k/a0f0x0/a0f0x0.png' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/44444/y2k/aesywj/aesywj.png' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/44444/y2k/auzsxu/auzsxu.png' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/44444/y2k/bwjqmf/bwjqmf.png' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/44444/y2k/fnrpts/fnrpts.png' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/44444/y2k/hvnxnu/hvnxnu.png' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/44444/y2k/i8ovl1/i8ovl1.png' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/44444/y2k/igrgjy/igrgjy.png' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/44444/y2k/jjp762/jjp762.png' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/44444/y2k/mh39oa/mh39oa.png' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/44444/y2k/okkzg4/okkzg4.png' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/44444/y2k/pf046a/pf046a.png' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/44444/y2k/qyw1kt/qyw1kt.png' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/44444/y2k/tcrjq1/tcrjq1.png' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/44444/y2k/vd5q6o/vd5q6o.png' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/44444/y2k/zen1s2/zen1s2.png' }
        ],
        tags: ['fashion', 'photoshoot', 'brand'],
        summary: {
            ru: 'Полностью сгенерированная AI-фотосессия для кампейна бренда одежды.',
            en: 'A fully AI-generated photoshoot for a clothing brand campaign.'
        },
        whatWasDone: {
            ru: ['Создание мудборда', 'Генерация моделей и одежды', 'Постановка виртуального света', 'Финальный ретушинг'],
            en: ['Moodboard creation', 'Model and clothing generation', 'Virtual lighting setup', 'Final retouching']
        },
        audience: { ru: 'Бренд', en: 'Brand' }
    },
    {
        slug: 'event-visuals',
        title: { ru: 'Визуалы для ивентов', en: 'Visuals for Events' },
        category: { ru: 'Видео', en: 'Video' },
        cover: 'https://media.alyxbabysitter.ru/44444/y2k/0ruytp/0ruytp.png',
        media: [
            { type: 'video', src: 'https://media.alyxbabysitter.ru/5/y2k/631gnp/631gnp.mp4' },
            { type: 'video', src: 'https://media.alyxbabysitter.ru/5/y2k/9frs57/9frs57.mp4' },
            { type: 'video', src: 'https://media.alyxbabysitter.ru/5/y2k/ja7yoj/ja7yoj.mp4' },
            { type: 'video', src: 'https://media.alyxbabysitter.ru/5/y2k/qaasdv/qaasdv.mp4' },
            { type: 'video', src: 'https://media.alyxbabysitter.ru/5/y2k/syqnoc/syqnoc.mp4' },
            { type: 'video', src: 'https://media.alyxbabysitter.ru/5/y2k/y6b66n/y6b66n.mp4' }
        ],
        tags: ['event', 'vj', 'motion'],
        summary: {
            ru: 'Анимированные фоны и визуалы для музыкального фестиваля.',
            en: 'Animated backgrounds and visuals for a music festival.'
        },
        whatWasDone: {
            ru: ['Разработка визуальной концепции', 'Генерация видео-лупов', 'Адаптация под сценические экраны'],
            en: ['Visual concept development', 'Video loop generation', 'Adaptation for stage screens']
        },
        audience: { ru: 'Агентство', en: 'Agency' }
    },
    {
        slug: 'commercial-shoot',
        title: { ru: 'Коммерческая съемка', en: 'Commercial Shoot' },
        category: { ru: 'Коммерческие съемки', en: 'Commercial Shoots' },
        cover: 'https://media.alyxbabysitter.ru/6/y2k/sbzro6/sbzro6.png',
        media: [
            { type: 'image', src: 'https://media.alyxbabysitter.ru/6/y2k/090z51/090z51.png' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/6/y2k/1qez6a/1qez6a.png' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/6/y2k/2u1b45/2u1b45.png' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/6/y2k/3mbfu3/3mbfu3.png' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/6/y2k/5ajluy/5ajluy.png' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/6/y2k/8co7mq/8co7mq.png' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/6/y2k/aorff7/aorff7.png' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/6/y2k/chcopp/chcopp.png' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/6/y2k/ecz5sw/ecz5sw.png' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/6/y2k/gl4bye/gl4bye.png' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/6/y2k/hvnxnu/hvnxnu.png' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/6/y2k/infjtm/infjtm.png' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/6/y2k/jkjxud/jkjxud.png' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/6/y2k/lzyujv/lzyujv.png' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/6/y2k/n5n9ka/n5n9ka.png' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/6/y2k/of6hss/of6hss.png' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/6/y2k/oy0nb0/oy0nb0.png' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/6/y2k/qjkcn7/qjkcn7.png' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/6/y2k/r3dlgj/r3dlgj.png' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/6/y2k/rxzw5s/rxzw5s.png' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/6/y2k/s3dw7a/s3dw7a.png' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/6/y2k/sbzro6/sbzro6.png' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/6/y2k/sn70s6/sn70s6.png' }
        ],
        tags: ['commercial', 'product', 'advertising'],
        summary: {
            ru: 'Создание рекламных визуалов для продукта или услуги.',
            en: 'Creation of advertising visuals for a product or service.'
        },
        whatWasDone: {
            ru: ['Брифинг с клиентом', 'Разработка концепции', 'Сет-дизайн и генерация', 'Пост-обработка'],
            en: ['Client briefing', 'Concept development', 'Set design and generation', 'Post-processing']
        },
        audience: { ru: 'Бизнес', en: 'Business' }
    },
    {
        slug: 'custom-design',
        title: { ru: 'Кастомный дизайн', en: 'Custom Design' },
        category: { ru: 'Кастомный дизайн', en: 'Custom Design' },
        cover: 'https://media.alyxbabysitter.ru/7/y2k/h0bv2q/h0bv2q.jpg',
        media: [
            { type: 'image', src: 'https://media.alyxbabysitter.ru/7/y2k/8wmz40/8wmz40.jpg' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/7/y2k/91sm57/91sm57.jpg' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/7/y2k/92vf7z/92vf7z.jpg' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/7/y2k/db0pxi/db0pxi.jpg' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/7/y2k/h0bv2q/h0bv2q.jpg' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/7/y2k/o19fbx/o19fbx.jpg' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/7/y2k/osp8hr/osp8hr.jpg' },
            { type: 'image', src: 'https://media.alyxbabysitter.ru/7/y2k/vxt4c6/vxt4c6.jpg' }
        ],
        tags: ['design', 'custom', 'branding', 'poster'],
        summary: {
            ru: 'Коллекция кастомного дизайна: постеры, обложки и брендинговые материалы в различных стилях.',
            en: 'Collection of custom design: posters, covers and branding materials in various styles.'
        },
        whatWasDone: {
            ru: ['Разработка концепции дизайна', 'Создание айдентики', 'Типографическое решение', 'Цветовая схема и композиция', 'Создание 8 уникальных работ', 'Финальная обработка'],
            en: ['Design concept development', 'Identity creation', 'Typography solution', 'Color scheme and composition', 'Creation of 8 unique works', 'Final processing']
        },
        audience: { ru: 'Артист/Бренд', en: 'Artist/Brand' }
    }
];

// Services data
const services = [
    {
        title: { ru: 'Цифровой двойник', en: 'Digital Twin' },
        description: { ru: 'Создание вашего реалистичного AI-аватара для контента.', en: 'Creation of your realistic AI avatar for content.' }
    },
    {
        title: { ru: 'AI-фотосессия', en: 'AI Photoshoot' },
        description: { ru: 'Пакеты AI-фотографий в любой заданной эстетике.', en: 'AI photo packages in any desired aesthetic.' }
    },
    {
        title: { ru: 'AI-сниппет', en: 'AI Snippet' },
        description: { ru: 'Короткие кинематографичные ролики для релизов и промо.', en: 'Short cinematic videos for releases and promos.' }
    },
    {
        title: { ru: 'Дизайн', en: 'Design' },
        description: { ru: 'Обложки, постеры и другой контент с помощью AI.', en: 'Covers, posters, and other content using AI.' }
    }
];

// FAQ data
const faqItems = [
    {
        question: { ru: 'Какие сроки?', en: 'What are the timelines?' },
        answer: { ru: 'От 3 дней на фотосессию до 2-3 недель на создание двойника, в зависимости от сложности.', en: 'From 3 days for a photoshoot to 2-3 weeks for a digital twin, depending on complexity.' }
    },
    {
        question: { ru: 'Что я получу?', en: 'What will I get?' },
        answer: { ru: 'Готовые файлы в высоком разрешении (JPG, PNG, MP4) под ваши задачи.', en: 'Ready-to-use high-resolution files (JPG, PNG, MP4) for your needs.' }
    },
    {
        question: { ru: 'Как происходит работа?', en: 'How does the process work?' },
        answer: { ru: 'Мы обсуждаем задачу, я готовлю референсы, вы утверждаете, я выполняю работу и вносим правки.', en: 'We discuss the task, I prepare references, you approve, I do the work, and we make revisions.' }
    }
];

// Course program items
const courseProgramItems = {
    ru: [
        'Модуль 1: Подготовка датасета',
        'Модуль 2: Обучение ИИ-модели',
        'Модуль 3: Монетизация и автоматизация'
    ],
    en: [
        'Module 1: Dataset Preparation',
        'Module 2: AI Model Training',
        'Module 3: Monetization and Automation'
    ]
};