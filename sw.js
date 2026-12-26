// =======================================================================
// உன்னால் முடியும் (Vunnal Mudiyum) - Progressive Web App Service Worker
// Enables 100% Offline Study for 10th Standard Students
// Zero-Downtime Architecture - Auto-Update on Deploy Engine
// =======================================================================

const CACHE_NAME = 'vm-offline-v20261226_v261';

// Core essential assets for instant offline app shell and subject question banks
const LAUNCHER_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './favicon.png',
  './app_logo.png',
  'index.html',
  'manifest.json',
  'icon-192.png',
  'icon-512.png',
  'favicon.png'
];

const CBSE10_ASSETS = [
  './cbse10.html',
  './cbse10.css',
  './cbse10_app.js',
  './cbse10_ai.js',
  './data_cbse10_syllabus.js',
  './data_cbse10_maths_ch1.js',
  './data_cbse10_maths_ch2.js',
  './data_cbse10_maths_ch3.js',
  './data_cbse10_maths_ch4.js',
  './data_cbse10_maths_ch5.js',
  './data_cbse10_maths_ch6.js',
  './data_cbse10_maths_ch7.js',
  './data_cbse10_maths_ch8.js',
  './data_cbse10_maths_ch9.js',
  './data_cbse10_maths_ch10.js',
  './data_cbse10_maths_ch11.js',
  './data_cbse10_maths_ch12.js',
  './data_cbse10_maths_ch13.js',
  './data_cbse10_maths_ch14.js',
  './data_cbse10_sci_ch1.js',
  './data_cbse10_sci_ch2.js',
  './data_cbse10_sci_ch3.js',
  './data_cbse10_sci_ch4.js',
  './data_cbse10_sci_ch5.js',
  './data_cbse10_sci_ch6.js',
  './data_cbse10_sci_ch7.js',
  './data_cbse10_sci_ch8.js',
  './data_cbse10_sci_ch9.js',
  './data_cbse10_sci_ch10.js',
  './data_cbse10_sci_ch11.js',
  './data_cbse10_sci_ch12.js',
  './data_cbse10_sci_ch13.js',
  './data_cbse10_sample_papers.js'
];

