// ── QuickNight - Find a spot tonight ─────────────────────────
(function () {
  'use strict';

  // ── Mock Data ────────────────────────────────────────────────
  const SPOT_IMAGES = [
    'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80',
    'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600&q=80',
    'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600&q=80',
    'https://images.unsplash.com/photo-1590490360182-c33d955f4e24?w=600&q=80',
    'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=600&q=80',
    'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=600&q=80',
    'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600&q=80',
    'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=600&q=80',
    'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600&q=80',
    'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=600&q=80',
    'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80',
    'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&q=80',
  ];

  const SPOT_NAMES = {
    hotel: [
      'The Velvet Room', 'Midnight Luxe', 'The Crimson Suite', 'Starlight Tower',
      'Noir Grand Hotel', 'The Sapphire', 'Dusk & Dawn', 'Obsidian Hotel',
    ],
    boutique: [
      'Maison Rouge', 'The Whisper House', 'Blush & Co.', 'Petit Paradis',
      'The Secret Garden', 'Lumière Boutique', 'The Rose Room', 'Chez Minuit',
    ],
    motel: [
      'Blue Moon Inn', 'The Rendezvous', 'Neon Nights Lodge', 'The Hideaway',
      'Starlit Motor Inn', 'The Alibi Motel', 'Sunset Motor Lodge', 'The Detour',
    ],
    airbnb: [
      'Downtown Loft', 'Skyline Studio', 'Cozy Hideout', 'Penthouse Escape',
      'The Private Suite', 'Urban Nest', 'Rooftop Retreat', 'City Lights Flat',
    ],
  };

  const AMENITIES_POOL = [
    'Late check-in', 'Early check-out', 'King bed', 'Hot tub', 'Room service',
    'Mini bar', 'Blackout curtains', 'Smart TV', 'Champagne on arrival',
    'Jacuzzi', 'Rooftop access', 'In-room dining', 'Sound-proofed',
    'Mood lighting', 'Rainfall shower', 'Balcony', 'City view', 'Free parking',
    'Express checkout', '24/7 front desk', 'Contactless entry', 'Free Wi-Fi',
  ];

  const NEIGHBORHOODS = [
    'Downtown', 'Midtown', 'Old Town', 'Riverside', 'Arts District',
    'West End', 'Harbor View', 'Uptown', 'SoHo', 'Central',
  ];

  // ── Helpers ──────────────────────────────────────────────────
  function rand(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
  function pick(arr) {
    return arr[rand(0, arr.length - 1)];
  }
  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = rand(0, i);
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function generateSpots(count) {
    const types = ['hotel', 'boutique', 'motel', 'airbnb'];
    const usedNames = new Set();
    const spots = [];

    for (let i = 0; i < count; i++) {
      const type = pick(types);
      let name;
      do {
        name = pick(SPOT_NAMES[type]);
      } while (usedNames.has(name));
      usedNames.add(name);

      const priceRanges = {
        hotel: [89, 299],
        boutique: [120, 350],
        motel: [45, 99],
        airbnb: [55, 180],
      };
      const [lo, hi] = priceRanges[type];

      const rating = (3.5 + Math.random() * 1.5).toFixed(1);
      const reviews = rand(12, 980);
      const distance = (0.2 + Math.random() * 8).toFixed(1);
      const amenities = shuffle(AMENITIES_POOL).slice(0, rand(4, 8));
      const isHot = Math.random() < 0.3;
      const isDeal = Math.random() < 0.2;

      spots.push({
        id: i,
        name,
        type,
        typeLabel: type === 'airbnb' ? 'Short-stay' : type.charAt(0).toUpperCase() + type.slice(1),
        neighborhood: pick(NEIGHBORHOODS),
        image: SPOT_IMAGES[i % SPOT_IMAGES.length],
        price: rand(lo, hi),
        rating: parseFloat(rating),
        reviews,
        distance: parseFloat(distance),
        amenities,
        isHot,
        isDeal,
        available: true,
        checkIn: 'Tonight, after 3 PM',
        checkOut: 'Tomorrow, 11 AM',
      });
    }
    return spots;
  }

  function starString(rating) {
    const full = Math.floor(rating);
    const half = rating - full >= 0.5;
    return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(5 - full - (half ? 1 : 0));
  }

  // ── Rendering ────────────────────────────────────────────────
  function renderCard(spot) {
    const badges = [];
    badges.push('<span class="badge badge-available">Available</span>');
    if (spot.isHot) badges.push('<span class="badge badge-hot">Hot</span>');
    if (spot.isDeal) badges.push('<span class="badge badge-deal">Deal</span>');

    return `
      <article class="spot-card" data-id="${spot.id}" data-type="${spot.type}">
        <div class="card-image" style="background-image:url('${spot.image}')">
          <div class="card-badges">${badges.join('')}</div>
        </div>
        <div class="card-body">
          <h3>${spot.name}</h3>
          <div class="card-type">${spot.typeLabel} &middot; ${spot.neighborhood}</div>
          <div class="card-meta">
            <span class="meta-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
              ${spot.distance} mi
            </span>
            <span class="meta-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14 2 9.27l6.91-1.01z"/></svg>
              ${spot.rating} (${spot.reviews})
            </span>
          </div>
          <div class="card-footer">
            <div class="price">$${spot.price} <small>/night</small></div>
            <div class="stars">${starString(spot.rating)}</div>
          </div>
          <button class="card-cta">Book Tonight</button>
        </div>
      </article>
    `;
  }

  function renderModal(spot) {
    return `
      <div class="modal-image" style="background-image:url('${spot.image}')"></div>
      <div class="modal-details">
        <h2>${spot.name}</h2>
        <div class="modal-type">${spot.typeLabel} &middot; ${spot.neighborhood}</div>
        <div class="modal-amenities">
          ${spot.amenities.map(a => `<span class="amenity-tag">${a}</span>`).join('')}
        </div>
        <div class="modal-info-grid">
          <div class="info-box">
            <div class="label">Price</div>
            <div class="value price-value">$${spot.price}/night</div>
          </div>
          <div class="info-box">
            <div class="label">Rating</div>
            <div class="value">${spot.rating} ★ (${spot.reviews})</div>
          </div>
          <div class="info-box">
            <div class="label">Check-in</div>
            <div class="value">${spot.checkIn}</div>
          </div>
          <div class="info-box">
            <div class="label">Check-out</div>
            <div class="value">${spot.checkOut}</div>
          </div>
        </div>
        <button class="modal-book-btn" onclick="alert('Demo only — in a real app this would take you to the booking page!')">
          Book Now &mdash; $${spot.price}
        </button>
      </div>
    `;
  }

  // ── App State ────────────────────────────────────────────────
  let allSpots = [];
  let activeFilter = 'all';
  let activeSort = 'recommended';

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  // ── Filtering & Sorting ──────────────────────────────────────
  function getFilteredSorted() {
    let spots = activeFilter === 'all'
      ? [...allSpots]
      : allSpots.filter(s => s.type === activeFilter);

    switch (activeSort) {
      case 'price-low':
        spots.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        spots.sort((a, b) => b.price - a.price);
        break;
      case 'distance':
        spots.sort((a, b) => a.distance - b.distance);
        break;
      default: // recommended — hot first, then by rating
        spots.sort((a, b) => {
          if (a.isHot !== b.isHot) return b.isHot - a.isHot;
          return b.rating - a.rating;
        });
    }
    return spots;
  }

  function renderResults() {
    const spots = getFilteredSorted();
    const grid = $('#results-grid');
    if (spots.length === 0) {
      grid.innerHTML = '<p style="color:var(--text-muted);text-align:center;grid-column:1/-1;padding:3rem">No spots match your filter. Try broadening your search.</p>';
    } else {
      grid.innerHTML = spots.map(renderCard).join('');
    }
  }

  // ── Search Flow ──────────────────────────────────────────────
  function doSearch() {
    const loading = $('#loading');
    const results = $('#results');
    const hero = $('.hero');

    results.classList.add('hidden');
    loading.classList.remove('hidden');

    // Smooth scroll past hero
    loading.scrollIntoView({ behavior: 'smooth', block: 'start' });

    // Simulate network delay
    setTimeout(() => {
      allSpots = generateSpots(12);
      loading.classList.add('hidden');
      results.classList.remove('hidden');
      renderResults();
      results.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, rand(800, 1600));
  }

  // ── Event Listeners ──────────────────────────────────────────
  function init() {
    // Search
    $('#search-btn').addEventListener('click', doSearch);
    $('#location-input').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') doSearch();
    });

    // Geolocation button
    $('#use-location-btn').addEventListener('click', () => {
      const input = $('#location-input');
      if ('geolocation' in navigator) {
        input.value = 'Detecting location...';
        input.disabled = true;
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            input.value = `Near you (${pos.coords.latitude.toFixed(2)}, ${pos.coords.longitude.toFixed(2)})`;
            input.disabled = false;
          },
          () => {
            input.value = '';
            input.placeholder = 'Could not detect — type a city';
            input.disabled = false;
          },
          { timeout: 8000 }
        );
      } else {
        input.placeholder = 'Geolocation not supported';
      }
    });

    // Filter chips
    $$('.filter-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        $$('.filter-chip').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        activeFilter = chip.dataset.filter;
        if (allSpots.length) renderResults();
      });
    });

    // Sort buttons
    $$('.sort-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        $$('.sort-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeSort = btn.dataset.sort;
        renderResults();
      });
    });

    // Card clicks → modal
    document.addEventListener('click', (e) => {
      const card = e.target.closest('.spot-card');
      if (!card) return;
      const spot = allSpots.find(s => s.id === parseInt(card.dataset.id, 10));
      if (!spot) return;
      const modal = $('#modal');
      $('#modal-body').innerHTML = renderModal(spot);
      modal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    });

    // Close modal
    $('#modal').addEventListener('click', (e) => {
      if (e.target.classList.contains('modal-backdrop') || e.target.classList.contains('modal-close')) {
        $('#modal').classList.add('hidden');
        document.body.style.overflow = '';
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        $('#modal').classList.add('hidden');
        document.body.style.overflow = '';
      }
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
