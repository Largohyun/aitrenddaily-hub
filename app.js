/* ATD hub — rendering, search, modal, copy */
(function () {
  "use strict";

  var DATA = window.ATD_DATA;
  var items = DATA.items;
  var state = { cat: "all", q: "" };

  var grid = document.getElementById("grid");
  var chips = document.getElementById("chips");
  var count = document.getElementById("count");
  var empty = document.getElementById("empty");
  var search = document.getElementById("q");
  var clearBtn = document.getElementById("clear");
  var toastEl = document.getElementById("toast");

  var modal = document.getElementById("modal");
  var sheet = modal.querySelector(".sheet");
  var mImage = document.getElementById("mImage");
  var mKind = document.getElementById("mKind");
  var mDate = document.getElementById("mDate");
  var mNote = document.getElementById("mNote");
  var mTitle = document.getElementById("mTitle");
  var mSummary = document.getElementById("mSummary");
  var mCopyLabel = document.getElementById("mCopyLabel");
  var mCopyText = document.getElementById("mCopyText");
  var mCopy = document.getElementById("mCopy");
  var mLinks = document.getElementById("mLinks");
  var mRelated = document.getElementById("mRelated");
  var mClose = document.getElementById("mClose");
  var mContents = document.getElementById("mContents");
  var mContentsList = document.getElementById("mContentsList");
  var mBuy = document.getElementById("mBuy");
  var mBuyPrice = document.getElementById("mBuyPrice");
  var mBuyBtn = document.getElementById("mBuyBtn");
  var mBuyNote = document.getElementById("mBuyNote");
  var mBuilder = document.getElementById("mBuilder");
  var mBuilderTitle = document.getElementById("mbTitle");
  var mBuilderFields = document.getElementById("mbFields");
  var mSteps = document.getElementById("mSteps");
  var banner = document.getElementById("banner");
  var sheetHead = sheet.querySelector(".sheet-head");

  var currentId = null;
  var currentComposed = "";
  var builderValues = {};
  var lastFocus = null;
  var toastTimer = null;
  var copyTimer = null;

  /* ------------------------------------------------------------- helpers */
  function shortDate(iso) {
    var p = iso.split("-");
    return Number(p[1]) + "." + p[2];
  }

  function byId(id) {
    for (var i = 0; i < items.length; i++) if (items[i].id === id) return items[i];
    return null;
  }

  function kindLabel(item) {
    if (item.kind === "pro") return "프리미엄";
    if (item.kind === "recipe") return "툴 조합";
    return item.kind === "blog" ? "블로그" : "릴스";
  }

  function isPro(item) {
    return item.kind === "pro";
  }

  function isRecipe(item) {
    return item.kind === "recipe";
  }

  function findField(item, key) {
    if (!item || !item.builder) return null;
    for (var i = 0; i < item.builder.fields.length; i++) {
      if (item.builder.fields[i].key === key) return item.builder.fields[i];
    }
    return null;
  }

  /* {{token}} → 입력값, 없으면 필드의 기본 예시값 */
  function fillTokens(item, values) {
    return item.copy.text.replace(/\{\{(\w+)\}\}/g, function (whole, key) {
      var typed = values && values[key] ? String(values[key]).trim() : "";
      if (typed) return typed;
      var f = findField(item, key);
      return f && f.fallback ? f.fallback : whole;
    });
  }

  function won(n) {
    return "₩" + n.toLocaleString("ko-KR");
  }

  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("show");
    }, 1900);
  }

  /* -------------------------------------------------------------- filter */
  function matches(item, q) {
    if (!q) return true;
    var hay = [item.title, item.sub]
      .concat(item.summary || [])
      .concat(item.contents || [])
      .concat(item.copy ? [item.copy.text] : [])
      .concat((item.steps || []).map(function (s) { return s.tool + " " + s.act + " " + s.detail; }))
      .concat([DATA.catLabel[item.cat] || "", kindLabel(item)])
      .join(" ")
      .toLowerCase();
    return q.toLowerCase().split(/\s+/).filter(Boolean).every(function (t) {
      return hay.indexOf(t) !== -1;
    });
  }

  function visibleItems() {
    return items.filter(function (it) {
      if (state.cat !== "all" && it.cat !== state.cat) return false;
      return matches(it, state.q);
    });
  }

  /* --------------------------------------------------------------- chips */
  function buildChips() {
    DATA.categories.forEach(function (c) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "chip" + (c.id === "pro" ? " pro" : c.id === "recipe" ? " recipe" : "");
      b.setAttribute("role", "tab");
      b.setAttribute("aria-selected", String(c.id === state.cat));
      b.textContent = c.label;
      b.addEventListener("click", function () {
        state.cat = c.id;
        Array.prototype.forEach.call(chips.children, function (node) {
          node.setAttribute("aria-selected", String(node === b));
        });
        render();
      });
      chips.appendChild(b);
    });
  }

  /* --------------------------------------------------------------- cards */
  function buildRecipeVisual(item) {
    var v = document.createElement("span");
    v.className = "recipe-visual";

    var tag = document.createElement("span");
    tag.className = "rv-tag";
    tag.textContent = item.tag;
    v.appendChild(tag);

    item.steps.forEach(function (s, i) {
      if (i > 0) {
        var ar = document.createElement("span");
        ar.className = "rv-arrow";
        ar.setAttribute("aria-hidden", "true");
        ar.textContent = "↓";
        v.appendChild(ar);
      }
      var row = document.createElement("span");
      row.className = "rv-step";

      var num = document.createElement("span");
      num.className = "rv-num";
      num.textContent = "STEP " + (i + 1);

      var tool = document.createElement("span");
      tool.className = "rv-tool";
      tool.textContent = s.tool;

      var act = document.createElement("span");
      act.className = "rv-act";
      act.textContent = s.act;

      row.appendChild(num);
      row.appendChild(tool);
      row.appendChild(act);
      v.appendChild(row);
    });

    var total = document.createElement("span");
    total.className = "rv-total";
    total.textContent = "3단계 · " + item.total;
    v.appendChild(total);

    return v;
  }

  function buildCard(item) {
    var pro = isPro(item);
    var recipe = isRecipe(item);
    var card = document.createElement("button");
    card.type = "button";
    card.className = "card" + (pro ? " pro" : "") + (recipe ? " recipe" : "");
    card.setAttribute("aria-label", (pro ? "프리미엄 · " : recipe ? "툴 조합 · " : "") + item.title + " — " + item.sub);

    var thumb = document.createElement("span");
    thumb.className = "thumb" + (recipe ? " recipe-thumb" + (item.steps.length === 3 ? " is-three" : "") : "");

    if (recipe) {
      thumb.appendChild(buildRecipeVisual(item));
    } else {
      var img = document.createElement("img");
      img.src = item.thumb;
      img.alt = "";
      img.loading = "lazy";
      img.decoding = "async";
      img.width = 720;
      img.height = 1280;
      thumb.appendChild(img);
    }

    if (item.isNew) {
      var nb = document.createElement("span");
      nb.className = "badge new";
      nb.textContent = "NEW";
      thumb.appendChild(nb);
    }

    if (pro) {
      var pb = document.createElement("span");
      pb.className = "badge pro";
      pb.textContent = "PRO";
      thumb.appendChild(pb);
    }

    if (recipe) {
      var rb = document.createElement("span");
      rb.className = "badge recipe";
      rb.textContent = "RECIPE";
      thumb.appendChild(rb);
    }

    if (item.builder) {
      var fb = document.createElement("span");
      fb.className = "badge builder";
      fb.textContent = "빈칸 채우기";
      thumb.appendChild(fb);
    }

    if (!recipe) {
      var kb = document.createElement("span");
      kb.className = "badge kind";
      kb.textContent = kindLabel(item);
      thumb.appendChild(kb);
    }

    var hint = document.createElement("span");
    hint.className = "open-hint";
    hint.setAttribute("aria-hidden", "true");
    hint.textContent = pro ? "구성 보기" : recipe ? "레시피 열기" : "복붙 열기";
    thumb.appendChild(hint);

    var body = document.createElement("span");
    body.className = "card-body";

    var title = document.createElement("span");
    title.className = "card-title";
    title.textContent = item.title;

    var sub = document.createElement("span");
    sub.className = "card-sub";
    sub.textContent = item.sub;

    var foot = document.createElement("span");
    foot.className = "card-foot";

    var cat = document.createElement("span");
    cat.className = "cat " + item.cat;
    var dot = document.createElement("i");
    cat.appendChild(dot);
    cat.appendChild(document.createTextNode(DATA.catLabel[item.cat]));

    var date = document.createElement("span");
    date.className = "card-date";
    if (pro) {
      date.className = "card-price";
      date.textContent = won(item.price);
    } else if (recipe) {
      date.className = "card-time";
      date.textContent = item.total;
    } else {
      date.textContent = shortDate(item.date);
    }

    foot.appendChild(cat);
    foot.appendChild(date);

    body.appendChild(title);
    body.appendChild(sub);
    body.appendChild(foot);

    card.appendChild(thumb);
    card.appendChild(body);

    card.addEventListener("click", function () {
      openModal(item.id, true);
    });

    return card;
  }

  function render() {
    var list = visibleItems();
    grid.textContent = "";

    var frag = document.createDocumentFragment();
    list.forEach(function (item) {
      frag.appendChild(buildCard(item));
    });
    grid.appendChild(frag);

    empty.hidden = list.length !== 0;

    if (list.length === items.length) {
      var proCount = list.filter(isPro).length;
      var recipeCount = list.filter(isRecipe).length;
      count.textContent = "자료 " + (list.length - proCount - recipeCount) + "편 · 툴 조합 " + recipeCount + " · 프리미엄 " + proCount;
    } else {
      count.textContent = list.length + "개 결과 / 전체 " + items.length + "개";
    }
  }

  /* --------------------------------------------------------------- tools */
  function buildTools() {
    var ul = document.getElementById("tools");
    DATA.tools.forEach(function (t) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = t.href;
      a.target = "_blank";
      a.rel = "noopener";

      var badge = document.createElement("span");
      badge.className = "tool-badge";
      badge.textContent = t.badge;

      var text = document.createElement("span");
      text.className = "tool-text";
      var name = document.createElement("span");
      name.className = "tool-name";
      name.textContent = t.name;
      var desc = document.createElement("span");
      desc.className = "tool-desc";
      desc.textContent = t.desc;
      text.appendChild(name);
      text.appendChild(desc);

      var arrow = document.createElement("span");
      arrow.className = "tool-arrow";
      arrow.textContent = "↗";

      a.appendChild(badge);
      a.appendChild(text);
      a.appendChild(arrow);
      li.appendChild(a);
      ul.appendChild(li);
    });
  }

  /* --------------------------------------------------- builder / recipes */
  function syncChips(key, val) {
    Array.prototype.forEach.call(mBuilderFields.querySelectorAll(".mb-chip"), function (b) {
      if (b.getAttribute("data-key") === key) {
        b.setAttribute("aria-pressed", String((b.textContent || "") === val));
      }
    });
  }

  function buildBuilder(item) {
    builderValues = {};
    mBuilderFields.textContent = "";

    if (!item.builder) {
      mBuilder.hidden = true;
      return;
    }

    mBuilder.hidden = false;
    mBuilderTitle.textContent = item.builder.title || "빈칸만 채우면 프롬프트가 완성돼요";

    item.builder.fields.forEach(function (f) {
      var wrap = document.createElement("div");
      wrap.className = "mb-field";

      var lab = document.createElement("span");
      lab.className = "mb-label";
      lab.textContent = f.label;

      var input = document.createElement("input");
      input.className = "mb-input";
      input.type = "text";
      input.autocomplete = "off";
      input.spellcheck = false;
      input.placeholder = f.placeholder || "";
      input.setAttribute("aria-label", f.label);
      input.setAttribute("data-key", f.key);
      input.addEventListener("input", function () {
        builderValues[f.key] = input.value;
        syncChips(f.key, input.value);
        renderPrompt(item);
      });

      wrap.appendChild(lab);
      wrap.appendChild(input);

      var examples = f.examples || [];
      if (examples.length) {
        var box = document.createElement("div");
        box.className = "mb-chips";
        examples.forEach(function (ex) {
          var b = document.createElement("button");
          b.type = "button";
          b.className = "mb-chip";
          b.textContent = ex;
          b.setAttribute("data-key", f.key);
          b.setAttribute("aria-pressed", "false");
          b.addEventListener("click", function () {
            input.value = ex;
            builderValues[f.key] = ex;
            syncChips(f.key, ex);
            renderPrompt(item);
          });
          box.appendChild(b);
        });
        wrap.appendChild(box);
      }

      mBuilderFields.appendChild(wrap);
    });
  }

  /* 프롬프트 본문 — {{빈칸}}을 입력값 또는 예시값으로 바꾸고 채워진 부분을 하이라이트 */
  function renderPrompt(item) {
    currentComposed = fillTokens(item, builderValues);
    mCopyText.textContent = "";

    if (!item.builder) {
      mCopyText.textContent = item.copy.text;
      return;
    }

    var raw = item.copy.text;
    var re = /\{\{(\w+)\}\}/g;
    var last = 0;
    var m;

    while ((m = re.exec(raw))) {
      if (m.index > last) mCopyText.appendChild(document.createTextNode(raw.slice(last, m.index)));

      var field = findField(item, m[1]);
      var typed = builderValues[m[1]] ? String(builderValues[m[1]]).trim() : "";

      var span = document.createElement("span");
      span.className = "fill " + (typed ? "typed" : "example");
      span.textContent = typed || (field && field.fallback ? field.fallback : m[0]);
      span.setAttribute("title", typed ? "입력한 값" : "예시값 — 위에서 바꾸세요");
      mCopyText.appendChild(span);

      last = re.lastIndex;
    }

    if (last < raw.length) mCopyText.appendChild(document.createTextNode(raw.slice(last)));
    mCopyText.scrollTop = 0;
  }

  /* --------------------------------------------------------------- modal */
  function fill(item) {
    currentId = item.id;
    var pro = isPro(item);
    var recipe = isRecipe(item);

    if (item.thumb) {
      mImage.hidden = false;
      mImage.src = item.thumb;
      mImage.alt = "";
    } else {
      mImage.hidden = true;
      mImage.removeAttribute("src");
    }
    sheetHead.classList.toggle("no-thumb", !item.thumb);

    mKind.textContent = kindLabel(item);
    mDate.textContent = item.date.replace(/-/g, ".");
    if (item.note) {
      mNote.hidden = false;
      mNote.textContent = item.note;
    } else {
      mNote.hidden = true;
    }

    mTitle.textContent = item.title;

    /* 상단: 빈칸 채우기 폼 (해당 카드만) */
    buildBuilder(item);

    /* 상단: 레시피 3단계 (해당 카드만) */
    mSteps.textContent = "";
    if (recipe && item.steps) {
      mSteps.hidden = false;
      var slabel = document.createElement("span");
      slabel.className = "m-block-label";
      slabel.textContent = "3단계 순서 — 순서대로만 쓰면 끝나요";
      mSteps.appendChild(slabel);

      var chain = document.createElement("div");
      chain.className = "m-step-chain";
      item.steps.forEach(function (s, i) {
        if (i > 0) {
          var ar = document.createElement("span");
          ar.className = "m-step-arrow";
          ar.setAttribute("aria-hidden", "true");
          ar.textContent = "→";
          chain.appendChild(ar);
        }
        var row = document.createElement("div");
        row.className = "m-step";

        var num = document.createElement("span");
        num.className = "m-step-n";
        num.textContent = "STEP " + (i + 1);

        var tool = document.createElement("strong");
        tool.className = "m-step-tool";
        tool.textContent = s.tool;

        var act = document.createElement("span");
        act.className = "m-step-act";
        act.textContent = s.act;

        var detail = document.createElement("span");
        detail.className = "m-step-detail";
        detail.textContent = s.detail;

        row.appendChild(num);
        row.appendChild(tool);
        row.appendChild(act);
        row.appendChild(detail);
        chain.appendChild(row);
      });
      mSteps.appendChild(chain);
    } else {
      mSteps.hidden = true;
    }

    mSummary.textContent = "";
    item.summary.forEach(function (line) {
      var li = document.createElement("li");
      li.textContent = line;
      mSummary.appendChild(li);
    });

    /* 구성품 목차 — 프리미엄 카드 전용 */
    mContentsList.textContent = "";
    if (pro && item.contents) {
      mContents.hidden = false;
      item.contents.forEach(function (line) {
        var li = document.createElement("li");
        li.textContent = line;
        mContentsList.appendChild(li);
      });
    } else {
      mContents.hidden = true;
    }

    /* 결제/구매 버튼 — data.js의 checkoutUrl만 바꾸면 됩니다 */
    if (pro) {
      mBuy.hidden = false;
      mBuyPrice.textContent = won(item.price);
      mBuyBtn.href = item.checkoutUrl || "#";
      mBuyBtn.textContent = item.checkoutLabel || "결제하고 바로 받기";
      mBuyNote.textContent = "지금은 DM으로 주문을 받고 있어요. 결제 링크가 열리면 이 버튼이 바로 결제로 바뀝니다.";
    } else {
      mBuy.hidden = true;
    }

    mCopyLabel.textContent = item.copy.label;
    renderPrompt(item);
    resetCopyButton();

    mLinks.textContent = "";
    item.links.forEach(function (l) {
      var a = document.createElement("a");
      a.href = l.href;
      a.target = "_blank";
      a.rel = "noopener";
      if (l.primary) a.className = "primary";
      a.textContent = l.label;
      mLinks.appendChild(a);
    });

    /* related cards in the same category */
    mRelated.textContent = "";
    var related = items.filter(function (it) {
      return it.id !== item.id && it.cat === item.cat;
    }).slice(0, 3);

    if (related.length) {
      var label = document.createElement("span");
      label.className = "m-related-label";
      label.textContent = DATA.catLabel[item.cat] + " 다른 자료";
      mRelated.appendChild(label);

      var box = document.createElement("div");
      box.className = "m-related-list";
      related.forEach(function (it) {
        var b = document.createElement("button");
        b.type = "button";
        b.textContent = it.title;
        b.addEventListener("click", function () {
          openModal(it.id, true);
        });
        box.appendChild(b);
      });
      mRelated.appendChild(box);
    }
  }

  function openModal(id, push) {
    var item = byId(id);
    if (!item) return;

    if (!modal.hidden) {
      /* already open: just swap content */
      fill(item);
    } else {
      lastFocus = document.activeElement;
      fill(item);
      modal.hidden = false;
      document.documentElement.classList.add("no-scroll");
      sheet.focus({ preventScroll: true });
    }

    var body = sheet.querySelector(".sheet-body");
    sheet.scrollTop = 0;
    if (body) body.scrollTop = 0;

    if (push) {
      var h = "#/" + id;
      if (location.hash !== h) history.pushState({ id: id }, "", h);
    }
  }

  function closeModal(push) {
    if (modal.hidden) return;
    modal.hidden = true;
    document.documentElement.classList.remove("no-scroll");
    currentId = null;
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
    if (push) {
      if (location.hash !== "#/") history.pushState({}, "", "#/");
    }
  }

  function hashId() {
    var m = /^#\/(.+)$/.exec(location.hash);
    return m ? decodeURIComponent(m[1]) : null;
  }

  /* ---------------------------------------------------------------- copy */
  function resetCopyButton() {
    mCopy.classList.remove("copied");
    mCopy.innerHTML =
      '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M15 6.5V5.6A2.6 2.6 0 0 0 12.4 3H6.6A2.6 2.6 0 0 0 4 5.6v5.8A2.6 2.6 0 0 0 6.6 14h.9" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>복사';
  }

  function writeClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(
        function () { return true; },
        function () { return legacyCopy(text); }
      );
    }
    return Promise.resolve(legacyCopy(text));
  }

  function legacyCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-1000px";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  mCopy.addEventListener("click", function () {
    if (!currentId) return;
    var item = byId(currentId);
    if (!item) return;

    var text = currentComposed || item.copy.text;
    var usingExample = false;
    if (item.builder) {
      usingExample = item.builder.fields.some(function (f) {
        return !(builderValues[f.key] && String(builderValues[f.key]).trim());
      });
    }

    writeClipboard(text).then(function (ok) {
      if (ok) {
        toast(usingExample ? "복사했어요 · 회색 예시값은 바꿔 쓰세요" : "복사했어요 — 붙여넣기만 하면 됩니다");
        mCopy.classList.add("copied");
        mCopy.textContent = "복사됨";
        clearTimeout(copyTimer);
        copyTimer = setTimeout(resetCopyButton, 2000);
      } else {
        toast("복사가 막혔어요. 코드를 직접 선택해 주세요");
        var range = document.createRange();
        range.selectNodeContents(mCopyText);
        var sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
      }
    });
  });

  /* -------------------------------------------------------------- events */
  search.addEventListener("input", function () {
    state.q = search.value.trim();
    clearBtn.hidden = search.value.length === 0;
    render();
  });

  search.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      search.value = "";
      state.q = "";
      clearBtn.hidden = true;
      render();
      search.blur();
    }
  });

  clearBtn.addEventListener("click", function () {
    search.value = "";
    state.q = "";
    clearBtn.hidden = true;
    render();
    search.focus();
  });

  document.getElementById("reset").addEventListener("click", function () {
    search.value = "";
    state.q = "";
    state.cat = "all";
    clearBtn.hidden = true;
    Array.prototype.forEach.call(chips.children, function (node, i) {
      node.setAttribute("aria-selected", String(i === 0));
    });
    render();
  });

  mClose.addEventListener("click", function () { closeModal(true); });

  modal.addEventListener("click", function (e) {
    if (e.target.hasAttribute("data-close")) closeModal(true);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !modal.hidden) {
      closeModal(true);
      return;
    }
    if (e.key === "/" && modal.hidden) {
      var t = e.target;
      var typing = t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable);
      if (!typing) {
        e.preventDefault();
        search.focus();
      }
    }
    if (e.key === "Tab" && !modal.hidden) {
      var f = sheet.querySelectorAll('a[href], button:not([disabled]), pre[tabindex], [tabindex]:not([tabindex="-1"])');
      if (!f.length) return;
      var first = f[0];
      var last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  window.addEventListener("popstate", function () {
    var id = hashId();
    if (id && byId(id)) openModal(id, false);
    else closeModal(false);
  });

  /* ---------------------------------------------------------------- banner */
  function buildBanner() {
    if (!banner) return;

    var rec = byId(DATA.todayRecipe);
    if (!rec || !isRecipe(rec)) {
      banner.hidden = true;
      return;
    }

    banner.hidden = false;
    banner.setAttribute("aria-label", rec.title + " 레시피 열어보기");
    banner.textContent = "";

    var left = document.createElement("span");
    left.className = "rb-left";

    var kicker = document.createElement("span");
    kicker.className = "rb-kicker";
    kicker.textContent = "오늘의 추천 조합";

    var title = document.createElement("strong");
    title.className = "rb-title";
    title.textContent = rec.title;

    var sub = document.createElement("span");
    sub.className = "rb-sub";
    sub.textContent = rec.sub;

    left.appendChild(kicker);
    left.appendChild(title);
    left.appendChild(sub);

    var chain = document.createElement("span");
    chain.className = "rb-chain";
    rec.steps.forEach(function (s, i) {
      if (i > 0) {
        var ar = document.createElement("span");
        ar.className = "rb-arrow";
        ar.setAttribute("aria-hidden", "true");
        ar.textContent = "→";
        chain.appendChild(ar);
      }
      var step = document.createElement("span");
      step.className = "rb-step";
      var n = document.createElement("i");
      n.textContent = "STEP " + (i + 1);
      step.appendChild(n);
      step.appendChild(document.createTextNode(s.tool));
      chain.appendChild(step);
    });

    var go = document.createElement("span");
    go.className = "rb-go";
    go.textContent = "레시피 열기 →";

    banner.appendChild(left);
    banner.appendChild(chain);
    banner.appendChild(go);

    banner.addEventListener("click", function () {
      openModal(rec.id, true);
    });
  }

  /* ----------------------------------------------------------------- init */
  buildChips();
  buildTools();
  buildBanner();
  render();

  var startId = hashId();
  if (startId && byId(startId)) openModal(startId, false);
})();