const SAMACHEER_ASSETS = [
  './samacheer.html',
  'samacheer.html',
  './data_samacheer_case_studies.js',
  'data_samacheer_case_studies.js',
  './dashboard_ui.css',
  'dashboard_ui.css',
  './dashboard_ui.js',
  'dashboard_ui.js',
  './usage_meter.js',
  'usage_meter.js',
  './payment_config.json',
  'payment_config.json',
  './data_maths_10stage_coach.js',
  'data_maths_10stage_coach.js',
  './data_maths_formulas_and_bb_upgrade.js',
  'data_maths_formulas_and_bb_upgrade.js',
  './images_b64.js',
  'images_b64.js',
  './',
  './index.html',
  '/',
  '/index.html',
  'index.html',
  './data_science_diagram_tips.js',
  'data_science_diagram_tips.js',
  './data_public_exam_papers.js',
  'data_public_exam_papers.js',
  './data_public_exam_papers_2026.js',
  'data_public_exam_papers_2026.js',
  './data_public_exam_papers_2025.js',
  'data_public_exam_papers_2025.js',
  './data_public_exam_repeated.js',
  'data_public_exam_repeated.js',
  './images/pub_soc_25_q42_world.jpg',
  'images/pub_soc_25_q42_world.jpg',
  './images/pub_soc_25_q44_blank.png',
  'images/pub_soc_25_q44_blank.png',
  './images/sci_neuron_diagram.jpg',
  'images/sci_neuron_diagram.jpg',
  './images/sci_brain_diagram_tm.jpg',
  'images/sci_brain_diagram_tm.jpg',
  './images/sci_plant_hormones_diagram_tm.png',
  'images/sci_plant_hormones_diagram_tm.png',
  './images/sci_plant_hormones_diagram_tm.jpg',
  'images/sci_plant_hormones_diagram_tm.jpg',
  './images/maths_two_dice_board_part1_tm.jpg',
  'images/maths_two_dice_board_part1_tm.jpg',
  './images/maths_two_dice_board_part2_tm.jpg',
  'images/maths_two_dice_board_part2_tm.jpg',
  './images/sci_brain_diagram.jpg',
  'images/sci_brain_diagram.jpg',
  './images/sci_plant_hormones_diagram.png',
  'images/sci_plant_hormones_diagram.png',
  './images/maths_two_dice_board_part1.jpg',
  'images/maths_two_dice_board_part1.jpg',
  './images/maths_two_dice_board_part2.jpg',
  'images/maths_two_dice_board_part2.jpg',
  './map_practice_evaluator.js?v=20261115_v79',
  './map_practice_evaluator.js',
  'map_practice_evaluator.js',
  './images/official_world_blank_map.png',
  'images/official_world_blank_map.png',
  './images/official_india_blank_map.jpg',
  'images/official_india_blank_map.jpg',
  './map_data_and_engine.js?v=20261115_v79',
  './map_data_and_engine.js',
  'map_data_and_engine.js',
  './map.js',
  'map.js',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './app_logo.png',
  './favicon.png',
  'icon-192.png',
  'icon-512.png',
  'app_logo.png',
  'favicon.png',
  './images/icon-192.png',
  './images/icon-512.png',
  './images/app_logo.png',
  './images/og_banner.jpg',
  './images/qr_code.png',
  './images/upi_qr.jpg',
  'images/upi_qr.jpg',
  './images/upi_qr_phonepe.jpg',
  'images/upi_qr_phonepe.jpg',
  './images/math_bb_ex1_1.jpg',
  './images/math_bb_ex1_4.png',
  './images/math_bb_ex1_4_en.png',
  './images/math_bb_ch3_linear_eqn.jpg',
  './math_bb_ch3_linear_eqn.jpg',
  './images/math_ch4_5m_q1_bpt.jpg',
  './math_ch4_5m_q1_bpt.jpg',
  './images/math_ch4_5m_q1_bpt_bb.jpg',
  './math_ch4_5m_q1_bpt_bb.jpg',
  './images/math_bb_ch4_all10.jpg',
  './math_bb_ch4_all10.jpg',
  './images/math_ch4_5m_q2_pythagoras.jpg',
  './math_ch4_5m_q2_pythagoras.jpg',
  './images/math_ch4_5m_q3_abt.jpg',
  './math_ch4_5m_q3_abt.jpg',
  './images/math_ch4_5m_q4_medians.jpg',
  './math_ch4_5m_q4_medians.jpg',
  './images/math_ch4_5m_q5_rt_triangle.jpg',
  './math_ch4_5m_q5_rt_triangle.jpg',
  './images/math_ch4_5m_q6_circle_tangent.jpg',
  './math_ch4_5m_q6_circle_tangent.jpg',
  './images/math_ch4_5m_q7_midpoint_pythag.jpg',
  './math_ch4_5m_q7_midpoint_pythag.jpg',
  './images/math_ch4_5m_q8_alternate_segment.jpg',
  './math_ch4_5m_q8_alternate_segment.jpg',
  './images/math_ch4_5m_q9_radius_perpendicular.jpg',
  './math_ch4_5m_q9_radius_perpendicular.jpg',
  './images/math_ch4_5m_q10_lamp_post.jpg',
  './math_ch4_5m_q10_lamp_post.jpg',
  './images/sci_bb_mass_weight.jpg',
  './images/sci_bb_rocket_propulsion.jpg',
  './images/sci_bb_rocket_propulsion_tm.jpg',
  './images/sci_bb_myopia_hypermetropia.jpg',
  './images/sci_bb_hypermetropia.jpg',
  './images/sci_bb_myopia.jpg',
  './images/soc_ww1_map.jpg',
  './soc_ww1_map.jpg',
  './images/soc_rivers_map.jpg',
  './soc_rivers_map.jpg',
  './images/soc_constitution_map.jpg',
  './soc_constitution_map.jpg',
  './images/soc_industry_map.jpg',
  './soc_industry_map.jpg',
  './images/soc_interwar_map.jpg',
  './soc_interwar_map.jpg',
  './images/soc_climate_map.jpg',
  './soc_climate_map.jpg',
  './images/soc_union_map.jpg',
  './soc_union_map.jpg',
  './images/soc_ports_map.jpg',
  './soc_ports_map.jpg',
  './images/soc_ww2_map.jpg',
  './soc_ww2_map.jpg',
  './images/soc_soils_map.jpg',
  './soc_soils_map.jpg',
  './images/soc_stategov_map.jpg',
  './soc_stategov_map.jpg',
  './images/soc_food_map.jpg',
  './soc_food_map.jpg',
  // All 32 Subject Data Banks (Units 1-4 across all subjects)
  './data_tamil_u1.js',
  './data_tamil_u2.js',
  './data_tamil_u3.js',
  './data_tamil_u4.js',
  './data_english_u1.js',
  './data_english_u2.js',
  './data_english_u3.js',
  './data_english_u4.js',
  './data_tamil_u5.js',
  './data_tamil_u6.js',
  './data_english_u5.js',
  './data_english_u6.js',
  './data_english_u7.js',
  './data_english_writing.js',
  './data_english_grammar.js',
  'data_english_grammar.js',
  './english_grammar_ui.js',
  'english_grammar_ui.js',
  './data_tamil_writing.js',
  './data_tamil_writing.js?v=20261117_v87',
  'data_tamil_writing.js',
  './data_tamil_u7.js',
  './data_tamil_u8.js',
  './data_tamil_u9.js',
  './data_maths_tm_u5.js',
  './data_maths_tm_u6.js',
  './data_maths_em_u5.js',
  './data_maths_em_u6.js',
  './data_maths_tm_u1.js',
  './data_maths_tm_u2.js',
  './data_maths_tm_u3.js',
  './data_maths_tm_u4.js',
  './data_maths_tm_u7.js',
  './data_maths_tm_u8.js',
  './data_maths_em_u1.js',
  './data_maths_em_u2.js',
  './data_maths_em_u3.js',
  './data_maths_em_u4.js',
  './data_maths_em_u7.js',
  './data_maths_em_u8.js',
  './data_science_u1.js',
  './data_science_u2.js',
  './data_science_u3.js',
  './data_science_u4.js',
  './data_science_em_u1.js',
  './data_science_em_u2.js',
  './data_science_em_u3.js',
  './data_science_em_u4.js',
  './data_social_u1.js',
  './data_social_u2.js',
  './data_social_u3.js',
  './data_social_u4.js',
  './data_social_em_u1.js',
  './data_social_em_u2.js',
  './data_social_em_u3.js',
  './data_social_em_u4.js',
  './data_science_u5.js',
  './data_science_u6.js',
  './data_science_em_u5.js',
  './data_science_em_u6.js',
  './data_social_u5.js',
  './data_social_u6.js',
  './data_social_em_u5.js',
  './data_social_em_u6.js',
  './data_science_u7.js',
  './data_science_u8.js',
  './data_science_u9.js',
  './data_science_u10.js',
  './data_science_em_u7.js',
  './data_science_em_u8.js',
  './data_science_em_u9.js',
  './data_science_em_u10.js',
  './data_social_u7.js',
  './data_social_u8.js',
  './data_social_u9.js',
  './data_social_u10.js',
  './data_social_em_u7.js',
  './data_social_em_u8.js',
  './data_social_em_u9.js',
  './data_social_em_u10.js',
  './data_science_u11.js',
  './data_science_u12.js',
  './data_science_em_u11.js',
  './data_science_em_u12.js',
  './data_social_u11.js',
  './data_social_u12.js',
  './data_social_em_u11.js',
  './data_social_em_u12.js',
  './data_science_u13.js',
  './data_science_u14.js',
  './data_science_em_u13.js',
  './data_science_em_u14.js',
  './data_social_u13.js',
  './data_social_u14.js',
  './data_social_em_u13.js',
  './data_social_em_u14.js',
  './data_science_u15.js',
  './data_science_u16.js',
  './data_science_u17.js',
  './data_science_u18.js',
  './data_science_u19.js',
  './data_science_u20.js',
  './data_science_u21.js',
  './data_science_u22.js',
  './data_science_u23.js',
  './data_science_em_u15.js',
  './data_science_em_u16.js',
  './data_science_em_u17.js',
  './data_science_em_u18.js',
  './data_science_em_u19.js',
  './data_science_em_u20.js',
  './data_science_em_u21.js',
  './data_science_em_u22.js',
  './data_science_em_u23.js',
  './data_social_u15.js',
  './data_social_u16.js',
  './data_social_u17.js',
  './data_social_u18.js',
  './data_social_u19.js',
  './data_social_u20.js',
  './data_social_u21.js',
  './data_social_u22.js',
  './data_social_u23.js',
  './data_social_u24.js',
  './data_social_u25.js',
  './data_social_u26.js',
  './data_social_u27.js',
  './data_social_em_u15.js',
  './data_social_em_u16.js',
  './data_social_em_u17.js',
  './data_social_em_u18.js',
  './data_social_em_u19.js',
  './data_social_em_u20.js',
  './data_social_em_u21.js',
  './data_social_em_u22.js',
  './data_social_em_u23.js',
  './data_social_em_u24.js',
  './data_social_em_u25.js',
  './data_social_em_u26.js',
  './data_social_em_u27.js'
];

