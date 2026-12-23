/* FlightDesk TV — Full In-App Editorial Article Reader */
(function () {
  'use strict';

  function safeEsc(str) {
    if (typeof esc === 'function') return esc(str);
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeKey(story) {
    if (typeof storyKey === 'function') return storyKey(story);
    return ((story && story.title) || '').slice(0, 48).replace(/[^a-zA-Z0-9]/g, '_');
  }

  function safeStamp(d) {
    try {
      if (typeof stamp === 'function') return stamp(d);
    } catch (e) {}
    return new Date(d || Date.now()).toLocaleString('en-US', {
      timeZone: 'America/New_York',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    }) + ' EST';
  }

  function safeMoney(n) {
    try {
      if (typeof money === 'function') return money(n);
    } catch (e) {}
    return '$' + Number(n || 0).toFixed(2);
  }

  function normText(t) {
    return String(t || '')
      .toLowerCase()
      .replace(/\s+/g, ' ')
      .trim();
  }

  function collectAllStories() {
    var pool = [];
    var seen = new Set();

    function pushItem(item) {
      if (!item || typeof item !== 'object' || !item.title) return;
      var k = safeKey(item);
      if (seen.has(k)) return;
      seen.add(k);
      pool.push(item);
    }

    try {
      if (typeof data === 'object' && data) {
        Object.keys(data).forEach(function (ch) {
          var bucket = data[ch];
          if (bucket && Array.isArray(bucket.items)) {
            bucket.items.forEach(pushItem);
          } else if (Array.isArray(bucket)) {
            bucket.forEach(pushItem);
          }
        });
      }
    } catch (e) {}

    try {
      var globals = [
        window.__FLIGHTDESK_EMBEDDED__ && window.__FLIGHTDESK_EMBEDDED__.data,
        window.flightdeskData,
        window.stories
      ];
      globals.forEach(function (g) {
        if (!g) return;
        if (Array.isArray(g)) {
          g.forEach(pushItem);
        } else if (typeof g === 'object') {
          Object.keys(g).forEach(function (k) {
            var b = g[k];
            if (b && Array.isArray(b.items)) b.items.forEach(pushItem);
          });
        }
      });
    } catch (e) {}

    return pool;
  }

  function findStoryMatch(el, hintTitle) {
    var pool = collectAllStories();
    if (!pool.length) return null;

    var keyAttr = '';
    if (el) {
      keyAttr =
        el.getAttribute('data-story-key') ||
        el.getAttribute('data-key') ||
        (el.dataset && (el.dataset.storyKey || el.dataset.key)) ||
        '';
      if (!keyAttr) {
        var keyed = el.querySelector('[data-story-key], [data-key]');
        if (keyed) keyAttr = keyed.getAttribute('data-story-key') || keyed.getAttribute('data-key') || '';
      }
    }

    if (keyAttr) {
      var byKey = pool.find(function (s) { return safeKey(s) === keyAttr; });
      if (byKey) return byKey;
    }

    var rawTitle = hintTitle || '';
    if (!rawTitle && el) {
      var h = el.querySelector('h3, h2, .rundown-title, strong, a');
      if (h) rawTitle = h.textContent || '';
      if (!rawTitle) rawTitle = el.textContent || '';
    }
    rawTitle = normText(rawTitle.replace(/^[0-9: ]+(am|pm)\s*est\s*[·•-]?\s*/i, ''));

    if (rawTitle) {
      var exact = pool.find(function (s) { return normText(s.title) === rawTitle; });
      if (exact) return exact;

      var contains = pool.find(function (s) {
        var st = normText(s.title);
        return st && (rawTitle.indexOf(st) !== -1 || st.indexOf(rawTitle) !== -1);
      });
      if (contains) return contains;

      var prefix = rawTitle.slice(0, 32);
      if (prefix.length >= 12) {
        var byPrefix = pool.find(function (s) {
          var st = normText(s.title);
          return st.indexOf(prefix) === 0 || prefix.indexOf(st.slice(0, 28)) === 0;
        });
        if (byPrefix) return byPrefix;
      }

      var words = rawTitle.split(' ').filter(function (w) { return w.length >= 4; }).slice(0, 6);
      if (words.length >= 2) {
        var best = null;
        var bestScore = 0;
        pool.forEach(function (s) {
          var st = normText(s.title);
          var score = 0;
          words.forEach(function (w) {
            if (st.indexOf(w) !== -1) score++;
          });
          if (score > bestScore) {
            bestScore = score;
            best = s;
          }
        });
        if (best && bestScore >= 2) return best;
      }
    }

    return pool[0] || null;
  }

  function closeArticleReader() {
    var backdrop = document.getElementById('briefModalBackdrop');
    if (backdrop) backdrop.classList.add('hidden');
    var body = document.getElementById('modalBody');
    if (body) body.innerHTML = '';
  }

  function isStorySaved(key) {
    try {
      if (Array.isArray(savedArticles)) return savedArticles.indexOf(key) !== -1;
    } catch (e) {}
    try {
      var list = JSON.parse(localStorage.getItem('flightdesk_articles') || '[]');
      return Array.isArray(list) && list.indexOf(key) !== -1;
    } catch (e) {}
    return false;
  }

  function renderMediaStage(story, media, mode) {
    if (mode === 'video') {
      var vid = media.videoId || '';
      if (vid) {
        return (
          '<div class="ar-video-wrap">' +
          '<iframe src="https://www.youtube.com/embed/' + safeEsc(vid) + '?rel=0&modestbranding=1&autoplay=1" ' +
          'title="' + safeEsc(media.videoTitle || story.title) + '" ' +
          'allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" ' +
          'allowfullscreen></iframe>' +
          '</div>'
        );
      }
      return (
        '<img class="ar-hero-img" src="' + safeEsc(media.photo || '') + '" ' +
        'alt="' + safeEsc(story.title) + '" ' +
        'onerror="window.imgFallback && window.imgFallback(this,\'' + safeEsc(media.fallbackPhoto || '') + '\',\'' + safeEsc(media.locKey || 'runway') + '\')" />'
      );
    }

    if (mode === 'chart') {
      var chartSrc = media.chart || (typeof storyInfographic === 'function' ? storyInfographic(story) : '');
      if (chartSrc) {
        return '<img class="ar-chart-img" src="' + safeEsc(chartSrc) + '" alt="Data briefing chart for ' + safeEsc(story.title) + '" />';
      }
    }

    if (mode === 'listen') {
      return (
        '<div class="ar-audio-notice">' +
        '<div>' +
        '<strong>NY Studio Anchor Briefing · Playing Now</strong>' +
        '<span>Live broadcast narration started in the bottom/top studio audio bar for: ' + safeEsc(story.title) + '</span>' +
        '</div>' +
        '<button type="button" class="ar-btn ar-btn-primary" data-ar-action="replay-audio">▶ Replay Briefing</button>' +
        '</div>'
      );
    }

    return (
      '<img class="ar-hero-img" src="' + safeEsc(media.photo || '') + '" ' +
      'alt="' + safeEsc(story.title) + '" ' +
      'onerror="window.imgFallback && window.imgFallback(this,\'' + safeEsc(media.fallbackPhoto || '') + '\',\'' + safeEsc(media.locKey || 'runway') + '\')" />'
    );
  }

  function buildEditorialHtml(story, c, h, rates, summary) {
    var html = [];
    var carrierName = (c && c[1]) || story.id || 'Aviation Industry';
    var carrierGroup = (c && c[2]) || 'US Aviation';
    var carrierBases = (c && c[3]) || '';
    var carrierFleet = (c && c[4]) || '';
    var carrierSite = (c && c[5]) || '';

    html.push('<p>' + safeEsc(summary) + '</p>');

    if (h) {
      var hiringSentence = carrierName + ' enters December 2026 with a First Officer hiring status of "' + (h.window || 'Check carrier portal') + '".';
      if (h.ytd2026 !== null && h.ytd2026 !== undefined) {
        hiringSentence += ' Through October 2026, FAPA tracked ' + Number(h.ytd2026).toLocaleString('en-US') + ' pilot hires year-to-date';
        if (h.oct2026 !== undefined && h.full2025 !== undefined) {
          hiringSentence += ' (' + h.oct2026 + ' in October compared with ' + Number(h.full2025).toLocaleString('en-US') + ' across all of 2025)';
        }
        hiringSentence += '.';
      }
      if (h.y1FoRate) {
        hiringSentence += ' Published Year-1 First Officer hourly pay starts around ' + safeMoney(h.y1FoRate) + '/hr.';
      }
      html.push('<h4>December 2026 Hiring &amp; Pathway Snapshot</h4>');
      html.push('<p>' + safeEsc(hiringSentence) + '</p>');
      if (h.mins || h.pathway || h.note) {
        var pathwayParts = [];
        if (h.mins) pathwayParts.push('Minimums: ' + h.mins + '.');
        if (h.pathway) pathwayParts.push('Structured pathway: ' + h.pathway + '.');
        if (h.note) pathwayParts.push(h.note);
        html.push('<p>' + safeEsc(pathwayParts.join(' ')) + '</p>');
      }
    }

    if (carrierBases || carrierFleet || (rates && rates.length)) {
      html.push('<h4>Crew Bases, Fleet &amp; 2026 Hourly Contract Rates</h4>');
      var opsParts = [];
      if (carrierBases) opsParts.push(carrierName + ' (' + carrierGroup + ') operates key crew bases and hubs across ' + carrierBases + '.');
      if (carrierFleet) opsParts.push('Active fleet families include ' + carrierFleet + '.');
      if (carrierSite) opsParts.push('Official recruiting portal: ' + carrierSite + '.');
      if (opsParts.length) {
        html.push('<p>' + safeEsc(opsParts.join(' ')) + '</p>');
      }

      if (rates && rates.length) {
        html.push('<div class="ar-data-grid">');
        rates.slice(0, 6).forEach(function (r) {
          html.push(
            '<div class="ar-data-cell">' +
            '<span class="k">' + safeEsc(r.fleet) + ' · Y12 2026</span>' +
            '<span class="v">CA ' + safeEsc(safeMoney(r.ca)) + '/hr · FO ' + safeEsc(safeMoney(r.fo)) + '/hr</span>' +
            '</div>'
          );
        });
        html.push('</div>');
      }
    }

    html.push(
      '<p>For pilots evaluating seniority movement, base commutability, and total compensation in 2026, ' +
      'this briefing pairs live newsroom wire reporting with FlightDesk TV contract telemetry and structured pathway tracking. ' +
      'Use the AI Analyst drawer below to ask carrier-specific questions or join the pilot discussion thread.</p>'
    );

    return html.join('');
  }

  function openArticleReader(story, mode) {
    if (!story) return;
    var activeMode = mode || 'photo';
    var backdrop = document.getElementById('briefModalBackdrop');
    var modalTag = document.getElementById('modalTag');
    var modalTitle = document.getElementById('modalTitle');
    var modalBody = document.getElementById('modalBody');
    if (!backdrop || !modalBody) return;

    var key = safeKey(story);
    var c = null;
    var h = null;
    var rates = [];
    var media = { photo: '', fallbackPhoto: '', locKey: 'runway', videoId: '', videoTitle: story.title, chart: '' };
    var summary = story.summary || story.desc || story.title || '';
    var metric = '';

    try { if (typeof carrier === 'function') c = carrier(story.id); } catch (e) {}
    try { if (typeof hiringInfo === 'function') h = hiringInfo(story.id); } catch (e) {}
    try { if (typeof getCarrierRates === 'function') rates = getCarrierRates(story.id) || []; } catch (e) {}
    try { if (typeof resolveStoryMedia === 'function') media = resolveStoryMedia(story) || media; } catch (e) {}
    try { if (typeof getStorySummary === 'function') summary = getStorySummary(story) || summary; } catch (e) {}
    try { if (typeof getStoryMetric === 'function') metric = getStoryMetric(story) || ''; } catch (e) {}

    var carrierLabel = (c && c[1]) || story.id || 'AVIATION';
    var deskLabel = (story.cat || 'NEWS DESK').toUpperCase();
    var estStamp = safeStamp(story.date);
    var sourceName = story.source || 'FlightDesk TV Wire';
    var sourceUrl = story.link || story.url || 'https://aerocorner.com/blog/airlines-hiring-pilots/';
    var savedNow = isStorySaved(key);

    if (modalTag) {
      modalTag.textContent = carrierLabel.toUpperCase() + ' · ' + deskLabel + ' · ' + estStamp;
    }
    if (modalTitle) {
      modalTitle.textContent = story.title || 'Editorial Briefing';
    }

    var tabsHtml =
      '<div class="ar-media-tabs" role="tablist" aria-label="Article media views">' +
      '<button type="button" class="ar-media-tab' + (activeMode === 'photo' ? ' active' : '') + '" data-ar-mode="photo">📷 Photo</button>' +
      '<button type="button" class="ar-media-tab' + (activeMode === 'video' ? ' active' : '') + '" data-ar-mode="video">▶ Watch Video</button>' +
      '<button type="button" class="ar-media-tab' + (activeMode === 'chart' ? ' active' : '') + '" data-ar-mode="chart">📊 Data Chart</button>' +
      '<button type="button" class="ar-media-tab' + (activeMode === 'listen' ? ' active' : '') + '" data-ar-mode="listen">🎙 Listen</button>' +
      '</div>';

    var metaHtml =
      '<div class="ar-meta-bar">' +
      '<span class="ar-carrier-chip">' + safeEsc(carrierLabel) + '</span>' +
      '<span class="ar-source">' + safeEsc(sourceName) + '</span>' +
      '<span class="ar-stamp">' + safeEsc(estStamp) + '</span>' +
      (metric ? '<span class="ar-metric-badge">' + safeEsc(metric) + '</span>' : '') +
      '</div>';

    var actionsHtml =
      '<div class="ar-actions">' +
      '<button type="button" class="ar-btn ar-btn-primary" data-ar-action="ai">✦ Ask AI &amp; Discuss</button>' +
      '<button type="button" class="ar-btn" data-ar-action="audio">🎙 Play Anchor Audio</button>' +
      '<button type="button" class="ar-btn' + (savedNow ? ' saved-on' : '') + '" data-ar-action="save">' + (savedNow ? '★ Saved' : '☆ Save Story') + '</button>' +
      '<a class="ar-btn" href="' + safeEsc(sourceUrl) + '" target="_blank" rel="noopener noreferrer">Publisher Source ↗</a>' +
      '<button type="button" class="ar-btn" data-ar-action="copy">🔗 Copy Link</button>' +
      '</div>';

    modalBody.innerHTML =
      metaHtml +
      tabsHtml +
      '<div class="ar-media-stage" id="arMediaStage">' + renderMediaStage(story, media, activeMode) + '</div>' +
      '<div class="ar-prose">' + buildEditorialHtml(story, c, h, rates, summary) + '</div>' +
      actionsHtml;

    backdrop.classList.remove('hidden');

    if (activeMode === 'listen' && typeof playStoryHumanAudio === 'function') {
      try { playStoryHumanAudio(story, false); } catch (e) {}
    }

    modalBody.querySelectorAll('[data-ar-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var nextMode = btn.getAttribute('data-ar-mode');
        modalBody.querySelectorAll('[data-ar-mode]').forEach(function (b) {
          b.classList.toggle('active', b === btn);
        });
        var stage = document.getElementById('arMediaStage');
        if (stage) stage.innerHTML = renderMediaStage(story, media, nextMode);
        if (nextMode === 'listen' && typeof playStoryHumanAudio === 'function') {
          try { playStoryHumanAudio(story, false); } catch (e) {}
        }
      });
    });

    modalBody.querySelectorAll('[data-ar-action]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var action = btn.getAttribute('data-ar-action');
        if (action === 'ai') {
          closeArticleReader();
          if (typeof openDrawer === 'function') openDrawer(story, 'ai');
        } else if (action === 'audio' || action === 'replay-audio') {
          if (typeof playStoryHumanAudio === 'function') playStoryHumanAudio(story, false);
        } else if (action === 'save') {
          if (typeof toggleSaveArticle === 'function') {
            toggleSaveArticle(key);
          }
          var nowSaved = isStorySaved(key);
          btn.classList.toggle('saved-on', nowSaved);
          btn.textContent = nowSaved ? '★ Saved' : '☆ Save Story';
        } else if (action === 'copy') {
          var copyTarget = sourceUrl || window.location.href;
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(copyTarget).then(function () {
              if (typeof showToast === 'function') showToast('Story link copied');
            }).catch(function () {});
          } else if (typeof showToast === 'function') {
            showToast('Link: ' + copyTarget);
          }
        }
      });
    });
  }

  window.openArticleReader = openArticleReader;

  // Capture-phase delegation for all clickable article surfaces
  document.addEventListener('click', function (e) {
    var target = e.target;
    if (!target || !target.closest) return;

    // Ignore clicks inside modal, drawer, or audio bar
    if (
      target.closest('#briefModalBackdrop') ||
      target.closest('#deskDrawerBackdrop') ||
      target.closest('#audioBar')
    ) {
      return;
    }

    // 1. News card (<article class="news-card">)
    var card = target.closest('article.news-card');
    if (card) {
      if (
        target.closest('button') ||
        target.closest('a.carrier-chip') ||
        target.closest('.card-media-pills') ||
        target.closest('iframe')
      ) {
        return;
      }
      var cardStory = findStoryMatch(card);
      if (cardStory) {
        e.preventDefault();
        e.stopPropagation();
        openArticleReader(cardStory, 'photo');
      }
      return;
    }

    // 2. Wire-list row (.article)
    var wireRow = target.closest('.article');
    if (wireRow) {
      if (target.closest('button') || target.closest('a.carrier-chip')) return;
      var wireStory = findStoryMatch(wireRow);
      if (wireStory) {
        e.preventDefault();
        e.stopPropagation();
        openArticleReader(wireStory, 'photo');
      }
      return;
    }

    // 3. Live Rundown row (.rundown-item, excluding its Chat button)
    var rundown = target.closest('.rundown-item');
    if (rundown) {
      if (target.closest('button')) return;
      var rdStory = findStoryMatch(rundown);
      if (rdStory) {
        e.preventDefault();
        e.stopPropagation();
        openArticleReader(rdStory, 'photo');
      }
      return;
    }

    // 4. TV Stage (.tv-lower-third headline / .cc-strip / #tvHeroImg)
    var tvTrigger = target.closest('.tv-lower-third, .cc-strip, #tvHeroImg');
    if (tvTrigger) {
      if (target.closest('button') || target.closest('a.carrier-chip')) return;
      var tvContainer = target.closest('.tv-stage') || tvTrigger;
      var tvStory = findStoryMatch(tvContainer);
      if (tvStory) {
        e.preventDefault();
        e.stopPropagation();
        openArticleReader(tvStory, 'photo');
      }
      return;
    }

    // 5. Chyron ticker headline (.chyron-item)
    var chyron = target.closest('.chyron-item');
    if (chyron) {
      var chStory = findStoryMatch(chyron, chyron.textContent);
      if (chStory) {
        e.preventDefault();
        e.stopPropagation();
        openArticleReader(chStory, 'photo');
      }
    }
  }, true);

  // Escape-key close
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      var backdrop = document.getElementById('briefModalBackdrop');
      if (backdrop && !backdrop.classList.contains('hidden')) {
        closeArticleReader();
      }
    }
  });
})();
