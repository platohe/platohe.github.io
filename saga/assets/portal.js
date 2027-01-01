// Saga portal behavior: theme toggle, sticky header shadow, tool search/filter,
// tool view modes (grid, list, timeline map), and the figure timeline.
(function () {
  var root = document.documentElement;
  var toggle = document.getElementById('theme-toggle');

  function currentTheme() {
    return root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  }

  function applyTheme(t) {
    root.setAttribute('data-theme', t);
    root.style.colorScheme = t;
    if (toggle) {
      toggle.setAttribute('aria-pressed', t === 'dark' ? 'true' : 'false');
      toggle.setAttribute('aria-label', t === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    }
  }

  applyTheme(currentTheme());

  if (toggle) {
    toggle.addEventListener('click', function () {
      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem('saga:theme', next);
      } catch (e) {
        /* storage may be blocked; theme still changes for this page */
      }
      applyTheme(next);
    });
  }

  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('scrolled', window.scrollY > 10);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ── Figure timeline map ── */
  var SVG_NS = 'http://www.w3.org/2000/svg';
  var tools = Array.isArray(window.SAGA_TOOLS) ? window.SAGA_TOOLS : [];
  var TIMELINE_ERAS = [
    { label: 'Ancient world', sub: '1810 BC – 415 AD', min: -1810, max: 415, x0: 60, x1: 380 },
    { label: 'Renaissance', sub: '1400 – 1700', min: 1400, max: 1700, x0: 420, x1: 740 },
    { label: 'Enlightenment', sub: '1700 – 1800', min: 1700, max: 1800, x0: 780, x1: 1100 },
    { label: 'Modern age', sub: '1780 – 1955', min: 1780, max: 1955, x0: 1140, x1: 1460 }
  ];
  var TIMELINE_LANES = [58, 168, 278, 388];
  var TIMELINE_MIN_GAP = 125;

  function svgEl(name, attrs) {
    var el = document.createElementNS(SVG_NS, name);
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        el.setAttribute(key, attrs[key]);
      });
    }
    return el;
  }

  function yearText(year) {
    return year < 0 ? Math.abs(year) + ' BC' : String(year);
  }

  function portraitSlug(figure) {
    return String(figure || '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
  }

  // SVG elements have no `hidden` IDL property, so toggle the attribute directly.
  function setNodeHidden(node, hide) {
    if (hide) node.setAttribute('hidden', '');
    else node.removeAttribute('hidden');
  }

  function shortToolName(tool) {
    var parts = String(tool.name || '').split(' - ');
    return parts.length > 1 ? parts.slice(1).join(' - ') : tool.name || '';
  }

  function eraFor(year) {
    if (year < 500) return 0;
    if (year < 1700) return 1;
    if (year < 1800) return 2;
    return 3;
  }

  // A tool can pin its figure to an era band by era label, regardless of birth year.
  function eraIndexFor(tool) {
    if (typeof tool.era === 'string') {
      var override = TIMELINE_ERAS.findIndex(function (era) {
        return era.label === tool.era;
      });
      if (override >= 0) return override;
    }
    return eraFor(tool.born);
  }

  /**
   * Build the timeline map inside a container.
   * Figures stand on a time axis in four era bands. A node shows the portrait,
   * the lifespan bar, and the figure and tool names. Selecting a node fills the
   * readout with the tool launch and about links.
   */
  function createTimeline(container) {
    // `compact` is the home hero layout: one row per era, portraits side by side.
    // The default layout is the wide time axis used on the tools map view.
    var compact = container.getAttribute('data-timeline-variant') === 'compact';
    var entries = tools.filter(function (tool) {
      return tool && tool.show !== false && typeof tool.born === 'number' && typeof tool.died === 'number';
    });
    if (!entries.length) return null;

    entries = entries.slice().sort(function (a, b) {
      return a.born - b.born;
    });

    var uid = 'tl-' + Math.random().toString(36).slice(2, 8);
    var svg = svgEl('svg', {
      class: 'tl-svg',
      viewBox: compact ? '0 0 690 470' : '0 0 1520 584',
      role: 'group',
      'aria-label': 'Timeline map of figures. Select a figure to read it.'
    });
    var defs = svgEl('defs');
    svg.appendChild(defs);

    var placed = [];
    var barBySlug = {};
    var nodeRadius = compact ? 23 : 27;

    if (compact) {
      // Hero layout: one row per era, figures spread evenly across the row.
      var eraCounts = [0, 0, 0, 0];
      entries.forEach(function (tool) {
        eraCounts[eraIndexFor(tool)] += 1;
      });
      var eraSeen = [0, 0, 0, 0];
      entries.forEach(function (tool) {
        var eraIndex = eraIndexFor(tool);
        var count = eraCounts[eraIndex];
        var spacing = count > 1 ? Math.min(88, 520 / (count - 1)) : 0;
        var start = 395 - ((count - 1) * spacing) / 2;
        var x = start + eraSeen[eraIndex] * spacing;
        var y = 54 + eraIndex * 116;
        eraSeen[eraIndex] += 1;
        var slug = tool.path || tool.dir || '';
        placed.push({ tool: tool, slug: slug, x: x, y: y });
        var clip = svgEl('clipPath', { id: uid + '-' + slug });
        clip.appendChild(svgEl('circle', { cx: x, cy: y, r: nodeRadius }));
        defs.appendChild(clip);
      });
      TIMELINE_ERAS.forEach(function (era, index) {
        var y = 54 + index * 116;
        svg.appendChild(svgEl('rect', { class: 'tl-band', x: 0, y: y - 50, width: 690, height: 100, rx: 14 }));
        var eraLabel = svgEl('text', { class: 'tl-era-label', x: 14, y: y - 4 });
        eraLabel.textContent = era.label;
        svg.appendChild(eraLabel);
        var eraSub = svgEl('text', { class: 'tl-era-sub', x: 14, y: y + 13 });
        eraSub.textContent = era.sub;
        svg.appendChild(eraSub);
      });
    } else {
      // Wide layout: place each figure in its era and in the first free lane
      // (so labels do not overlap), then draw a lifespan bar behind the nodes.
      var lanesLast = {};
      entries.forEach(function (tool) {
        var eraIndex = eraIndexFor(tool);
        var era = TIMELINE_ERAS[eraIndex];
        var span = era.max - era.min;
        var bornX = Math.min(Math.max(tool.born, era.min), era.max);
        var diedX = Math.min(Math.max(tool.died, era.min), era.max);
        var x = era.x0 + ((bornX - era.min) / span) * (era.x1 - era.x0);
        var xEnd = era.x0 + ((diedX - era.min) / span) * (era.x1 - era.x0);
        var last = lanesLast[eraIndex] || [];
        var lane = -1;
        for (var i = 0; i < TIMELINE_LANES.length; i += 1) {
          if (last[i] === undefined || x - last[i] >= TIMELINE_MIN_GAP) {
            lane = i;
            break;
          }
        }
        if (lane === -1) {
          lane = 0;
          for (var j = 1; j < TIMELINE_LANES.length; j += 1) {
            if (last[j] < last[lane]) lane = j;
          }
        }
        last[lane] = x;
        lanesLast[eraIndex] = last;
        var slug = tool.path || tool.dir || '';
        placed.push({ tool: tool, slug: slug, x: x, xEnd: Math.max(x + 12, xEnd), y: TIMELINE_LANES[lane] });
        var clip = svgEl('clipPath', { id: uid + '-' + slug });
        clip.appendChild(svgEl('circle', { cx: x, cy: TIMELINE_LANES[lane], r: nodeRadius }));
        defs.appendChild(clip);
      });

      TIMELINE_ERAS.forEach(function (era) {
        svg.appendChild(
          svgEl('rect', { class: 'tl-band', x: era.x0 - 26, y: 12, width: era.x1 - era.x0 + 52, height: 462, rx: 18 })
        );
      });

      svg.appendChild(svgEl('line', { class: 'tl-axis', x1: 34, y1: 500, x2: 1486, y2: 500 }));
      TIMELINE_ERAS.forEach(function (era) {
        var mid = (era.x0 + era.x1) / 2;
        svg.appendChild(svgEl('line', { class: 'tl-tick', x1: era.x0, y1: 494, x2: era.x0, y2: 506 }));
        svg.appendChild(svgEl('line', { class: 'tl-tick', x1: era.x1, y1: 494, x2: era.x1, y2: 506 }));
        var eraLabel = svgEl('text', { class: 'tl-era-label', x: mid, y: 530, 'text-anchor': 'middle' });
        eraLabel.textContent = era.label;
        svg.appendChild(eraLabel);
        var eraSub = svgEl('text', { class: 'tl-era-sub', x: mid, y: 548, 'text-anchor': 'middle' });
        eraSub.textContent = era.sub;
        svg.appendChild(eraSub);
      });

      placed.forEach(function (p) {
        var bar = svgEl('rect', {
          class: 'tl-life',
          'data-slug': p.slug,
          x: p.x,
          y: p.y + 36,
          width: Math.max(10, p.xEnd - p.x),
          height: 4,
          rx: 2
        });
        barBySlug[p.slug] = bar;
        svg.appendChild(bar);
      });
    }

    // Figure nodes.
    var nodeBySlug = {};
    placed.forEach(function (p, index) {
      var tool = p.tool;
      var g = svgEl('g', {
        class: 'tl-node',
        'data-slug': p.slug,
        role: 'button',
        tabindex: '0',
        'aria-pressed': 'false',
        'aria-label':
          tool.figure + ' ' + shortToolName(tool) + ', ' + tool.name + ', ' + yearText(tool.born) + ' to ' + yearText(tool.died)
      });
      g.style.setProperty('--tl-delay', 0.05 + index * 0.05 + 's');

      var labelDy = compact ? 40 : 56;
      var subDy = compact ? 54 : 71;
      g.appendChild(
        compact
          ? svgEl('rect', { class: 'tl-hit', x: p.x - 42, y: p.y - 30, width: 84, height: 92, rx: 12 })
          : svgEl('rect', { class: 'tl-hit', x: p.x - 58, y: p.y - 32, width: 116, height: 104, rx: 14 })
      );
      g.appendChild(svgEl('circle', { class: 'tl-halo', cx: p.x, cy: p.y, r: compact ? 38 : 48 }));
      g.appendChild(
        svgEl('image', {
          class: 'tl-portrait',
          href: './assets/portraits/' + portraitSlug(tool.figure) + '.jpg',
          x: p.x - nodeRadius,
          y: p.y - nodeRadius,
          width: nodeRadius * 2,
          height: nodeRadius * 2,
          preserveAspectRatio: 'xMidYMid slice',
          'clip-path': 'url(#' + uid + '-' + p.slug + ')'
        })
      );
      g.appendChild(svgEl('circle', { class: 'tl-ring', cx: p.x, cy: p.y, r: nodeRadius + 0.5 }));

      var label = svgEl('text', { class: 'tl-label', x: p.x, y: p.y + labelDy, 'text-anchor': 'middle' });
      label.textContent = tool.figure;
      g.appendChild(label);
      g.appendChild(document.createTextNode(' '));
      var sub = svgEl('text', { class: 'tl-sublabel', x: p.x, y: p.y + subDy, 'text-anchor': 'middle' });
      sub.textContent = shortToolName(tool);
      g.appendChild(sub);

      g.addEventListener('mouseenter', function () {
        activate(p.slug);
      });
      g.addEventListener('focus', function () {
        activate(p.slug);
      });
      g.addEventListener('click', function () {
        activate(p.slug);
      });
      g.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          activate(p.slug);
        }
      });

      nodeBySlug[p.slug] = g;
      svg.appendChild(g);
    });

    var scroll = document.createElement('div');
    scroll.className = 'tl-scroll';
    scroll.appendChild(svg);

    var hint = document.createElement('p');
    hint.className = 'tl-hint';
    hint.textContent = 'Select a figure to read it';

    var readout = document.createElement('div');
    readout.className = 'tl-readout';
    readout.setAttribute('aria-live', 'polite');
    readout.innerHTML =
      '<div class="tl-readout-head"><span class="tl-readout-dot" aria-hidden="true"></span><span class="tl-readout-kicker"></span></div>' +
      '<h3 class="tl-readout-name"></h3>' +
      '<p class="tl-readout-tool"></p>' +
      '<p class="tl-readout-desc"></p>' +
      '<div class="tl-readout-actions">' +
      '<a class="btn-launch tl-readout-launch" href="#">Launch</a>' +
      '<a class="btn-quiet tl-readout-about" href="#"></a>' +
      '</div>';
    var kickerEl = readout.querySelector('.tl-readout-kicker');
    var nameEl = readout.querySelector('.tl-readout-name');
    var toolEl = readout.querySelector('.tl-readout-tool');
    var descEl = readout.querySelector('.tl-readout-desc');
    var launchEl = readout.querySelector('.tl-readout-launch');
    var aboutEl = readout.querySelector('.tl-readout-about');

    var activeSlug = '';
    var autoFromTimer = false;

    function activate(slug) {
      var found = null;
      for (var i = 0; i < placed.length; i += 1) {
        if (placed[i].slug === slug) {
          found = placed[i];
          break;
        }
      }
      if (!found || nodeBySlug[slug].hasAttribute('hidden')) return;
      activeSlug = slug;
      if (compact) syncAutoIndex(slug);
      placed.forEach(function (p) {
        var node = nodeBySlug[p.slug];
        var on = p.slug === activeSlug;
        node.classList.toggle('is-active', on);
        node.setAttribute('aria-pressed', on ? 'true' : 'false');
        if (barBySlug[p.slug]) barBySlug[p.slug].classList.toggle('is-active', on);
      });
      var t = found.tool;
      kickerEl.textContent = 'Figure \u00b7 ' + yearText(t.born) + ' \u2013 ' + yearText(t.died);
      nameEl.textContent = t.figure;
      toolEl.textContent = t.name;
      descEl.textContent = t.description;
      launchEl.setAttribute('href', './' + found.slug + '/');
      launchEl.innerHTML = 'Launch <span aria-hidden="true">\u2192</span>';
      launchEl.setAttribute('aria-label', 'Launch ' + t.name);
      aboutEl.setAttribute('href', './tools/' + found.slug + '.html');
      aboutEl.textContent = 'About ' + shortToolName(t);
      if (compact) readout.setAttribute('aria-live', autoFromTimer ? 'off' : 'polite');
      readout.hidden = false;
    }

    // Home hero only: rotate through the figures automatically so the map
    // shows each portrait and tool name. Pauses on hover, focus and when the
    // map is off screen, and stays still for reduced-motion users.
    var autoTimer = null;
    var autoIndex = 0;
    var autoPaused = false;
    var inView = true;
    var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function stepAuto() {
      if (autoPaused || document.hidden || !inView || !placed.length) return;
      autoIndex = (autoIndex + 1) % placed.length;
      autoFromTimer = true;
      activate(placed[autoIndex].slug);
      autoFromTimer = false;
    }

    function startAuto() {
      if (!compact || reducedMotion || autoTimer !== null) return;
      autoTimer = window.setInterval(stepAuto, 3200);
    }

    function stopAuto() {
      if (autoTimer === null) return;
      window.clearInterval(autoTimer);
      autoTimer = null;
    }

    function syncAutoIndex(slug) {
      for (var i = 0; i < placed.length; i += 1) {
        if (placed[i].slug === slug) {
          autoIndex = i;
          return;
        }
      }
    }

    // Show or hide nodes by slug. Used by the tools page filters.
    function setVisible(isVisible) {
      var firstVisible = '';
      placed.forEach(function (p) {
        var node = nodeBySlug[p.slug];
        var show = !isVisible || isVisible(p.slug) === true;
        setNodeHidden(node, !show);
        node.setAttribute('tabindex', show ? '0' : '-1');
        if (show && !firstVisible) firstVisible = p.slug;
      });
      if (!firstVisible) {
        activeSlug = '';
        readout.hidden = true;
        return;
      }
      var currentVisible = activeSlug && nodeBySlug[activeSlug] && !nodeBySlug[activeSlug].hasAttribute('hidden');
      if (!currentVisible) activate(firstVisible);
    }

    container.textContent = '';
    container.appendChild(scroll);
    container.appendChild(hint);
    container.appendChild(readout);
    // Dim figures that do not match a tag filter. All figures stay visible.
    // Pass null to clear the highlight.
    function setHighlight(isMatch) {
      placed.forEach(function (p) {
        var node = nodeBySlug[p.slug];
        var match = !isMatch || isMatch(p.slug) === true;
        node.classList.toggle('is-dim', !match);
        node.classList.toggle('is-match', !!isMatch && match);
        if (barBySlug[p.slug]) {
          barBySlug[p.slug].classList.toggle('is-dim', !match);
          barBySlug[p.slug].classList.toggle('is-match', !!isMatch && match);
        }
      });
    }

    container.timelineSetVisible = setVisible;
    container.timelineSetHighlight = setHighlight;

    if (placed.length) activate(placed[0].slug);

    if (compact && placed.length > 1) {
      // The rotating readout should not be announced as a live update.
      var markUserActive = function () {
        readout.setAttribute('aria-live', 'polite');
        autoPaused = true;
      };
      var markUserIdle = function () {
        autoPaused = false;
      };
      // Pause for the whole container, including the readout box and its links.
      container.addEventListener('pointerenter', markUserActive);
      container.addEventListener('pointerleave', markUserIdle);
      container.addEventListener('focusin', markUserActive);
      container.addEventListener('focusout', function (event) {
        if (!container.contains(event.relatedTarget)) markUserIdle();
      });
      scroll.addEventListener('click', function (event) {
        var node = event.target.closest ? event.target.closest('.tl-node') : null;
        if (node) syncAutoIndex(node.getAttribute('data-slug'));
      });
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (list) {
          inView = list[0].isIntersecting;
        }).observe(container);
      }
      document.addEventListener('visibilitychange', function () {
        if (!document.hidden) startAuto();
      });
      startAuto();
    }
    return { container: container, setVisible: setVisible, setHighlight: setHighlight };
  }

  /* ── Tools shelf: tag filters and view modes ── */
  var cards = Array.prototype.slice.call(document.querySelectorAll('[data-tool-card]'));
  var pills = Array.prototype.slice.call(document.querySelectorAll('.pills .pill-btn'));
  var empty = document.getElementById('tool-empty');
  var activeTag = 'All';

  // Put the research-focused tools first, in science-value order.
  var grid = document.querySelector('.tool-grid');
  if (grid) {
    cards
      .slice()
      .sort(function (a, b) {
        var ra = Number(a.getAttribute('data-science-rank')) || 999;
        var rb = Number(b.getAttribute('data-science-rank')) || 999;
        return ra - rb;
      })
      .forEach(function (card) {
        grid.appendChild(card);
      });
  }

  var orderedCards = grid ? Array.prototype.slice.call(grid.querySelectorAll('[data-tool-card]')) : cards;

  function slugForCard(card) {
    var launch = card.querySelector('.btn-launch');
    var match = launch ? (launch.getAttribute('href') || '').match(/^\.\/([^/]+)\/$/) : null;
    return match ? match[1] : '';
  }

  // Build the list view from the cards, so text and links stay in one place.
  var toolList = document.getElementById('tool-list');
  if (toolList) {
    orderedCards.forEach(function (card) {
      var slug = slugForCard(card);
      var img = card.querySelector('.card-portrait');
      var title = card.querySelector('.card-title');
      var desc = card.querySelector('.card-desc');
      var badges = Array.prototype.slice.call(card.querySelectorAll('.badge-cat'));
      var launch = card.querySelector('.btn-launch');
      var about = card.querySelector('.btn-quiet');

      var row = document.createElement('article');
      row.className = 'tool-row';
      row.setAttribute('role', 'listitem');
      if (slug) row.setAttribute('data-slug', slug);

      if (img) {
        var pic = document.createElement('img');
        pic.className = 'card-portrait';
        pic.src = img.getAttribute('src') || '';
        pic.alt = '';
        pic.width = 50;
        pic.height = 50;
        row.appendChild(pic);
      }

      var main = document.createElement('div');
      main.className = 'tool-row-main';
      var heading = document.createElement('h3');
      heading.className = 'card-title';
      heading.textContent = title ? title.textContent : '';
      main.appendChild(heading);
      var para = document.createElement('p');
      para.className = 'card-desc';
      para.textContent = desc ? desc.textContent : '';
      main.appendChild(para);
      row.appendChild(main);

      var side = document.createElement('div');
      side.className = 'tool-row-side';
      if (badges.length) {
        var badgeWrap = document.createElement('span');
        badgeWrap.className = 'card-badges';
        badges.forEach(function (badge) {
          var b = document.createElement('span');
          b.className = 'badge-cat';
          b.textContent = badge.textContent;
          badgeWrap.appendChild(b);
        });
        side.appendChild(badgeWrap);
      }
      var actions = document.createElement('div');
      actions.className = 'tool-row-actions';
      if (launch) {
        var la = document.createElement('a');
        la.className = 'btn-launch';
        la.href = launch.getAttribute('href') || '#';
        la.textContent = 'Launch';
        la.setAttribute('aria-label', 'Launch ' + (title ? title.textContent : ''));
        actions.appendChild(la);
      }
      if (about) {
        var ab = document.createElement('a');
        ab.className = 'btn-quiet';
        ab.href = about.getAttribute('href') || '#';
        ab.textContent = about.textContent;
        actions.appendChild(ab);
      }
      side.appendChild(actions);
      row.appendChild(side);
      toolList.appendChild(row);
    });
  }

  // Build the timeline map for every timeline container on the page.
  var toolTimeline = document.getElementById('tool-timeline');
  Array.prototype.forEach.call(document.querySelectorAll('[data-timeline]'), function (container) {
    createTimeline(container);
  });

  function filterTools() {
    var inTimeline = currentView === 'map';
    var hasFilter = activeTag !== 'All';
    var shown = 0;
    var visibleBySlug = {};
    var matchBySlug = {};
    cards.forEach(function (card) {
      var tags = (card.getAttribute('data-tags') || '').split(',');
      var okCat = activeTag === 'All' || tags.indexOf(activeTag) !== -1;
      // In timeline view, tag pills highlight figures instead of hiding them.
      var show = inTimeline ? true : okCat;
      card.hidden = !show;
      var slug = slugForCard(card);
      if (slug) {
        if (show) visibleBySlug[slug] = true;
        if (okCat) matchBySlug[slug] = true;
      }
      if (okCat) shown += 1;
    });
    if (toolList) {
      Array.prototype.forEach.call(toolList.children, function (row) {
        var slug = row.getAttribute('data-slug');
        row.hidden = !!slug && !visibleBySlug[slug];
      });
    }
    if (toolTimeline && toolTimeline.timelineSetVisible) {
      toolTimeline.timelineSetVisible(function (slug) {
        return visibleBySlug[slug] === true;
      });
    }
    if (toolTimeline && toolTimeline.timelineSetHighlight) {
      toolTimeline.timelineSetHighlight(
        hasFilter
          ? function (slug) {
              return matchBySlug[slug] === true;
            }
          : null
      );
    }
    if (empty) empty.hidden = shown !== 0;
  }

  var currentView = 'grid';

  pills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      activeTag = pill.getAttribute('data-tag') || 'All';
      pills.forEach(function (x) {
        var on = x === pill;
        x.classList.toggle('active', on);
        x.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      filterTools();
    });
  });

  // View modes: grid (tiles), list, and timeline map.
  var viewButtons = Array.prototype.slice.call(document.querySelectorAll('.view-btn'));
  var views = { grid: grid, list: toolList, map: toolTimeline };

  function setView(view) {
    if (!views[view]) view = 'grid';
    currentView = view;
    Object.keys(views).forEach(function (name) {
      if (views[name]) views[name].hidden = name !== view;
    });
    viewButtons.forEach(function (btn) {
      var on = btn.getAttribute('data-view') === view;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if (pills.length) filterTools();
  }

  viewButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      setView(btn.getAttribute('data-view'));
    });
  });

  filterTools();
  if (viewButtons.length) setView('grid');
})();