async function cacheUrlList(list) {
  const cache = await caches.open(CACHE_NAME);
  await Promise.allSettled(
    list.map((url) =>
      fetch(url, { cache: 'no-cache' })
        .then((resp) => { if (resp && resp.ok) return cache.put(url, resp); })
        .catch(() => {})
    )
  );
}

// Install Event: Only pre-cache tiny Board Launcher + shared icons (saves mobile data!)
self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(cacheUrlList(LAUNCHER_ASSETS));
});

// Message Event: Cache ONLY the board chosen by the student (samacheer OR cbse10)
self.addEventListener('message', (event) => {
  const data = event && event.data;
  if (!data || data.type !== 'CACHE_BOARD') return;
  if (data.board === 'cbse10') {
    event.waitUntil(cacheUrlList(CBSE10_ASSETS));
  } else if (data.board === 'samacheer') {
    event.waitUntil(cacheUrlList(SAMACHEER_ASSETS));
  }
});

// Activate Event: Delete ALL older caches and claim clients immediately
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            console.log('[SW] Deleting obsolete cache:', key);
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

async function fetchFresh(req) {
  const resp = await fetch(req.url, { cache: 'no-cache', credentials: 'same-origin', redirect: 'follow' });
  if (resp && resp.ok && resp.redirected) {
    const buf = await resp.arrayBuffer();
    return new Response(buf, {
      status: resp.status,
      statusText: resp.statusText,
      headers: new Headers(resp.headers)
    });
  }
  return resp;
}

