/* ==========================================================
   就労選択支援LP 本番用JS（lp2026.js）
   モックのスクリプトを正本として分離し、GA4計測を本番実装したもの。
   ========================================================== */

      (function () {
        /* ==========================================================
           実績データ（2026年3〜11月集計）：2026-12-02に兵働さんが確認した確定値。
           更新はこの RESULTS の数値と期間だけを書き換える
           （ヒーロー下の実績ストリップはここから自動で反映されます）
           ========================================================== */
        var RESULTS = { inquiries: 81, contracts: 42, areas: 18, period: "2026年3月〜11月" };
        var statMap = { statInquiries: RESULTS.inquiries, statContracts: RESULTS.contracts, statAreas: RESULTS.areas };
        Object.keys(statMap).forEach(function (id) {
          var el = document.getElementById(id);
          if (el) { el.setAttribute("data-count", statMap[id]); el.textContent = statMap[id]; }
        });
        var statsNote = document.getElementById("statsNote");
        if (statsNote) statsNote.textContent = "※ " + RESULTS.period + "の実績です";

        var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        /* ヒーロー見出し：1字ずつスプリット表示 */
        var title = document.getElementById("heroTitle");
        if (title && !reduced) {
          var i = 0;
          title.querySelectorAll(".line").forEach(function (line) {
            var walk = function (node) {
              Array.prototype.slice.call(node.childNodes).forEach(function (child) {
                if (child.nodeType === 3) {
                  var frag = document.createDocumentFragment();
                  child.textContent.split("").forEach(function (ch) {
                    var s = document.createElement("span");
                    s.className = "char";
                    s.style.setProperty("--i", i++);
                    s.textContent = ch;
                    frag.appendChild(s);
                  });
                  node.replaceChild(frag, child);
                } else if (child.nodeType === 1) {
                  walk(child);
                }
              });
            };
            walk(line);
          });
          requestAnimationFrame(function () {
            title.classList.add("play");
            document.getElementById("heroPhoto").classList.add("play");
          });
        } else if (title) {
          title.querySelectorAll(".char").forEach(function (c) { c.style.opacity = 1; });
          var hp = document.getElementById("heroPhoto");
          if (hp) hp.classList.add("play");
        }

        /* スクロールで表示：初期状態では隠さず、画面に入る直前に一度だけ再生 */
        var revealEls = document.querySelectorAll(".reveal");
        if ("IntersectionObserver" in window && !reduced) {
          var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
              if (e.isIntersecting) { e.target.classList.add("anim-in"); io.unobserve(e.target); }
            });
          }, { threshold: 0.01, rootMargin: "0px 0px 120px 0px" });
          revealEls.forEach(function (el) {
            /* 読み込み時点で見えている要素はアニメーションしない */
            if (el.getBoundingClientRect().top < window.innerHeight) return;
            io.observe(el);
          });
        }

        /* タイムラインの線を伸ばす */
        var tl = document.getElementById("timeline");
        if (tl) {
          if ("IntersectionObserver" in window && !reduced) {
            var tio = new IntersectionObserver(function (entries) {
              entries.forEach(function (e) { if (e.isIntersecting) { tl.classList.add("in"); tio.disconnect(); } });
            }, { threshold: 0.15 });
            tio.observe(tl);
          } else { tl.classList.add("in"); }
        }

        /* 実績カウントアップ */
        var counters = document.querySelectorAll("[data-count]");
        function countUp(el) {
          var target = parseInt(el.getAttribute("data-count"), 10);
          if (reduced) { el.textContent = target; return; }
          el.textContent = "0";
          var start = null, dur = 1300;
          function tick(ts) {
            if (!start) start = ts;
            var p = Math.min((ts - start) / dur, 1);
            el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
            if (p < 1) requestAnimationFrame(tick);
          }
          requestAnimationFrame(tick);
        }
        if ("IntersectionObserver" in window) {
          var cio = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) { if (e.isIntersecting) { countUp(e.target); cio.unobserve(e.target); } });
          }, { threshold: 0.5 });
          counters.forEach(function (el) { cio.observe(el); });
        } else {
          counters.forEach(function (el) { countUp(el); });
        }

        /* 立場タブ */
        var tabs = Array.prototype.slice.call(document.querySelectorAll(".tabs [role=tab]"));
        function selectTab(tab, focus) {
          tabs.forEach(function (t) {
            var on = t === tab;
            t.setAttribute("aria-selected", on ? "true" : "false");
            t.tabIndex = on ? 0 : -1;
            document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
          });
          if (focus) tab.focus();
        }
        tabs.forEach(function (tab, idx) {
          tab.addEventListener("click", function () { selectTab(tab, false); });
          tab.addEventListener("keydown", function (e) {
            var n = null;
            if (e.key === "ArrowRight") n = tabs[(idx + 1) % tabs.length];
            if (e.key === "ArrowLeft") n = tabs[(idx - 1 + tabs.length) % tabs.length];
            if (n) { e.preventDefault(); selectTab(n, true); }
          });
        });

        /* ガイドブック拡大（ライトボックス） */
        var dlg = document.getElementById("lightbox");
        var lbImg = document.getElementById("lbImg");
        var lbCap = document.getElementById("lbCap");
        document.querySelectorAll(".gb-gallery button").forEach(function (btn) {
          btn.addEventListener("click", function () {
            lbImg.src = btn.getAttribute("data-full");
            lbImg.alt = btn.getAttribute("data-cap");
            lbCap.textContent = btn.getAttribute("data-cap");
            if (typeof dlg.showModal === "function") dlg.showModal();
          });
        });
        document.getElementById("lbClose").addEventListener("click", function () { dlg.close(); });
        dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });

        /* YouTubeライト埋め込み：サムネイル表示→クリック／Enterでプレーヤーを読み込む */
        document.querySelectorAll(".yt-lite").forEach(function (el) {
          var id = el.getAttribute("data-id");
          el.style.backgroundImage = "url(https://i.ytimg.com/vi/" + id + "/hqdefault.jpg)";
          var play = function () {
            if (el.classList.contains("on")) return;
            el.classList.add("on");
            var f = document.createElement("iframe");
            f.src = "https://www.youtube.com/embed/" + id + "?autoplay=1&rel=0";
            f.title = el.getAttribute("data-title") || "YouTube動画";
            f.allow = "accelerometer; autoplay; encrypted-media; picture-in-picture";
            f.allowFullscreen = true;
            el.innerHTML = "";
            el.appendChild(f);
            if (typeof gtag === "function") {
              gtag("event", "video_view", { event_category: "YouTube動画", event_label: el.getAttribute("data-title") || "YouTube動画", value: 1 });
            }
          };
          el.addEventListener("click", play);
          el.addEventListener("keydown", function (e) {
            if (e.key === "Enter" || e.key === " ") { e.preventDefault(); play(); }
          });
        });

        /* 固定バー：ヒーローを過ぎてから表示（ヒーローのCTAと重ならないように） */
        var bar = document.querySelector(".fixed-bar");
        if (bar) {
          var toggleBar = function () { bar.classList.toggle("show", window.scrollY > 560); };
          window.addEventListener("scroll", toggleBar, { passive: true });
          toggleBar();
        }
      })();

      (function () {
        /* 日程の続き（DAY 04〜07）の開閉 */
        var toggle = document.getElementById("daysToggle");
        var more = document.getElementById("daysMore");
        if (toggle && more) {
          toggle.addEventListener("click", function () {
            var open = more.hidden;
            more.hidden = !open;
            toggle.setAttribute("aria-expanded", open ? "true" : "false");
            toggle.textContent = open ? "DAY 04〜07を閉じる" : "DAY 04〜07を見る";
          });
        }

      })();

      (function () {
        /* ==========================================================
           GA4計測（本番実装）：gtag（G-EXNJ4KBVGQ、プロパティ 520892116）
           - 既存キーイベント phone_call / email_click / form_link_click /
             file_download の発火方式（event_category・event_label・value）を踏襲。
           - data-track="種類:場所" のクリックでは、場所別集計用に
             cta_click（cta_location）を送り、あわせて種類ごとの既存イベントを送る。
             フォーム遷移は form_link_click に一本化し、モック側の
             form_click という別名イベントは送らない（二重計測防止）。
           - scroll_depth は現行LPと同じ 25/50/75/100 で送信。
           ========================================================== */
        function send(name, params) {
          if (typeof gtag === "function") gtag("event", name, params);
        }
        document.querySelectorAll("[data-track]").forEach(function (el) {
          el.addEventListener("click", function () {
            var parts = (el.getAttribute("data-track") || "").split(":");
            var type = parts[0] || "cta_click";
            var loc = parts[1] || "";
            send("cta_click", { cta_location: loc, cta_type: type });
            if (type === "form_click") {
              send("form_link_click", { event_category: "お問い合わせ", event_label: loc, cta_location: loc, value: 1 });
            } else if (type === "phone_call") {
              send("phone_call", { event_category: "電話", event_label: (el.getAttribute("href") || "").replace("tel:", ""), cta_location: loc, value: 1 });
            } else if (type === "email_click") {
              send("email_click", { event_category: "メール", event_label: (el.getAttribute("href") || "").replace("mailto:", ""), cta_location: loc, value: 1 });
            } else if (type === "file_download") {
              send("file_download", { event_category: "資料ダウンロード", event_label: el.getAttribute("data-file") || "Unknown", cta_location: loc, value: 1 });
            }
          });
        });

        /* ガイドブック拡大プレビュー（現行LPの guidebook_preview を踏襲） */
        document.querySelectorAll(".gb-gallery button").forEach(function (btn) {
          btn.addEventListener("click", function () {
            send("guidebook_preview", { event_category: "ガイドブックプレビュー", event_label: btn.getAttribute("data-cap") || "Unknown", value: 1 });
          });
        });

        /* スクロール到達（現行LPと同方式） */
        var scrollDepths = [25, 50, 75, 100], scrollTracked = [];
        window.addEventListener("scroll", function () {
          var denom = document.documentElement.scrollHeight - window.innerHeight;
          if (denom <= 0) return;
          var p = Math.round((window.scrollY / denom) * 100);
          scrollDepths.forEach(function (d) {
            if (p >= d && scrollTracked.indexOf(d) === -1) {
              scrollTracked.push(d);
              send("scroll_depth", { event_category: "スクロール", event_label: d + "%", value: d });
            }
          });
        }, { passive: true });
      })();

      (function () {
        /* ==========================================================
           「はじめての相談」モーションコミック動画（2026-12-10追加）：
           自動再生はせず、クリックで初めて動画ファイルを読み込んで再生する
           （ネイティブコントロール表示）。MP4は faststart 化済み。
           再生開始時に GA4 へ video_view（event_category: モーションコミック /
           event_label: hajimete / value: 1）を送る（YouTube埋め込みと同方式）。
           読み込みに失敗した場合はポスター表示へ戻し、再生ボタンから
           やり直せるようにする。
           ========================================================== */
        var hajimeteBtn = document.getElementById("hajimetePlay");
        var hajimeteBox = document.getElementById("hajimeteBox");
        if (hajimeteBtn && hajimeteBox) {
          var hajimeteFacade = hajimeteBox.innerHTML;
          var setupHajimete = function (btn) {
            btn.addEventListener("click", function () {
              var v = document.createElement("video");
              v.src = "images/hajimete-motion.mp4";
              v.poster = "images/hajimete-poster.jpg";
              v.controls = true;
              v.playsInline = true;
              v.setAttribute("preload", "auto");
              v.setAttribute("aria-label", "まんがでわかる就労選択支援 はじめての相談（モーションコミック）");
              var tracked = false;
              v.addEventListener("play", function () {
                if (tracked) return;
                tracked = true;
                if (typeof gtag === "function") {
                  gtag("event", "video_view", { event_category: "モーションコミック", event_label: "hajimete", value: 1 });
                }
              });
              v.addEventListener("error", function () {
                hajimeteBox.innerHTML = hajimeteFacade;
                var retry = document.getElementById("hajimetePlay");
                if (retry) setupHajimete(retry);
              }, { once: true });
              hajimeteBox.innerHTML = "";
              hajimeteBox.appendChild(v);
              var p = v.play();
              if (p && typeof p.catch === "function") p.catch(function () {});
            });
          };
          setupHajimete(hajimeteBtn);
        }

        /* 流れのコマ（レイヤーモーション、2026-12-10追加）：画面に入ったら
           背景→キャラ→吹き出しの順に現れる。reduced-motion の場合は
           .armed を付けず、完成画（静止画）のままにする
           （JS無効時も完成画が表示される） */
        var stages = document.querySelectorAll(".panel-stage");
        var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (stages.length && !reduceMotion && "IntersectionObserver" in window) {
          stages.forEach(function (st) { st.classList.add("armed"); });
          var pio = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
              if (e.isIntersecting) { e.target.classList.add("play"); pio.unobserve(e.target); }
            });
          }, { threshold: 0.15 });
          stages.forEach(function (st) { pio.observe(st); });
        }
      })();
