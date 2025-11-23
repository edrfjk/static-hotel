/* Hotel System — consolidated UI script
   - Subnav rail with hover/focus/touch
   - Active navbar + dropdown hover
   - Universal Details modal + slide-down sections
   - Booking overlays (dates/guests)
   - Calendar (2-month range picker) for hero/overlay
   - Carousels + galleries
   - Null-safe across pages
*/
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', init);

  function init() {
    setActiveNav();
    setupNavbarHoverDropdowns();     // .has-dropdown behavior
    setupPrimarySubnavRail();        // your subnav rail (overview, dining, etc.)

    setupBookingOverlays();          // dates / guests overlays
    setupCalendar();                 // 2-month date-range picker (hero / overlay)
    setupGuests();                   // guest counts + children ages

    setupUniversalModal();           // Details modal (rooms/dining/events)
    setupModalSlideToggles();        // slide-down sections inside modal

    setupCarousels();                // generic .carousel
    setupRoomGalleries();            // .room-gallery
    setupWellnessGalleries();        // .wellness-gallery

    setupCTA();
  }

  // ==============================
  // NAV ACTIVE STATE
  // ==============================
  function setActiveNav() {
    try {
      const path = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
      const map = {
        'index.html': 'overview',
        'accommodations.html': 'accommodations',
        'rooms.html': 'accommodations',
        'dining.html': 'dining',
        'events.html': 'events',
        'wellness.html': 'wellness',
        'gallery.html': 'gallery',
        'about.html': 'about'
      };
      const guess =
        map[path] ||
        (path.includes('event') ? 'events' :
         path.includes('accommodation') || path.includes('room') ? 'accommodations' :
         path.includes('wellness') ? 'wellness' :
         path.includes('dining') ? 'dining' :
         path.includes('gallery') ? 'gallery' :
         path.includes('about') ? 'about' : 'overview');

      const navLinks = document.querySelectorAll('.nav a, nav a, .topnav a, header nav a');
      navLinks.forEach(a => a.classList.remove('active'));
      navLinks.forEach(a => {
        const key = (a.dataset.subnav || a.textContent || '').trim().toLowerCase();
        if (key && key.includes(guess)) a.classList.add('active');
      });
    } catch (err) { console.warn('[setActiveNav] skipped:', err); }
  }

  // ==============================
  // HOVER / FOCUS / TOUCH DROPDOWNS
  // ==============================
  function setupNavbarHoverDropdowns() {
    const items = document.querySelectorAll('.has-dropdown');
    items.forEach(li => {
      const open = () => li.classList.add('open');
      const close = () => li.classList.remove('open');

      li.addEventListener('mouseenter', open);
      li.addEventListener('mouseleave', close);

      // Keyboard focus
      li.addEventListener('focusin', open);
      li.addEventListener('focusout', (e) => { if (!li.contains(e.relatedTarget)) close(); });

      // Touch toggle (tap to open/close)
      li.addEventListener('touchstart', (e) => {
        if (!li.classList.contains('open')) {
          e.preventDefault();
          items.forEach(i => i !== li && i.classList.remove('open'));
          open();
        }
      }, { passive: false });
    });
  }

  // ==============================
  // SUBNAV RAIL (your provided logic, hardened)
  // ==============================
  // ----- DATA -----
  const SUBNAV = {
    overview: [
      { label: "Accommodations", target: "#rooms-overview" },
      { label: "Dining", target: "#dining-overview" },
      { label: "Wellness & Spa", target: "#wellness-overview" },
      { label: "Events", target: "#events-overview" },
      { label: "Gallery", target: "#gallery-overview" },
      { label: "About Us", target: "#about-overview" }
    ],
    accommodations: [
      { label: "Deluxe Room", target: "#deluxe-room" },
      { label: "Executive Room", target: "#executive-room" },
      { label: "Junior Suite", target: "#junior-suite" },
      { label: "Presidential Suite", target: "#presidential-suite" },
      { label: "Family Room", target: "#family-room" }
    ],
    dining: [
      { label: "Main Restaurant", target: "#dining-main" },
      { label: "Bar & Lounge", target: "#dining-bar" },
      { label: "Café", target: "#dining-cafe" },
      { label: "Private Dining", target: "#dining-private" },
      { label: "In-Room Dining", target: "#dining-inroom" }
    ],
    wellness: [
      { label: "Spa Treatments", target: "#spa-treatments" },
      { label: "Fitness Center", target: "#fitness-center" },
      { label: "Swimming Pool", target: "#pool" },
      { label: "Sauna & Steam Room", target: "#sauna" },
      { label: "Wellness Packages", target: "#wellness-packages" }
    ],
    events: [
      { label: "Wedding Packages", target: "#wedding-packages" },
      { label: "Conference Room", target: "#conference-room" },
      { label: "Banquet Hall", target: "#banquet-hall" },
      { label: "Event Planning Services", target: "#event-planning" }
    ],
    gallery: [
      { label: "Hotel Photos", target: "#gallery-photos" },
      { label: "Room Interiors", target: "#gallery-rooms" },
      { label: "Dining Experience", target: "#gallery-dining" },
      { label: "Events & Weddings", target: "#gallery-events" },
      { label: "Wellness Facilities", target: "#gallery-wellness" }
    ],
    about: [
      { label: "Our Story", target: "#about-story" },
      { label: "Awards & Recognition", target: "#about-awards" },
      { label: "Careers", target: "#about-careers" },
      { label: "Team", target: "#about-team" }
    ]
  };

  const PRIMARY_LINKS = {
    overview: "index.html",
    accommodations: "accommodations.html",
    dining: "dining.html",
    wellness: "wellness.html",
    events: "events.html",
    gallery: "gallery.html",
    about: "about.html"
  };

  function setupPrimarySubnavRail() {
    const rail = document.querySelector('.subnav-rail');
    const subnav = document.getElementById('subnav');
    const inner = document.getElementById('subnavInner');
    const primary = document.getElementById('primaryNav');
    if (!subnav || !inner || !primary || !rail) return;

    function renderSubnav(key) {
      const items = SUBNAV[key] || [];
      inner.innerHTML = '';
      if (!items.length) { hideSubnav(); return; }

      items.forEach((item, i) => {
        const a = document.createElement('a');
        a.textContent = item.label;
        a.href = item.target || "#";
        a.addEventListener("click", e => {
          e.preventDefault();
          const target = document.querySelector(item.target);
          if (target) {
            target.scrollIntoView({ behavior: "smooth" });
          } else {
            // if section isn't on this file, navigate to the correct page if defined
            const page = PRIMARY_LINKS[key];
            if (page) window.location.href = page;
          }
          hideSubnav();
        });

        inner.appendChild(a);
        if (i < items.length - 1) {
          const d = document.createElement('div');
          d.className = 'divider';
          inner.appendChild(d);
        }
      });
    }

    function showSubnav(key) {
      renderSubnav(key);
      if (inner.children.length) subnav.classList.add('visible');
    }
    function hideSubnav() { subnav.classList.remove('visible'); }

    // Hover → show subnav
    primary.addEventListener('mouseover', e => {
      const l = e.target.closest('a[data-subnav]');
      if (!l) return;
      primary.querySelectorAll('a').forEach(a => a.classList.remove('active'));
      l.classList.add('active');
      showSubnav(l.dataset.subnav);
    });

    // Keep open while hovering rail; close when leaving
    rail.addEventListener('mouseleave', hideSubnav);
    subnav.addEventListener('mouseenter', () => subnav.classList.add('visible'));
    subnav.addEventListener('mouseleave', hideSubnav);

    // Click → navigate to HTML
    primary.addEventListener('click', e => {
      const l = e.target.closest('a[data-subnav]');
      if (!l) return;
      const page = PRIMARY_LINKS[l.dataset.subnav];
      if (page) window.location.href = page;
    });

    // Touch: tap main link to open subnav
    primary.addEventListener('touchstart', e => {
      const l = e.target.closest('a[data-subnav]');
      if (!l) return;
      e.preventDefault();
      showSubnav(l.dataset.subnav);
    }, { passive: false });
  }

  // ==============================
  // BOOKING OVERLAYS (Dates / Guests)
  // ==============================
  function setupBookingOverlays() {
    const fieldDates = document.getElementById('fieldDates');
    const fieldGuests = document.getElementById('fieldGuests');
    const dateOverlay = document.getElementById('dateOverlay');
    const guestOverlay = document.getElementById('guestOverlay');

    if (fieldDates && dateOverlay) {
      fieldDates.addEventListener('click', () => dateOverlay.classList.add('show'));
    }
    if (fieldGuests && guestOverlay) {
      fieldGuests.addEventListener('click', () => guestOverlay.classList.add('show'));
    }

    document.querySelectorAll('.close-x,[data-close]').forEach(x => {
      x.addEventListener('click', () => {
        const id = x.dataset.close;
        const ov = id ? document.getElementById(id) : x.closest('.overlay, #modal-overlay');
        if (ov) ov.classList.remove('show');
      });
    });

    [dateOverlay, guestOverlay].filter(Boolean).forEach(ov => {
      ov.addEventListener('click', e => { if (e.target === ov) ov.classList.remove('show'); });
    });

    // Expose a safe popup opener some pages might call
    window.openBookingPopup = function () {
      if (dateOverlay) {
        dateOverlay.classList.add('show');
        if (typeof renderCalendar === 'function') {
          try { renderCalendar(); } catch (e) { console.warn('renderCalendar failed', e); }
        }
      }
    };
  }

  // ==============================
  // CALENDAR (2-month range)
  // ==============================
  function setupCalendar() {
    const monthWrap = document.getElementById('monthWrap');
    const rangeLabel = document.getElementById('rangeLabel');
    const calSummary = document.getElementById('calSummary');
    const prevMonthBtn = document.getElementById('prevMonth');
    const nextMonthBtn = document.getElementById('nextMonth');
    const datesValue = document.getElementById('datesValue');

    if (!monthWrap || !rangeLabel || !calSummary) return;

    let view = new Date(); view.setDate(1);
    let startDate = null, endDate = null;
    const today = new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate());

    function fmt(d){return d.toLocaleString('en-US',{month:'short',day:'numeric'});}
    function fmtLong(d){return d.toLocaleString('en-US',{month:'long',year:'numeric'});}
    function sameDay(a,b){return a && b && a.getFullYear()===b.getFullYear() && a.getMonth()===b.getMonth() && a.getDate()===b.getDate();}

    function buildMonth(year,month){
      const first=new Date(year,month,1), last=new Date(year,month+1,0);
      const startDay=first.getDay(), total=last.getDate();

      const cal=document.createElement('div'); cal.className='calendar';
      const title=document.createElement('h3'); title.textContent=fmtLong(first); cal.appendChild(title);

      const table=document.createElement('table'); table.className='cal-grid';
      table.innerHTML='<thead><tr><th>Sun</th><th>Mon</th><th>Tue</th><th>Wed</th><th>Thu</th><th>Fri</th><th>Sat</th></tr></thead>';
      const tbody=document.createElement('tbody');

      let day=1;
      for(let r=0;r<6;r++){
        const tr=document.createElement('tr');
        for(let c=0;c<7;c++){
          const td=document.createElement('td');
          if((r===0&&c<startDay)||day>total){ td.className='muted'; td.textContent=''; }
          else{
            const thisDate=new Date(year,month,day);
            td.textContent=day;

            // disable past days
            if (thisDate < today) {
              td.classList.add('disabled');
            } else {
              td.classList.add('selectable');
              if(startDate && sameDay(thisDate,startDate)) td.classList.add('start');
              if(endDate && sameDay(thisDate,endDate)) td.classList.add('end');
              if(startDate && endDate && thisDate>startDate && thisDate<endDate) td.classList.add('inrange');
              td.addEventListener('click',()=>onPickDate(thisDate));
            }
            day++;
          }
          tr.appendChild(td);
        }
        tbody.appendChild(tr);
      }
      table.appendChild(tbody); cal.appendChild(table); return cal;
    }

    function onPickDate(d){
      if(!startDate || (startDate && endDate)){ startDate=d; endDate=null; }
      else if(d<startDate){ endDate=startDate; startDate=d; }
      else { endDate=d; }
      renderCalendar();
      if (startDate && endDate && datesValue) {
        datesValue.textContent = `${fmt(startDate)} – ${fmt(endDate)}`;
      }
    }

    function renderCalendar(){
      monthWrap.innerHTML='';
      const m1=buildMonth(view.getFullYear(),view.getMonth());
      const v2=new Date(view.getFullYear(),view.getMonth()+1,1);
      const m2=buildMonth(v2.getFullYear(),v2.getMonth());
      monthWrap.appendChild(m1); monthWrap.appendChild(m2);
      rangeLabel.textContent=fmtLong(view)+' — '+fmtLong(v2);
      calSummary.textContent=
        startDate&&endDate?`Selected: ${fmt(startDate)} – ${fmt(endDate)}`:
        startDate?`Check-in: ${fmt(startDate)}. Pick check-out.`:
        'Pick a check-in then check-out date.';
    }

    if (prevMonthBtn) prevMonthBtn.addEventListener('click',()=>{view=new Date(view.getFullYear(),view.getMonth()-1,1); renderCalendar();});
    if (nextMonthBtn) nextMonthBtn.addEventListener('click',()=>{view=new Date(view.getFullYear(),view.getMonth()+1,1); renderCalendar();});

    // expose so overlays/hero can re-render when opened
    window.renderCalendar = renderCalendar;

    renderCalendar();
  }

  // ==============================
  // GUESTS (with dynamic children ages)
  // ==============================
  function setupGuests() {
    const guestOverlay = document.getElementById('guestOverlay');
    const adultsSel=document.getElementById('adults');
    const childrenSel=document.getElementById('children');
    const roomsSel=document.getElementById('rooms');
    const agesWrap=document.getElementById('childrenAges');
    const agesGrid=document.getElementById('agesGrid');
    const guestsValue=document.getElementById('guestsValue');
    const confirmBtn=document.getElementById('confirmGuests');

    if (!adultsSel || !childrenSel || !roomsSel || !agesGrid) return;

    function fillSelect(el,start,end,selected){
      if (!el) return;
      el.innerHTML='';
      for(let i=start;i<=end;i++){
        const opt=document.createElement('option');
        opt.value=String(i); opt.textContent=String(i);
        if(i===selected) opt.selected=true;
        el.appendChild(opt);
      }
    }
    fillSelect(adultsSel,1,12,2);
    fillSelect(childrenSel,0,6,0);
    fillSelect(roomsSel,1,9,1);

    function renderAgeFields(){
      const n=Number(childrenSel.value)||0;
      agesGrid.innerHTML='';
      if(agesWrap) agesWrap.style.display = n>0 ? 'block' : 'none';
      for(let i=1;i<=n;i++){
        const select=document.createElement('select');
        select.id='age_'+i;
        for(let age=0;age<=17;age++){
          const opt=document.createElement('option');
          opt.value=String(age); opt.textContent=String(age);
          select.appendChild(opt);
        }
        const label=document.createElement('div');
        label.textContent=`Child ${i} Age`;
        label.style.fontSize='.8rem'; label.style.marginBottom='4px';

        const cell=document.createElement('div');
        cell.appendChild(label); cell.appendChild(select);
        agesGrid.appendChild(cell);
      }
    }
    childrenSel.addEventListener('change',renderAgeFields);
    renderAgeFields();

    if (confirmBtn) {
      confirmBtn.addEventListener('click',()=>{
        const a=Number(adultsSel.value)||0;
        const c=Number(childrenSel.value)||0;
        const r=Number(roomsSel.value)||0;

        let label=`${a} ${a===1?'Adult':'Adults'}, ${c} ${c===1?'Child':'Children'}, ${r} ${r===1?'Room':'Rooms'}`;
        if(c>0){
          const ages=[...agesGrid.querySelectorAll('select')].map(s=>Number(s.value)||0);
          label+=` (Ages: ${ages.join(', ')})`;
        }
        if (guestsValue) guestsValue.textContent=label;
        if (guestOverlay) guestOverlay.classList.remove('show');
      });
    }
  }

  // ==============================
  // UNIVERSAL DETAILS MODAL
  // ==============================
  function setupUniversalModal() {
    const modalOverlay = document.getElementById('modal-overlay');
    const modal = modalOverlay ? modalOverlay.querySelector('.modal, .modal-room') : null;
    if (!modalOverlay || !modal) return;

    const modalClose = modal.querySelector('.modal-close, .close, .btn-close');
    const titleEl = modal.querySelector('.modal-title, .title');
    const galleryEl = modal.querySelector('.modal-gallery, .gallery');
    const statsEl = modal.querySelector('.modal-stats, .stats');
    const descEl = modal.querySelector('.modal-desc, .desc');

    function openModal(data) {
      if (titleEl) titleEl.textContent = data.title || 'Details';

      if (galleryEl) {
        if (data.images && data.images.length) {
          galleryEl.innerHTML = data.images.map(src => `<img src="${src}" alt="">`).join('');
          galleryEl.style.display = '';
        } else { galleryEl.innerHTML = ''; galleryEl.style.display = 'none'; }
      }

      if (statsEl) {
        if (data.stats && data.stats.length) {
          statsEl.innerHTML = data.stats.map(s => `<li>${s}</li>`).join('');
          statsEl.style.display = '';
        } else { statsEl.innerHTML = ''; statsEl.style.display = 'none'; }
      }

      if (descEl) descEl.textContent = data.desc || '';

      modalOverlay.classList.add('show');
      modalOverlay.style.display = 'flex';
    }
    function closeModal() {
      modalOverlay.classList.remove('show');
      modalOverlay.style.display = 'none';
    }
    if (modalClose) modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', e => { if (e.target === modalOverlay) closeModal(); });

    // Attach to any details button (rooms/dining/events/cards)
    document.addEventListener('click', (evt) => {
      const btn = evt.target.closest('.btn-details, .details-btn, [data-action="details"]');
      if (!btn) return;

      const box = btn.closest('.room-content, .dining-content, .events-content, .card, .item, .tile, .listing');
      if (!box) return;

      const title =
        box.querySelector('.room-title, .dining-title, .events-title, .card-title, h3, h2')?.textContent?.trim() || 'Details';

      const descElCandidate =
        box.querySelector('.room-desc, .dining-desc, .events-desc, .card-desc, .description, p');
      const desc = descElCandidate ? descElCandidate.textContent.trim() : '';

      const statNodes = box.querySelectorAll('.room-stats li, .dining-stats li, .events-stats li, .stats li');
      const stats = Array.from(statNodes).map(li => li.innerHTML.trim()).filter(Boolean);

      let imgNodes = box.querySelectorAll('.main-image img, .room-image img, .dining-image img, .events-image img, .card img, .gallery img');
      let images = Array.from(imgNodes).map(img => img.currentSrc || img.src).filter(Boolean);
      if (!images.length) {
        imgNodes = box.querySelectorAll('img');
        images = Array.from(imgNodes).map(img => img.currentSrc || img.src).filter(Boolean);
      }

      openModal({ title, desc, stats, images });
    });
  }

  // ==============================
  // SLIDE-DOWN SECTIONS (inside modal or anywhere)
  // Markup example:
  // <button class="slide-toggle" data-target="#amenitiesPanel">Amenities</button>
  // <div id="amenitiesPanel" class="slide-panel">...</div>
  // ==============================
  function setupModalSlideToggles() {
    document.addEventListener('click', (e) => {
      const t = e.target.closest('.slide-toggle, [data-toggle="slide"], .collapsible-btn');
      if (!t) return;
      const sel = t.getAttribute('data-target') || (t.nextElementSibling && '#' + t.nextElementSibling.id);
      if (!sel) return;
      const panel = document.querySelector(sel);
      if (!panel) return;
      slideToggle(panel, 220);
    });
  }

  // Slide helpers (height transition without external CSS)
  function slideDown(el, duration = 220) {
    if (el.dataset.sliding === '1') return;
    el.dataset.sliding = '1';
    el.style.removeProperty('display');
    let display = window.getComputedStyle(el).display;
    if (display === 'none') display = 'block';
    el.style.display = display;

    const height = el.scrollHeight;
    el.style.overflow = 'hidden';
    el.style.height = '0px';
    el.offsetHeight; // force reflow
    el.style.transition = `height ${duration}ms ease`;
    el.style.height = height + 'px';

    window.setTimeout(() => {
      el.style.removeProperty('height');
      el.style.removeProperty('overflow');
      el.style.removeProperty('transition');
      el.dataset.sliding = '0';
    }, duration);
  }
  function slideUp(el, duration = 220) {
    if (el.dataset.sliding === '1') return;
    el.dataset.sliding = '1';
    el.style.height = el.scrollHeight + 'px';
    el.style.overflow = 'hidden';
    el.offsetHeight; // reflow
    el.style.transition = `height ${duration}ms ease`;
    el.style.height = '0px';
    window.setTimeout(() => {
      el.style.display = 'none';
      el.style.removeProperty('height');
      el.style.removeProperty('overflow');
      el.style.removeProperty('transition');
      el.dataset.sliding = '0';
    }, duration);
  }
  function isHidden(el) {
    return window.getComputedStyle(el).display === 'none';
  }
  function slideToggle(el, duration = 220) {
    if (isHidden(el)) slideDown(el, duration); else slideUp(el, duration);
  }

  // ==============================
  // BOOK BUTTONS → open date picker
  // ==============================
  function setupCTA() {
    const barCta = document.getElementById('barCta');
    const datesValue = document.getElementById('datesValue');
    const guestsValue = document.getElementById('guestsValue');
    if (barCta) {
      barCta.addEventListener('click', () => {
        alert(`Searching rates for:\n${datesValue ? datesValue.textContent : ''}\n${guestsValue ? guestsValue.textContent : ''}`);
      });
    }

    // Generic book buttons
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.btn-book, .book-btn, [data-action="book"]');
      if (!btn) return;
      e.preventDefault();
      if (typeof window.openBookingPopup === 'function') window.openBookingPopup();
      else {
        const dateOverlay = document.getElementById('dateOverlay');
        if (dateOverlay) dateOverlay.classList.add('show');
      }
    });
  }

  // ==============================
  // CAROUSELS & GALLERIES
  // ==============================
  function setupCarousels() {
    document.querySelectorAll('.carousel').forEach(car=>{
      const btnPrev=car.querySelector('.car-btn.prev');
      const btnNext=car.querySelector('.car-btn.next');
      const track=car.querySelector('.track');
      if (!track) return;
      if (btnPrev) btnPrev.addEventListener('click',()=>track.scrollBy({left:-track.clientWidth,behavior:'smooth'}));
      if (btnNext) btnNext.addEventListener('click',()=>track.scrollBy({left: track.clientWidth,behavior:'smooth'}));
    });
  }

  function setupRoomGalleries() {
    document.querySelectorAll(".room-gallery").forEach(gallery => {
      const images = gallery.querySelectorAll("img");
      if (!images.length) return;
      let currentIndex = 0;

      const showImage = (index) => {
        images.forEach(img => img.classList.remove("active"));
        images[index].classList.add("active");
      };

      const prev = gallery.querySelector(".gallery-nav.prev");
      const next = gallery.querySelector(".gallery-nav.next");
      if (prev) prev.addEventListener("click", () => {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        showImage(currentIndex);
      });
      if (next) next.addEventListener("click", () => {
        currentIndex = (currentIndex + 1) % images.length;
        showImage(currentIndex);
      });
      showImage(0);
    });
  }

  function setupWellnessGalleries() {
    document.querySelectorAll(".wellness-gallery").forEach(gallery => {
      const images = gallery.querySelectorAll("img");
      if (!images.length) return;
      let currentIndex = 0;

      const showImage = (index) => {
        images.forEach(img => img.classList.remove("active"));
        images[index].classList.add("active");
      };

      const prev = gallery.querySelector(".gallery-nav.prev");
      const next = gallery.querySelector(".gallery-nav.next");
      if (prev) prev.addEventListener("click", () => {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        showImage(currentIndex);
      });
      if (next) next.addEventListener("click", () => {
        currentIndex = (currentIndex + 1) % images.length;
        showImage(currentIndex);
      });
      showImage(0);
    });
  }

})();


