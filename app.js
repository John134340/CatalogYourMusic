/* ── 음악 추천 데이터셋 ── */
const MUSIC_CATALOG = [
  { id: 'rec-001', title: 'Stairway to Heaven', artist: 'Led Zeppelin', genre: '록', mood: '웅장한', year: 1971 },
  { id: 'rec-002', title: 'Smells Like Teen Spirit', artist: 'Nirvana', genre: '록', mood: '강렬한', year: 1991 },
  { id: 'rec-003', title: 'Wonderwall', artist: 'Oasis', genre: '록', mood: '아련한', year: 1995 },
  { id: 'rec-004', title: 'Bohemian Rhapsody', artist: 'Queen', genre: '록', mood: '다이내믹한', year: 1975 },
  { id: 'rec-005', title: 'Hotel California', artist: 'Eagles', genre: '록', mood: '몽환적인', year: 1976 },
  { id: 'rec-006', title: 'Black', artist: 'Pearl Jam', genre: '록', mood: '애절한', year: 1991 },
  { id: 'rec-007', title: 'Creep', artist: 'Radiohead', genre: '록', mood: '쓸쓸한', year: 1992 },
  { id: 'rec-008', title: 'Sweet Child O\' Mine', artist: 'Guns N\' Roses', genre: '록', mood: '경쾌한', year: 1987 },

  { id: 'rec-009', title: 'Master of Puppets', artist: 'Metallica', genre: '메탈', mood: '폭발적인', year: 1986 },
  { id: 'rec-010', title: 'Paranoid', artist: 'Black Sabbath', genre: '메탈', mood: '다크한', year: 1970 },
  { id: 'rec-011', title: 'The Trooper', artist: 'Iron Maiden', genre: '메탈', mood: '비장한', year: 1983 },
  { id: 'rec-012', title: 'Chop Suey!', artist: 'System of a Down', genre: '메탈', mood: '강렬한', year: 2001 },
  { id: 'rec-013', title: 'Enter Sandman', artist: 'Metallica', genre: '메탈', mood: '다크한', year: 1991 },
  { id: 'rec-014', title: 'Raining Blood', artist: 'Slayer', genre: '메탈', mood: '폭발적인', year: 1986 },

  { id: 'rec-015', title: 'Take Five', artist: 'Dave Brubeck', genre: '재즈', mood: '경쾌한', year: 1959 },
  { id: 'rec-016', title: 'So What', artist: 'Miles Davis', genre: '재즈', mood: '시크한', year: 1959 },
  { id: 'rec-017', title: 'Autumn Leaves', artist: 'Cannonball Adderley', genre: '재즈', mood: '서정적인', year: 1958 },
  { id: 'rec-018', title: 'Blue in Green', artist: 'Miles Davis', genre: '재즈', mood: '잔잔한', year: 1959 },
  { id: 'rec-019', title: 'Take the A Train', artist: 'Duke Ellington', genre: '재즈', mood: '그루브한', year: 1941 },
  { id: 'rec-020', title: 'My Favorite Things', artist: 'John Coltrane', genre: '재즈', mood: '몽환적인', year: 1960 },

  { id: 'rec-021', title: 'Clair de Lune', artist: 'Claude Debussy', genre: '클래식', mood: '몽환적인', year: 1905 },
  { id: 'rec-022', title: 'Für Elise', artist: 'Ludwig van Beethoven', genre: '클래식', mood: '서정적인', year: 1810 },
  { id: 'rec-023', title: 'The Four Seasons: Spring', artist: 'Antonio Vivaldi', genre: '클래식', mood: '활기찬', year: 1723 },
  { id: 'rec-024', title: 'Moonlight Sonata', artist: 'Ludwig van Beethoven', genre: '클래식', mood: '애절한', year: 1801 },
  { id: 'rec-025', title: 'Requiem: Lacrimosa', artist: 'Wolfgang Amadeus Mozart', genre: '클래식', mood: '웅장한', year: 1791 },
  { id: 'rec-026', title: 'Nocturne Op.9 No.2', artist: 'Frédéric Chopin', genre: '클래식', mood: '감미로운', year: 1832 },

  { id: 'rec-027', title: 'Strobe', artist: 'deadmau5', genre: '전자음악', mood: '몽환적인', year: 2009 },
  { id: 'rec-028', title: 'One More Time', artist: 'Daft Punk', genre: '전자음악', mood: '레트로한', year: 2000 },
  { id: 'rec-029', title: 'Midnight City', artist: 'M83', genre: '전자음악', mood: '트렌디한', year: 2011 },
  { id: 'rec-030', title: 'Scary Monsters and Nice Sprites', artist: 'Skrillex', genre: '전자음악', mood: '폭발적인', year: 2010 },
  { id: 'rec-031', title: 'Teardrop', artist: 'Massive Attack', genre: '전자음악', mood: '다크한', year: 1998 },
  { id: 'rec-032', title: 'Innerbloom', artist: 'RÜFÜS DU SOL', genre: '전자음악', mood: '차분한', year: 2015 },
  { id: 'rec-033', title: 'Shelter', artist: 'Porter Robinson & Madeon', genre: '전자음악', mood: '감성적인', year: 2016 },

  { id: 'rec-034', title: 'Lose Yourself', artist: 'Eminem', genre: '힙합', mood: '비장한', year: 2002 },
  { id: 'rec-035', title: 'N.Y. State of Mind', artist: 'Nas', genre: '힙합', mood: '다크한', year: 1994 },
  { id: 'rec-036', title: 'Juicy', artist: 'The Notorious B.I.G.', genre: '힙합', mood: '유쾌한', year: 1994 },
  { id: 'rec-037', title: 'Alright', artist: 'Kendrick Lamar', genre: '힙합', mood: '활기찬', year: 2015 },
  { id: 'rec-038', title: 'Redbone', artist: 'Childish Gambino', genre: '힙합', mood: '끈적한', year: 2016 },
  { id: 'rec-039', title: 'Gin and Juice', artist: 'Snoop Dogg', genre: '힙합', mood: '그루브한', year: 1993 },
  { id: 'rec-040', title: 'Stan', artist: 'Eminem', genre: '힙합', mood: '애절한', year: 2000 },

  { id: 'rec-041', title: 'Yellow', artist: 'Coldplay', genre: '록', mood: '감성적인', year: 2000 },
  { id: 'rec-042', title: 'Breathe Me', artist: 'Sia', genre: '록', mood: '우울한', year: 2004 },
  { id: 'rec-043', title: 'Mr. Brightside', artist: 'The Killers', genre: '록', mood: '흥겨운', year: 2003 },
  { id: 'rec-044', title: 'Dreams', artist: 'Fleetwood Mac', genre: '록', mood: '청량한', year: 1977 },
  { id: 'rec-045', title: 'Landslide', artist: 'Fleetwood Mac', genre: '록', mood: '어쿠스틱한', year: 1975 },
  { id: 'rec-046', title: 'Nothing Else Matters', artist: 'Metallica', genre: '메탈', mood: '서정적인', year: 1991 },
  { id: 'rec-047', title: 'Fade to Black', artist: 'Metallica', genre: '메탈', mood: '쓸쓸한', year: 1984 },
  { id: 'rec-048', title: 'Feeling Good', artist: 'Nina Simone', genre: '재즈', mood: '세련된', year: 1965 },
  { id: 'rec-049', title: 'Fly Me to the Moon', artist: 'Frank Sinatra', genre: '재즈', mood: '유쾌한', year: 1964 },
  { id: 'rec-050', title: 'Comptine d\'un autre été', artist: 'Yann Tiersen', genre: '클래식', mood: '아련한', year: 2001 },
  { id: 'rec-051', title: 'Genesis', artist: 'Grimes', genre: '전자음악', mood: '키치한', year: 2015 },
  { id: 'rec-052', title: 'Get Lucky', artist: 'Daft Punk', genre: '전자음악', mood: '흥겨운', year: 2013 },
  { id: 'rec-053', title: 'Sicko Mode', artist: 'Travis Scott', genre: '힙합', mood: '다이내믹한', year: 2018 },
  { id: 'rec-054', title: 'Sunflower', artist: 'Post Malone', genre: '힙합', mood: '몽글몽글한', year: 2018 },
  { id: 'rec-055', title: 'Hurt', artist: 'Johnny Cash', genre: '록', mood: '감미로운', year: 2002 },
  { id: 'rec-056', title: 'Baba O\'Riley', artist: 'The Who', genre: '록', mood: '레트로한', year: 1971 },
];

