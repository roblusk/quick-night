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

  // City centers for demo — used when user types a city or defaults
  const CITY_CENTERS = {
    'new york': [40.7580, -73.9855],
    'los angeles': [34.0522, -118.2437],
    'chicago': [41.8781, -87.6298],
    'miami': [25.7617, -80.1918],
    'san francisco': [37.7749, -122.4194],
    'las vegas': [36.1699, -115.1398],
    'austin': [30.2672, -97.7431],
    'seattle': [47.6062, -122.3321],
    'default': [40.7580, -73.9855],
  };

  function getCityCenter(query) {
    const q = (query || '').toLowerCase().trim();
    for (const [city, coords] of Object.entries(CITY_CENTERS)) {
      if (q.includes(city)) return coords;
    }
    return CITY_CENTERS['default'];
  }

  function generateSpots(count, center) {
    const types = ['hotel', 'boutique', 'motel', 'airbnb'];
    const usedNames = new Set();
    const spots = [];
    const [cLat, cLng] = center || CITY_CENTERS['default'];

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

      // Scatter spots around the city center (roughly within a few miles)
      const lat = cLat + (Math.random() - 0.5) * 0.06;
      const lng = cLng + (Math.random() - 0.5) * 0.08;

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
        lat,
        lng,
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

  // ── Map Popup Rendering ───────────────────────────────────────
  function renderMapPopup(spot) {
    return `
      <div class="map-popup">
        <div class="map-popup-img" style="background-image:url('${spot.image}')"></div>
        <div class="map-popup-body">
          <h4>${spot.name}</h4>
          <div class="map-popup-type">${spot.typeLabel} &middot; ${spot.neighborhood}</div>
          <div class="map-popup-meta">
            <span class="map-popup-price">$${spot.price}<small>/night</small></span>
            <span class="map-popup-rating">${starString(spot.rating)}</span>
          </div>
          <button class="map-popup-cta" data-id="${spot.id}">View Details</button>
        </div>
      </div>
    `;
  }

  // ── App State ────────────────────────────────────────────────
  let allSpots = [];
  let activeFilter = 'all';
  let activeSort = 'recommended';
  let activeView = 'grid';
  let map = null;
  let mapMarkers = [];
  let highlightedMarker = null;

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
    updateMapMarkers(spots);
  }

  // ── Map ────────────────────────────────────────────────────
  function initMap(center) {
    const [lat, lng] = center;
    if (map) {
      map.setView([lat, lng], 13);
      return;
    }
    map = L.map('map', {
      center: [lat, lng],
      zoom: 13,
      zoomControl: true,
      attributionControl: true,
    });

    // Dark tile layer (CartoDB Dark Matter — free, no key)
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/">CARTO</a>',
      subdomains: 'abcd',
      maxZoom: 19,
    }).addTo(map);

    // Handle popup "View Details" clicks
    map.on('popupopen', (e) => {
      const btn = e.popup.getElement().querySelector('.map-popup-cta');
      if (btn) {
        btn.addEventListener('click', () => {
          const spotId = parseInt(btn.dataset.id, 10);
          const spot = allSpots.find(s => s.id === spotId);
          if (spot) openModal(spot);
        });
      }
    });
  }

  function updateMapMarkers(spots) {
    if (!map) return;
    // Clear existing markers
    mapMarkers.forEach(m => map.removeLayer(m));
    mapMarkers = [];

    spots.forEach((spot) => {
      const icon = L.divIcon({
        className: '',
        html: `<div class="spot-marker" data-id="${spot.id}">$${spot.price}</div>`,
        iconSize: [60, 28],
        iconAnchor: [30, 14],
      });

      const marker = L.marker([spot.lat, spot.lng], { icon })
        .bindPopup(renderMapPopup(spot), { maxWidth: 260, closeButton: true })
        .addTo(map);

      marker._spotId = spot.id;
      mapMarkers.push(marker);
    });

    // Fit bounds if we have markers
    if (mapMarkers.length > 0) {
      const group = L.featureGroup(mapMarkers);
      map.fitBounds(group.getBounds().pad(0.1));
    }
  }

  function highlightMarker(spotId) {
    // Reset previous
    if (highlightedMarker !== null) {
      const prev = mapMarkers.find(m => m._spotId === highlightedMarker);
      if (prev) {
        const el = prev.getElement();
        if (el) el.querySelector('.spot-marker').classList.remove('active');
      }
    }
    // Highlight new
    const marker = mapMarkers.find(m => m._spotId === spotId);
    if (marker) {
      const el = marker.getElement();
      if (el) el.querySelector('.spot-marker').classList.add('active');
      highlightedMarker = spotId;
    }
  }

  function openModal(spot) {
    const modal = $('#modal');
    $('#modal-body').innerHTML = renderModal(spot);
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  // ── View Toggle ────────────────────────────────────────────
  function setView(view) {
    activeView = view;
    const body = $('#results-body');
    const mapContainer = $('#map-container');
    const grid = $('#results-grid');

    body.classList.remove('split-view', 'map-view');
    mapContainer.classList.add('hidden');
    grid.style.display = '';

    if (view === 'map') {
      body.classList.add('map-view');
      mapContainer.classList.remove('hidden');
      grid.style.display = 'none';
      setTimeout(() => { if (map) map.invalidateSize(); }, 50);
    } else if (view === 'split') {
      body.classList.add('split-view');
      mapContainer.classList.remove('hidden');
      setTimeout(() => { if (map) map.invalidateSize(); }, 50);
    }
  }

  // ── Search Flow ──────────────────────────────────────────────
  function doSearch() {
    const loading = $('#loading');
    const results = $('#results');
    const query = $('#location-input').value;
    const center = getCityCenter(query);

    results.classList.add('hidden');
    loading.classList.remove('hidden');

    // Smooth scroll past hero
    loading.scrollIntoView({ behavior: 'smooth', block: 'start' });

    // Simulate network delay
    setTimeout(() => {
      allSpots = generateSpots(12, center);
      loading.classList.add('hidden');
      results.classList.remove('hidden');
      initMap(center);
      setView(activeView);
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

    // View toggle
    $$('.view-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        $$('.view-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        setView(btn.dataset.view);
      });
    });

    // Card clicks → modal
    document.addEventListener('click', (e) => {
      const card = e.target.closest('.spot-card');
      if (!card) return;
      const spot = allSpots.find(s => s.id === parseInt(card.dataset.id, 10));
      if (!spot) return;
      openModal(spot);
    });

    // Card hover → highlight map marker
    document.addEventListener('mouseenter', (e) => {
      const card = e.target.closest('.spot-card');
      if (!card) return;
      const spotId = parseInt(card.dataset.id, 10);
      highlightMarker(spotId);
    }, true);
    document.addEventListener('mouseleave', (e) => {
      const card = e.target.closest('.spot-card');
      if (!card) return;
      highlightMarker(null);
    }, true);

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
