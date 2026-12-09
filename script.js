(() => {
    "use strict";

    const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* =========================================
       1. FOOTER YEAR
       ========================================= */
    const yearEl = document.getElementById("year");
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    /* =========================================
       2. JUICY CLICK MOTION-GRAPHIC BURST ENGINE
       ========================================= */
    function initJuiceEngine() {
        const canvas = document.getElementById("juice-canvas");
        if (!canvas || REDUCED_MOTION) return () => {};

        const ctx = canvas.getContext("2d");
        if (!ctx) return () => {};

        let width = 0;
        let height = 0;
        let rafId = null;
        const particles = [];
        const rings = [];
        const colors = ["#b8ec68", "#2563eb", "#f59e0b", "#ea580c", "#141916"];

        function resize() {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }

        function tick() {
            ctx.clearRect(0, 0, width, height);

            // Expanding shockwave rings
            for (let i = rings.length - 1; i >= 0; i--) {
                const r = rings[i];
                r.radius += (r.maxRadius - r.radius) * 0.22;
                r.alpha -= 0.055;
                if (r.alpha <= 0.02) {
                    rings.splice(i, 1);
                    continue;
                }
                ctx.save();
                ctx.globalAlpha = r.alpha;
                ctx.strokeStyle = r.color;
                ctx.lineWidth = r.lineWidth * r.alpha;
                ctx.beginPath();
                ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
                ctx.stroke();
                ctx.restore();
            }

            // Geometric spark particles
            for (let i = particles.length - 1; i >= 0; i--) {
                const p = particles[i];
                p.vx *= 0.92;
                p.vy = p.vy * 0.92 + 0.14;
                p.x += p.vx;
                p.y += p.vy;
                p.rot += p.vRot;
                p.life -= p.decay;

                if (p.life <= 0.02) {
                    particles.splice(i, 1);
                    continue;
                }

                ctx.save();
                ctx.globalAlpha = Math.min(1, p.life * 1.4);
                ctx.translate(p.x, p.y);
                ctx.rotate(p.rot);
                ctx.fillStyle = p.color;
                ctx.strokeStyle = p.color;

                const s = p.size * (0.4 + p.life * 0.6);
                if (p.shape === "diamond") {
                    ctx.beginPath();
                    ctx.moveTo(0, -s);
                    ctx.lineTo(s * 0.8, 0);
                    ctx.lineTo(0, s);
                    ctx.lineTo(-s * 0.8, 0);
                    ctx.closePath();
                    ctx.fill();
                } else if (p.shape === "plus") {
                    ctx.lineWidth = 2;
                    ctx.beginPath();
                    ctx.moveTo(-s, 0);
                    ctx.lineTo(s, 0);
                    ctx.moveTo(0, -s);
                    ctx.lineTo(0, s);
                    ctx.stroke();
                } else {
                    ctx.beginPath();
                    ctx.arc(0, 0, s * 0.72, 0, Math.PI * 2);
                    ctx.fill();
                }
                ctx.restore();
            }

            if (particles.length > 0 || rings.length > 0) {
                rafId = requestAnimationFrame(tick);
            } else {
                rafId = null;
            }
        }

        function spawnBurst(x, y, intensity = 1) {
            const count = Math.round(9 * intensity);
            rings.push({
                x,
                y,
                radius: 6,
                maxRadius: 34 * intensity,
                alpha: 0.75,
                lineWidth: 2.6,
                color: intensity > 1.2 ? "#b8ec68" : "#2563eb"
            });

            const shapes = ["dot", "diamond", "plus"];
            for (let i = 0; i < count; i++) {
                const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
                const speed = (2.4 + Math.random() * 4.2) * Math.sqrt(intensity);
                particles.push({
                    x,
                    y,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed - 1.2,
                    size: (3.2 + Math.random() * 3.4) * Math.min(intensity, 1.35),
                    color: colors[Math.floor(Math.random() * colors.length)],
                    shape: shapes[i % shapes.length],
                    rot: Math.random() * Math.PI,
                    vRot: (Math.random() - 0.5) * 0.25,
                    life: 1,
                    decay: 0.032 + Math.random() * 0.018
                });
            }

            if (!rafId) {
                rafId = requestAnimationFrame(tick);
            }
        }

        resize();
        window.addEventListener("resize", resize, { passive: true });

        // Global click juice on interactive controls
        document.addEventListener("pointerdown", (e) => {
            const target = e.target.closest(
                "button, a.btn, .focus-chip, .nav-links a, .media-thumb, .ggj-thumb, .art-frame-btn, .art-ig-thumb, .yt-facade"
            );
            if (!target) return;
            const isMascot = target.id === "avatar-stage-btn";
            spawnBurst(e.clientX, e.clientY, isMascot ? 1.55 : 1);
        });

        return spawnBurst;
    }

    /* =========================================
       3. SUBTLE MAGNETIC BUTTON PULL
       ========================================= */
    function initMagneticButtons() {
        if (REDUCED_MOTION) return;
        document.querySelectorAll(".btn-magnetic").forEach((btn) => {
            btn.addEventListener("pointermove", (e) => {
                if (e.pointerType !== "mouse") return;
                const rect = btn.getBoundingClientRect();
                const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
                const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
                btn.style.transform = `translate(${(dx * 5).toFixed(1)}px, ${(dy * 3 - 2).toFixed(1)}px) scale(1.02)`;
            });
            btn.addEventListener("pointerleave", () => {
                btn.style.transform = "";
            });
        });
    }

    /* =========================================
       4. AMBIENT ANTIGRAVITY CANVAS
       ========================================= */
    function initAntigravityCanvas() {
        const canvas = document.getElementById("antigravity-canvas");
        if (!canvas || REDUCED_MOTION) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let width = 0;
        let height = 0;
        let rafId = null;
        const pointer = { x: -9999, y: -9999, active: false };
        const palette = [
            "rgba(20, 25, 22, 0.2)",
            "rgba(37, 99, 235, 0.26)",
            "rgba(132, 204, 22, 0.34)",
            "rgba(217, 119, 6, 0.26)"
        ];

        const nodes = [];
        const NODE_COUNT = 34;

        function resize() {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }

        function seedNodes() {
            nodes.length = 0;
            for (let i = 0; i < NODE_COUNT; i++) {
                nodes.push({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    vx: (Math.random() - 0.5) * 0.28,
                    vy: -0.12 - Math.random() * 0.22,
                    r: 2 + Math.random() * 2.8,
                    kind: i % 5 === 0 ? "ring" : i % 7 === 0 ? "plus" : "dot",
                    color: palette[i % palette.length]
                });
            }
        }

        function tick() {
            ctx.clearRect(0, 0, width, height);

            for (let i = 0; i < nodes.length; i++) {
                const n = nodes[i];

                if (pointer.active) {
                    const dx = n.x - pointer.x;
                    const dy = n.y - pointer.y;
                    const distSq = dx * dx + dy * dy;
                    const radius = 140;
                    if (distSq > 0.1 && distSq < radius * radius) {
                        const dist = Math.sqrt(distSq);
                        const force = (1 - dist / radius) * 0.58;
                        n.vx += (dx / dist) * force;
                        n.vy += (dy / dist) * force;
                    }
                }

                n.vx *= 0.985;
                n.vy = n.vy * 0.985 - 0.0025;
                if (n.vy < -0.55) n.vy = -0.55;

                n.x += n.vx;
                n.y += n.vy;

                if (n.y < -20) {
                    n.y = height + 20;
                    n.x = Math.random() * width;
                }
                if (n.x < -20) n.x = width + 20;
                if (n.x > width + 20) n.x = -20;

                for (let j = i + 1; j < nodes.length; j++) {
                    const m = nodes[j];
                    const dx = n.x - m.x;
                    const dy = n.y - m.y;
                    const d2 = dx * dx + dy * dy;
                    if (d2 < 12500) {
                        const alpha = (1 - Math.sqrt(d2) / 112) * 0.075;
                        ctx.strokeStyle = `rgba(20, 25, 22, ${alpha.toFixed(3)})`;
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(n.x, n.y);
                        ctx.lineTo(m.x, m.y);
                        ctx.stroke();
                    }
                }

                ctx.fillStyle = n.color;
                ctx.strokeStyle = n.color;
                if (n.kind === "ring") {
                    ctx.lineWidth = 1.4;
                    ctx.beginPath();
                    ctx.arc(n.x, n.y, n.r + 1.2, 0, Math.PI * 2);
                    ctx.stroke();
                } else if (n.kind === "plus") {
                    const s = n.r + 1.5;
                    ctx.lineWidth = 1.3;
                    ctx.beginPath();
                    ctx.moveTo(n.x - s, n.y);
                    ctx.lineTo(n.x + s, n.y);
                    ctx.moveTo(n.x, n.y - s);
                    ctx.lineTo(n.x, n.y + s);
                    ctx.stroke();
                } else {
                    ctx.beginPath();
                    ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
                    ctx.fill();
                }
            }

            rafId = requestAnimationFrame(tick);
        }

        resize();
        seedNodes();
        rafId = requestAnimationFrame(tick);

        window.addEventListener("resize", resize, { passive: true });
        window.addEventListener("pointermove", (e) => {
            pointer.x = e.clientX;
            pointer.y = e.clientY;
            pointer.active = true;
        }, { passive: true });
        window.addEventListener("pointerleave", () => {
            pointer.active = false;
        });
        document.addEventListener("visibilitychange", () => {
            if (document.hidden) {
                if (rafId) cancelAnimationFrame(rafId);
                rafId = null;
            } else if (!rafId) {
                rafId = requestAnimationFrame(tick);
            }
        });
    }

    /* =========================================
       5. BORDERLESS KOJI-STYLE DYNAMIC MASCOT
       ========================================= */
    function initKojiMascot(spawnJuiceBurst) {
        const avatarImg = document.getElementById("avatar-img");
        const bubbleEl = document.getElementById("avatar-bubble");
        const stageBtn = document.getElementById("avatar-stage-btn");
        const springWrap = document.getElementById("mascot-spring-wrap");
        const heroSection = document.querySelector(".hero");
        const focusChips = Array.from(document.querySelectorAll(".focus-chip"));

        if (!avatarImg || !bubbleEl || !stageBtn || !springWrap) return;

        const SPRITES = {
            "point-me": {
                src: "assets/point-me.png",
                alt: "Hand-drawn illustration of Dika pointing to himself with a warm smile"
            },
            "smirk": {
                src: "assets/smirk.png",
                alt: "Hand-drawn illustration of Dika with a confident smirk"
            },
            "punch": {
                src: "assets/punch.png",
                alt: "Hand-drawn illustration of Dika giving an energetic fist bump"
            },
            "think": {
                src: "assets/think.png",
                alt: "Hand-drawn illustration of Dika thinking deeply with hand on chin"
            },
            "flat": {
                src: "assets/flat.png",
                alt: "Hand-drawn illustration of Dika with a deadpan debugging expression"
            }
        };

        // 25 tailored expression + message pairs grounded in Dika's real projects, craft, and personality
        const DIALOGUE_PAIRS = [
            // point-me (5)
            { expression: "point-me", bubble: "Hey! I'm Dika — tap me or poke around the studio!" },
            { expression: "point-me", bubble: "Best Graduate in Informatics from UKMC Palembang — still asking 'why' every day." },
            { expression: "point-me", bubble: "Yes, I drew every single expression you're seeing right now by hand." },
            { expression: "point-me", bubble: "Led a 5-person dev team delivering web apps for 4 MSMEs and 2 enterprise clients." },
            { expression: "point-me", bubble: "Game Designer, 2D Artist, Systems Builder — why pick only one lane?" },

            // think (5)
            { expression: "think", bubble: "Building CodeLibrary in 100% hand-written Rust + GPUI — zero vibe-coding." },
            { expression: "think", bubble: "What if NPCs used Behavior Trees, Utility, Auctions, AND GOAP together?" },
            { expression: "think", bubble: "Designing native desktop apps that feel snappy on Linux, Windows, and macOS." },
            { expression: "think", bubble: "Learning Rust from first principles: ownership, lifetimes, and clean architecture." },
            { expression: "think", bubble: "Why do NPCs walk slower than your run speed, yet faster than your walk?" },

            // punch (5)
            { expression: "punch", bubble: "Sumask won Best Game at Global Game Jam Palembang 2026! Let's go!" },
            { expression: "punch", bubble: "Shipped Rasaku on Google Play Store — real cooking recipes in your pocket!" },
            { expression: "punch", bubble: "Designed Sumask's card-deck dance battles AND illustrated the 2D art!" },
            { expression: "punch", bubble: "Published in JATI Vol. 10 No. 4 — Multi-Agent GOBT coordination in RPGs!" },
            { expression: "punch", bubble: "48 hours, one pixel theater stage, card-deck combos — game jams hit different!" },

            // smirk (5)
            { expression: "smirk", bubble: "Good games don't need tutorials — watch the breakdown on @Andreanove." },
            { expression: "smirk", bubble: "I finally started my dream game (and honestly, you should too)." },
            { expression: "smirk", bubble: "Steam Library, but for your local coding projects — that's CodeLibrary." },
            { expression: "smirk", bubble: "Contributed to SynClass: 18+ REST endpoints, JWT auth, and Supabase RLS." },
            { expression: "smirk", bubble: "Scroll down to #art if you want to see my golden-hour self-portrait!" },

            // flat (5)
            { expression: "flat", bubble: "When the Rust borrow checker rejects your lifetime annotations... again." },
            { expression: "flat", bubble: "Two RPG farmers fighting over the same crop plot — that's why I built Auction MAS." },
            { expression: "flat", bubble: "Me staring at a 2 AM bug before realizing it was a missing semicolon." },
            { expression: "flat", bubble: "Drawing hands is almost as hard as debugging multi-agent race conditions." },
            { expression: "flat", bubble: "Me watching someone skip the tutorial... and immediately get stuck." }
        ];

        const AUTO_CYCLE_MS = 5000;
        let currentPairIndex = 0;
        let autoTimerId = null;

        Object.values(SPRITES).forEach((item) => {
            const preload = new Image();
            preload.src = item.src;
        });

        function triggerBoing() {
            avatarImg.classList.remove("is-boing");
            void avatarImg.offsetWidth;
            avatarImg.classList.add("is-boing");

            bubbleEl.classList.remove("is-bouncing");
            void bubbleEl.offsetWidth;
            bubbleEl.classList.add("is-bouncing");
            window.setTimeout(() => {
                bubbleEl.classList.remove("is-bouncing");
            }, 260);
        }

        function showExpression(key, customBubble) {
            const sprite = SPRITES[key];
            if (!sprite) return;
            avatarImg.src = sprite.src;
            avatarImg.alt = sprite.alt;
            bubbleEl.textContent = customBubble;
            triggerBoing();
        }

        function pickNextPairIndex() {
            const prevExpr = DIALOGUE_PAIRS[currentPairIndex].expression;
            const candidates = [];
            for (let i = 0; i < DIALOGUE_PAIRS.length; i++) {
                if (i !== currentPairIndex && DIALOGUE_PAIRS[i].expression !== prevExpr) {
                    candidates.push(i);
                }
            }
            return candidates[Math.floor(Math.random() * candidates.length)];
        }

        function resetAutoCycle() {
            if (autoTimerId) clearInterval(autoTimerId);
            autoTimerId = window.setInterval(() => {
                if (document.hidden) return;
                currentPairIndex = pickNextPairIndex();
                const pair = DIALOGUE_PAIRS[currentPairIndex];
                focusChips.forEach((c) => c.classList.remove("is-active"));
                showExpression(pair.expression, pair.bubble);
            }, AUTO_CYCLE_MS);
        }

        stageBtn.addEventListener("click", () => {
            currentPairIndex = pickNextPairIndex();
            const pair = DIALOGUE_PAIRS[currentPairIndex];
            focusChips.forEach((c) => c.classList.remove("is-active"));
            showExpression(pair.expression, pair.bubble);
            resetAutoCycle();
        });

        focusChips.forEach((chip) => {
            const activate = (fromClick) => {
                focusChips.forEach((c) => c.classList.remove("is-active"));
                chip.classList.add("is-active");
                showExpression(chip.dataset.expression, chip.dataset.bubble);
                resetAutoCycle();
                if (fromClick && typeof spawnJuiceBurst === "function") {
                    const rect = stageBtn.getBoundingClientRect();
                    spawnJuiceBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 1.15);
                }
            };
            chip.addEventListener("mouseenter", () => activate(false));
            chip.addEventListener("focus", () => activate(false));
            chip.addEventListener("click", () => activate(true));
        });

        document.addEventListener("visibilitychange", () => {
            if (document.hidden && autoTimerId) {
                clearInterval(autoTimerId);
                autoTimerId = null;
            } else if (!document.hidden && !autoTimerId) {
                resetAutoCycle();
            }
        });

        resetAutoCycle();

        // Smooth Koji-like cursor parallax + spring lean
        if (!REDUCED_MOTION && heroSection) {
            let targetX = 0;
            let targetY = 0;
            let targetRot = 0;
            let curX = 0;
            let curY = 0;
            let curRot = 0;

            heroSection.addEventListener("pointermove", (e) => {
                if (e.pointerType !== "mouse") return;
                const rect = stageBtn.getBoundingClientRect();
                const cx = rect.left + rect.width / 2;
                const cy = rect.top + rect.height / 2;
                const nx = Math.max(-1, Math.min(1, (e.clientX - cx) / 360));
                const ny = Math.max(-1, Math.min(1, (e.clientY - cy) / 320));
                targetX = nx * 16;
                targetY = ny * 12;
                targetRot = nx * 6.5;
            }, { passive: true });

            heroSection.addEventListener("pointerleave", () => {
                targetX = 0;
                targetY = 0;
                targetRot = 0;
            });

            function animateSpring() {
                curX += (targetX - curX) * 0.1;
                curY += (targetY - curY) * 0.1;
                curRot += (targetRot - curRot) * 0.1;
                springWrap.style.transform = `translate3d(${curX.toFixed(2)}px, ${curY.toFixed(2)}px, 0) rotate(${curRot.toFixed(2)}deg)`;
                requestAnimationFrame(animateSpring);
            }
            requestAnimationFrame(animateSpring);
        }
    }

    /* =========================================
       6. GOBT ANIMATED MOTION-GRAPHIC EXPLAINER
       ========================================= */
    function initGobtMotionGraphic() {
        const svgWrap = document.getElementById("gobt-svg-wrap");
        const phaseBtns = Array.from(document.querySelectorAll(".gobt-phase-btn"));
        const playToggle = document.getElementById("gobt-play-toggle");
        const playIcon = document.getElementById("gobt-play-icon");
        const playLabel = document.getElementById("gobt-play-label");
        const badgeEl = document.getElementById("gobt-step-badge");
        const titleEl = document.getElementById("gobt-step-title");
        const descEl = document.getElementById("gobt-step-desc");
        const takeawayEl = document.getElementById("gobt-step-takeaway");

        if (!svgWrap || !phaseBtns.length) return;

        const PHASES = [
            {
                badge: "Phase 01 / 04 · Behavior Tree",
                title: "Hierarchical Priority Gate",
                desc: "Every tick begins at the BT Root Selector. Critical survival needs (Eat / Sleep) always take priority over work; when an agent is healthy, control flows into the Goal-Oriented node.",
                takeaway: "Preserves the clean modular hierarchy of Behavior Trees while keeping NPCs instantly reactive to emergencies."
            },
            {
                badge: "Phase 02 / 04 · Utility Theory",
                title: "Personality-Weighted Scoring",
                desc: "Inside the GOBT layer, each NPC scores candidate goals with Utility = Benefit − Energy − Hunger + Distance. Runtime weights (WeightEnergy, WeightHunger) create distinct diligent, lazy, or hungry personalities.",
                takeaway: "Replaces brittle if/else scripts with continuous, believable decision-making tailored to each agent's state."
            },
            {
                badge: "Phase 03 / 04 · Multi-Agent Auction",
                title: "Zero-Collision Task Allocation",
                desc: "Agents submit their Utility scores as bids to the Auction Coordinator (CropManager.cs). The highest-utility bidder locks the target goal while runner-up agents automatically pivot to secondary tasks.",
                takeaway: "Solves classic RPG multi-agent crowding — NPCs divide roles cooperatively instead of fighting over the same target."
            },
            {
                badge: "Phase 04 / 04 · GOAP Backward Planner",
                title: "Dynamic Precondition & Fallback Planning",
                desc: "Once a goal is won, GOAP searches backward from the Goal State to build the lowest-cost action chain (e.g., GetShovel → GetSeed → PlantFast). If a tool is borrowed, it re-plans dynamically to PlantSlow and loops updated World State back to the BT.",
                takeaway: "Combines macro control (BT), group coordination (Auction MAS), and tactical adaptability (GOAP) in one architecture."
            }
        ];

        const PHASE_DURATION = 4400;
        let currentPhase = 0;
        let isPlaying = !REDUCED_MOTION;
        let timerId = null;

        function updatePlayUI() {
            if (!playToggle || !playIcon || !playLabel) return;
            playToggle.setAttribute("aria-pressed", isPlaying ? "true" : "false");
            playIcon.textContent = isPlaying ? "❚❚" : "▶";
            playLabel.textContent = isPlaying ? "Playing Loop" : "Paused · Play";
        }

        function scheduleNext() {
            if (timerId) clearTimeout(timerId);
            if (!isPlaying) return;
            timerId = window.setTimeout(() => {
                setPhase((currentPhase + 1) % PHASES.length);
            }, PHASE_DURATION);
        }

        function setPhase(index) {
            currentPhase = index;
            const info = PHASES[index];
            svgWrap.dataset.activePhase = String(index);

            phaseBtns.forEach((btn, i) => {
                const active = i === index;
                btn.classList.remove("is-active", "is-playing");
                btn.setAttribute("aria-selected", active ? "true" : "false");
                if (active) {
                    void btn.offsetWidth;
                    btn.classList.add("is-active");
                    if (isPlaying) btn.classList.add("is-playing");
                }
            });

            if (badgeEl) badgeEl.textContent = info.badge;
            if (titleEl) titleEl.textContent = info.title;
            if (descEl) descEl.textContent = info.desc;
            if (takeawayEl) takeawayEl.textContent = info.takeaway;

            scheduleNext();
        }

        phaseBtns.forEach((btn) => {
            btn.addEventListener("click", () => {
                const idx = Number(btn.dataset.phase);
                if (!Number.isNaN(idx)) {
                    setPhase(idx);
                }
            });
        });

        if (playToggle) {
            playToggle.addEventListener("click", () => {
                isPlaying = !isPlaying;
                updatePlayUI();
                setPhase(currentPhase);
            });
        }

        document.addEventListener("visibilitychange", () => {
            if (document.hidden && timerId) {
                clearTimeout(timerId);
                timerId = null;
            } else if (!document.hidden && isPlaying) {
                scheduleNext();
            }
        });

        updatePlayUI();
        setPhase(0);
    }

    /* =========================================
       7. UNIFIED MODAL (INSTAGRAM PROOFS + ART LIGHTBOX)
       ========================================= */
    function initMediaModal() {
        const modal = document.getElementById("media-modal");
        if (!modal) return;

        const dialog = modal.querySelector(".modal-dialog");
        const badgeEl = document.getElementById("modal-badge");
        const titleEl = document.getElementById("modal-title");
        const noteEl = document.getElementById("modal-note");
        const bodyEl = document.getElementById("modal-body");
        const footerEl = document.getElementById("modal-footer");
        const closeEls = Array.from(modal.querySelectorAll("[data-modal-close]"));

        let lastTrigger = null;
        let igScriptLoaded = false;

        const IG_POSTS = {
            ukmc: {
                badge: "Instagram · @ukmc.palembang",
                title: "Best Graduate — Universitas Katolik Musi Charitas",
                note: "Official graduation announcement from Universitas Katolik Musi Charitas (@ukmc.palembang).",
                permalink: "https://www.instagram.com/p/Df8PAwUmdF3/?utm_source=ig_embed&utm_campaign=loading",
                url: "https://www.instagram.com/p/Df8PAwUmdF3/",
                captioned: true
            },
            ggj: {
                badge: "Instagram · @gamedevpalembang",
                title: "Best Game Winner — Global Game Jam Palembang 2026",
                note: "Official Global Game Jam Palembang 2026 winner announcement by @gamedevpalembang.",
                permalink: "https://www.instagram.com/p/DUZhCehkiLL/?utm_source=ig_embed&utm_campaign=loading",
                url: "https://www.instagram.com/p/DUZhCehkiLL/",
                captioned: false
            },
            art1: {
                badge: "2D Art Archive · @mocrents",
                title: "Illustration Portfolio Post I",
                note: "Original 2D illustration published on Instagram (@mocrents).",
                permalink: "https://www.instagram.com/p/CrV1g6uPMii/?utm_source=ig_embed&utm_campaign=loading",
                url: "https://www.instagram.com/p/CrV1g6uPMii/",
                captioned: false
            },
            art2: {
                badge: "2D Art Archive · @mocrents",
                title: "Illustration Portfolio Post II",
                note: "Original 2D illustration published on Instagram (@mocrents).",
                permalink: "https://www.instagram.com/p/CrNxjDXSUyv/?utm_source=ig_embed&utm_campaign=loading",
                url: "https://www.instagram.com/p/CrNxjDXSUyv/",
                captioned: false
            }
        };

        function ensureInstagramScript() {
            if (window.instgrm && window.instgrm.Embeds) {
                window.instgrm.Embeds.process();
                return;
            }
            if (!igScriptLoaded) {
                igScriptLoaded = true;
                const script = document.createElement("script");
                script.async = true;
                script.src = "https://www.instagram.com/embed.js";
                script.onload = () => {
                    if (window.instgrm && window.instgrm.Embeds) {
                        window.instgrm.Embeds.process();
                    }
                };
                document.body.appendChild(script);
            }
        }

        function openModal() {
            modal.hidden = false;
            document.body.style.overflow = "hidden";
            const closeBtn = modal.querySelector(".modal-close");
            if (closeBtn) closeBtn.focus();
        }

        function closeModal() {
            modal.hidden = true;
            document.body.style.overflow = "";
            bodyEl.innerHTML = "";
            dialog.classList.remove("is-art-mode");
            if (lastTrigger && typeof lastTrigger.focus === "function") {
                lastTrigger.focus();
            }
        }

        function openInstagramModal(key, trigger) {
            const item = IG_POSTS[key];
            if (!item) return;
            lastTrigger = trigger;
            dialog.classList.remove("is-art-mode");

            badgeEl.textContent = item.badge;
            titleEl.textContent = item.title;
            noteEl.textContent = item.note;
            noteEl.hidden = false;

            const captionAttr = item.captioned ? "data-instgrm-captioned" : "";
            bodyEl.innerHTML = `
                <blockquote
                    class="instagram-media"
                    ${captionAttr}
                    data-instgrm-permalink="${item.permalink}"
                    data-instgrm-version="14"
                    style="background:#FFF; border:0; border-radius:12px; margin:0 auto; max-width:520px; min-width:280px; width:100%;"
                >
                    <div style="padding:28px; text-align:center; font-family:var(--font-body);">
                        <p style="margin-bottom:12px; color:#58645e; font-size:0.9rem;">Loading official Instagram embed…</p>
                        <a href="${item.url}" target="_blank" rel="noopener noreferrer" style="color:#2563eb; font-weight:600; text-decoration:underline;">
                            View this post on Instagram ↗
                        </a>
                    </div>
                </blockquote>
            `;

            footerEl.innerHTML = `
                <span>Embed blocked by browser privacy shield?</span>
                <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
                    Open Directly on Instagram ↗
                </a>
            `;

            openModal();
            ensureInstagramScript();
        }

        function openArtLightbox(trigger) {
            const src = trigger.dataset.artLightbox;
            const title = trigger.dataset.artTitle || "Artwork";
            const caption = trigger.dataset.artCaption || "";
            if (!src) return;

            lastTrigger = trigger;
            dialog.classList.add("is-art-mode");

            badgeEl.textContent = "Visual Preview · Full Resolution";
            titleEl.textContent = title;
            noteEl.hidden = true;

            bodyEl.innerHTML = `
                <img src="${src}" alt="${title}" class="modal-art-img">
            `;

            footerEl.innerHTML = `
                <span>${caption}</span>
                <a href="${src}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
                    Open Raw Image ↗
                </a>
            `;

            openModal();
        }

        document.querySelectorAll("[data-ig-modal]").forEach((btn) => {
            btn.addEventListener("click", () => {
                openInstagramModal(btn.dataset.igModal, btn);
            });
        });

        document.querySelectorAll("[data-art-lightbox]").forEach((btn) => {
            btn.addEventListener("click", () => {
                openArtLightbox(btn);
            });
        });

        closeEls.forEach((el) => {
            el.addEventListener("click", closeModal);
        });

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && !modal.hidden) {
                closeModal();
            }
        });
    }

    /* =========================================
       8. CLICK-TO-PLAY YOUTUBE FACADES
       ========================================= */
    function initYoutubeFacades() {
        document.querySelectorAll(".yt-facade").forEach((facade) => {
            const play = () => {
                const videoId = facade.dataset.ytId;
                const title = facade.dataset.ytTitle || "YouTube Video";
                if (!videoId || facade.dataset.loaded === "true") return;

                facade.dataset.loaded = "true";
                facade.innerHTML = `
                    <iframe
                        src="https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0"
                        title="${title}"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowfullscreen
                    ></iframe>
                `;
            };

            facade.addEventListener("click", play);
        });
    }

    /* =========================================
       9. COPY EMAIL TOAST
       ========================================= */
    function initCopyEmail() {
        const copyBtn = document.getElementById("copy-email-btn");
        const toast = document.getElementById("toast");
        if (!copyBtn || !toast) return;

        let toastTimer = null;

        function showToast(msg) {
            toast.textContent = msg;
            toast.hidden = false;
            if (toastTimer) clearTimeout(toastTimer);
            toastTimer = setTimeout(() => {
                toast.hidden = true;
            }, 2600);
        }

        copyBtn.addEventListener("click", async () => {
            const email = copyBtn.dataset.email || "laurentiusdika28@gmail.com";
            try {
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    await navigator.clipboard.writeText(email);
                } else {
                    const tmp = document.createElement("textarea");
                    tmp.value = email;
                    tmp.setAttribute("readonly", "");
                    tmp.style.position = "absolute";
                    tmp.style.left = "-9999px";
                    document.body.appendChild(tmp);
                    tmp.select();
                    document.execCommand("copy");
                    document.body.removeChild(tmp);
                }
                showToast(`Copied ${email} to clipboard!`);
            } catch {
                showToast(`Email: ${email}`);
            }
        });
    }

    /* =========================================
       10. SCROLL REVEAL & DETERMINISTIC ACTIVE NAV
       ========================================= */
    function initScrollRevealAndNav() {
        const reveals = Array.from(document.querySelectorAll(".reveal"));
        if ("IntersectionObserver" in window) {
            const revealObs = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add("is-visible");
                            revealObs.unobserve(entry.target);
                        }
                    });
                },
                { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
            );
            reveals.forEach((el) => revealObs.observe(el));
        } else {
            reveals.forEach((el) => el.classList.add("is-visible"));
        }

        const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
        const sections = navLinks
            .map((a) => ({
                id: a.getAttribute("href"),
                el: document.querySelector(a.getAttribute("href"))
            }))
            .filter((item) => item.el);

        function updateActiveNav() {
            if (!sections.length) return;
            if (window.scrollY < 160) {
                navLinks.forEach((link) => link.classList.remove("is-active"));
                return;
            }

            let activeId = "";
            const offset = 150;
            for (const item of sections) {
                if (item.el.getBoundingClientRect().top <= offset) {
                    activeId = item.id;
                }
            }

            if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
                activeId = sections[sections.length - 1].id;
            }

            navLinks.forEach((link) => {
                link.classList.toggle("is-active", link.getAttribute("href") === activeId);
            });
        }

        window.addEventListener("scroll", updateActiveNav, { passive: true });
        window.addEventListener("resize", updateActiveNav, { passive: true });
        updateActiveNav();
    }

    /* =========================================
       BOOT
       ========================================= */
    const spawnJuiceBurst = initJuiceEngine();
    initMagneticButtons();
    initAntigravityCanvas();
    initKojiMascot(spawnJuiceBurst);
    initGobtMotionGraphic();
    initMediaModal();
    initYoutubeFacades();
    initCopyEmail();
    initScrollRevealAndNav();
})();