const STORAGE_KEY = 'fracture_saved_music';

/* ── DOM refs ── */
const searchForm = document.getElementById('searchForm');
const searchInput = document.getElementById('searchInput');
const searchStatus = document.getElementById('searchStatus');
const searchResults = document.getElementById('searchResults');
const genreSelect = document.getElementById('genreSelect');
const moodSelect = document.getElementById('moodSelect');
const recommendBtn = document.getElementById('recommendBtn');
const recommendStatus = document.getElementById('recommendStatus');
const recommendResults = document.getElementById('recommendResults');
const savedList = document.getElementById('savedList');
const savedCount = document.getElementById('savedCount');

/* ── 저장소 ── */
function loadSaved() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function persistSaved(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

function makeSongKey(song) {
  return song.id || `${song.title}::${song.artist}`;
}

function isAlreadySaved(song) {
  const key = makeSongKey(song);
  return loadSaved().some((s) => makeSongKey(s) === key);
}

function saveSong(song) {
  if (isAlreadySaved(song)) return false;
  const list = loadSaved();
  list.push(song);
  persistSaved(list);
  renderSavedList();
  updateSaveButtons();
  return true;
}

function removeSong(key) {
  const list = loadSaved().filter((s) => makeSongKey(s) !== key);
  persistSaved(list);
  renderSavedList();
  updateSaveButtons();
}

/* ── 추천 로직 ── */
function buildReason(genreMatch, moodMatch, genre, mood) {
  const parts = [];
  if (genreMatch) parts.push(`'${genre}' 장르와 일치 (+3점)`);
  if (moodMatch) parts.push(`'${mood}' 분위기와 일치 (+2점)`);
  return parts.join(' · ');
}

function getRecommendations(genre, mood) {
  return MUSIC_CATALOG
    .map((song) => {
      const genreMatch = song.genre === genre;
      const moodMatch = song.mood === mood;
      const score = (genreMatch ? 3 : 0) + (moodMatch ? 2 : 0);
      return {
        ...song,
        score,
        reason: buildReason(genreMatch, moodMatch, genre, mood),
      };
    })
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score);
}

