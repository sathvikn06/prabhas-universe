const fs = require('fs');

const images = {
  "eeswar": "https://upload.wikimedia.org/wikipedia/en/a/ab/Eeswar_film_poster.jpg",
  "raghavendra": "https://upload.wikimedia.org/wikipedia/en/2/20/Raghavendra_poster.jpg",
  "varsham": "https://upload.wikimedia.org/wikipedia/en/thumb/9/90/Varsham_2004_poster.jpg/500px-Varsham_2004_poster.jpg",
  "adavi_ramudu": "https://upload.wikimedia.org/wikipedia/en/thumb/8/8f/Adavi_Ramudu.jpg/500px-Adavi_Ramudu.jpg",
  "chakram": "https://upload.wikimedia.org/wikipedia/en/thumb/3/31/Chakram_poster.jpg/500px-Chakram_poster.jpg",
  "chatrapathi": "https://upload.wikimedia.org/wikipedia/en/thumb/e/eb/Chhatrapati_movie_poster.jpg/500px-Chhatrapati_movie_poster.jpg",
  "pournami": "https://upload.wikimedia.org/wikipedia/en/thumb/7/7b/Paurnami_poster.jpg/500px-Paurnami_poster.jpg",
  "yogi": "https://upload.wikimedia.org/wikipedia/en/thumb/d/d3/Yogi.dvd.jpg/500px-Yogi.dvd.jpg",
  "munna": "https://upload.wikimedia.org/wikipedia/en/6/6b/Munna_film_poster.jpg",
  "bujjigadu": "https://upload.wikimedia.org/wikipedia/en/thumb/0/00/Bujjigaadu_poster.jpg/500px-Bujjigaadu_poster.jpg",
  "billa": "https://upload.wikimedia.org/wikipedia/en/thumb/6/63/Billa_Telugu_Film_Poster.jpg/500px-Billa_Telugu_Film_Poster.jpg",
  "ek_niranjan": "https://upload.wikimedia.org/wikipedia/en/3/31/Ek_Niranjan_poster.jpg",
  "darling": "https://upload.wikimedia.org/wikipedia/en/thumb/b/b7/Darling_%282010%29_poster.jpg/500px-Darling_%282010%29_poster.jpg",
  "mr_perfect": "https://upload.wikimedia.org/wikipedia/en/thumb/9/92/Mr._Perfect_poster.jpg/500px-Mr._Perfect_poster.jpg",
  "rebel": "https://upload.wikimedia.org/wikipedia/en/thumb/5/50/Rebel_Movie_Poster_Prabhas.jpg/500px-Rebel_Movie_Poster_Prabhas.jpg",
  "mirchi": "https://upload.wikimedia.org/wikipedia/en/thumb/a/a8/Mirchi_film_poster.jpg/500px-Mirchi_film_poster.jpg",
  "baahubali": "https://upload.wikimedia.org/wikipedia/en/thumb/5/5f/Baahubali_The_Beginning_poster.jpg/500px-Baahubali_The_Beginning_poster.jpg",
  "saaho": "https://upload.wikimedia.org/wikipedia/en/6/6b/Saaho_poster.jpg",
  "radhe_shyam": "https://upload.wikimedia.org/wikipedia/en/5/5a/Radhe_Shyam.jpg",
  "adipurush": "https://upload.wikimedia.org/wikipedia/en/thumb/c/cf/Adipurush_poster.jpeg/500px-Adipurush_poster.jpeg",
  "salaar": "https://upload.wikimedia.org/wikipedia/en/a/a6/Salaar_Part_1_%E2%80%93_Ceasefire.jpg",
  "kalki": "https://upload.wikimedia.org/wikipedia/en/thumb/4/4c/Kalki_2898_AD.jpg/500px-Kalki_2898_AD.jpg",
  "the_raja_saab": "https://upload.wikimedia.org/wikipedia/en/thumb/9/9e/The_RajaSaab_poster.jpg/500px-The_RajaSaab_poster.jpg",
  "kannappa": "https://upload.wikimedia.org/wikipedia/en/thumb/e/ed/Kannappa_%28film%29.jpg/500px-Kannappa_%28film%29.jpg"
};

let content = fs.readFileSync('src/data/movies.ts', 'utf8');

for (const [id, url] of Object.entries(images)) {
   let idx = content.indexOf(`  ${id}: {`);
   if (idx !== -1) {
      let nextIdIdx = content.indexOf(`\n  },`, idx);
      if (nextIdIdx === -1) nextIdIdx = content.length;
      else nextIdIdx += 5; // include the \n  }, part
      let block = content.slice(idx, nextIdIdx);
      if (block.includes('assets: { gallery: [\'https://placehold')) {
         block = block.replace(/assets:\s*\{\s*gallery:\s*\['https:\/\/placehold[^\n]+/, `assets: { gallery: ['${url}'] }`);
      } else if (block.includes('assets: {')) {
          block = block.replace(/assets: {/, `assets: {\n      gallery: ['${url}'],`);
      } else {
         block = block.replace(/theme:\s*\{[^}]+\}/, match => match + `,\n    assets: { gallery: ['${url}'] }`);
      }
      content = content.substring(0, idx) + block + content.substring(nextIdIdx);
   }
}

fs.writeFileSync('src/data/movies.ts', content);