/* ====== UNIVERSAL BOOK FLOW (append to end of script.js) ====== */
(function () {
  // A tiny shared state; your existing date/guest logic can write into this.
  // If you already track state elsewhere, adapt these assignments inside your overlay confirm handlers.
  window.__bookingState = window.__bookingState || {
    checkin: null,        // "YYYY-MM-DD"
    checkout: null,       // "YYYY-MM-DD"
    adults: 2,
    children: 0,
    rooms: 1,
    childrenAges: []      // [8, 11], etc.
  };

  // OPTIONAL: hook into your existing confirm handlers (if not already)
  // Call this after your date range is chosen:
  window.__setDates = function (checkinISO, checkoutISO) {
    window.__bookingState.checkin  = checkinISO || null;
    window.__bookingState.checkout = checkoutISO || null;
  };
  // Call this after confirming guests:
  window.__setGuests = function (adults, children, rooms, ages) {
    window.__bookingState.adults   = Number(adults || 2);
    window.__bookingState.children = Number(children || 0);
    window.__bookingState.rooms    = Number(rooms || 1);
    window.__bookingState.childrenAges = Array.isArray(ages) ? ages : [];
  };

  // Helper: build query string from known state
  function buildBookingQuery() {
    const s = window.__bookingState || {};
    const params = new URLSearchParams();
    if (s.checkin)  params.set('checkin', s.checkin);
    if (s.checkout) params.set('checkout', s.checkout);
    if (typeof s.adults   === 'number')   params.set('adults',   s.adults);
    if (typeof s.children === 'number')   params.set('children', s.children);
    if (typeof s.rooms    === 'number')   params.set('rooms',    s.rooms);
    if (Array.isArray(s.childrenAges) && s.childrenAges.length) {
      params.set('ages', s.childrenAges.join(','));
    }
    const q = params.toString();
    return q ? ('?' + q) : '';
  }

  // Intercept ANY .btn-book click and route to booking.html with params (if we have them)
  document.addEventListener('click', function (e) {
    const book = e.target.closest('.btn-book');
    if (!book) return;

    // Don’t break real external links to booking engines—only intercept local nav or "#"
    const href = (book.getAttribute('href') || '').trim();
    const looksLocal =
      href === '' || href === '#' || href.endsWith('booking.html') || href.endsWith('/booking');

    if (looksLocal) {
      e.preventDefault();
      const q = buildBookingQuery();
      // Always send them to your booking page with whatever we know
      window.location.href = 'booking.html' + q;
    }
  }, false);

  // ===== On booking.html: prefill & scroll =====
  const isBookingPage = /booking\.html$/i.test(location.pathname) || /booking\.html/i.test(location.href);
  if (isBookingPage) {
    const params = new URLSearchParams(location.search);

    // 1) Prefill guests/rooms UI if present
    const adults   = Number(params.get('adults'))   || null;
    const children = Number(params.get('children')) || null;
    const rooms    = Number(params.get('rooms'))    || null;
    const agesStr  = params.get('ages'); // "5,12"
    const ages     = agesStr ? agesStr.split(',').map(x => Number(x.trim())).filter(n => !isNaN(n)) : [];

    if (adults !== null || children !== null || rooms !== null) {
      // Update state + inputs if they exist on the page
      window.__setGuests(
        adults   ?? window.__bookingState.adults,
        children ?? window.__bookingState.children,
        rooms    ?? window.__bookingState.rooms,
        ages
      );

      // Mirror into visible selects if present
      const $adults = document.getElementById('adults');
      const $children = document.getElementById('children');
      const $rooms = document.getElementById('rooms');

      if ($adults)   $adults.value   = adults   ?? $adults.value;
      if ($children) $children.value = children ?? $children.value;
      if ($rooms)    $rooms.value    = rooms    ?? $rooms.value;

      // Update summary text if you show "2 Adults, 0 Children, 1 Room"
      const gEl = document.getElementById('guestsValue');
      if (gEl && window.__bookingState) {
        const gs = window.__bookingState;
        gEl.textContent = `${gs.adults} Adult${gs.adults>1?'s':''}, ${gs.children} Child${gs.children===1?'':'ren'}, ${gs.rooms} Room${gs.rooms>1?'s':''}`;
      }
    }

    // 2) Prefill dates if present (assumes your calendar code can accept ISO strings)
    const checkin  = params.get('checkin');
    const checkout = params.get('checkout');

    if (checkin && checkout) {
      // Update state
      window.__setDates(checkin, checkout);

      // If you have a function to programmatically select range in your calendar, call it here:
      if (typeof window.selectDateRange === 'function') {
        try { window.selectDateRange(checkin, checkout); } catch (e) {}
      }

      // Mirror into the visible field, if present
      const dEl = document.getElementById('datesValue');
      if (dEl) dEl.textContent = `${checkin} → ${checkout}`;
    } else {
      // If dates aren’t present, you can prompt users by opening the date overlay:
      // if (typeof window.openBookingPopup === 'function') window.openBookingPopup('date');
    }

    // 3) Scroll to the rooms list (after the browser paints)
    const anchor = document.getElementById('roomsStart');
    if (anchor) {
      requestAnimationFrame(() => anchor.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    }
  }
})();