/* ── iTunes 검색 ── */
async function searchItunes(term) {
  const url = `https://itunes.apple.com/search?term=${encodeURIComponent(term)}&entity=song&limit=12`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('검색 요청에 실패했습니다.');
  const data = await res.json();
  return data.results || [];
}

function mapItunesResult(track) {
  return {
    id: `itunes-${track.trackId}`,
    title: track.trackName,
    artist: track.artistName,
    album: track.collectionName,
    artwork: track.artworkUrl100?.replace('100x100', '300x300'),
    previewUrl: track.previewUrl,
    source: 'search',
  };
}

/* ── 렌더링 ── */
function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function renderArtwork(src, alt) {
  if (src) {
    return `<img class="music-card__artwork" src="${escapeHtml(src)}" alt="${escapeHtml(alt)}" loading="lazy">`;
  }
  return `<div class="music-card__artwork music-card__artwork--placeholder" aria-hidden="true">♪</div>`;
}

function renderSaveButton(song) {
  const key = makeSongKey(song);
  const saved = isAlreadySaved(song);
  const encoded = encodeURIComponent(JSON.stringify(song));
  return `<button
    class="btn btn--save"
    data-save-key="${escapeHtml(key)}"
    data-song="${encoded}"
    ${saved ? 'disabled' : ''}
  >${saved ? '저장됨' : '저장'}</button>`;
}

function renderSearchCard(song) {
  const preview = song.previewUrl
    ? `<div class="music-card__preview"><audio controls preload="none" src="${escapeHtml(song.previewUrl)}"></audio></div>`
    : '';

  return `
    <article class="music-card">
      ${renderArtwork(song.artwork, `${song.title} 앨범 아트`)}
      <div class="music-card__body">
        <h3 class="music-card__title">${escapeHtml(song.title)}</h3>
        <p class="music-card__artist">${escapeHtml(song.artist)}</p>
        <p class="music-card__meta">앨범: ${escapeHtml(song.album || '-')}</p>
        ${preview}
      </div>
      <div class="music-card__actions">
        ${renderSaveButton(song)}
      </div>
    </article>
  `;
}

