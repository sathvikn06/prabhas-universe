export type MovieId = 'home' | 'baahubali' | 'salaar' | 'kalki' | 'chatrapathi' | 'mirchi' | 'bujjigadu' | 'eeswar' | 'raghavendra' | 'varsham' | 'adavi_ramudu' | 'chakram' | 'pournami' | 'yogi' | 'munna' | 'billa' | 'ek_niranjan' | 'darling' | 'mr_perfect' | 'rebel' | 'saaho' | 'radhe_shyam' | 'adipurush' | 'kannappa' | 'the_raja_saab' | 'spirit' | 'kalki_2' | 'salaar_2' | 'fauzi';

export interface ThemeConfig {
  base: string;
  surface: string;
  accent: string;
  textPrimary: string;
  textSecondary: string;
  font: string;
}

export interface MovieUniverse {
  id: MovieId;
  title: string;
  subtitle?: string;
  theme: ThemeConfig;
  description?: string;
  character?: string;
  cast?: string[];
  facts?: string[];
  assets?: {
    background?: string;
    logo?: string;
    trailerThumbnail?: string;
    trailerVideoId?: string;
    musicVideos?: string[];
    gallery?: string[];
  };
}

export const MOVIE_UNIVERSES: Record<MovieId, MovieUniverse> = {
  home: {
    id: 'home',
    title: 'PRABHAS UNIVERSE',
    subtitle: 'The Journey of a Legend',
    theme: {
      base: '#050505',
      surface: '#111111',
      accent: '#ffffff',
      textPrimary: '#ffffff',
      textSecondary: '#a3a3a3',
      font: "'Inter', sans-serif"
    }
  },
  eeswar: {
    id: 'eeswar',
    title: 'EESWAR',
    subtitle: 'Street Fighter Origins',
    description: 'A rebellious youth navigates love, family, and the raw streets, marking the origin of a mass phenomenona.',
    character: 'Eeswar',
    cast: ['Prabhas', 'Sridevi Vijaykumar', 'Brahmanandam'],
    theme: { base: '#1a0d00', surface: '#331a00', accent: '#ff6600', textPrimary: '#ffeedd', textSecondary: '#cc9966', font: "'Inter', sans-serif" },
    assets: { musicVideos: ['e7k6D0Wy328','4IdFHah2c8o','7NRxPg55AJ4','Q1KaZsD1XCc','Jv9Y4MxuR-M','CnbC__isCQA','EXblq4RAbTE','VZx82vkZRBQ','t9y9dJXMxZw','FvrK4GV8Ku0','N5BzxskDZcg','Y6sK1WO_8kU'], trailerVideoId: 'gTA9ghC4ehs', trailerThumbnail: 'https://img.youtube.com/vi/gTA9ghC4ehs/maxresdefault.jpg', gallery: ['https://upload.wikimedia.org/wikipedia/en/a/ab/Eeswar_film_poster.jpg'] }
  },
  raghavendra: {
    id: 'raghavendra',
    title: 'RAGHAVENDRA',
    subtitle: 'Spiritual Transformation',
    description: 'A man seeks spiritual solace and transformation, balancing his inner peace with necessary action.',
    character: 'Raghavendra',
    cast: ['Prabhas', 'Anshu', 'Shweta Agarwal'],
    theme: { base: '#2b1a00', surface: '#4d2e00', accent: '#ffcc00', textPrimary: '#fff8e6', textSecondary: '#e6b800', font: "'Playfair Display', serif" },
    assets: { musicVideos: ['N5BzxskDZcg','P9pdxGBuCV0','P5olkfe4cIk','08txyoaMLac','zR-4QSwTsrU','yHTdVcxqkIE','Zfmz9EGUK44','lBO7yOHi-Sg','ZBh_-T7q9yo','fmdTZtNQQJI','ZF0Nx5S6_Zw','bTFAZ7boREk'], trailerVideoId: 'h6Sr7YBiglQ', trailerThumbnail: 'https://img.youtube.com/vi/h6Sr7YBiglQ/maxresdefault.jpg', gallery: ['https://upload.wikimedia.org/wikipedia/en/2/20/Raghavendra_poster.jpg'] }
  },
  varsham: {
    id: 'varsham',
    title: 'VARSHAM',
    subtitle: 'Rain & Romance',
    description: 'An emotional and romantic tale where continuous rainfall becomes a metaphor for love, loss, and reunion.',
    character: 'Venkat',
    cast: ['Prabhas', 'Trisha', 'Gopichand'],
    theme: { base: '#001a33', surface: '#003366', accent: '#66b3ff', textPrimary: '#e6f2ff', textSecondary: '#99ccff', font: "'Inter', sans-serif" },
    assets: { musicVideos: ['TBX-PJyifts','eUrC0jWdu-M','JVViG-df9mY','_EKv6wCbUAA','l066FnqhWVw','jaDW7vuCbbg','RPpVMG11nIk','f8wRhgAIiMc','H6dqwix-0sM','aauOQBejF1s','G_3NQUJyDvY','1A6lVa0Njdw'], trailerVideoId: 'iZ5NXbxrOGc', trailerThumbnail: 'https://img.youtube.com/vi/iZ5NXbxrOGc/maxresdefault.jpg', gallery: ['https://upload.wikimedia.org/wikipedia/en/thumb/9/90/Varsham_2004_poster.jpg/500px-Varsham_2004_poster.jpg'] }
  },
  adavi_ramudu: {
    id: 'adavi_ramudu',
    title: 'ADAVI RAMUDU',
    subtitle: 'Adventure & Nature',
    description: 'A wild, energetic journey of a man connected to the forest and nature finding his roots and love.',
    character: 'Ramudu',
    cast: ['Prabhas', 'Aarti Agarwal'],
    theme: { base: '#0d1a00', surface: '#1a3300', accent: '#33cc33', textPrimary: '#e6ffe6', textSecondary: '#80ff80', font: "'Inter', sans-serif" },
    assets: { musicVideos: ['XlmF7FUfzFE','8rbx9suFGHE','N5BzxskDZcg','WBIkBKpn930','NlripX47jG0','HT9MTfQQ2b0','fPLzesuwNxg','AjNURfMuKa8','XvSsnmw0snw','uAL6N0JbObE','wx0gA-cAj_s','O59w-YPPCFs'], trailerVideoId: 'SZ0wGzc3Spg', trailerThumbnail: 'https://img.youtube.com/vi/SZ0wGzc3Spg/maxresdefault.jpg', gallery: ['https://upload.wikimedia.org/wikipedia/en/thumb/8/8f/Adavi_Ramudu.jpg/500px-Adavi_Ramudu.jpg'] }
  },
  chakram: {
    id: 'chakram',
    title: 'CHAKRAM',
    subtitle: 'Hope & Humanity',
    description: 'An inspirational journey of a man changing lives with hope, even as he faces his own ultimate truth.',
    character: 'Chakram',
    cast: ['Prabhas', 'Asin', 'Charmy Kaur'],
    theme: { base: '#002233', surface: '#004466', accent: '#33ccff', textPrimary: '#e6f9ff', textSecondary: '#80dfff', font: "'Inter', sans-serif" },
    assets: { musicVideos: ['FlfW3sv29aI','BOZjB1uXxus','Ue5KpBOMaq4','BbQfdgdByY8','1ZkZo9o8dxM','fYhOGmFzSSs','vR_riYJtrF8','4IwESFt4tvg','-OmAEnqEg3Y','ijJ_jAQGJUY','-VF7GvJWJbg','_HPQZUY7iKU'], trailerVideoId: 'ErkcmavozYs', trailerThumbnail: 'https://img.youtube.com/vi/ErkcmavozYs/maxresdefault.jpg', gallery: ['https://upload.wikimedia.org/wikipedia/en/thumb/3/31/Chakram_poster.jpg/500px-Chakram_poster.jpg'] }
  },
  chatrapathi: {
    id: 'chatrapathi',
    title: 'CHATRAPATHI',
    subtitle: 'The Ocean Rebellion',
    description: 'A refugee rises to become the savior of his people against a ruthless local thug.',
    character: 'Shivaji / Chatrapathi',
    cast: ['Prabhas', 'Shriya Saran', 'Bhanupriya', 'Shafi'],
    theme: { base: '#001829', surface: '#002b4d', accent: '#7da4c4', textPrimary: '#f0f8fa', textSecondary: '#8eb3ca', font: "'Inter', sans-serif" },
    assets: { musicVideos: ['5di_Kbo_MM8','Tqux5VFWb2U','o47BaIoWxvE','jFAFms-jeBs','gBkL9foQxBk','Xyn7TkCFYgQ','reJFWRtRtcs','cf8frHISZQ8','FWJpCJ4BycU','irK2HkZoSo8','L8FtzD9zmD0','8TXQvQv_vV0'], trailerVideoId: '-68xQqnwi9I', trailerThumbnail: 'https://img.youtube.com/vi/-68xQqnwi9I/maxresdefault.jpg', gallery: ['https://upload.wikimedia.org/wikipedia/en/thumb/e/eb/Chhatrapati_movie_poster.jpg/500px-Chhatrapati_movie_poster.jpg'] }
  },
  pournami: {
    id: 'pournami',
    title: 'POURNAMI',
    subtitle: 'Moonlight & Dance',
    description: 'A mystical and artistic tale bound by classical dance, ancient temples, and moonlight mysteries.',
    character: 'Siva Kesava',
    cast: ['Prabhas', 'Trisha', 'Charmy Kaur'],
    theme: { base: '#1a0033', surface: '#330066', accent: '#cc66ff', textPrimary: '#f2e6ff', textSecondary: '#b366ff', font: "'Playfair Display', serif" },
    assets: { musicVideos: ['VcTrHobgwYM','WlfLkcod13Y','2uKLmkvmZdE','7vLjB4F5NYs','Vuio0sk2oXE','sXC3UuneLYA','GxuclGTvDFg','thkVoSWcQRU','GzXNYEwB184','JcfUKx3hmQU','P6J6CmiQdHE','-oovGPsgsZI'], trailerVideoId: 'Yamwz3dfghg', trailerThumbnail: 'https://img.youtube.com/vi/Yamwz3dfghg/maxresdefault.jpg', gallery: ['https://upload.wikimedia.org/wikipedia/en/thumb/7/7b/Paurnami_poster.jpg/500px-Paurnami_poster.jpg'] }
  },
  yogi: {
    id: 'yogi',
    title: 'YOGI',
    subtitle: 'Sacrifice & Emotion',
    description: 'A brutal journey of sacrifice in urban streets driven by a pure, emotional connection with a mother.',
    character: 'Eeshwar / Yogi',
    cast: ['Prabhas', 'Nayanthara'],
    theme: { base: '#1a0000', surface: '#330000', accent: '#ff3333', textPrimary: '#ffe6e6', textSecondary: '#ff8080', font: "'Space Grotesk', sans-serif" },
    assets: { musicVideos: ['QOqGh841pR4','fPLzesuwNxg','opFQgZN9XIA','It4kBYtu39Y','iHQigluQVNo','0HKS9suah64','PrHMa1aJMbk','maT6WQG22WI','uN0vHYDrRhc','pXHYzAMxCbw','NI_fYKqmyE0','ysnvifj1eUc'], trailerVideoId: 'DBSVHy5qddo', trailerThumbnail: 'https://img.youtube.com/vi/DBSVHy5qddo/maxresdefault.jpg', gallery: ['https://upload.wikimedia.org/wikipedia/en/thumb/d/d3/Yogi.dvd.jpg/500px-Yogi.dvd.jpg'] }
  },
  munna: {
    id: 'munna',
    title: 'MUNNA',
    subtitle: 'College Rebel',
    description: 'A fearless college student takes on the city underworld, challenging an established empire of crime.',
    character: 'Munna',
    cast: ['Prabhas', 'Ileana D\'Cruz'],
    theme: { base: '#220000', surface: '#440000', accent: '#ff0000', textPrimary: '#ffffff', textSecondary: '#cccccc', font: "'Space Grotesk', sans-serif" },
    assets: { musicVideos: ['_CJwhrSTUEE','Uo0GpEUe0yE','BDHbhCDu_z8','h4QUKinBO2k','kZL_70CLyrg','JDjnoI4DBCg','ArcMG1npbgs','hIlWjZnEwu8','l2YZph-7IKk','HL0MgdUmwz4','U7KxIkdpX8c','zoEoiH_OMUo'], trailerVideoId: 'q_k7MqALl2c', trailerThumbnail: 'https://img.youtube.com/vi/q_k7MqALl2c/maxresdefault.jpg', gallery: ['https://upload.wikimedia.org/wikipedia/en/6/6b/Munna_film_poster.jpg'] }
  },
  bujjigadu: {
    id: 'bujjigadu',
    title: 'BUJJIGADU',
    subtitle: 'Comic Action World',
    description: 'A fanatic fan of Rajinikanth goes to extremes to win back his childhood love.',
    character: 'Bujji',
    cast: ['Prabhas', 'Trisha', 'Sanjana', 'Mohan Babu'],
    theme: { base: '#1a001a', surface: '#330033', accent: '#ff3366', textPrimary: '#fff0f5', textSecondary: '#d98cb3', font: "'Space Grotesk', sans-serif" },
    assets: { musicVideos: ['d9QB8QYwlJI','cJ_e0cyE2V8','ZNGzsYq20wg','Vlcoqyk122w','VbZrcYpas9o','97hxSK6Kn9M','B11SEe6qYWQ','oBkcYC2fRVg','d6MIW9N0txc','xXO4YANWBS0','N32zL1C8kPI','KhXVdUuwYZk'], trailerVideoId: 'H8yaV6QCjio', trailerThumbnail: 'https://img.youtube.com/vi/H8yaV6QCjio/maxresdefault.jpg', gallery: ['https://upload.wikimedia.org/wikipedia/en/thumb/0/00/Bujjigaadu_poster.jpg/500px-Bujjigaadu_poster.jpg'] }
  },
  billa: {
    id: 'billa',
    title: 'BILLA',
    subtitle: 'Luxury Underworld',
    description: 'A highly stylish operational crossover of a deadly don and a simpleton forced to play his role.',
    character: 'Billa / Ranga',
    cast: ['Prabhas', 'Anushka Shetty', 'Namitha'],
    theme: { base: '#0a0a0a', surface: '#1a1a1a', accent: '#d4af37', textPrimary: '#f8f4e6', textSecondary: '#bba14f', font: "'Inter', sans-serif" },
    assets: { musicVideos: ['nmZNS2C24LU','xDkNIWgGb3g','YtQQzXN-FEs','nlNIFhID3b4','N08uVTmOxZ4','v_7J641ZjqQ','3RwGFzoZX9U','tt_BMbamqJU','rWraoN3_sqc','NoYPIIwK6VM','TLgFd3Z97tU','my_o4dL-jac'], trailerVideoId: '1qM4yQhWr0A', trailerThumbnail: 'https://img.youtube.com/vi/1qM4yQhWr0A/maxresdefault.jpg', gallery: ['https://upload.wikimedia.org/wikipedia/en/thumb/6/63/Billa_Telugu_Film_Poster.jpg/500px-Billa_Telugu_Film_Poster.jpg'] }
  },
  ek_niranjan: {
    id: 'ek_niranjan',
    title: 'EK NIRANJAN',
    subtitle: 'Bounty Hunter',
    description: 'A lone wolf bounty hunter catching criminals for a living searches for his own identity and family.',
    character: 'Chotu',
    cast: ['Prabhas', 'Kangana Ranaut'],
    theme: { base: '#1a0f00', surface: '#331e00', accent: '#ff9933', textPrimary: '#fff5e6', textSecondary: '#cc7a29', font: "'Space Grotesk', sans-serif" },
    assets: { musicVideos: ['HEYD5fKFIhw','56QGZ-MrT88','Mm1Zp80gj1Q','qmZhS4d2si8','2dOIvXnMBQA','ZSiuMXy_7ck','-oFkandoAEE','rTGeMcsgr4M','N4_2bNuTUI8','Fm81g9vkRMQ','1uWgCXg1cn0','OSjGxvHZF_o'], trailerVideoId: 'f9SIFownXUk', trailerThumbnail: 'https://img.youtube.com/vi/f9SIFownXUk/maxresdefault.jpg', gallery: ['https://upload.wikimedia.org/wikipedia/en/3/31/Ek_Niranjan_poster.jpg'] }
  },
  darling: {
    id: 'darling',
    title: 'DARLING',
    subtitle: 'Feel-Good Romance',
    description: 'A warm, comfortable and joyous romantic comedy centered around friendship, family, and true love.',
    character: 'Prabha',
    cast: ['Prabhas', 'Kajal Aggarwal'],
    theme: { base: '#001a33', surface: '#003366', accent: '#ff99cc', textPrimary: '#ffffff', textSecondary: '#99ccff', font: "'Inter', sans-serif" },
    assets: { musicVideos: ['0Olv8zM_rps','TbrZ468U9Zc','rC0YWZ0lly8','5-GLy_0iJ8Q','BF4Uu_7tifs','RQVO5V5MdEg','N3WCx3dKAbM','4gCe55QIN7g','TXeAjI0w1xo','t8UkfCF5reU','9Gun9vcjvEw','WTqCE1SLzkA'], trailerVideoId: 'ndIlwPeOHNs', trailerThumbnail: 'https://img.youtube.com/vi/ndIlwPeOHNs/maxresdefault.jpg', gallery: ['https://upload.wikimedia.org/wikipedia/en/thumb/b/b7/Darling_%282010%29_poster.jpg/500px-Darling_%282010%29_poster.jpg'] }
  },
  mr_perfect: {
    id: 'mr_perfect',
    title: 'MR. PERFECT',
    subtitle: 'Modern Lifestyle',
    description: 'A sophisticated man obsessed with perfection learns that relationships require emotional compromises.',
    character: 'Vicky',
    cast: ['Prabhas', 'Kajal Aggarwal', 'Taapsee Pannu'],
    theme: { base: '#0d1a26', surface: '#1a334d', accent: '#33cccc', textPrimary: '#e6ffff', textSecondary: '#80bfbf', font: "'Inter', sans-serif" },
    assets: { musicVideos: ['qg6ibZpLhtU','ekAYewieHKA','CGNKI8gwklI','rNn0UYQqxCg','oqjsGQ_3oNM','vAqpHaFvu6c','s1UnDpT7QbI','aWO2VN4xcH8','OgZoTTpJIxA','xbqTNciUf2Y','dlt2rKTGa0g','mW20ili_9LQ'], trailerVideoId: 'KoLsNVB6t_c', trailerThumbnail: 'https://img.youtube.com/vi/KoLsNVB6t_c/maxresdefault.jpg', gallery: ['https://upload.wikimedia.org/wikipedia/en/thumb/9/92/Mr._Perfect_poster.jpg/500px-Mr._Perfect_poster.jpg'] }
  },
  rebel: {
    id: 'rebel',
    title: 'REBEL',
    subtitle: 'Royal Gangster Empire',
    description: 'An aggressive, powerful heir of a criminal empire seeks ruthless vengeance for the murder of his family.',
    character: 'Rishi / Rebel',
    cast: ['Prabhas', 'Tamannaah', 'Deeksha Seth'],
    theme: { base: '#2b0000', surface: '#4d0000', accent: '#ff1a1a', textPrimary: '#ffe6e6', textSecondary: '#b34d4d', font: "'Inter', sans-serif" },
    assets: { musicVideos: ['GwMKxGXwIq8','clKraZbi0Ko','7S6Zh1EBcpQ','lbYSr9pvAHU','0b-ax9--m4Y','IQL5VhK7vHQ','-kzDJ6z3qNA','OzsiBXG85XI','WRkvXTiflUQ','yjAJoUukup8','nlNIFhID3b4','RrywEhLAo_A'], trailerVideoId: 'S9iC85G2_hc', trailerThumbnail: 'https://img.youtube.com/vi/S9iC85G2_hc/maxresdefault.jpg', gallery: ['https://upload.wikimedia.org/wikipedia/en/thumb/5/50/Rebel_Movie_Poster_Prabhas.jpg/500px-Rebel_Movie_Poster_Prabhas.jpg'] }
  },
  mirchi: {
    id: 'mirchi',
    title: 'MIRCHI',
    subtitle: 'Family & Village',
    description: 'A man returns to his violent village wanting to change their ideology to love rather than war.',
    character: 'Jai',
    cast: ['Prabhas', 'Anushka Shetty', 'Richa Gangopadhyay', 'Sathyaraj'],
    theme: { base: '#1a1f00', surface: '#2b3300', accent: '#ff9900', textPrimary: '#fdffe6', textSecondary: '#b8cc8f', font: "'Inter', sans-serif" },
    assets: { musicVideos: ['mwdhF5bcmUg','VQ2-HPwxAZY','OZmn2TS6WbM','C153lEabO5k','bqbWbSJpkfI','5jDWeo2HHx8','rGVzNc2jKJA','_CCnb4h1x8I','K1tDJJ_7wFk','uS1mYZU8cls','YMUyJFHrabU','GZTt-mCX5HI'], trailerVideoId: 'I5cJMydo5Hc', trailerThumbnail: 'https://img.youtube.com/vi/I5cJMydo5Hc/maxresdefault.jpg', gallery: ['https://upload.wikimedia.org/wikipedia/en/thumb/a/a8/Mirchi_film_poster.jpg/500px-Mirchi_film_poster.jpg'] }
  },
  baahubali: {
    id: 'baahubali',
    title: 'BAAHUBALI',
    subtitle: 'Ancient Kingdom',
    description: 'An epic tale of royalty, betrayal, and revenge set in the magnificent kingdom of Mahishmati.',
    character: 'Amarendra Baahubali / Mahendra Baahubali',
    cast: ['Prabhas', 'Rana Daggubati', 'Anushka Shetty', 'Tamannaah', 'Ramya Krishnan', 'Sathyaraj'],
    theme: { base: '#0b1320', surface: '#17253d', accent: '#ffd700', textPrimary: '#fdf8e1', textSecondary: '#b8c6db', font: "'Playfair Display', serif" },
    assets: { musicVideos: ['k55g2zx1ceI','dXO5p6QRG7A','B63hHvF4SLc','8eJrma1De5I','ewFHSfNzZuk','b814bOq-x8c','FWIH2j2iNnA','W-egnaOe9wk','JKJjyx8gwqI','_kPLZQDrkIE','oGjYV6dix-o','6V59B_9I3TE'], trailerVideoId: '3NQRhE772b0', trailerThumbnail: 'https://img.youtube.com/vi/3NQRhE772b0/maxresdefault.jpg', gallery: ['https://upload.wikimedia.org/wikipedia/en/thumb/5/5f/Baahubali_The_Beginning_poster.jpg/500px-Baahubali_The_Beginning_poster.jpg'] }
  },
  saaho: {
    id: 'saaho',
    title: 'SAAHO',
    subtitle: 'Global Action Thriller',
    description: 'An undercover intelligence officer plunges into the high-stakes, high-tech world of global crime syndicates.',
    character: 'Ashok Chakravarthy / Siddhant Nandan Saaho',
    cast: ['Prabhas', 'Shraddha Kapoor', 'Neil Nitin Mukesh'],
    theme: { base: '#000000', surface: '#1a1a1a', accent: '#ff0033', textPrimary: '#ffffff', textSecondary: '#cccccc', font: "'Space Grotesk', sans-serif" },
    assets: { musicVideos: ['kTgFw8iqkJ8','owTs8Ha6Nao','h2JH0vqDcYc','I7HwFFJGWhw','TKhwNb-K0x0','I0iMydXa-BE','vpzitzyMRwc','-wv0yyoGYLI','rPvqOAxoNhQ','YDBwf9vusv0','BxEWiRYShts','GEZXg80m2DM'], trailerVideoId: 'HNnt00swZ5Q', trailerThumbnail: 'https://img.youtube.com/vi/HNnt00swZ5Q/maxresdefault.jpg', gallery: ['https://upload.wikimedia.org/wikipedia/en/6/6b/Saaho_poster.jpg'] }
  },
  radhe_shyam: {
    id: 'radhe_shyam',
    title: 'RADHE SHYAM',
    subtitle: 'Destiny & Love',
    description: 'A legendary palmist caught between destiny and timeless love in vintage Europe.',
    character: 'Vikramaditya',
    cast: ['Prabhas', 'Pooja Hegde'],
    theme: { base: '#2b1111', surface: '#4d1f1f', accent: '#d4af37', textPrimary: '#fff5e6', textSecondary: '#b38c8c', font: "'Playfair Display', serif" },
    assets: { musicVideos: ['b1_5YO11rmM','YWL-iH2jLno','O5LW6HABcRA','UwVhzNOh-gQ','I6CzQ4B5u0M','Ft-nJ8unoxM','8R1Hyw7JX-E','dsdKd85OBeI','vHuBCcm7KC8','DlEIVZE0YC0','e_PhAbB0rkQ','6AGEQZeRJeA'], trailerVideoId: 'mUDZdBop9gU', trailerThumbnail: 'https://img.youtube.com/vi/mUDZdBop9gU/maxresdefault.jpg', gallery: ['https://upload.wikimedia.org/wikipedia/en/5/5a/Radhe_Shyam.jpg'] }
  },
  adipurush: {
    id: 'adipurush',
    title: 'ADIPURUSH',
    subtitle: 'Mythology & Divinity',
    description: 'A sacred and heroic epic retelling the mythological tale of Lord Rama.',
    character: 'Raghav',
    cast: ['Prabhas', 'Kriti Sanon', 'Saif Ali Khan'],
    theme: { base: '#001326', surface: '#00264d', accent: '#ff9933', textPrimary: '#fff2e6', textSecondary: '#8cb3d9', font: "'Playfair Display', serif" },
    assets: { musicVideos: ['TPYg7NBo4yY','oiiqg8HYXes','c38wKCoezus','suH6Z5gLzHU','PNqY7V1JJIY','BLmX1JknrY4','zaSXkuCZ9KI','n3R-dYV_Qhw','YtHkz0ey2yo','EuAT7iywR_0','Hw9M2KZA0Ig','xK4EYBlWLuw'], trailerVideoId: 'e3ew7YUeeQc', trailerThumbnail: 'https://img.youtube.com/vi/e3ew7YUeeQc/maxresdefault.jpg', gallery: ['https://upload.wikimedia.org/wikipedia/en/thumb/c/cf/Adipurush_poster.jpeg/500px-Adipurush_poster.jpeg'] }
  },
  salaar: {
    id: 'salaar',
    title: 'SALAAR',
    subtitle: 'Industrial Dystopian Empire',
    description: 'A tale of violent friendship and power in the dystopian, industrial empire of Khansaar.',
    character: 'Deva / Salaar',
    cast: ['Prabhas', 'Prithviraj Sukumaran', 'Shruti Haasan', 'Jagapathi Babu'],
    theme: { base: '#0a0a0a', surface: '#1a1a1a', accent: '#cc0000', textPrimary: '#d4d4d4', textSecondary: '#737373', font: "'JetBrains Mono', monospace" },
    assets: { musicVideos: ['2n7lsBRfmA0','Z1QuBXVrUHU','dgKvNv4J7po','EyQ__UdQKYo','avMQXbI_iS8','hmhGsYvY63c','7eE53thAmDI','KUO5krp53Rk','7QjFV85RVEE','KGXSGtukDh0','bAg0BJXxX6U','sj-dz18HdTo'], trailerVideoId: '4GPvYMKtrtI', trailerThumbnail: 'https://img.youtube.com/vi/4GPvYMKtrtI/maxresdefault.jpg',
      gallery: ['https://upload.wikimedia.org/wikipedia/en/a/a6/Salaar_Part_1_%E2%80%93_Ceasefire.jpg'],
      background: '/assets/movies/salaar/backdrops/backdrop1.jpg',
      logo: '/assets/movies/salaar/logo.png',
      
      
     
    }
  },
  kalki: {
    id: 'kalki',
    title: 'KALKI 2898 AD',
    subtitle: 'Future Kashi',
    description: 'A sci-fi mythological epic where ancient Indian mythology collides with a dystopian future.',
    character: 'Bhairava',
    cast: ['Prabhas', 'Amitabh Bachchan', 'Kamal Haasan', 'Deepika Padukone'],
    theme: { base: '#060614', surface: '#12122b', accent: '#00e5ff', textPrimary: '#e0e7ff', textSecondary: '#818cf8', font: "'Space Grotesk', sans-serif" },
    assets: { musicVideos: ['gtw2T55VXQQ','tdSWciABBDs','NY8FJzpwIzM','OvXT7HZewng','f1KwDLA7bs4','IogYJBSLZwM','HgDxgmi3Lwo','RZysj-443-8','7WYcMZXic_w','SL7y9yCkXXw','gbfX5IZezsI','S7NeQD75Keg'], trailerVideoId: 'y1-w1kUGuz8', trailerThumbnail: 'https://img.youtube.com/vi/y1-w1kUGuz8/maxresdefault.jpg', gallery: ['https://upload.wikimedia.org/wikipedia/en/thumb/4/4c/Kalki_2898_AD.jpg/500px-Kalki_2898_AD.jpg'] }
  },
  kannappa: {
    id: 'kannappa',
    title: 'KANNAPPA',
    subtitle: 'Faith & Devotion',
    description: 'A powerful spiritual and emotional journey through sacred forest temples and holy mountains.',
    character: 'Nandi / Lord Shiva',
    cast: ['Prabhas', 'Vishnu Manchu', 'Mohanlal'],
    theme: { base: '#2b1a00', surface: '#4d2e00', accent: '#ffcc00', textPrimary: '#fff8e6', textSecondary: '#cc9900', font: "'Playfair Display', serif" },
    assets: { musicVideos: ['VnPFQ7nNu0U','uGCmE_1SwyU','odW6ViziXGA','UZT94Radl3c','OEKH7kzXG6k','ilrfUNNKONI','DSDNzDNPgjY','j0u3iPaJr1s','vmGtlypCb4o','rwokahySVBY','EERzOO_vsNA','jjN0If3CwKU'], trailerVideoId: 'zsP8pb9fhHo', trailerThumbnail: 'https://img.youtube.com/vi/zsP8pb9fhHo/maxresdefault.jpg', gallery: ['https://upload.wikimedia.org/wikipedia/en/thumb/e/ed/Kannappa_%28film%29.jpg/500px-Kannappa_%28film%29.jpg'] }
  },
  the_raja_saab: {
    id: 'the_raja_saab',
    title: 'THE RAJA SAAB',
    subtitle: 'Horror Fantasy Comedy',
    description: 'A mysterious, fun, and supernatural horror comedy set in haunted palaces and ghostly corridors.',
    character: 'Raja Saab',
    cast: ['Prabhas', 'Nidhhi Agerwal', 'Malavika Mohanan'],
    theme: { base: '#1a0033', surface: '#330066', accent: '#39ff14', textPrimary: '#e6ccff', textSecondary: '#9933ff', font: "'Inter', sans-serif" },
    assets: { musicVideos: ['eVzQL5rQMms','2nbj5UT-1Jc','hLXWkFKY4XI','1ENbpXKgKVw','k3p8CIZWFww','2cF8x6Mhgj4','7AOP1z20-S8','L8BP87bGr-U','xI0eKJ8pbmM','ieiowbzJahA','fMjOTBINq4o','KVX2REL8vgE'], trailerVideoId: 'i-8w5yDwukA', trailerThumbnail: 'https://img.youtube.com/vi/i-8w5yDwukA/maxresdefault.jpg', gallery: ['https://upload.wikimedia.org/wikipedia/en/thumb/9/9e/The_RajaSaab_poster.jpg/500px-The_RajaSaab_poster.jpg'] }
  },
  spirit: {
    id: 'spirit',
    title: 'SPIRIT',
    subtitle: 'Elite Police Thriller',
    description: 'An intense, dark investigative thriller following an elite cop through modern city crime scenes and police headquarters.',
    character: 'TBA (Police Officer)',
    cast: ['Prabhas'],
    theme: { base: '#00081a', surface: '#001133', accent: '#ff0033', textPrimary: '#e6f0ff', textSecondary: '#4d70b3', font: "'JetBrains Mono', monospace" },
    assets: { gallery: ['https://placehold.co/600x900/00081a/ff0033?text=SPIRIT'] }
  },
  kalki_2: {
    id: 'kalki_2',
    title: 'KALKI PART 2',
    subtitle: 'Future War',
    description: 'The monumental war continues on advanced battlefields and mega structures in the epic sequel.',
    character: 'Bhairava / Karna',
    cast: ['Prabhas', 'Amitabh Bachchan', 'Kamal Haasan'],
    theme: { base: '#090014', surface: '#14002b', accent: '#ffd700', textPrimary: '#f2e6ff', textSecondary: '#b380ff', font: "'Space Grotesk', sans-serif" },
    assets: { gallery: ['https://placehold.co/600x900/090014/ffd700?text=KALKI+PART+2'] }
  },
  salaar_2: {
    id: 'salaar_2',
    title: 'SALAAR 2',
    subtitle: 'Kingdom War',
    description: 'The political, brutal, and epic continuation of Khansaar’s ultimate kingship war.',
    character: 'Deva / Salaar',
    cast: ['Prabhas', 'Prithviraj Sukumaran', 'Shruti Haasan'],
    theme: { base: '#1a0000', surface: '#2b0000', accent: '#808080', textPrimary: '#ffe6e6', textSecondary: '#cc3333', font: "'JetBrains Mono', monospace" },
    assets: { gallery: ['https://placehold.co/600x900/1a0000/808080?text=SALAAR+2'] }
  },
  fauzi: {
    id: 'fauzi',
    title: 'FAUZI',
    subtitle: 'Historical Military Epic',
    description: 'A patriotic and powerful military epic action drama set in the British-era India.',
    character: 'TBA (Soldier)',
    cast: ['Prabhas'],
    theme: { base: '#1a1a0d', surface: '#33331a', accent: '#cd7f32', textPrimary: '#ffffe6', textSecondary: '#b3b380', font: "'Inter', sans-serif" },
    assets: { gallery: ['https://placehold.co/600x900/1a1a0d/cd7f32?text=FAUZI'] }
  }
};
