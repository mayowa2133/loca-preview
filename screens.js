// Consumer screens adapted from Loca Combined Screen Architecture V15.
// These illustrative records stay in the demo. No accounts or posts leave the tab.
const DATA = {
  events: [
    {
      id: 'winter',
      name: 'Distillery Winter Village',
      kind: 'Seasonal experience',
      where: 'Distillery District · Toronto',
      image: 'distillery',
      date: 'Check official schedule',
      provider: 'Official organizer',
      venue: 'distillery',
      tags: ['Experiences', 'Food'],
    },
    {
      id: 'concert',
      name: 'Live music in Toronto',
      kind: 'Live music · Design example',
      where: 'Toronto',
      image: 'concert',
      date: 'Schedule to be confirmed',
      provider: 'Official ticketing partner',
      venue: 'meridian',
      tags: ['Music'],
    },
    {
      id: 'magic',
      name: 'Harry Potter: Visions of Magic',
      kind: 'Immersive experience',
      where: 'Toronto area',
      image: 'magic',
      date: 'Check official schedule',
      provider: 'Event organizer',
      venue: 'meridian',
      tags: ['Experiences'],
    },
    {
      id: 'dinner',
      name: 'Explore restaurants',
      kind: 'Food & drink',
      where: 'Toronto',
      image: 'restaurant',
      date: 'Open location profile',
      provider: 'Venue website',
      venue: 'bar',
      tags: ['Food'],
    },
  ],
  places: [
    {
      id: 'distillery',
      name: 'The Distillery District',
      kind: 'Destination',
      image: 'distillery',
      city: 'Toronto',
    },
    { id: 'bar', name: 'Bar Raval', kind: 'Restaurant', image: 'restaurant', city: 'Toronto' },
    {
      id: 'meridian',
      name: 'Meridian Arts Centre',
      kind: 'Performing arts venue',
      image: 'concert',
      city: 'Toronto',
    },
    { id: 'arena', name: 'Scotiabank Arena', kind: 'Arena', image: 'arena', city: 'Toronto' },
  ],
};
const ADDITIONAL_PLACES = [
  {
    id: 'cabana',
    name: 'Cabana Toronto',
    kind: 'Day club & events',
    city: 'Toronto',
    address: '11 Polson Street, Toronto, ON',
    image: 'restaurant',
    category: 'Nightlife',
    website: 'https://cabanatoronto.com/',
    verifiedPlace: true,
  },
  {
    id: 'aloette',
    name: 'Aloette',
    kind: 'Restaurant',
    city: 'Toronto',
    address: '163 Spadina Avenue, Toronto, ON',
    image: 'restaurant',
    category: 'Restaurants',
    website: 'https://aloetterestaurant.com/',
    verifiedPlace: true,
  },
  {
    id: 'joey',
    name: 'JOEY King St',
    kind: 'Restaurant',
    city: 'Toronto',
    address: '20 King Street West, Toronto, ON',
    image: 'restaurant',
    category: 'Restaurants',
    website: 'https://joeyrestaurants.com/',
    verifiedPlace: true,
  },
  {
    id: 'rogerscentre',
    name: 'Rogers Centre',
    kind: 'Sports & entertainment',
    city: 'Toronto',
    address: '1 Blue Jays Way, Toronto, ON',
    image: 'arena',
    category: 'Sports',
    website: 'https://www.mlb.com/bluejays/ballpark',
    verifiedPlace: true,
  },
  {
    id: 'history',
    name: 'HISTORY',
    kind: 'Live music venue',
    city: 'Toronto',
    address: '1663 Queen Street East, Toronto, ON',
    image: 'concert',
    category: 'Music',
    website: 'https://www.historytoronto.com/',
    verifiedPlace: true,
  },
  {
    id: 'stlawrence',
    name: 'St. Lawrence Market',
    kind: 'Market',
    city: 'Toronto',
    address: '93 Front Street East, Toronto, ON',
    image: 'distillery',
    category: 'Markets',
    website: 'https://www.stlawrencemarket.com/',
    verifiedPlace: true,
  },
  {
    id: 'drake',
    name: 'The Drake Hotel',
    kind: 'Restaurant & live events',
    city: 'Toronto',
    address: '1150 Queen Street West, Toronto, ON',
    image: 'restaurant',
    category: 'Nightlife',
    website: 'https://www.thedrake.ca/',
    verifiedPlace: true,
  },
  {
    id: 'wynwood',
    name: 'Wynwood Walls',
    kind: 'Art attraction',
    city: 'Miami',
    address: '2516 NW 2nd Avenue, Miami, FL',
    image: 'distillery',
    category: 'Arts',
    website: 'https://thewynwoodwalls.com/',
    verifiedPlace: true,
  },
  {
    id: 'kaseya',
    name: 'Kaseya Center',
    kind: 'Arena & events',
    city: 'Miami',
    address: '601 Biscayne Boulevard, Miami, FL',
    image: 'arena',
    category: 'Sports',
    website: 'https://www.kaseyacenter.com/',
    verifiedPlace: true,
  },
  {
    id: 'pamm',
    name: 'Pérez Art Museum Miami',
    kind: 'Art museum',
    city: 'Miami',
    address: '1103 Biscayne Boulevard, Miami, FL',
    image: 'distillery',
    category: 'Arts',
    website: 'https://www.pamm.org/',
    verifiedPlace: true,
  },
  {
    id: 'liv',
    name: 'LIV Nightclub',
    kind: 'Nightlife',
    city: 'Miami',
    address: '4441 Collins Avenue, Miami Beach, FL',
    image: 'concert',
    category: 'Nightlife',
    website: 'https://www.livnightclub.com/',
    verifiedPlace: true,
  },
  {
    id: 'mayami',
    name: 'Mayami Wynwood',
    kind: 'Restaurant & nightlife',
    city: 'Miami',
    address: '127 NW 23rd Street, Miami, FL',
    image: 'restaurant',
    category: 'Restaurants',
    website: 'https://www.mayamiwynwood.com/',
    verifiedPlace: true,
  },
  {
    id: 'doya',
    name: 'DOYA',
    kind: 'Restaurant',
    city: 'Miami',
    address: 'Wynwood, Miami, FL',
    image: 'restaurant',
    category: 'Restaurants',
    website: 'https://www.doyarestaurant.com/',
    verifiedPlace: true,
  },
  {
    id: 'bayside',
    name: 'Bayside Marketplace',
    kind: 'Shopping & waterfront',
    city: 'Miami',
    address: '401 Biscayne Boulevard, Miami, FL',
    image: 'distillery',
    category: 'Experiences',
    website: 'https://www.baysidemarketplace.com/',
    verifiedPlace: true,
  },
  {
    id: 'arsht',
    name: 'Adrienne Arsht Center',
    kind: 'Performing arts venue',
    city: 'Miami',
    address: '1300 Biscayne Boulevard, Miami, FL',
    image: 'concert',
    category: 'Arts',
    website: 'https://www.arshtcenter.org/',
    verifiedPlace: true,
  },
  {
    id: 'granville',
    name: 'Granville Island Public Market',
    kind: 'Market',
    city: 'Vancouver',
    address: 'Granville Island, Vancouver, BC',
    image: 'distillery',
    category: 'Markets',
    website: 'https://granvilleisland.com/',
    verifiedPlace: true,
  },
  {
    id: 'rogersarena',
    name: 'Rogers Arena',
    kind: 'Arena & events',
    city: 'Vancouver',
    address: '800 Griffiths Way, Vancouver, BC',
    image: 'arena',
    category: 'Sports',
    website: 'https://rogersarena.com/',
    verifiedPlace: true,
  },
  {
    id: 'scienceworld',
    name: 'Science World',
    kind: 'Science museum',
    city: 'Vancouver',
    address: '1455 Quebec Street, Vancouver, BC',
    image: 'distillery',
    category: 'Experiences',
    website: 'https://www.scienceworld.ca/',
    verifiedPlace: true,
  },
  {
    id: 'vag',
    name: 'Vancouver Art Gallery',
    kind: 'Art museum',
    city: 'Vancouver',
    address: '750 Hornby Street, Vancouver, BC',
    image: 'distillery',
    category: 'Arts',
    website: 'https://www.vanartgallery.bc.ca/',
    verifiedPlace: true,
  },
  {
    id: 'commodore',
    name: 'Commodore Ballroom',
    kind: 'Live music venue',
    city: 'Vancouver',
    address: '868 Granville Street, Vancouver, BC',
    image: 'concert',
    category: 'Music',
    website: 'https://www.commodoreballroom.com/',
    verifiedPlace: true,
  },
  {
    id: 'hammarket',
    name: 'Hamilton Farmers’ Market',
    kind: 'Market',
    city: 'Hamilton',
    address: '35 York Boulevard, Hamilton, ON',
    image: 'distillery',
    category: 'Markets',
    website: 'https://hamiltonfarmersmarket.ca/',
    verifiedPlace: true,
  },
  {
    id: 'agh',
    name: 'Art Gallery of Hamilton',
    kind: 'Art museum',
    city: 'Hamilton',
    address: '123 King Street West, Hamilton, ON',
    image: 'distillery',
    category: 'Arts',
    website: 'https://www.artgalleryofhamilton.com/',
    verifiedPlace: true,
  },
  {
    id: 'westdale',
    name: 'The Westdale',
    kind: 'Cinema & events',
    city: 'Hamilton',
    address: '1014 King Street West, Hamilton, ON',
    image: 'concert',
    category: 'Arts',
    website: 'https://www.thewestdale.ca/',
    verifiedPlace: true,
  },
  {
    id: 'mcmaster',
    name: 'McMaster University',
    kind: 'Campus',
    city: 'Hamilton',
    address: '1280 Main Street West, Hamilton, ON',
    image: 'arena',
    category: 'Experiences',
    website: 'https://www.mcmaster.ca/',
    verifiedPlace: true,
  },
  {
    id: 'msg',
    name: 'Madison Square Garden',
    kind: 'Arena & events',
    city: 'New York',
    address: '4 Pennsylvania Plaza, New York, NY',
    image: 'arena',
    category: 'Sports',
    website: 'https://www.msg.com/madison-square-garden',
    verifiedPlace: true,
  },
  {
    id: 'met',
    name: 'The Metropolitan Museum of Art',
    kind: 'Art museum',
    city: 'New York',
    address: '1000 Fifth Avenue, New York, NY',
    image: 'distillery',
    category: 'Arts',
    website: 'https://www.metmuseum.org/',
    verifiedPlace: true,
  },
  {
    id: 'bryant',
    name: 'Bryant Park',
    kind: 'Park & seasonal events',
    city: 'New York',
    address: 'New York, NY',
    image: 'distillery',
    category: 'Experiences',
    website: 'https://bryantpark.org/',
    verifiedPlace: true,
  },
  {
    id: 'elsewhere',
    name: 'Elsewhere',
    kind: 'Live music venue',
    city: 'New York',
    address: '599 Johnson Avenue, Brooklyn, NY',
    image: 'concert',
    category: 'Nightlife',
    website: 'https://www.elsewhere.club/',
    verifiedPlace: true,
  },
];
DATA.places.push(...ADDITIONAL_PLACES);
// Historic mock events without verified venue associations do not link to an unrelated place.
DATA.events.forEach((e) => {
  if (e.id === 'magic' || e.id === 'concert') e.venue = null;
});
DATA.events = DATA.events.filter((e) => e.id !== 'dinner');
DATA.places.forEach((p) => {
  if (!p.category)
    p.category =
      p.kind === 'Restaurant' ? 'Restaurants' : p.kind === 'Performing arts venue' ? 'Arts' : 'Experiences';
  if (!p.address) p.address = p.city + ', Canada';
});
const CITIES = ['Toronto', 'Miami', 'Vancouver', 'Hamilton', 'New York'];
const HIGHLIGHT_PLACES = {
  Toronto: ['cabana', 'aloette', 'bar', 'distillery', 'rogerscentre', 'meridian'],
  Miami: ['mayami', 'wynwood', 'kaseya', 'pamm', 'liv', 'doya'],
  Vancouver: ['granville', 'rogersarena', 'scienceworld', 'commodore'],
  Hamilton: ['hammarket', 'agh', 'westdale', 'mcmaster'],
  'New York': ['met', 'bryant', 'msg', 'elsewhere'],
};
function placesInCity() {
  return DATA.places.filter((p) => p.city === state.area);
}
function recommendedPlaces() {
  let order = HIGHLIGHT_PLACES[state.area] || [];
  return placesInCity().sort((a, b) => {
    const ai = order.indexOf(a.id),
      bi = order.indexOf(b.id);
    return (ai < 0 ? 99 : ai) - (bi < 0 ? 99 : bi);
  });
}
function safeText(t) {
  return String(t || '').replace(
    /[&<>"']/g,
    (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[m],
  );
}
function changeCity(city) {
  state.area = city;
  state.searchKind = 'All';
  state.followQuery = '';
  state.nearbyPlaceQuery = '';
  state.nearbyTab = 'Live';
  state.filter = 'For You';
  state.query = '';
  signal('Explore city: ' + city);
  go('explore');
}
function placeTile(p) {
  return `<div class="venue-card"><button class="venue-photo" onclick="push('place',{place:'${p.id}',placeTab:'Overview'})" aria-label="Open ${safeText(p.name)}" style="background-image:url('${img(p.image)}')"><span class="tile-caption">${safeText(p.name)}<small>${safeText(p.kind)}</small></span></button><div class="venue-actions"><button class="venue-open" onclick="push('place',{place:'${p.id}',placeTab:'Overview'})">${safeText(p.name)}</button><button class="follow ${state.following.includes(p.id) ? 'followed' : ''}" onclick="follow('${p.id}')">${state.following.includes(p.id) ? '✓ Following' : '+ Follow'}</button></div></div>`;
}
function placeListItem(p, showFollow = true) {
  return `<div class="venue-listitem"><button class="venue-mini" onclick="push('place',{place:'${p.id}',placeTab:'Overview'})"><img src="${img(p.image)}" alt="Illustrative image"><span class="grow"><b>${safeText(p.name)}</b><small>${safeText(p.kind)} · ${safeText(p.city)}</small></span></button>${showFollow ? `<button class="follow ${state.following.includes(p.id) ? 'followed' : ''}" onclick="follow('${p.id}')">${state.following.includes(p.id) ? '✓ Following' : '+ Follow'}</button>` : ''}</div>`;
}
const state = {
  searchKind: 'All',
  eventFilter: 'All',
  savedTab: 'Saved',
  sort: 'Hot',
  posts: [],
  route: 'explore',
  stack: [],
  theme: 'light',
  filter: 'For You',
  event: 'winter',
  place: 'distillery',
  placeTab: 'Overview',
  nearbyTab: 'Live',
  nearbyPlaceQuery: '',
  followQuery: '',
  radius: '3 km',
  query: '',
  following: ['distillery', 'bar', 'meridian', 'cabana', 'aloette'],
  saved: [],
  interested: [],
  interests: ['Live music', 'Food', 'Experiences'],
  auth: false,
  composerScope: 'event',
  draft: '',
  area: 'Toronto',
  signals: [],
  pending: null,
};
function action(label, fn, kind = 'secondary') {
  return `<button class="${kind}" onclick="${fn}">${label}</button>`;
}

// Keep route context and scroll position separate from member actions (save, follow, post).
const bodyPane = document.getElementById('phoneBody');
function snapshot() {
  const {
    route,
    event,
    place,
    placeTab,
    nearbyTab,
    query,
    filter,
    area,
    eventFilter,
    thread,
    threadScope,
    searchKind,
    followQuery,
    nearbyPlaceQuery,
  } = state;
  return {
    route,
    event,
    place,
    placeTab,
    nearbyTab,
    query,
    filter,
    area,
    eventFilter,
    thread,
    threadScope,
    searchKind,
    followQuery,
    nearbyPlaceQuery,
    scroll: bodyPane.scrollTop,
  };
}
function push(route, params = {}) {
  if (state.route === 'auth') state.pending = null;
  state.stack.splice(depth, Infinity, snapshot());
  history.pushState({ depth: ++depth }, '', '#' + route);
  go(route, params);
}
function go(route, params = {}) {
  Object.assign(state, params, { route });
  history.replaceState({ depth }, '', '#' + route);
  render();
  bodyPane.scrollTop = params.scroll || 0;
  bodyPane.focus({ preventScroll: true });
}
function back() {
  if (depth) history.back();
  else go('explore');
}
let depth = 0;
history.replaceState({ depth }, '', location.pathname + location.search);
window.addEventListener('popstate', (e) => {
  state.stack[depth] = snapshot();
  depth = e.state?.depth || 0;
  const previous = state.stack[depth];
  const resume = state.route === 'auth' && state.auth ? state.pending : null;
  state.pending = null;
  if (previous) go(previous.route, previous);
  else go('explore');
  resume?.();
});
function signal(s) {
  state.signals.unshift(s);
  state.signals = state.signals.slice(0, 6);
}
function requireAuth(after) {
  if (state.auth) {
    after();
    return;
  }
  state.pending = after;
  push('auth');
}
function saved(id) {
  requireAuth(() => {
    state.saved = state.saved.includes(id) ? state.saved.filter((x) => x !== id) : [...state.saved, id];
    signal(`${state.saved.includes(id) ? 'Saved' : 'Unsaved'} ${id}`);
    render();
  });
}
function follow(id) {
  requireAuth(() => {
    state.following = state.following.includes(id)
      ? state.following.filter((x) => x !== id)
      : [...state.following, id];
    signal(`${state.following.includes(id) ? 'Followed' : 'Unfollowed'} ${id}`);
    render();
  });
}
function interested(id) {
  requireAuth(() => {
    state.interested = state.interested.includes(id)
      ? state.interested.filter((x) => x !== id)
      : [...state.interested, id];
    render();
  });
}
function setTheme(t) {
  state.theme = t;
  render();
}
function screenExplore() {
  const p = recommendedPlaces();
  const c = state.filter;
  const isEventArea = state.area === 'Toronto';
  const mosaic =
    c === 'Places' || c === 'Restaurants' || c === 'Nightlife' || c === 'Arts' || c === 'Sports'
      ? p.filter((x) => c === 'Places' || x.category === c).slice(0, 6)
      : p.slice(0, 6);
  const selected = mosaic;
  const cards = selected
    .slice(0, 3)
    .map(
      (v, i) =>
        `<button class="photo ${i === 0 ? 'tall' : ''}" style="background-image:url('${img(v.image)}')" onclick="push('place',{place:'${v.id}',placeTab:'Overview'})"><div class="tile-caption">${safeText(v.name)}<small>${safeText(v.kind)}</small></div></button>`,
    )
    .join('');
  return `<div class="appbar"><span class="appbrand">Loca</span><span><button class="appicon" aria-label="Search" onclick="push('search')">⌕</button><button class="appicon" aria-label="Activity" onclick="push('activity')">♧</button></span></div>
 <button class="citybutton" onclick="push('city-picker')">⌖ &nbsp; ${safeText(state.area)} <span>⌄ &nbsp; Explore another city</span></button>
 <div class="searchpill" onclick="push('search')">⌕ &nbsp; Search events, restaurants, venues…</div>
 ${state.area === 'Toronto' ? `<button class="nearbyhint" style="width:100%;border:0;text-align:left" onclick="push('nearby')"><div><strong>What's happening near you?</strong><small>Discover local conversations and places →</small></div><span>›</span></button>` : ''}
 <div class="secrow"><h3>For you</h3><button class="see" onclick="push('follow-places')">Find places to follow →</button></div>
 <div class="chiprow">${['For You', 'Events', 'Restaurants', 'Nightlife', 'Arts', 'Sports', 'Places'].map((x) => `<button class="filterchip ${c === x ? 'selected' : ''}" onclick="state.filter='${x}';signal('Explore category: ${x}');render()">${x}</button>`).join('')}</div>
 ${isEventArea && ['For You', 'Events'].includes(c) ? `<div class="mosaic"><button class="photo tall" style="background-image:url('${img('distillery')}')" onclick="push('event',{event:'winter'})"><div class="tile-caption">Distillery Winter Village<small>Seasonal experience · Check dates</small></div></button><button class="photo" style="background-image:url('${img('magic')}')" onclick="push('event',{event:'magic'})"><div class="tile-caption">Visions of Magic<small>Immersive experience</small></div></button><button class="photo" style="background-image:url('${img('restaurant')}')" onclick="push('place',{place:'cabana',placeTab:'Overview'})"><div class="tile-caption">Cabana Toronto<small>Follow the venue</small></div></button></div>` : `<div class="mosaic">${cards || '<div class="notice" style="grid-column:1/-1">No listings in this category. Try another category or city.</div>'}</div>`}
 <div class="secrow"><h3>Places to follow</h3><button class="see" onclick="push('follow-places')">See all →</button></div>
 <p class="caption" style="margin:0 0 9px">Follow restaurants and venues to find them again.</p>
 <div class="venue-grid">${p.slice(0, 4).map(placeTile).join('')}</div>
 ${
   isEventArea
     ? `<div class="secrow" style="margin-top:18px"><h3>Experiences & events</h3><button class="see" onclick="push('events')">See all →</button></div><div class="cardlist">${DATA.events
         .slice(0, 3)
         .map(
           (e) =>
             `<button class="eventrow" onclick="push('event',{event:'${e.id}'})"><img src="${img(e.image)}" alt="Illustrative experience art"><span class="info"><strong>${safeText(e.name)}</strong><small>${safeText(e.kind)}</small><small>${safeText(e.where)}</small></span></button>`,
         )
         .join('')}</div>`
     : `<div class="notice" style="margin-top:16px"><b>Explore ${safeText(state.area)}</b><p class="caption" style="margin-top:5px">These are real venue examples. Event schedules, live attendance and current discussions need connected sources.</p></div>`
 }
 <div class="notice" style="margin-top:16px"><b>Try another city</b><p class="caption" style="margin:4px 0 8px">Discover venues in Miami, Vancouver, Hamilton or New York without being there.</p><button class="secondary" onclick="push('city-picker')">Choose a city →</button></div>`;
}
function screenEvents() {
  let a = state.area === 'Toronto' ? DATA.events : [];
  return `<div class="appbar"><button class="back" onclick="back()">‹</button><span class="app-title">Events</span><button class="appicon" onclick="push('search')">⌕</button></div><div class="chiprow">${['All', 'Music', 'Experiences', 'Food'].map((x) => `<button class="filterchip ${state.eventFilter === x ? 'selected' : ''}" onclick="state.eventFilter='${x}';render()">${x}</button>`).join('')}</div><div class="cardlist">${a
    .filter(
      (x) =>
        !['Music', 'Experiences', 'Food'].includes(state.eventFilter) || x.tags.includes(state.eventFilter),
    )
    .map(
      (e) =>
        `<div class="eventrow" onclick="push('event',{event:'${e.id}'})"><img src="${img(e.image)}" alt="Illustrative event media"/><div class="info"><strong>${e.name}</strong><small>${e.kind}</small><small>${e.where}</small></div></div>`,
    )
    .join(
      '',
    )}</div><p class="caption" style="margin-top:14px">${a.length ? 'Listings are sample experiences. Verify details before attending.' : 'No verified event catalogue connected for this city. Browse locations or choose Toronto for sample events.'}</p>`;
}
function screenEvent() {
  let e = DATA.events.find((x) => x.id === state.event) || DATA.events[0];
  return `<div class="backrow"><button class="back" onclick="back()">‹</button><span class="micro">Event</span><button class="appicon" onclick="saved('${e.id}')">${state.saved.includes(e.id) ? '♥' : '♡'}</button></div><div class="hero" style="background-image:url('${img(e.image)}')"><div class="hero-tag">${e.kind}</div></div><div class="phoneh1">${e.name}</div><div class="metarow">◷ ${e.date}</div><div class="metarow">⌖ ${e.where}</div><div class="actionrow">${action('Get tickets / details ↗', "push('provider')", 'primary')}${action(state.saved.includes(e.id) ? 'Saved ✓' : 'Save', `saved('${e.id}')`, 'secondary')}</div><button class="outlineblock" onclick="interested('${e.id}')">${state.interested.includes(e.id) ? '✓ Interested' : '◎ Interested'} <span class="micro">  ·  Not proof of attendance</span></button><div class="event-social"><div class="secrow"><h3>Conversation</h3><button class="see" onclick="push('event-discussion')">See all →</button></div><p class="caption">Ask questions, make plans or connect with others interested in this event.</p><div class="promptrow">${['Going solo?', 'Ask a question', 'Make plans'].map((x) => `<button class="prompt" onclick="startCompose('event','${x}')">${x}</button>`).join('')}</div><div class="feedpost" onclick="push('event-discussion')"><span class="user">@maya · sample post</span><p>Thinking of going. Any recommendations for what to see first?</p><span class="reply">◉ Read discussion</span></div></div>${e.venue ? `<button class="outlineblock" style="margin-top:5px" onclick="push('place',{place:'${e.venue}'})">View venue community →</button>` : ''}`;
}
function screenDiscussion() {
  const e = DATA.events.find((x) => x.id === state.event) || DATA.events[0];
  return `<div class="backrow"><button class="back" onclick="back()">‹</button><strong>Conversations</strong><span class="micro">Event</span></div><p class="caption">${e.name}</p><div class="promptrow">${['Going solo?', 'Ask a question', 'Make plans'].map((x) => `<button class="prompt" onclick="startCompose('event','${x}')">${x}</button>`).join('')}</div>${submitted('event')}${['Has anyone attended something similar before?', 'I’m interested but may be going on my own. Any tips?', 'Does anyone know the best time to arrive?'].map((t, i) => `<div class="feedpost" onclick="push('local-thread',{thread:this.querySelector('p').textContent,threadScope:state.route==='place-posts'?'place':state.route==='event-discussion'?'event':'nearby'})"><span class="user">@${['maya', 'noah', 'alex'][i]} · example</span><p>${t}</p><div class="reply"><span>♡ Useful</span><span>◉ Reply</span><span>•••</span></div></div>`).join('')}<button class="primary" style="width:100%" onclick="startCompose('event','Ask a question')">+ Start a conversation</button>`;
}
function screenProvider() {
  const e = DATA.events.find((x) => x.id === state.event) || DATA.events[0];
  return `<div class="backrow"><button class="back" onclick="back()">‹</button><span class="app-title">Continue to tickets</span></div><div class="notice"><strong>You're leaving Loca</strong><p class="caption" style="margin-top:7px">${e.provider === 'Official organizer' ? 'You will open the official organizer’s website.' : `You will open ${e.provider}.`} You can come back to Loca for discussions and saved plans.</p></div><p class="caption" style="margin:18px 0">Prototype only: no live ticketing URL is configured for this sample. Production must resolve a verified official HTTPS link.</p>${action('Stay in Loca', 'back()', 'secondary')}`;
}
function screenPlace() {
  let p = DATA.places.find((x) => x.id === state.place) || DATA.places[0];
  let tab = state.placeTab;
  const events = DATA.events.filter((e) => e.venue === p.id);
  return `<div class="backrow"><button class="back" onclick="back()">‹</button><span class="micro">Place</span><button class="appicon" onclick="saved('place:${p.id}')">${state.saved.includes('place:' + p.id) ? '♥' : '♡'}</button></div><div class="hero" style="height:190px;background-image:url('${img(p.image)}')"></div><div class="phoneh1">${safeText(p.name)}</div><div class="metarow">⌖ ${safeText(p.city)} · ${safeText(p.kind)}</div><div class="metarow">${safeText(p.address || '')}</div><div class="actionrow">${action(state.following.includes(p.id) ? '✓ Following' : '+ Follow location', `follow('${p.id}')`, 'primary')}${action('Ask a question', "startCompose('place','Ask a question')", 'secondary')}</div>
 <div class="seg">${['Overview', 'Events', 'Discussion'].map((x) => `<button class="${tab === x ? 'active' : ''}" onclick="state.placeTab='${x}';render()">${x}</button>`).join('')}</div>
 ${
   tab === 'Overview'
     ? `<div class="secrow"><h3>Keep up with this place</h3></div><p class="caption">Follow to see future events and discussions from this restaurant, venue or location. You don't have to be here to follow.</p><div class="secrow" style="margin-top:18px"><h3>Events</h3><button class="see" onclick="state.placeTab='Events';render()">See all →</button></div>${events.length ? events.map((e) => `<div class="eventrow" onclick="push('event',{event:'${e.id}'})"><img src="${img(e.image)}" alt="Illustrative experience"><span class="info"><strong>${safeText(e.name)}</strong><small>${safeText(e.kind)}</small></span></div>`).join('') : '<div class="notice">No verified events are loaded for this venue yet.</div>'}<div class="secrow" style="margin-top:18px"><h3>Conversations</h3><button class="see" onclick="state.placeTab='Discussion';render()">See all →</button></div><div class="notice">Community discussions will appear here when users post. This preview uses sample content only.</div>`
     : tab === 'Events'
       ? events.length
         ? events
             .map(
               (e) =>
                 `<div class="eventrow" onclick="push('event',{event:'${e.id}'})"><img src="${img(e.image)}" alt="Illustrative experience"><span class="info"><strong>${safeText(e.name)}</strong><small>${safeText(e.date)}</small></span></div>`,
             )
             .join('')
         : '<div class="notice">No current event listings in the demo. Following this location is still available.</div>'
       : `<div class="notice"><b>Community discussions</b><p class="caption">Questions, tips and local updates about this place will show here. This demo does not invent live posts.</p></div>${action('View discussions', "push('place-posts')")}${action('Ask about this location', "startCompose('place','Ask a question')", 'primary')}`
 }
 ${p.website ? `<button class="outlineblock" style="margin-top:15px" onclick="openOfficial('${p.id}')">Official website ↗</button>` : ''}`;
}
function screenPlacePosts() {
  return `<div class="backrow"><button class="back" onclick="back()">‹</button><span class="app-title">Place discussions</span></div><div class="seg">${['Hot', 'New', 'Top'].map((x, i) => `<button class="${state.sort === x ? 'active' : ''}" onclick="state.sort='${x}';render()">${x}</button>`).join('')}</div>${submitted('place')}${[
    'Tips for visiting this weekend?',
    'What’s a good place to eat nearby?',
    'Is the venue accessible from transit?',
  ]
    .sort((a, b) =>
      state.sort === 'New' ? b.localeCompare(a) : state.sort === 'Top' ? a.localeCompare(b) : 0,
    )
    .map(
      (t, i) =>
        `<div class="feedpost" onclick="push('local-thread',{thread:this.querySelector('p').textContent,threadScope:state.route==='place-posts'?'place':state.route==='event-discussion'?'event':'nearby'})"><div class="user">@${['torontolocal', 'foodlover', 'frequentvisitor'][i]} · example</div><p>${t}</p><div class="reply">♡ &nbsp; ◉ Replies &nbsp; ···</div></div>`,
    )
    .join(
      '',
    )}<button class="primary" style="width:100%" onclick="startCompose('place','Ask a question')">Create a place post</button>`;
}
function screenNearby() {
  const live = state.nearbyTab === 'Live',
    posts = state.nearbyTab === 'Posts',
    remote = state.area !== 'Toronto';
  const nearbyPlaces = placesInCity().filter(
    (p) =>
      !state.nearbyPlaceQuery ||
      [p.name, p.kind, p.category].some((x) =>
        String(x).toLowerCase().includes(state.nearbyPlaceQuery.toLowerCase()),
      ),
  );
  return `<div class="appbar"><span class="app-title">Nearby</span><button class="appicon" onclick="push('city-picker')">⌖</button></div>
 <div class="nearbyhint"><div><strong>Browse area: ${safeText(state.area)}</strong><small>${remote ? 'Browsing remotely · no location confirmation' : 'Sample Toronto area · not live GPS'}</small></div><button class="secondary" onclick="push('city-picker')" style="padding:6px 9px">Change</button></div>
 <div class="seg">${['Live', 'Posts', 'Places'].map((x) => `<button class="${state.nearbyTab === x ? 'active' : ''}" onclick="state.nearbyTab='${x}';render()">${x}</button>`).join('')}</div>
 ${!remote && (live || posts) ? `<div class="row-spaced"><span class="micro">Conversation radius</span><button class="secondary" onclick="changeRadius()" style="padding:7px 10px">${state.radius} ⌄</button></div>` : ''}
 ${live ? submitted('live') : posts ? submitted('nearby') : ''}${live ? (remote ? `<div class="notice"><b>No live activity available here</b><p class="caption">You're browsing ${safeText(state.area)} remotely. Loca should not suggest these people are physically near you.</p><button class="secondary" onclick="state.nearbyTab='Places';render()">Explore places instead →</button></div>` : `<div class="notice"><b>Local live updates</b><p class="caption">The real app will show consented, recent messages within your selected radius. This sample contains no verified live activity.</p></div><div class="feedpost"><span class="user">Example prompt only</span><p>Anyone know what’s happening by the waterfront this evening?</p><span class="reply">Sample, not a live post</span></div>${action('Share a live update', "startCompose('live','Share an update')", 'primary')}`) : ''}
 ${posts ? (remote ? `<div class="notice"><b>No local posts loaded</b><p class="caption">Live radius posts aren't available for a remotely selected city in this demo.</p><button class="secondary" onclick="state.nearbyTab='Places';render()">Browse ${safeText(state.area)} places</button></div>` : `${['Where are the best late-night restaurants?', 'Anything happening around Queen West tonight?'].map((x) => `<div class="feedpost" onclick="push('local-thread',{thread:this.querySelector('p').textContent,threadScope:state.route==='place-posts'?'place':state.route==='event-discussion'?'event':'nearby'})"><span class="user">Example nearby post</span><p>${x}</p><span class="reply">Read sample discussion →</span></div>`).join('')}${action('+ Ask nearby', "startCompose('nearby','Ask a question')", 'primary')}`) : ''}
 ${state.nearbyTab === 'Places' ? `<div class="secrow"><h3>Explore places in ${safeText(state.area)}</h3><button class="see" onclick="push('follow-places')">Follow places →</button></div><input class="input" placeholder="Search restaurants, venues, attractions" aria-label="Search nearby places" value="${safeText(state.nearbyPlaceQuery)}" oninput="state.nearbyPlaceQuery=this.value;render();const t=document.querySelector('#phoneBody input');t.focus();t.setSelectionRange(t.value.length,t.value.length)"/><p class="caption" style="margin-bottom:10px">Browse by city. These aren't verified as physically nearby without permission.</p>${nearbyPlaces.length ? nearbyPlaces.map((p) => placeListItem(p)).join('') : '<div class="notice">No matching places in this sample. Try another search.</div>'}` : ''}`;
}
function screenThread() {
  return `<div class="backrow"><button class="back" onclick="back()">‹</button><span class="app-title">Discussion</span></div><div class="feedpost"><span class="user">@localviewer · sample</span><p>${safeText(state.thread)}</p><div class="reply">♥ Helpful &nbsp; ◉ Comments &nbsp; •••</div></div><div class="feedpost"><span class="user">@visitingtoronto · sample reply</span><p>Try checking upcoming events and local venue calendars too.</p></div>${action('Reply', "startCompose(state.threadScope,'Reply')", 'primary')}`;
}
function screenCreate() {
  return `<div class="appbar"><span class="app-title">Post</span><button class="appicon" onclick="back()">✕</button></div><p class="caption" style="margin-bottom:14px">What would you like to share?</p>${[
    ['Ask about an event', 'event', 'Questions, solo plans and event updates'],
    ['Post to a place', 'place', 'Tips and questions for a restaurant or venue'],
    ['Post nearby', 'nearby', 'Discussion in your local radius'],
    ['Send live update', 'live', 'Short-lived local update'],
    ['Suggest an event', 'submission', 'Submit a listing for review'],
  ]
    .map(
      ([label, scope, desc]) =>
        `<div class="item" onclick="startCompose('${scope}','${label}')"><span style="font-size:22px">${scope === 'event' ? '▤' : scope === 'place' ? '⌖' : scope === 'live' ? '◉' : '＋'}</span><div class="grow"><b>${label}</b><small>${desc}</small></div><span>›</span></div>`,
    )
    .join(
      '',
    )}<div class="notice" style="margin-top:14px">Explore is where you discover. The plus button is only for contributing content.</div>`;
}
function startCompose(scope, prompt) {
  if (state.route === 'create' && scope === 'place' && !placesInCity().some((p) => p.id === state.place))
    state.place = recommendedPlaces()[0].id;
  if (state.route === 'create' && scope === 'event' && state.area !== 'Toronto') {
    push('events');
    return;
  }
  state.composerScope = scope;
  state.draft = '';
  state.prompt = prompt;
  requireAuth(() => push('composer'));
}
function screenComposer() {
  return `<div class="backrow"><button class="back" onclick="back()">‹</button><span class="app-title">Create ${state.composerScope === 'event' ? 'event discussion' : state.composerScope === 'place' ? 'place post' : state.composerScope === 'live' ? 'live update' : state.composerScope === 'submission' ? 'event suggestion' : 'nearby post'}</span></div><label>Posting to</label><div class="notice">${state.composerScope === 'event' ? safeText(DATA.events.find((e) => e.id === state.event)?.name) : state.composerScope === 'place' ? safeText(DATA.places.find((p) => p.id === state.place)?.name) : state.composerScope === 'live' ? 'Nearby · Live' : state.composerScope === 'submission' ? 'Event review queue' : 'Nearby · Posts'}</div>${state.composerScope === 'event' || state.composerScope === 'place' ? `<select class="input" aria-label="Choose destination" onchange="state[state.composerScope]=this.value;render()">${(state.composerScope === 'event' ? DATA.events : placesInCity()).map((record) => `<option value="${record.id}" ${record.id === state[state.composerScope] ? 'selected' : ''}>${safeText(record.name)}</option>`).join('')}</select>` : ''}<label style="margin-top:18px">Your message</label><textarea class="input" aria-label="Your message" placeholder="${safeText(state.prompt)}" oninput="state.draft=this.value">${safeText(state.draft)}</textarea>${action('Post', 'submitPost()', 'primary')}<p class="caption" style="margin-top:12px">Demo only. Messages stay in this tab and disappear on reload.</p>`;
}

function scopeId(scope) {
  return scope === 'event' ? state.event : scope === 'place' ? state.place : state.area;
}
function submitted(scope) {
  return state.posts
    .filter((p) => p.scope === scope && p.id === scopeId(scope))
    .map((p) => '<div class="feedpost"><b>You · demo</b><p>' + safeText(p.text) + '</p></div>')
    .join('');
}
function submitPost() {
  if (!state.draft.trim()) {
    const field = document.querySelector('textarea');
    field.setCustomValidity('Enter a message');
    field.reportValidity();
    field.oninput = () => {
      field.setCustomValidity('');
      state.draft = field.value;
    };
    return;
  }
  const scope = state.composerScope;
  state.posts.unshift({ scope, area: state.area, id: scopeId(scope), text: state.draft.trim() });
  state.draft = '';
  if (scope === 'submission') {
    go('activity');
    return;
  }
  go(scope === 'event' ? 'event-discussion' : scope === 'place' ? 'place-posts' : 'nearby', {
    nearbyTab: scope === 'live' ? 'Live' : 'Posts',
  });
}

function screenFollowing() {
  const items = DATA.places.filter((p) => state.following.includes(p.id));
  return `<div class="appbar"><span class="app-title">Following</span><button class="appicon" onclick="push('follow-places')">＋</button></div><p class="caption" style="margin-bottom:14px">Places you've chosen to keep up with, including restaurants and venues in different cities.</p><button class="outlineblock" onclick="push('follow-places')">＋ Find more places to follow →</button><div style="height:12px"></div>${items.length ? items.map((p) => placeListItem(p)).join('') : `<div class="notice">You're not following any places yet. Browse restaurants and venues to get started.</div>`}`;
}
function screenSaved() {
  const records = state.savedTab === 'Saved' ? state.saved : state.interested;
  return `<div class="appbar"><span class="app-title">Saved & plans</span></div><div class="seg">${['Saved', 'Interested'].map((t) => `<button class="${state.savedTab === t ? 'active' : ''}" onclick="state.savedTab='${t}';render()">${t}</button>`).join('')}</div>${records.length ? records.map((id) => `<div class="item" onclick="${id.startsWith('place:') ? `push('place',{place:'${id.slice(6)}'})` : `push('event',{event:'${id}'})`}"><span style="font-size:20px">♡</span><div class="grow"><b>${DATA.events.find((x) => x.id === id)?.name || DATA.places.find((p) => p.id === id.slice(6))?.name || 'Saved item'}</b><small>Open details</small></div></div>`).join('') : `<div class="notice">${state.savedTab === 'Saved' ? 'Nothing saved yet. Explore events and places, then tap Save to find them here.' : 'Tap Interested on an event to find it here.'}</div>`}`;
}
function screenActivity() {
  return `${submitted('submission')}<div class="appbar"><span class="app-title">Activity</span><button class="appicon" onclick="push('settings')">⚙</button></div><div class="item" onclick="push('event-discussion')"><span>◉</span><div class="grow"><b>Replies and conversations</b><small>When someone replies, open the exact thread.</small></div><span>›</span></div><div class="item" onclick="push('event',{event:'winter'})"><span>▣</span><div class="grow"><b>Saved event updates</b><small>Verify event changes before notifying users.</small></div><span>›</span></div><div class="notice" style="margin-top:18px">In a live product these notifications are generated from real activity, with opt-in settings and quiet hours.</div>`;
}
function screenSearch() {
  const kind = state.searchKind;
  const q = state.query.trim().toLowerCase();
  const scoped = DATA.places.filter((p) => p.city === state.area);
  const places = scoped.filter(
    (p) =>
      !q ||
      [p.name, p.kind, p.category, p.address].some((x) =>
        String(x || '')
          .toLowerCase()
          .includes(q),
      ),
  );
  const events =
    state.area === 'Toronto'
      ? DATA.events.filter((e) => !q || [e.name, e.where, e.kind].some((x) => x.toLowerCase().includes(q)))
      : [];
  const discussions = state.posts.filter(
    (p) => p.area === state.area && p.scope !== 'submission' && p.text.toLowerCase().includes(q),
  );
  return `<div class="backrow"><button class="back" onclick="back()">‹</button><span class="app-title">Search</span><button class="see" onclick="push('city-picker')">${safeText(state.area)} ⌄</button></div><input class="input" value="${safeText(state.query)}" placeholder="Restaurants, places, events…" aria-label="Search locations and events" oninput="state.query=this.value;render();const t=document.querySelector('#phoneBody input');t.focus();t.setSelectionRange(t.value.length,t.value.length)"/>
 <div class="chiprow">${['All', 'Events', 'Places', 'Discussions'].map((x) => `<button class="filterchip ${x === kind ? 'selected' : ''}" onclick="state.searchKind='${x}';render()">${x}</button>`).join('')}</div>
 ${kind === 'All' || kind === 'Places' ? `<div class="secrow"><h3>Places in ${safeText(state.area)}</h3><button class="see" onclick="push('follow-places')">Browse all →</button></div>${places.length ? places.map((p) => placeListItem(p)).join('') : '<div class="notice">No matching places found. Try a broader search or another city.</div>'}` : ''}
 ${kind === 'All' || kind === 'Events' ? `<div class="secrow" style="margin-top:16px"><h3>Events and experiences</h3></div>${events.length ? events.map((e) => `<div class="item" onclick="push('event',{event:'${e.id}'})"><img src="${img(e.image)}" alt="Illustrative event media"><div class="grow"><b>${safeText(e.name)}</b><small>${safeText(e.kind)}</small></div><span>›</span></div>`).join('') : '<p class="caption">No matching sample experiences.</p>'}` : ''}
 ${kind === 'All' || kind === 'Discussions' ? `<h3>Discussions</h3>${discussions.map((post) => `<div class="feedpost"><b>You · demo</b><p>${safeText(post.text)}</p></div>`).join('') || '<p class="caption">No matching conversations in this session.</p>'}` : ''}`;
}
function screenWelcome() {
  return `<div class="appbrand" style="margin:45px 0 20px;font-size:40px">Loca</div><h2 style="font-size:27px;line-height:1.1">Find what’s happening around you.</h2><p class="caption" style="font-size:14px;margin:16px 0 34px">Discover events and places, explore conversations, and make plans.</p>${action('Get started', "push('auth')", 'primary')}<div style="height:10px"></div>${action('Explore as guest', "go('explore')", 'secondary')}`;
}
function screenAuth() {
  return `<div class="backrow"><button class="back" onclick="back()">‹</button><span class="app-title">Join Loca</span></div><h2 style="margin:20px 0;font-size:23px">Sign in to take part</h2><p class="caption" style="margin-bottom:20px">Demo only. Choose a simulated sign-in to try saving, following and posting. No credentials are collected.</p>${[
    ['Continue with Apple', 'apple'],
    ['Continue with Google', 'google'],
    ['Continue with email', 'email'],
    ['TikTok login (requires approval)', 'tiktok'],
  ]
    .map(
      ([s, m]) =>
        `<button class="outlineblock" style="margin-bottom:10px;text-align:center" onclick="signInDemo('${m}')">${s}</button>`,
    )
    .join(
      '',
    )}<p class="caption">Instagram consumer login requires a separately verified capability. It is not enabled in this prototype.</p>`;
}
function signInDemo(method) {
  state.auth = true;
  signal(`Demo authenticated through ${method} path`);
  if (state.pending) {
    back();
  } else push('onboard');
}
function screenOnboard() {
  return `<div class="appbar"><span class="app-title">Choose your interests</span></div><p class="caption" style="margin-bottom:12px">Pick things you'd like to see. You can change this anytime.</p><div class="selectrow">${['Live music', 'Food', 'Experiences', 'Sports', 'Nightlife', 'Arts', 'Markets', 'Outdoors'].map((x) => `<button class="selection ${state.interests.includes(x) ? 'active' : ''}" onclick="state.interests=state.interests.includes('${x}')?state.interests.filter(a=>a!=='${x}'):[...state.interests,'${x}'];render()">${x}</button>`).join('')}</div>${action('Continue to Explore', "go('explore')", 'primary')}`;
}
function screenYou() {
  return `<div class="appbar"><span class="app-title">You</span><button class="appicon" onclick="push('settings')">⚙</button></div><div class="notice"><strong>${state.auth ? '@loca_member' : 'Browsing as a guest'}</strong><p class="caption">Manage interests, saved plans and followed places.</p></div>${[...(state.auth ? [] : [['Get started', 'welcome']]), ['Following', 'following'], ['Saved & plans', 'saved'], ['Activity', 'activity'], ['Settings', 'settings']].map(([label, route]) => `<div class="item" onclick="push('${route}')"><div class="grow"><b>${label}</b></div><span>›</span></div>`).join('')}`;
}
function screenSettings() {
  return `<div class="backrow"><button class="back" onclick="back()">‹</button><span class="app-title">Settings</span></div><h3>Appearance</h3><div class="selectrow"><button class="selection ${state.theme === 'light' ? 'active' : ''}" onclick="setTheme('light')">Light</button><button class="selection ${state.theme === 'dark' ? 'active' : ''}" onclick="setTheme('dark')">Dark</button></div><h3 style="margin-top:20px">Discover</h3><button class="outlineblock" onclick="push('city-picker')">Browsing ${safeText(state.area)} &nbsp; Change city →</button><div style="height:12px"></div>${action('Edit interests', "push('onboard')", 'secondary')}<div class="notice" style="margin-top:16px">Exploring another city does not change your verified GPS position or notifications area.</div><p><a href="./pilot/">Open the read-only Expo pilot</a></p>`;
}

function screenCityPicker() {
  return `<div class="backrow"><button class="back" onclick="back()">‹</button><span class="app-title">Explore a city</span></div><p class="caption" style="margin:2px 0 17px">Search and follow places in another city. No GPS required.</p>${CITIES.map((c) => `<button class="city-item" onclick="changeCity('${c}')"><span><b>${c}</b><small>${c === 'Miami' || c === 'New York' ? 'United States' : 'Canada'}</small></span><span>${state.area === c ? '✓' : '›'}</span></button>`).join('')}<div class="notice" style="margin-top:18px">City browsing is separate from your Nearby conversation radius and location verification.</div>`;
}
function screenFollowPlaces() {
  let q = state.followQuery.toLowerCase();
  let items = recommendedPlaces().filter(
    (p) => !q || [p.name, p.kind, p.category].some((x) => String(x).toLowerCase().includes(q)),
  );
  return `<div class="backrow"><button class="back" onclick="back()">‹</button><span class="app-title">Follow places</span><button class="see" onclick="push('city-picker')">${safeText(state.area)} ⌄</button></div><p class="caption" style="margin-bottom:12px">Follow restaurants, nightlife spots, event venues and attractions. You don't need to visit to follow.</p><input class="input" aria-label="Search places to follow" placeholder="Search places" value="${safeText(state.followQuery)}" oninput="state.followQuery=this.value;render();let t=document.querySelector('#phoneBody input');t.focus();t.setSelectionRange(t.value.length,t.value.length)"/><div class="secrow"><h3>Explore ${safeText(state.area)}</h3></div>${items.length ? items.map((p) => placeListItem(p)).join('') : '<div class="notice">No matching places in this demo.</div>'}<button class="outlineblock" style="margin-top:16px" onclick="push('following')">View all places you follow →</button>`;
}
function openOfficial(id) {
  const p = DATA.places.find((x) => x.id === id);
  if (p?.website && /^https:\/\//.test(p.website)) window.open(p.website, '_blank', 'noopener,noreferrer');
}

const ROUTE_RENDER = {
  explore: screenExplore,
  search: screenSearch,
  events: screenEvents,
  event: screenEvent,
  'event-discussion': screenDiscussion,
  provider: screenProvider,
  place: screenPlace,
  'place-posts': screenPlacePosts,
  nearby: screenNearby,
  'local-thread': screenThread,
  create: screenCreate,
  composer: screenComposer,
  following: screenFollowing,
  saved: screenSaved,
  activity: screenActivity,
  welcome: screenWelcome,
  auth: screenAuth,
  onboard: screenOnboard,
  you: screenYou,
  settings: screenSettings,
  'city-picker': screenCityPicker,
  'follow-places': screenFollowPlaces,
};
function changeRadius() {
  state.radius = state.radius === '3 km' ? '5 km' : state.radius === '5 km' ? '1 km' : '3 km';
  signal(`Nearby radius selected: ${state.radius}`);
  render();
}
function render() {
  const focused = document.activeElement;
  const focusKey = focused?.matches('button,[role=button]') ? focused.getAttribute('onclick') : null;
  const phone = document.getElementById('phone');
  phone.className = 'phone ' + (state.theme === 'dark' ? 'theme-dark' : '');
  document.getElementById('phoneBody').innerHTML = (ROUTE_RENDER[state.route] || screenExplore)();
  document.getElementById('bottomNav').innerHTML = [
    ['explore', '⌂', 'Explore'],
    ['nearby', '⌖', 'Nearby'],
    ['create', '＋', 'Post'],
    ['following', '♡', 'Following'],
    ['you', '◎', 'You'],
  ]
    .map(
      ([r, icon, label]) =>
        `<button class="navbtn ${state.route === r ? 'active' : ''}" onclick="push('${r}')">${r === 'create' ? `<span class="navplus">＋</span>` : `<span class="glyph">${icon}</span>`}${label}</button>`,
    )
    .join('');
  document.querySelector('#appearance').textContent = state.theme === 'light' ? 'Dark' : 'Light';
  const body = document.querySelector('#phoneBody');
  for (const item of body.querySelectorAll('div[onclick]')) {
    item.setAttribute('role', 'button');
    item.tabIndex = 0;
    item.onkeydown = (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        item.click();
      }
    };
  }
  for (const item of body.querySelectorAll('button:not([aria-label])')) {
    const label = {
      '‹': 'Back',
      '⌕': 'Search',
      '⌖': 'Choose city',
      '⚙': 'Settings',
      '＋': 'Find places to follow',
      '✕': 'Close',
      '♡': 'Save',
      '♥': 'Unsave',
    }[item.textContent.trim()];
    if (label) item.setAttribute('aria-label', label);
  }
  for (const button of document.querySelectorAll('.navbtn')) {
    button.setAttribute('aria-label', button.lastChild.textContent);
    if (button.classList.contains('active')) button.setAttribute('aria-current', 'page');
  }
  for (const button of body.querySelectorAll('.filterchip,.seg button,.selection')) {
    button.setAttribute('aria-pressed', String(button.matches('.selected,.active')));
  }
  for (const tile of body.querySelectorAll('.photo,.hero,.venue-photo')) {
    // Keep the same illustrated base under every crop, including offline and failed requests.
    const key = tile.style.backgroundImage.match(/media\/(\w+)/)?.[1];
    const hue = {
      distillery: '#a94e70',
      magic: '#415c9a',
      restaurant: '#b65f33',
      concert: '#754aae',
      arena: '#18726c',
      music: '#913c78',
    }[key];
    tile.style.backgroundImage += ', ' + fallback.replace('#cf6082', hue || '#cf6082');
  }
  for (const image of body.querySelectorAll('img')) {
    image.onerror = () => {
      image.onerror = null;
      image.src = placeholder;
    };
  }
  const active = body.querySelector('.chiprow .selected');
  if (active)
    active.parentElement.scrollLeft = Math.max(
      0,
      active.offsetLeft - active.parentElement.clientWidth + active.offsetWidth + 24,
    );
  if (focusKey && !focused.isConnected) {
    const replacement = [...phone.querySelectorAll('[onclick]')].find(
      (item) => item.getAttribute('onclick') === focusKey,
    );
    replacement?.focus({ preventScroll: true });
  }
  document.title = 'Loca · ' + (body.querySelector('.phoneh1,.app-title')?.textContent || state.route);
}
const fallback =
  'radial-gradient(circle at 70% 24%,#ffc290 0 9%,transparent 9.5%),linear-gradient(145deg,transparent 47%,#9f3558 47% 57%,transparent 57%),linear-gradient(35deg,#2a2449 45%,#cf6082 45%,#74396a)';
const placeholder =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 60"><path fill="#86375c" d="M0 0h80v60H0z"/><circle cx="55" cy="18" r="9" fill="#ffd39c"/><path fill="#312744" d="M0 48L30 20l50 35v5H0z"/></svg>',
  );
function img(name) {
  return './media/' + name + '.jpg';
}
render();
