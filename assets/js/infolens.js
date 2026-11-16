/**
 * TMP InfoLens - Pinterest-Style Interactive SVG Infographics Engine (Urdu Edition)
 * دی اردو پوسٹ - بصری صحافت اور انفوگرافکس انجن
 */
(function() {
    // --- SAMPLE HIGH-PRECISION SVG INFOGRAPHICS DATASET (URDU) ---
    let INFOLENS_DATA = [
        {
            id: "brics-vs-g7-gdp-2026",
            title: "برکس پلس بمقابلہ جی7: عالمی جی ڈی پی (پی پی پی) میں حصہ داری 2026",
            category: "geopolitics",
            categoryLabel: "جغرافیائی سیاست",
            date: "5 نومبر، 2026",
            aspectRatio: "tall",
            description: "نئے رکن ممالک کی تاریخی شمولیت کے بعد، توسیعی برکس پلس اتحاد اب قوتِ خرید کی مساوات (PPP) کے لحاظ سے عالمی جی ڈی پی کے 37.8 فیصد حصے پر قابض ہے، جو جی7 کے 29.4 فیصد سے کہیں زیادہ ہے۔",
            takeaways: [
                "برکس پلس عالمی معاشی پیداوار (PPP) کے 37.8 فیصد کی نمائندگی کرتا ہے۔",
                "جی7 کا معاشی تناسب سن 2000 میں 44 فیصد سے گھٹ کر سن 2026 میں 29.4 فیصد رہ گیا ہے۔",
                "توانائی برآمدات: برکس پلس عالمی خام تیل کی پیداوار کے 43 فیصد کو کنٹرول کرتا ہے۔"
            ],
            tags: ["brics", "g7", "geopolitics", "economy", "trade"],
            likes: 248,
            views: 4820,
            svgUrl: "/assets/infolens/svg/brics-vs-g7-gdp-2026.svg"
        },
        {
            id: "maritime-chokepoints-oil-transit",
            title: "عالمی سمندری آبی گزرگاہیں: یومیہ تیل کی ترسیل کے حجم کا تجزیہ",
            category: "economy",
            categoryLabel: "معیشت اور تجارت",
            date: "4 نومبر، 2026",
            aspectRatio: "medium",
            description: "دنیا بھر کے سمندری خام تیل اور پیٹرولیم مصنوعات کی 61 فیصد سے زائد ترسیل محض 5 اہم سمندری گزرگاہوں سے ہوتی ہے۔ آبنائے ہرمز یا باب المندب میں کوئی بھی رکاوٹ فوری طور پر عالمی قیمتوں میں شدید ہلچل پیدا کر دیتی ہے۔",
            takeaways: [
                "آبنائے ہرمز: 21.0 ملین بیرل یومیہ (عالمی کھپت کا 21 فیصد)۔",
                "آبنائے ملاکا: 16.8 ملین بیرل یومیہ جو خلیج کو مشرقی ایشیا سے جوڑتی ہے۔",
                "باب المندب اور نہر سویز: بالترتیب 7.2 ملین اور 6.6 ملین بیرل یومیہ۔"
            ],
            tags: ["oil", "transit", "hormuz", "suez", "shipping", "energy"],
            likes: 194,
            views: 3410,
            svgUrl: "/assets/infolens/svg/maritime-chokepoints-oil-transit.svg"
        },
        {
            id: "jf17-block3-avionics-matrix",
            title: "جے ایف-17 تھنڈر بلاک III: جدید ایویونکس اور میزائل فائرنگ صلاحیت",
            category: "defense",
            categoryLabel: "دفاع اور سلامتی",
            date: "4 نومبر، 2026",
            aspectRatio: "tall",
            description: "4.5+ جنریشن کے جے ایف-17 تھنڈر بلاک III ملٹی رول لڑاکا طیارے کا تفصیلی تکنیکی جائزہ، جس میں KLJ-7A ایکٹو الیکٹرانکلی سکینڈ ایرے (AESA) ریڈار اور بی وی آر میزائل شامل ہیں۔",
            takeaways: [
                "KLJ-7A AESA ریڈار: بیک وقت 15 اہداف کی ٹریکنگ کے ساتھ 170 کلومیٹر رینج۔",
                "پی ایل-15 اور فائز میزائل انضمام کے ساتھ 145+ کلومیٹر مارک صلاحیت۔",
                "وائیڈ اینگل ہولوگرافک ایچ یو ڈی اور ہیلمٹ ماؤنٹڈ ڈسپلے (HMD) ٹارگٹنگ سسٹم۔"
            ],
            tags: ["jf17", "defense", "missile", "pakistan", "airforce", "radar"],
            likes: 312,
            views: 5240,
            svgUrl: "/assets/infolens/svg/jf17-block3-avionics-matrix.svg"
        },
        {
            id: "renewable-energy-capacity-expansion",
            title: "عالمی ماحول دوست توانائی منتقلی: شمسی اور پون توانائی میں اضافہ (2020-2026)",
            category: "climate",
            categoryLabel: "ماحولیات اور توانائی",
            date: "3 نومبر، 2026",
            aspectRatio: "medium",
            description: "شمسی فوٹو وولٹک اور پون توانائی کی سالانہ صلاحیت میں غیر معمولی تیزی آئی ہے، جو سن 2020 میں 260 گیگاواٹ سے بڑھ کر سن 2026 میں 585 گیگاواٹ تک پہنچ چکی ہے۔",
            takeaways: [
                "سن 2026 میں عالمی سطح پر 585 گیگاواٹ نئی صاف توانائی شامل کی گئی۔",
                "شمسی پی وی نے لاگت میں نمایاں کمی کے باعث مجموعی اضافے کا 74 فیصد حصہ حاصل کیا۔",
                "ایشیا 62 فیصد تنصیبات کے ساتھ عالمی سطح پر سرفہرست ہے۔"
            ],
            tags: ["solar", "wind", "climate", "energy", "renewables", "green"],
            likes: 178,
            views: 2980,
            svgUrl: "/assets/infolens/svg/renewable-energy-capacity-expansion.svg"
        },
        {
            id: "semiconductor-ai-foundry-share",
            title: "مصنوعی ذہانت چپس سپلائی چین: سب-5nm ایڈوانسڈ نوڈ فاؤنڈری تقسیم",
            category: "technology",
            categoryLabel: "ٹیکنالوجی اور AI",
            date: "3 نومبر، 2026",
            aspectRatio: "tall",
            description: "اعلیٰ کارکردگی والے کمپیوٹنگ اور مصنوعی ذہانت کے تیز رفتار پروسیسر چپس کی مینوفیکچرنگ جغرافیائی طور پر انتہائی محدود خطوں میں مرکوز ہے، جس سے تائیوان کی آبنائے میں اسٹریٹجک انحصار پیدا ہوتا ہے۔",
            takeaways: [
                "تائیوان (TSMC) تمام 5 نینو میٹر سے باریک AI پروسیسرز کا 64 فیصد تیار کرتا ہے۔",
                "جنوبی کوریا (سام سنگ) عالمی سطح پر 18 فیصد جدید ویفرز تیار کرتا ہے۔",
                "چپس ایکٹ کے کارخانوں کی شروعات کے بعد امریکی ملکی پیداواری حصہ 12 فیصد تک پہنچ رہا ہے۔"
            ],
            tags: ["semiconductors", "ai", "chips", "tsmc", "foundry", "technology"],
            likes: 220,
            views: 4120,
            svgUrl: "/assets/infolens/svg/semiconductor-ai-foundry-share.svg"
        },
        {
            id: "electoral-voter-deletion-form7",
            title: "اہم انتخابی حلقوں میں فارم 7 ووٹر لسٹ اخراج کی جانچ پڑتال",
            category: "human-rights",
            categoryLabel: "انسانی حقوق",
            date: "2 نومبر، 2026",
            aspectRatio: "medium",
            description: "شہری اور دیہی حلقوں میں فارم 7 کے تحت داخل کیے گئے ووٹر اعتراضات کا تفتیشی ڈیٹا تجزیہ، جس میں مسترد اور قبول شدہ اپیلوں کا گہرا جائزہ لیا گیا ہے۔",
            takeaways: [
                "منتخب اضلاع میں فارم 7 کے تحت 84,000 سے زائد اعتراضات درج کروائے گئے۔",
                "تصدیق شدہ ووٹرز میں سے 91.4 فیصد اپنے درج شدہ پتے پر ہی رہائش پذیر پائے گئے۔",
                "سول سوسائٹی کے آڈٹ کے باعث 72 فیصد چیلنج کیے گئے کیسز میں غیر قانونی ووٹر اخراج روکا گیا۔"
            ],
            tags: ["elections", "voting", "voter-rights", "delhi", "human-rights"],
            likes: 284,
            views: 4560,
            svgUrl: "/assets/infolens/svg/electoral-voter-deletion-form7.svg"
        }
    ];

    // In-memory cache for fetched SVG text to enable 60fps pinch-to-zoom
    const svgTextCache = new Map();

    function loadSvgIntoModal(item, modalMediaPane) {
        if (!modalMediaPane || !item) return;

        if (item.svgContent) {
            modalMediaPane.innerHTML = item.svgContent;
            return;
        }

        if (svgTextCache.has(item.id)) {
            modalMediaPane.innerHTML = svgTextCache.get(item.id);
            return;
        }

        const svgUrl = item.svgUrl || `/assets/infolens/svg/${item.id}.svg`;
        modalMediaPane.innerHTML = `
            <div class="infolens-svg-loading">
                <i class="fas fa-circle-notch fa-spin"></i>
            </div>
        `;

        fetch(svgUrl)
            .then(res => {
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                return res.text();
            })
            .then(svgText => {
                svgTextCache.set(item.id, svgText);
                if (currentActivePin && currentActivePin.id === item.id) {
                    modalMediaPane.innerHTML = svgText;
                }
            })
            .catch(err => {
                console.warn('Failed to load full SVG markup, falling back to image preview:', err);
                if (currentActivePin && currentActivePin.id === item.id) {
                    modalMediaPane.innerHTML = `<img src="${svgUrl}" alt="${item.title}" style="width:100%;height:auto;display:block;border-radius:12px;">`;
                }
            });
    }

    // State
    let currentCategory = 'all';
    let searchQuery = '';
    let currentActivePin = null;

    // Body scroll locking with scrollbar width compensation (prevents desktop shift)
    function lockBodyScroll() {
        const scrollBarWidth = window.innerWidth - document.documentElement.clientWidth;
        if (scrollBarWidth > 0) {
            document.body.style.paddingRight = `${scrollBarWidth}px`;
        }
        document.body.style.overflow = 'hidden';
    }

    function unlockBodyScroll() {
        document.body.style.overflow = '';
        document.body.style.paddingRight = '';
    }

    // --- ADVANCED PINCH-TO-ZOOM & PAN/DRAG ENGINE ---
    let zoomScale = 1.0;
    let panX = 0;
    let panY = 0;

    function resetPinchZoom() {
        zoomScale = 1.0;
        panX = 0;
        panY = 0;
        const stage = document.getElementById('infolens-modal-svg');
        const mediaPane = document.getElementById('infolens-modal-media-pane');
        if (stage) {
            stage.style.transition = 'none';
            stage.style.transform = 'translate3d(0px, 0px, 0px) scale(1)';
        }
        if (mediaPane) {
            mediaPane.style.cursor = 'default';
        }
    }

    function setupPinchZoom() {
        const mediaPane = document.getElementById('infolens-modal-media-pane');
        const stage = document.getElementById('infolens-modal-svg');
        if (!mediaPane || !stage || mediaPane._pinchZoomAttached) return;
        mediaPane._pinchZoomAttached = true;

        // Gesture state
        let isPinching = false;
        let isDragging = false;
        let startDist = 0;
        let startScale = 1.0;
        let startMidX = 0;
        let startMidY = 0;
        let startPanX = 0;
        let startPanY = 0;
        let lastTouchX = 0;
        let lastTouchY = 0;
        let lastTapTimestamp = 0;

        // Desktop mouse drag state
        let isMouseDown = false;
        let mouseStartX = 0;
        let mouseStartY = 0;
        let mouseStartPanX = 0;
        let mouseStartPanY = 0;

        function clamp(val, min, max) {
            return Math.max(min, Math.min(max, val));
        }

        function getDistance(t1, t2) {
            return Math.hypot(t1.clientX - t2.clientX, t1.clientY - t2.clientY);
        }

        function getMidpoint(t1, t2) {
            return {
                x: (t1.clientX + t2.clientX) / 2,
                y: (t1.clientY + t2.clientY) / 2
            };
        }

        function getPanBounds() {
            const paneRect = mediaPane.getBoundingClientRect();
            const svg = stage.querySelector('svg');
            const baseW = svg ? (svg.clientWidth || paneRect.width) : paneRect.width;
            const baseH = svg ? (svg.clientHeight || paneRect.height) : paneRect.height;
            
            const scaledW = baseW * zoomScale;
            const scaledH = baseH * zoomScale;

            // Allow panning so user can examine any corner or edge with comfortable margin
            const maxX = Math.max(0, (scaledW - paneRect.width) / 2 + 80);
            const maxY = Math.max(0, (scaledH - paneRect.height) / 2 + 80);
            return { maxX, maxY };
        }

        function applyTransform(withAnimation = false) {
            const { maxX, maxY } = getPanBounds();
            if (zoomScale <= 1.05) {
                panX = 0;
                panY = 0;
                mediaPane.style.cursor = 'default';
            } else {
                panX = clamp(panX, -maxX, maxX);
                panY = clamp(panY, -maxY, maxY);
                mediaPane.style.cursor = isDragging || isMouseDown ? 'grabbing' : 'grab';
            }

            if (withAnimation) {
                stage.style.transition = 'transform 0.24s cubic-bezier(0.16, 1, 0.3, 1)';
            } else {
                stage.style.transition = 'none';
            }

            stage.style.transform = `translate3d(${panX}px, ${panY}px, 0px) scale(${zoomScale})`;
        }

        // --- Touch Gestures ---
        mediaPane.addEventListener('touchstart', (e) => {
            stage.style.transition = 'none';
            if (e.touches.length === 2) {
                isPinching = true;
                isDragging = false;
                startDist = getDistance(e.touches[0], e.touches[1]);
                startScale = zoomScale;
                const mid = getMidpoint(e.touches[0], e.touches[1]);
                startMidX = mid.x;
                startMidY = mid.y;
                startPanX = panX;
                startPanY = panY;
            } else if (e.touches.length === 1) {
                isPinching = false;
                const touch = e.touches[0];
                lastTouchX = touch.clientX;
                lastTouchY = touch.clientY;

                if (zoomScale > 1.05) {
                    isDragging = true;
                    startPanX = panX;
                    startPanY = panY;
                } else {
                    isDragging = false;
                }

                // Double-tap zoom toggle (1.0x <-> 2.2x)
                const now = Date.now();
                if (now - lastTapTimestamp < 320) {
                    e.preventDefault();
                    if (zoomScale > 1.2) {
                        zoomScale = 1.0;
                        panX = 0;
                        panY = 0;
                    } else {
                        zoomScale = 2.2;
                        const paneRect = mediaPane.getBoundingClientRect();
                        const offsetX = touch.clientX - (paneRect.left + paneRect.width / 2);
                        const offsetY = touch.clientY - (paneRect.top + paneRect.height / 2);
                        panX = -offsetX * 0.8;
                        panY = -offsetY * 0.8;
                    }
                    applyTransform(true);
                }
                lastTapTimestamp = now;
            }
        }, { passive: false });

        mediaPane.addEventListener('touchmove', (e) => {
            if (isPinching && e.touches.length === 2) {
                // Two-finger pinch AND pan simultaneously
                e.preventDefault();
                const dist = getDistance(e.touches[0], e.touches[1]);
                const mid = getMidpoint(e.touches[0], e.touches[1]);

                if (startDist > 0) {
                    const factor = dist / startDist;
                    zoomScale = clamp(startScale * factor, 1.0, 4.0);
                    // Translate image with the midpoint movement of the two fingers
                    panX = startPanX + (mid.x - startMidX);
                    panY = startPanY + (mid.y - startMidY);
                    applyTransform(false);
                }
            } else if (isDragging && e.touches.length === 1 && zoomScale > 1.05) {
                // One-finger slide/pan when zoomed in
                e.preventDefault();
                const touch = e.touches[0];
                const deltaX = touch.clientX - lastTouchX;
                const deltaY = touch.clientY - lastTouchY;
                lastTouchX = touch.clientX;
                lastTouchY = touch.clientY;

                panX += deltaX;
                panY += deltaY;
                applyTransform(false);
            }
        }, { passive: false });

        mediaPane.addEventListener('touchend', (e) => {
            if (e.touches.length === 0) {
                isPinching = false;
                isDragging = false;
                if (zoomScale < 1.08) {
                    zoomScale = 1.0;
                    panX = 0;
                    panY = 0;
                }
                applyTransform(true);
            } else if (e.touches.length === 1) {
                isPinching = false;
                lastTouchX = e.touches[0].clientX;
                lastTouchY = e.touches[0].clientY;
                if (zoomScale > 1.05) {
                    isDragging = true;
                }
            }
        });

        // --- Desktop Mouse Drag / Pan ---
        mediaPane.addEventListener('mousedown', (e) => {
            if (e.button !== 0) return;
            if (zoomScale > 1.05) {
                isMouseDown = true;
                mouseStartX = e.clientX;
                mouseStartY = e.clientY;
                mouseStartPanX = panX;
                mouseStartPanY = panY;
                mediaPane.style.cursor = 'grabbing';
                e.preventDefault();
            }
        });

        window.addEventListener('mousemove', (e) => {
            if (isMouseDown && zoomScale > 1.05) {
                const deltaX = e.clientX - mouseStartX;
                const deltaY = e.clientY - mouseStartY;
                panX = mouseStartPanX + deltaX;
                panY = mouseStartPanY + deltaY;
                applyTransform(false);
            }
        });

        window.addEventListener('mouseup', () => {
            if (isMouseDown) {
                isMouseDown = false;
                if (zoomScale > 1.05) {
                    mediaPane.style.cursor = 'grab';
                }
                applyTransform(true);
            }
        });

        // Double click to toggle zoom on desktop
        mediaPane.addEventListener('dblclick', (e) => {
            e.preventDefault();
            if (zoomScale > 1.2) {
                zoomScale = 1.0;
                panX = 0;
                panY = 0;
            } else {
                zoomScale = 2.2;
                const paneRect = mediaPane.getBoundingClientRect();
                const offsetX = e.clientX - (paneRect.left + paneRect.width / 2);
                const offsetY = e.clientY - (paneRect.top + paneRect.height / 2);
                panX = -offsetX * 0.8;
                panY = -offsetY * 0.8;
            }
            applyTransform(true);
        });

        // Desktop mouse wheel zoom
        mediaPane.addEventListener('wheel', (e) => {
            e.preventDefault();
            const delta = e.deltaY < 0 ? 0.2 : -0.2;
            const newScale = clamp(zoomScale + delta, 1.0, 4.0);
            if (newScale !== zoomScale) {
                zoomScale = newScale;
                if (zoomScale <= 1.05) {
                    panX = 0;
                    panY = 0;
                }
                applyTransform(true);
            }
        }, { passive: false });
    }

    // --- DATE PARSER & DEDUPLICATION ENGINE ---
    function parseInfolensDate(dateStr) {
        if (!dateStr) return 0;
        const str = String(dateStr).trim();
        const isoMatch = str.match(/^(\d{4})-(\d{2})-(\d{2})/);
        if (isoMatch) {
            return new Date(parseInt(isoMatch[1], 10), parseInt(isoMatch[2], 10) - 1, parseInt(isoMatch[3], 10)).getTime();
        }
        const t = new Date(str).getTime();
        if (!isNaN(t)) return t;
        const yMatch = str.match(/\b(20\d{2})\b/);
        if (yMatch) return new Date(parseInt(yMatch[1], 10), 0, 1).getTime();
        return 0;
    }

    // Guarantees zero duplicate cards & orders by most recent publication date first
    function deduplicateInfolensItems(items) {
        if (!Array.isArray(items)) return [];
        const seenKeys = new Set();
        const deduplicated = [];

        // Sort descending by date (most recent first), with standalone priority over article SVGs for same-date items
        const sorted = [...items].sort((a, b) => {
            const timeA = parseInfolensDate(a.date);
            const timeB = parseInfolensDate(b.date);
            if (timeA !== timeB) return timeB - timeA;

            const aIsArt = String(a.id || '').startsWith('art-svg-');
            const bIsArt = String(b.id || '').startsWith('art-svg-');
            if (aIsArt && !bIsArt) return 1;
            if (!aIsArt && bIsArt) return -1;
            return 0;
        });

        for (const item of sorted) {
            if (!item || !item.id) continue;
            const coreId = String(item.id || '').replace(/^art-svg-/, '').toLowerCase().trim();
            const normTitle = String(item.title || '').toLowerCase().replace(/[^a-z0-9]/g, '');

            const idKey = 'id:' + coreId;
            const titleKey = normTitle ? 'title:' + normTitle : null;

            if (seenKeys.has(idKey) || (titleKey && seenKeys.has(titleKey))) {
                continue;
            }

            seenKeys.add(idKey);
            if (titleKey) seenKeys.add(titleKey);
            deduplicated.push(item);
        }

        return deduplicated;
    }

    // --- RENDER MAIN PINTEREST MASONRY GRID ---
    function renderGrid() {
        const grid = document.getElementById('infolens-grid');
        if (!grid) return;

        // Filter and strictly sort items descending by date (latest first)
        const deduplicated = deduplicateInfolensItems(INFOLENS_DATA);
        deduplicated.sort((a, b) => parseInfolensDate(b.date) - parseInfolensDate(a.date));

        const filtered = deduplicated.filter(item => {
            const matchesCategory = (currentCategory === 'all') || (item.category === currentCategory);
            const textToSearch = (item.title + ' ' + (item.description || '') + ' ' + (item.tags || []).join(' ')).toLowerCase();
            const matchesSearch = !searchQuery || textToSearch.includes(searchQuery.toLowerCase().trim());
            return matchesCategory && matchesSearch;
        });

        if (filtered.length === 0) {
            grid.innerHTML = `
                <div class="infolens-empty-state">
                    <div class="infolens-empty-icon"><i class="fas fa-layer-group"></i></div>
                    <h3 style="font-weight: 700; margin-bottom: 6px;">کوئی انفوگرافک نہیں ملا</h3>
                    <p style="font-size: 0.9rem;">براہ کرم کوئی دوسرا زمرہ منتخب کریں یا تلاش کا فلٹر صاف کریں۔</p>
                </div>
            `;
            return;
        }

        // Clean Pinterest editorial card layout: No likes, No saved, No download buttons
        grid.innerHTML = filtered.map(item => {
            const svgUrl = item.svgUrl || `/assets/infolens/svg/${item.id}.svg`;
            const aspectClass = item.aspectRatio ? `aspect-${item.aspectRatio}` : 'aspect-medium';
            return `
            <div class="infolens-card" data-id="${item.id}">
                <div class="infolens-card-media ${aspectClass}">
                    <span class="infolens-card-pill-svg">SVG</span>
                    <div class="infolens-hover-overlay">
                        <span class="infolens-inspect-pill"><i class="fas fa-expand"></i> گرافک دیکھیں</span>
                    </div>
                    <img src="${svgUrl}" 
                         loading="lazy" 
                         decoding="async" 
                         alt="${item.title}" 
                         class="infolens-card-svg-preview">
                </div>
                <div class="infolens-card-body">
                    <div class="infolens-card-top-row">
                        <span class="infolens-card-category">${item.categoryLabel || item.category}</span>
                        <span class="infolens-card-date">${item.date || ''}</span>
                    </div>
                    <h3 class="infolens-card-title">${item.title}</h3>
                    <p class="infolens-card-desc">${item.description || ''}</p>
                    <div class="infolens-card-footer">
                        <div class="infolens-card-source">
                            <span>دی اردو پوسٹ انفولینس</span>
                            <i class="fas fa-check-circle infolens-verified-check"></i>
                        </div>
                        <span class="infolens-card-arrow"><i class="fas fa-arrow-up-right-from-square"></i></span>
                    </div>
                </div>
            </div>
        `;
        }).join('');
    }

    // --- RENDER SUGGESTED INFOGRAPHICS GRID INSIDE MODAL (Pinterest Infinite Cycle) ---
    function renderSuggestedGrid(activeId) {
        const suggestedGrid = document.getElementById('infolens-modal-suggested-grid');
        if (!suggestedGrid) return;

        // Exclude current active graphic
        const otherItems = INFOLENS_DATA.filter(item => item.id !== activeId);
        if (otherItems.length === 0) {
            suggestedGrid.innerHTML = '<p class="text-xs text-slate-400 py-4 text-center">فی الوقت کوئی اور انفوگرافک دستیاب نہیں ہے۔</p>';
            return;
        }

        // Sort items: same category first, then others (limit to top 6 for instant modal performance)
        const activeItem = INFOLENS_DATA.find(x => x.id === activeId);
        const sortedItems = [...otherItems].sort((a, b) => {
            if (activeItem && a.category === activeItem.category && b.category !== activeItem.category) return -1;
            if (activeItem && b.category === activeItem.category && a.category !== activeItem.category) return 1;
            return 0;
        });

        const topSuggestions = sortedItems.slice(0, 6);

        suggestedGrid.innerHTML = topSuggestions.map(item => {
            const svgUrl = item.svgUrl || `/assets/infolens/svg/${item.id}.svg`;
            const aspectClass = item.aspectRatio ? `aspect-${item.aspectRatio}` : 'aspect-medium';
            return `
            <div class="infolens-card infolens-suggested-card" data-id="${item.id}">
                <div class="infolens-card-media ${aspectClass}">
                    <span class="infolens-card-pill-svg">SVG</span>
                    <div class="infolens-hover-overlay">
                        <span class="infolens-inspect-pill"><i class="fas fa-expand"></i> گرافک دیکھیں</span>
                    </div>
                    <img src="${svgUrl}" 
                         loading="lazy" 
                         decoding="async" 
                         alt="${item.title}" 
                         class="infolens-card-svg-preview">
                </div>
                <div class="infolens-card-body">
                    <div class="infolens-card-top-row">
                        <span class="infolens-card-category">${item.categoryLabel || item.category}</span>
                        <span class="infolens-card-date">${item.date || ''}</span>
                    </div>
                    <h3 class="infolens-card-title">${item.title}</h3>
                    <p class="infolens-card-desc">${item.description || ''}</p>
                    <div class="infolens-card-footer">
                        <div class="infolens-card-source">
                            <span>دی اردو پوسٹ انفولینس</span>
                            <i class="fas fa-check-circle infolens-verified-check"></i>
                        </div>
                        <span class="infolens-card-arrow"><i class="fas fa-arrow-up-right-from-square"></i></span>
                    </div>
                </div>
            </div>
        `;
        }).join('');
    }

    // --- PINTEREST-STYLE LIGHTBOX MODAL ---
    function openModal(id, fromHistory = false) {
        const item = INFOLENS_DATA.find(x => x.id === id);
        if (!item) return;

        currentActivePin = item;

        const modalBackdrop = document.getElementById('infolens-modal');
        const modalBox = document.getElementById('infolens-modal-box');
        const modalMediaPane = document.getElementById('infolens-modal-svg');
        const modalCategory = document.getElementById('infolens-modal-category');
        const modalDate = document.getElementById('infolens-modal-date');
        const modalTitle = document.getElementById('infolens-modal-title');
        const modalDesc = document.getElementById('infolens-modal-desc');
        const modalTakeaways = document.getElementById('infolens-modal-takeaways');
        const modalArticleLink = document.getElementById('infolens-modal-article-link');
        const modalExpandable = document.getElementById('infolens-modal-expandable');
        const readmoreBtnText = document.getElementById('infolens-readmore-text');
        const readmoreBtnIcon = document.getElementById('infolens-readmore-icon');

        if (!modalBackdrop) return;

        // 1. Populate visual & header
        if (modalMediaPane) {
            loadSvgIntoModal(item, modalMediaPane);
        }
        if (modalCategory) modalCategory.textContent = item.categoryLabel || item.category;
        if (modalDate) modalDate.textContent = item.date || '';
        if (modalTitle) modalTitle.textContent = item.title;
        if (modalDesc) modalDesc.textContent = item.description || 'دی اردو پوسٹ کی تصدیق شدہ بصری صحافت اور تفتیشی انفوگرافک رپورٹ۔';

        // 2. Populate takeaways
        if (modalTakeaways) {
            if (Array.isArray(item.takeaways) && item.takeaways.length > 0) {
                modalTakeaways.innerHTML = item.takeaways.map(t => `<li>${t}</li>`).join('');
                document.getElementById('infolens-modal-takeaways-box')?.classList.remove('hidden');
            } else {
                document.getElementById('infolens-modal-takeaways-box')?.classList.add('hidden');
            }
        }

        // 3. Connect Article CTA link (Optional - only shown when valid specific article URL is provided)
        if (modalArticleLink) {
            const articleUrl = (item.relatedArticleUrl || item.related_article_url || "").trim();
            const isBareDirectory = !articleUrl || articleUrl === "#" || articleUrl === "/news" || articleUrl === "/news/" || /^\/news\/[^\/]+\/?$/.test(articleUrl);
            if (articleUrl && !isBareDirectory) {
                modalArticleLink.href = articleUrl;
                modalArticleLink.style.display = "inline-flex";
            } else {
                modalArticleLink.style.display = "none";
            }
        }

        // 4. Reset "Read more" toggle to collapsed state on new open
        if (modalExpandable) modalExpandable.classList.remove('is-expanded');
        if (readmoreBtnText) readmoreBtnText.textContent = 'اس گرافک کے بارے میں مزید پڑھیں';
        if (readmoreBtnIcon) readmoreBtnIcon.className = 'fas fa-chevron-down';
        const modalReadmoreBtn = document.getElementById('infolens-modal-readmore-btn');
        if (modalReadmoreBtn) modalReadmoreBtn.setAttribute('aria-expanded', 'false');

        // 5. Reset pinch zoom transform
        resetPinchZoom();

        // 6. Instant scroll reset to top
        if (modalBox) {
            modalBox.scrollTop = 0;
        }

        // 7. Show modal
        modalBackdrop.classList.add('is-open');
        lockBodyScroll();

        // 8. Populate Suggested Infographics below - deferred with requestAnimationFrame for 60fps modal entry
        requestAnimationFrame(() => {
            renderSuggestedGrid(item.id);
        });

        // 9. Attach pinch gestures if not already attached
        setupPinchZoom();

        // 10. Update URL hash and history state for back button navigation
        if (!fromHistory) {
            try {
                history.pushState({ infolensModalOpen: true, id: item.id }, '', `#${item.id}`);
            } catch(e) {}
        }
    }

    function closeModal(fromPopState = false) {
        const modalBackdrop = document.getElementById('infolens-modal');
        if (!modalBackdrop) return;
        modalBackdrop.classList.remove('is-open');
        unlockBodyScroll();
        currentActivePin = null;
        resetPinchZoom();

        if (!fromPopState) {
            if (window.location.hash) {
                try {
                    history.replaceState(null, null, window.location.pathname);
                } catch(e) {}
            }
        }
    }

    function shareCurrentPin(id) {
        const item = INFOLENS_DATA.find(x => x.id === id) || currentActivePin;
        if (!item) return;

        const shareUrl = `${window.location.origin}/infolens/#${item.id}`;
        if (navigator.share) {
            navigator.share({
                title: item.title,
                text: item.description,
                url: shareUrl
            }).catch(() => {});
        } else {
            navigator.clipboard.writeText(shareUrl).then(() => {
                alert('انفوگرافک کا لنک کاپی ہو گیا!');
            }).catch(() => {});
        }
    }

    // --- MAIN INITIALIZER ---
    function initInfolensPage() {
        const appContainer = document.getElementById('infolens-app');
        if (!appContainer || appContainer._infolensInitialized) return;
        appContainer._infolensInitialized = true;

        // Deduplicate dataset before initial render
        INFOLENS_DATA = deduplicateInfolensItems(INFOLENS_DATA);

        // 1. Initial Grid Render
        renderGrid();

        // 1b. Dynamic Sync with Consolidator JSON & D1 Edge Fallback
        let feedPage = 1;
        let isFetchingFeed = false;
        let feedReachedEnd = false;

        function fetchEdgeFeed(page) {
            if (isFetchingFeed || feedReachedEnd) return;
            isFetchingFeed = true;
            fetch(`/api/infolens/feed?lang=ur&page=${page}&limit=20`)
                .then(res => res.json())
                .then(data => {
                    isFetchingFeed = false;
                    if (data && Array.isArray(data.items) && data.items.length > 0) {
                        const beforeLen = INFOLENS_DATA.length;
                        INFOLENS_DATA = deduplicateInfolensItems(data.items.concat(INFOLENS_DATA));
                        if (INFOLENS_DATA.length !== beforeLen) {
                            renderGrid();
                            if (currentActivePin) {
                                renderSuggestedGrid(currentActivePin.id);
                            }
                        }
                        if (data.items.length < (data.limit || 20)) {
                            feedReachedEnd = true;
                        }
                    } else {
                        feedReachedEnd = true;
                    }
                })
                .catch(() => {
                    isFetchingFeed = false;
                });
        }

        fetch('/infolens.json')
            .then(res => {
                if (!res.ok) throw new Error('Status ' + res.status);
                return res.json();
            })
            .then(data => {
                if (Array.isArray(data) && data.length > 0) {
                    const cleanData = deduplicateInfolensItems(data);
                    const currentIds = INFOLENS_DATA.map(x => x.id).join(',');
                    const newIds = cleanData.map(x => x.id).join(',');
                    INFOLENS_DATA = cleanData;
                    if (currentIds !== newIds) {
                        renderGrid();
                    }
                    if (currentActivePin) {
                        const updatedPin = INFOLENS_DATA.find(x => x.id === currentActivePin.id);
                        if (updatedPin) {
                            currentActivePin = updatedPin;
                            const modalMediaPane = document.getElementById('infolens-modal-svg');
                            if (modalMediaPane) {
                                loadSvgIntoModal(updatedPin, modalMediaPane);
                            }
                        }
                        renderSuggestedGrid(currentActivePin.id);
                    }
                } else {
                    fetchEdgeFeed(1);
                }
            })
            .catch(() => {
                fetchEdgeFeed(1);
            });

        // Infinite Scroll Listener for D1 Archive Infographics
        window.addEventListener('scroll', () => {
            if (feedReachedEnd || isFetchingFeed) return;
            if ((window.innerHeight + window.scrollY) >= (document.body.offsetHeight - 900)) {
                feedPage++;
                fetchEdgeFeed(feedPage);
            }
        }, { passive: true });

        // 2. Setup Category Pills Interaction
        const catContainer = document.getElementById('infolens-categories');
        if (catContainer) {
            catContainer.addEventListener('click', (e) => {
                const btn = e.target.closest('.infolens-cat-btn');
                if (!btn) return;

                catContainer.querySelectorAll('.infolens-cat-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                currentCategory = btn.getAttribute('data-category') || 'all';
                renderGrid();
            });

            // Touch drag support for horizontal scroll
            let isDown = false;
            let startX, scrollLeft;
            catContainer.addEventListener('mousedown', (e) => {
                isDown = true;
                startX = e.pageX - catContainer.offsetLeft;
                scrollLeft = catContainer.scrollLeft;
            });
            catContainer.addEventListener('mouseleave', () => { isDown = false; });
            catContainer.addEventListener('mouseup', () => { isDown = false; });
            catContainer.addEventListener('mousemove', (e) => {
                if (!isDown) return;
                e.preventDefault();
                const x = e.pageX - catContainer.offsetLeft;
                const walk = (x - startX) * 1.5;
                catContainer.scrollLeft = scrollLeft - walk;
            });
        }

        // 3. Setup Live Search Input with Debounce (avoids micro-stutters during typing)
        const searchInput = document.getElementById('infolens-search');
        const clearBtn = document.getElementById('infolens-search-clear');
        let searchTimer = null;
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                searchQuery = e.target.value.trim();
                if (clearBtn) {
                    clearBtn.style.display = searchQuery.length > 0 ? 'flex' : 'none';
                }
                clearTimeout(searchTimer);
                searchTimer = setTimeout(() => {
                    renderGrid();
                }, 120);
            });
        }
        if (clearBtn && searchInput) {
            clearBtn.addEventListener('click', () => {
                searchInput.value = '';
                searchQuery = '';
                clearBtn.style.display = 'none';
                renderGrid();
                searchInput.focus();
            });
        }

        // 4. Delegate Main Grid Card Clicks (No Like, No Save, No Download)
        const grid = document.getElementById('infolens-grid');
        if (grid) {
            grid.addEventListener('click', (e) => {
                const card = e.target.closest('.infolens-card');
                if (card) {
                    const id = card.getAttribute('data-id');
                    if (id) openModal(id);
                }
            });
        }

        // 5. Setup Modal Event Handlers (Guarded Against Double Taps)
        let lastReadmoreToggleTime = 0;
        function toggleInfolensReadMore(e) {
            if (e) {
                if (typeof e.preventDefault === 'function') e.preventDefault();
                if (typeof e.stopPropagation === 'function') e.stopPropagation();
            }
            const now = Date.now();
            if (now - lastReadmoreToggleTime < 220) return;
            lastReadmoreToggleTime = now;

            const expandable = document.getElementById('infolens-modal-expandable');
            const btn = document.getElementById('infolens-modal-readmore-btn');
            const btnText = document.getElementById('infolens-readmore-text');
            const btnIcon = document.getElementById('infolens-readmore-icon');
            if (!expandable) return;

            const isExpanded = expandable.classList.toggle('is-expanded');
            if (btn) {
                btn.setAttribute('aria-expanded', isExpanded ? 'true' : 'false');
            }
            if (btnText) {
                btnText.textContent = isExpanded ? 'کم تفصیلات دکھائیں' : 'اس گرافک کے بارے میں مزید پڑھیں';
            }
            if (btnIcon) {
                btnIcon.className = isExpanded ? 'fas fa-chevron-up' : 'fas fa-chevron-down';
            }
        }
        window.toggleInfolensReadMore = toggleInfolensReadMore;

        const modal = document.getElementById('infolens-modal');
        const modalBox = document.getElementById('infolens-modal-box');
        if (modal && !modal._eventsBound) {
            modal._eventsBound = true;

            // Close on backdrop click or close button click
            modal.addEventListener('click', (e) => {
                if (e.target.id === 'infolens-modal' || e.target.closest('#infolens-modal-close')) {
                    closeModal();
                }
            });

            // "Read More" button toggle (Guarded against duplicate attachment)
            const readmoreBtn = document.getElementById('infolens-modal-readmore-btn');
            if (readmoreBtn && !readmoreBtn._readmoreBound) {
                readmoreBtn._readmoreBound = true;
                readmoreBtn.addEventListener('click', toggleInfolensReadMore);
            }

            // Share button inside modal
            const shareBtn = document.getElementById('infolens-modal-share-btn');
            if (shareBtn && !shareBtn._shareBound) {
                shareBtn._shareBound = true;
                shareBtn.addEventListener('click', () => {
                    if (currentActivePin) shareCurrentPin(currentActivePin.id);
                });
            }

            // Suggested Grid Card Clicks (Pinterest Infinite Cycle)
            if (modalBox && !modalBox._boxEventsBound) {
                modalBox._boxEventsBound = true;
                modalBox.addEventListener('click', (e) => {
                    if (e.target.closest('#infolens-modal-readmore-btn')) {
                        return;
                    }
                    const suggestedCard = e.target.closest('.infolens-suggested-card');
                    if (suggestedCard) {
                        e.stopPropagation();
                        const id = suggestedCard.getAttribute('data-id');
                        if (id) {
                            openModal(id);
                        }
                    }
                });
            }

            // Setup multi-touch pinch to zoom
            setupPinchZoom();
        }

        // 6. Keyboard navigation (ESC to close modal) & Browser/Android Back Button
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && document.getElementById('infolens-modal')?.classList.contains('is-open')) {
                closeModal();
            }
        });

        window.addEventListener('popstate', (e) => {
            const modal = document.getElementById('infolens-modal');
            if (modal && modal.classList.contains('is-open')) {
                closeModal(true);
            } else if (window.location.hash) {
                const hashId = window.location.hash.replace('#', '');
                if (hashId) openModal(hashId, true);
            }
        });

        // 7. Check for direct hash navigation (e.g. /infolens/#brics-vs-g7-gdp-2026)
        if (window.location.hash) {
            const hashId = window.location.hash.replace('#', '');
            if (hashId) {
                setTimeout(() => openModal(hashId), 200);
            }
        }
    }

    // Export to window for Turbo & global execution
    window.initInfolensPage = initInfolensPage;
    window.INFOLENS_DATA = INFOLENS_DATA;

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initInfolensPage);
    } else {
        initInfolensPage();
    }
    document.addEventListener('turbo:load', () => {
        const app = document.getElementById('infolens-app');
        if (app) {
            app._infolensInitialized = false;
            initInfolensPage();
        }
    });
})();
