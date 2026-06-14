const fs = require('fs');
const moviesCode = fs.readFileSync('src/data/movies.ts', 'utf8');
const charactersCode = fs.readFileSync('src/data/characters.ts', 'utf8');

const movieToImages = {};
const rx = /([a-z_]+):\s*{[\s\S]*?gallery:\s*\['([^']+)'\]/g;
let m;
while(m = rx.exec(moviesCode)){
  movieToImages[m[1]] = m[2];
}

let newCharactersCode = charactersCode.replace(/({[^}]*movieId:\s*'([^']+)'[^}]+})/g, (match, fullMatch, movieId) => {
  if (movieToImages[movieId]) {
    if (match.includes('assets: {')) {
        let replacement = match.replace(/assets:\s*{[^}]+}/, `assets: { portrait: '${movieToImages[movieId]}' }`);
        return replacement;
    } else {
        return match.replace(/}(?=[^}]*$)/, `, assets: { portrait: '${movieToImages[movieId]}' } }`);
    }
  }
  return match;
});

fs.writeFileSync('src/data/characters.ts', newCharactersCode);