// Fetch Event: Bulletproof Navigation & Fresh Asset Handling
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // 0. Redirect old Cloudflare Worker visitors directly to official GitHub Pages
  if (url.hostname.includes('workers.dev') && req.mode === 'navigate') {
    const target = 'https://simplealwaysrwin-lab.github.io/vunnal-mudiyum-learneasily/' + url.search;
    const redirectHtml = '<!DOCTYPE html><html><head><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=' + target + '"><script>location.replace("' + target + '");</script></head><body style="font-family:sans-serif; text-align:center; padding:40px;"><h2>Redirecting to Vunnal Mudiyum...</h2><p><a href="' + target + '">Click here if not redirected automatically</a></p></body></html>';
    event.respondWith(
      new Response(redirectHtml, {
        status: 200,
        headers: { 'Content-Type': 'text/html; charset=utf-8' }
      })
    );
    return;
  }

  // 1. Admin & Manual Pages: ALWAYS load fresh from network
  if (url.pathname.includes('admin_stats') || url.pathname.includes('mock_test_manual')) {
    event.respondWith(
      fetchFresh(req).catch(async () => {
        const target = url.pathname.includes('admin_stats') ? 'admin_stats.html' : 'mock_test_manual.html';
        return (await caches.match(target)) || 
               (await caches.match('./' + target)) || 
               new Response('Page is unavailable offline', { status: 503, headers: { 'Content-Type': 'text/plain' } });
      })
    );
    return;
  }

  // 2. Navigation Requests (Main app launch, index.html)
  // Network-First with instant Offline Fallback - 100% Mobile Safe
  if (req.mode === 'navigate') {
    event.respondWith(
      fetchFresh(req)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => {
              const bareCopy = url.search ? copy.clone() : null;
              cache.put(req, copy).catch(() => {});
              if (bareCopy) cache.put(url.origin + url.pathname, bareCopy).catch(() => {});
            }).catch(() => {});
          }
          return response;
        })
        .catch(async () => {
          const cached = await caches.match(req) ||
                         await caches.match(req, { ignoreSearch: true }) ||
                         (url.pathname.includes('cbse10') ? await caches.match('./cbse10.html') : (url.pathname.includes('samacheer') ? await caches.match('./samacheer.html') : null)) || await caches.match('./index.html') ||
                         await caches.match('/index.html') ||
                         await caches.match('index.html') ||
                         await caches.match('./') ||
                         await caches.match('/');
          if (cached) return cached;
          return new Response(
            '<!DOCTYPE html><html lang="ta"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>உன்னால் முடியும்</title><style>body{font-family:sans-serif;text-align:center;padding:40px 20px;background:#0f172a;color:#f8fafc;}button{background:#2563eb;color:#fff;border:none;padding:12px 24px;border-radius:10px;font-size:16px;cursor:pointer;margin-top:20px;}</style></head><body><h2>உன்னால் முடியும் (Vunnal Mudiyum)</h2><p>இணைய இணைப்பு இல்லை (Offline). தயவுசெய்து மீண்டும் திறக்கவும்.</p><button onclick="location.reload()">மீண்டும் திறக்க (Open App)</button></body></html>',
            { headers: { 'Content-Type': 'text/html; charset=utf-8' } }
          );
        })
    );
    return;
  }

  // 3. Subject Data Files (data_*.js)
  // Network-First so updates on Cloudflare are fetched IMMEDIATELY! Offline seamlessly served from cache.
  if (url.origin === self.location.origin && (url.pathname.includes('data_') || url.pathname.includes('comics_') || url.pathname.includes('map_') || url.pathname.includes('english_grammar_ui.js') || url.pathname.includes('dashboard_ui.js') || url.pathname.includes('dashboard_ui.css') || url.pathname.includes('usage_meter.js') || url.pathname.includes('payment_config.json') || url.pathname.includes('cbse10_app.js') || url.pathname.includes('cbse10_ai.js') || url.pathname.includes('cbse10.css'))) {
    event.respondWith(
      fetchFresh(req)
        .then((fresh) => {
          if (fresh && fresh.ok) {
            const copy = fresh.clone();
            caches.open(CACHE_NAME).then((cache) => {
              const bareCopy = url.search ? copy.clone() : null;
              cache.put(req, copy).catch(() => {});
              if (bareCopy) cache.put(url.origin + url.pathname, bareCopy).catch(() => {});
            }).catch(() => {});
          }
          return fresh;
        })
        .catch(async () => {
          const cached = await caches.match(req) || await caches.match(req, { ignoreSearch: true });
          if (cached) return cached;
          return new Response('', { status: 404 });
        })
    );
    return;
  }

  // 4. Same-origin assets (Images, icons, fonts)
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) {
          fetchFresh(req).then((fresh) => {
            if (fresh && fresh.ok) {
              caches.open(CACHE_NAME).then((c) => c.put(req, fresh)).catch(() => {});
            }
          }).catch(() => {});
          return cached;
        }

        return fetch(req).then((netResp) => {
          if (netResp && netResp.ok) {
            const copy = netResp.clone();
            caches.open(CACHE_NAME).then((cache) => {
              const bareCopy = url.search ? copy.clone() : null;
              cache.put(req, copy).catch(() => {});
              if (bareCopy) cache.put(url.origin + url.pathname, bareCopy).catch(() => {});
            }).catch(() => {});
          }
          return netResp;
        }).catch(async () => {
          const cleanName = url.pathname.split('/').pop();
          if (cleanName) {
            const fallback = await caches.match(cleanName, { ignoreSearch: true });
            if (fallback) return fallback;
          }
          return new Response('', { status: 404 });
        });
      })
    );
    return;
  }

  // 5. External Fonts & CDNs
  if (url.hostname.includes('fonts.googleapis.com') || url.hostname.includes('fonts.gstatic.com')) {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cached = await cache.match(req);
        if (cached) return cached;
        try {
          const netResp = await fetch(req);
          if (netResp && netResp.ok) {
            cache.put(req, netResp.clone()).catch(() => {});
          }
          return netResp;
        } catch (e) {
          return cached || new Response('', { status: 408 });
        }
      })
    );
  }
});