function renderRecommendCard(song) {
  return `
    <article class="music-card">
      <div class="music-card__artwork music-card__artwork--placeholder" aria-hidden="true">♪</div>
      <div class="music-card__body">
        <h3 class="music-card__title">${escapeHtml(song.title)}</h3>
        <p class="music-card__artist">${escapeHtml(song.artist)}</p>
        <p class="music-card__meta">
          장르: ${escapeHtml(song.genre)}<br>
          분위기: ${escapeHtml(song.mood)}<br>
          발매연도: ${song.year}
        </p>
        <p class="music-card__reason">${escapeHtml(song.reason)}</p>
      </div>
      <div class="music-card__actions">
        ${renderSaveButton({ ...song, source: 'recommend' })}
      </div>
    </article>
  `;
}

function renderSavedList() {
  const list = loadSaved();
  savedCount.textContent = list.length;

  if (list.length === 0) {
    savedList.innerHTML = '';
    return;
  }

  savedList.innerHTML = list.map((song) => {
    const key = makeSongKey(song);
    const thumb = song.artwork
      ? `<img class="saved-item__thumb" src="${escapeHtml(song.artwork)}" alt="">`
      : `<div class="saved-item__thumb saved-item__thumb--empty">♪</div>`;

    const extra = song.source === 'recommend'
      ? `${song.genre} · ${song.mood} · ${song.year}`
      : song.album || '';

    return `
      <div class="saved-item" data-key="${escapeHtml(key)}">
        ${thumb}
        <div class="saved-item__info">
          <div class="saved-item__title">${escapeHtml(song.title)}</div>
          <div class="saved-item__sub">${escapeHtml(song.artist)}${extra ? ' — ' + escapeHtml(extra) : ''}</div>
        </div>
        <span class="saved-item__source">${song.source === 'search' ? '검색' : '추천'}</span>
        <button class="btn btn--delete" data-delete-key="${escapeHtml(key)}">삭제</button>
      </div>
    `;
  }).join('');
}

function updateSaveButtons() {
  document.querySelectorAll('[data-save-key]').forEach((btn) => {
    const key = btn.dataset.saveKey;
    const saved = loadSaved().some((s) => makeSongKey(s) === key);
    btn.disabled = saved;
    btn.textContent = saved ? '저장됨' : '저장';
  });
}

function setStatus(el, message, type = '') {
  el.textContent = message;
  el.className = 'status' + (type ? ` status--${type}` : '');
}

/* ── 이벤트 ── */
searchForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const term = searchInput.value.trim();
  if (!term) return;

  setStatus(searchStatus, '검색 중...');
  searchResults.innerHTML = '';

  try {
    const results = await searchItunes(term);

    if (results.length === 0) {
      setStatus(searchStatus, '검색 결과가 없습니다.');
      return;
    }

    const songs = results.map(mapItunesResult);
    searchResults.innerHTML = songs.map(renderSearchCard).join('');
    setStatus(searchStatus, `${songs.length}곡을 찾았습니다.`, 'success');
  } catch {
    setStatus(searchStatus, '검색 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.', 'error');
  }
});

recommendBtn.addEventListener('click', () => {
  const genre = genreSelect.value;
  const mood = moodSelect.value;

  if (!genre || !mood) {
    setStatus(recommendStatus, '장르와 분위기를 모두 선택해주세요.', 'error');
    return;
  }

  const results = getRecommendations(genre, mood);

  if (results.length === 0) {
    recommendResults.innerHTML = '';
    setStatus(recommendStatus, '조건에 맞는 음악이 없습니다.', 'error');
    return;
  }

  recommendResults.innerHTML = results.map(renderRecommendCard).join('');
  setStatus(recommendStatus, `${results.length}곡을 추천합니다. (장르 일치 +3, 분위기 일치 +2)`, 'success');
});

document.addEventListener('click', (e) => {
  const saveBtn = e.target.closest('[data-save-key]');
  if (saveBtn && !saveBtn.disabled) {
    try {
      const song = JSON.parse(decodeURIComponent(saveBtn.getAttribute('data-song')));
      const ok = saveSong(song);
      if (ok) {
        saveBtn.disabled = true;
        saveBtn.textContent = '저장됨';
      }
    } catch { /* ignore */ }
    return;
  }

  const deleteBtn = e.target.closest('[data-delete-key]');
  if (deleteBtn) {
    removeSong(deleteBtn.dataset.deleteKey);
  }
});

/* ── 초기화 ── */
renderSavedList();
