(function() {
    'use strict';

    // Schimbare titlu pagină
    document.title = 'SIMU UPSC';
    console.log('%c[UPSC SIMU Plus v16.1]%c Modern UPSC Design Activat! 🚀', 'background: #004080; color: #fff; padding: 4px 8px; border-radius: 4px; font-weight: bold;', 'color: #004080; font-weight: bold;');

    const TOPIC_INPUT_SELECTOR = 'input[wire\\:model="topic"], input[wire\\:model\\.live="topic"], input[data-er-field="topic"]';

    function getRegisterCardBody() {
        if (!window.jQuery) return null;
        const $card = window.jQuery('#eregister').closest('.card-body');
        return $card.length ? $card : window.jQuery('.card-body');
    }

    // ==========================================
    // 1. STILIZAREA UNIVERSALĂ (Încărcată ultra-rapid din style.css via manifest.json)
    // ==========================================

    // Funcție pentru notificări discrete
    function showToast(message, duration = 3000) {
        let toast = document.getElementById('upsc-toast-msg');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'upsc-toast-msg';
            toast.className = 'upsc-toast';
            document.body.appendChild(toast);
        }
        toast.innerText = message;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), duration);
    }

    // ==========================================
    // 2. SETĂRI FLOTANTE & AUTO-COMPLETARE MODAL
    // ==========================================
    let s_teacher = localStorage.getItem('upsc_set_teacher') || '371';
    let s_block = localStorage.getItem('upsc_set_block') || '10';
    let s_auditory = localStorage.getItem('upsc_set_auditory') || '195';

    // Inițializare Dark Mode
    if (localStorage.getItem('upsc_dark_mode') === 'true') {
        document.body.classList.add('upsc-dark-mode');
    }


    function getTeacherOptionsHtml() {
        const nativeTeacherSelect = document.querySelector('select[x-ref="teacher"]');
        if (nativeTeacherSelect && nativeTeacherSelect.options && nativeTeacherSelect.options.length > 5) {
            localStorage.setItem('upsc_cached_teachers_html', nativeTeacherSelect.innerHTML);
            return nativeTeacherSelect.innerHTML;
        }
        const cached = localStorage.getItem('upsc_cached_teachers_html');
        if (cached && cached.length > 50) {
            return cached;
        }
        return '<option disabled selected>Alege Profesorul...</option>';
    }

    function populateTeacherSelect() {
        const teacherSelect = document.getElementById('set-teacher');
        if (!teacherSelect) return;
        if (teacherSelect.options.length <= 1) {
            teacherSelect.innerHTML = getTeacherOptionsHtml();
            if (s_teacher) teacherSelect.value = s_teacher;
        }
    }

    const fab = document.createElement('div'); 
    fab.id = 'upsc-settings-fab'; 
    fab.setAttribute('title', 'Setări UPSC SIMU Plus');
    fab.innerHTML = `
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="3"></circle>
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
        </svg>
    `;

    const panel = document.createElement('div'); panel.id = 'upsc-settings-panel';
    panel.innerHTML = `
        <div class="upsc-panel-header">
            <div class="upsc-panel-title">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="color: #004080;">
                    <circle cx="12" cy="12" r="3"></circle>
                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
                </svg>
                <span>Setări UPSC SIMU Plus</span>
            </div>
            <button id="upsc-settings-close" class="upsc-btn-icon-close" title="Închide">✕</button>
        </div>
        
        <label>Profesor</label>
        <select id="set-teacher">
            ${getTeacherOptionsHtml()}
        </select>
        
        <label>ID Bloc</label>
        <input type="text" id="set-block" value="${s_block}" placeholder="Ex: 10">
        
        <label>ID Auditoriu</label>
        <input type="text" id="set-auditory" value="${s_auditory}" placeholder="Ex: 195">
        
        <div class="upsc-switch-wrapper">
            <span class="upsc-switch-label">🌙 Mod Întunecat (Dark Mode)</span>
            <label class="upsc-switch">
                <input type="checkbox" id="set-dark-mode" ${localStorage.getItem('upsc_dark_mode') === 'true' ? 'checked' : ''}>
                <span class="upsc-slider"></span>
            </label>
        </div>

        <div class="upsc-switch-wrapper">
            <div>
                <span class="upsc-switch-label">🔗 Duplicare absențe la ore pereche</span>
                <div style="font-size: 11.5px; color: #64748b; margin-top: 2px;">Pune automat absență ('a') și la ora din aceeași dată</div>
            </div>
            <label class="upsc-switch">
                <input type="checkbox" id="set-pair-absences" ${localStorage.getItem('upsc_auto_pair_absences') !== null ? (localStorage.getItem('upsc_auto_pair_absences') === 'true' ? 'checked' : '') : 'checked'}>
                <span class="upsc-slider"></span>
            </label>
        </div>

        <div class="upsc-switch-wrapper">
            <div>
                <span class="upsc-switch-label">📅 Evidențiere ore trecute / azi</span>
                <div style="font-size: 11.5px; color: #64748b; margin-top: 2px;">Nuanță mai închisă pentru lecțiile parcurse până în prezent și ziua curentă</div>
            </div>
            <label class="upsc-switch">
                <input type="checkbox" id="set-highlight-past" ${localStorage.getItem('upsc_highlight_past_cols') !== null ? (localStorage.getItem('upsc_highlight_past_cols') === 'true' ? 'checked' : '') : 'checked'}>
                <span class="upsc-slider"></span>
            </label>
        </div>

        <div class="upsc-switch-wrapper">
            <div>
                <span class="upsc-switch-label">🚪 Restrânge automat meniul lateral</span>
                <div style="font-size: 11.5px; color: #64748b; margin-top: 2px;">Deschide catalogul cu meniul din stânga restrâns pentru a maximiza spațiul orizontal</div>
            </div>
            <label class="upsc-switch">
                <input type="checkbox" id="set-auto-collapse-sidebar" ${localStorage.getItem('upsc_auto_collapse_sidebar') !== null ? (localStorage.getItem('upsc_auto_collapse_sidebar') === 'true' ? 'checked' : '') : 'checked'}>
                <span class="upsc-slider"></span>
            </label>
        </div>

        <div class="help-tip">
            💡 <b>Nu știi ID-ul Blocului/Auditoriului?</b><br><br>
            Deschide <b>Inspectare (Ctrl+Shift+I)</b>, dă click pe iconița "săgeată" și selectează lista dorită. Copiază cifra din <code>value="..."</code>.
        </div>

        <div class="donation">
            Îți este utilă această extensie?<br>
            <a href="#" id="toggle-qr-btn" style="color: #d97706; font-weight: 700; text-decoration: none; display: inline-flex; align-items: center; gap: 5px; padding: 6px 14px; background: #fffbeb; border-radius: 9999px; margin-top: 8px; border: 1px solid #fde68a; transition: all 0.2s; font-size: 12px;">☕ Oferă o cafea autorului (MIA)</a>
            <div id="mia-qr-container">
                <img src="data:image/png;base64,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" width="192" height="192" style="border-radius: 12px; border: 1px solid #e2e8f0; padding: 6px; background: #fff; box-shadow: 0 4px 14px rgba(0,0,0,0.08); margin-top: 8px;">
                <div style="font-size: 11px; color: #64748b; margin-top: 6px; font-weight: 500;">Scanează cu orice aplicație bancară din MD</div>
            </div>
        </div>
    `;
    document.body.appendChild(fab); document.body.appendChild(panel);
    document.getElementById('set-teacher').value = s_teacher;

    fab.addEventListener('click', () => { panel.classList.toggle('active'); populateTeacherSelect(); });
    const closeSettingsBtn = document.getElementById('upsc-settings-close');
    if (closeSettingsBtn) {
        closeSettingsBtn.addEventListener('click', () => panel.classList.remove('active'));
    }
    panel.addEventListener('input', (e) => {
        if(e.target.id === 'set-teacher') { localStorage.setItem('upsc_set_teacher', e.target.value); s_teacher = e.target.value; }
        if(e.target.id === 'set-block') { localStorage.setItem('upsc_set_block', e.target.value); s_block = e.target.value; }
        if(e.target.id === 'set-auditory') { localStorage.setItem('upsc_set_auditory', e.target.value); s_auditory = e.target.value; }
        if(e.target.id === 'set-dark-mode') {
            const isDark = e.target.checked;
            localStorage.setItem('upsc_dark_mode', isDark);
            document.body.classList.toggle('upsc-dark-mode', isDark);
        }
        if(e.target.id === 'set-pair-absences') {
            const isPair = e.target.checked;
            localStorage.setItem('upsc_auto_pair_absences', isPair ? 'true' : 'false');
            const toolbarBtn = document.getElementById('toggle-pair-absences-btn');
            if (toolbarBtn) {
                toolbarBtn.innerHTML = isPair ? '🔗 Absențe Pereche: <b>ACTIV</b>' : '🔗 Absențe Pereche: <b>OPRIT</b>';
                if (isPair) toolbarBtn.classList.add('active');
                else toolbarBtn.classList.remove('active');
            }
            if (window.toastr) {
                if (isPair) toastr.success("Absențe pereche activate!", "UPSC Plus", { progressBar: true });
                else toastr.info("Absențe pereche dezactivate.", "UPSC Plus", { progressBar: true });
            }
        }
        if(e.target.id === 'set-highlight-past') {
            const isHighlight = e.target.checked;
            localStorage.setItem('upsc_highlight_past_cols', isHighlight ? 'true' : 'false');
            const toolbarBtn = document.getElementById('toggle-highlight-past-btn');
            if (toolbarBtn) {
                toolbarBtn.innerHTML = isHighlight ? '📅 Ore Trecute: <b>ACTIV</b>' : '📅 Ore Trecute: <b>OPRIT</b>';
                if (isHighlight) toolbarBtn.classList.add('active');
                else toolbarBtn.classList.remove('active');
            }
            highlightDateColumns();
            if (window.toastr) {
                if (isHighlight) toastr.success("Evidențierea orelor trecute activată!", "UPSC Plus", { progressBar: true });
                else toastr.info("Evidențierea orelor trecute dezactivată.", "UPSC Plus", { progressBar: true });
            }
        }
        if(e.target.id === 'set-auto-collapse-sidebar') {
            const isCollapse = e.target.checked;
            localStorage.setItem('upsc_auto_collapse_sidebar', isCollapse ? 'true' : 'false');
            document.body.classList.toggle('open', isCollapse);
            if (window.toastr) {
                if (isCollapse) toastr.success("Meniul lateral este restrâns automat la deschiderea catalogului!", "UPSC Plus", { progressBar: true });
                else toastr.info("Meniul lateral rămâne extins implicit.", "UPSC Plus", { progressBar: true });
            }
        }
    });

    const qrBtn = document.getElementById('toggle-qr-btn');
    const qrContainer = document.getElementById('mia-qr-container');
    if (qrBtn && qrContainer) {
        qrBtn.addEventListener('click', (e) => {
            e.preventDefault(); 
            const isShowing = qrContainer.classList.toggle('show-qr');
            if (isShowing) {
                setTimeout(() => {
                    panel.scrollTo({ top: panel.scrollHeight, behavior: 'smooth' });
                }, 300);
            }
        });
    }

    document.addEventListener('click', function(e) {
        const addBtn = e.target.closest('div[data-target="#addEventModal"]');
        if (addBtn) {
            let attempts = 0;
            const checkInterval = setInterval(() => {
                attempts++;
                const teacherSelect = document.querySelector('select[x-ref="teacher"]');
                const blockSelect = document.querySelector('select[wire\\:model="block"]');
                const auditorySelect = document.querySelector('select[x-ref="auditory"]');

                if (teacherSelect && blockSelect && auditorySelect) {
                    clearInterval(checkInterval); 
                    const setVal = (el, val) => {
                        if (el) {
                            el.value = val;
                            el.dispatchEvent(new Event('input', { bubbles: true }));
                            el.dispatchEvent(new Event('change', { bubbles: true }));
                            if (window.jQuery) window.jQuery(el).trigger('chosen:updated');
                        }
                    };
                    setVal(teacherSelect, s_teacher);
                    setVal(blockSelect, s_block);
                    setVal(auditorySelect, s_auditory);
                } else if (attempts > 15) { clearInterval(checkInterval); }
            }, 100);
        }
    });

    // ==========================================
    // AJUTĂTOARE REGISTRU & SALVARE DIRECTĂ AJAX
    // ==========================================
    function getRegisterId() {
        const match = window.location.pathname.match(/\/electronicRegister\/(\d+)/);
        if (match) return match[1];
        
        const wireEl = document.querySelector('[wire\\:snapshot*="register_id"], [wire\\:initial-data*="register_id"]');
        if (wireEl) {
            const rawWire = wireEl.getAttribute('wire:snapshot') || wireEl.getAttribute('wire:initial-data') || '';
            const m = rawWire.match(/["']register_id["']\s*:\s*(\d+)/);
            if (m) return m[1];
        }

        const flagLink = document.querySelector('a[href*="/electronicRegister/"]');
        if (flagLink) {
            const m = flagLink.href.match(/\/electronicRegister\/(\d+)/);
            if (m) return m[1];
        }

        return window.location.pathname.split('/').filter(Boolean).pop();
    }

    function getRegisterBaseUrl() {
        const langMatch = window.location.pathname.match(/^\/([a-z]{2})\//);
        const lang = langMatch ? langMatch[1] : 'ro';
        return `${window.location.origin}/${lang}/teacher/electronicRegister`;
    }

    async function saveNoteDirectAJAX(input, noteValue, registerId, csrfToken) {
        return new Promise((resolve, reject) => {
            const regId = registerId || getRegisterId();
            const token = csrfToken || (window.jQuery && window.jQuery('meta[name="csrf-token"]').attr('content')) || document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');
            const baseUrl = getRegisterBaseUrl();

            const isEval = input.classList.contains('student-evaluation');
            const url = isEval
                ? `${baseUrl}/setEvaluationNote/${regId}`
                : `${baseUrl}/setNote/${regId}`;

            const data = {
                student_id: input.getAttribute('data-student-id'),
                note: noteValue
            };

            if (isEval) {
                data.type = input.getAttribute('data-type');
            } else {
                data.date = input.getAttribute('data-date');
                data.event_id = input.getAttribute('data-event-id');
            }

            if (window.jQuery) {
                window.jQuery.ajax({
                    headers: { 'X-CSRF-TOKEN': token },
                    url: url,
                    type: 'POST',
                    data: data,
                    success: function(resp) {
                        if (resp && resp.type === 'error') {
                            reject(new Error(resp.message || 'Eroare server SIMU la salvarea notei'));
                        } else {
                            resolve(resp);
                        }
                    },
                    error: function(err) {
                        if (err.status === 419 && window.toastr) {
                            window.toastr.error("Sesiunea SIMU a expirat! Te rugăm să reîmprospătezi pagina (F5).", "Sesiune Expirată", { progressBar: true });
                        }
                        reject(err);
                    }
                });
            } else {
                fetch(url, {
                    method: 'POST',
                    credentials: 'same-origin',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
                        'X-CSRF-TOKEN': token,
                        'X-Requested-With': 'XMLHttpRequest'
                    },
                    body: new URLSearchParams(data).toString()
                })
                .then(res => res.json())
                .then(resp => {
                    if (resp && resp.type === 'error') {
                        reject(new Error(resp.message || 'Eroare server SIMU la salvarea notei'));
                    } else {
                        resolve(resp);
                    }
                })
                .catch(reject);
            }
        });
    }

    function normalizeName(str) {
        if (!str) return '';
        return str
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/[\-_\.]/g, " ")
            .replace(/\s+/g, " ")
            .trim();
    }

    function nameSimilarity(name1, name2) {
        const n1 = normalizeName(name1);
        const n2 = normalizeName(name2);
        if (n1 === n2) return 1.0;

        const words1 = n1.split(' ').filter(w => w.length > 1);
        const words2 = n2.split(' ').filter(w => w.length > 1);

        const matchCount1 = words1.filter(w1 => words2.some(w2 => w2.includes(w1) || w1.includes(w2))).length;
        const matchCount2 = words2.filter(w2 => words1.some(w1 => w1.includes(w2) || w2.includes(w1))).length;

        const tokenScore = Math.max(
            words1.length > 0 ? matchCount1 / words1.length : 0,
            words2.length > 0 ? matchCount2 / words2.length : 0
        );
        if (tokenScore >= 0.8) return tokenScore;

        const len1 = n1.length, len2 = n2.length;
        if (len1 === 0 || len2 === 0) return 0;

        const matrix = Array.from({ length: len1 + 1 }, () => new Array(len2 + 1).fill(0));
        for (let i = 0; i <= len1; i++) matrix[i][0] = i;
        for (let j = 0; j <= len2; j++) matrix[0][j] = j;

        for (let i = 1; i <= len1; i++) {
            for (let j = 1; j <= len2; j++) {
                const cost = n1[i - 1] === n2[j - 1] ? 0 : 1;
                matrix[i][j] = Math.min(
                    matrix[i - 1][j] + 1,
                    matrix[i][j - 1] + 1,
                    matrix[i - 1][j - 1] + cost
                );
            }
        }
        return 1 - (matrix[len1][len2] / Math.max(len1, len2));
    }

    function findMatchingStudent(csvName, studentList) {
        const normCsv = normalizeName(csvName);
        if (!normCsv) return null;

        // 1. Potrivire exactă normalizată
        const exact = studentList.find(s => s.normalized === normCsv);
        if (exact) return exact;

        // 2. Token match (toate cuvintele din nume)
        const csvWords = normCsv.split(' ').filter(w => w.length > 1);
        const tokenMatch = studentList.find(s => {
            const simuWords = s.normalized.split(' ').filter(w => w.length > 1);
            return (csvWords.length > 0 && csvWords.every(cw => simuWords.some(sw => sw.includes(cw) || cw.includes(sw)))) ||
                   (simuWords.length > 0 && simuWords.every(sw => csvWords.some(cw => cw.includes(sw) || sw.includes(cw))));
        });
        if (tokenMatch) return tokenMatch;

        // 3. Similaritate bazată pe distanță Levenshtein (prag 0.75)
        let bestMatch = null;
        let bestScore = 0;
        for (let s of studentList) {
            let score = nameSimilarity(normCsv, s.normalized);
            if (score > bestScore) {
                bestScore = score;
                bestMatch = s;
            }
        }
        if (bestScore >= 0.75) return bestMatch;
        return null;
    }

    // ==========================================
    // 3. MENU ACTIUNI (Extra Cols, Statistici, Export)
    // ==========================================
    const eregisterDivDom = document.getElementById('eregister');
    if (eregisterDivDom && !document.getElementById('upsc-controls-bar')) {
        
        const controlsBar = document.createElement('div');
        controlsBar.id = 'upsc-controls-bar';
        controlsBar.className = 'upsc-controls-wrapper';
        
        // Buton Extra Cols
        let hideExtraColsState = localStorage.getItem('upsc_hide_extra_cols') || 'true';
        if (hideExtraColsState === 'true') document.body.classList.add('hide-extra-cols');
        
        const tBtn = document.createElement('button'); 
        tBtn.id = 'toggle-extra-cols-btn';
        tBtn.className = 'upsc-btn';
        const updBtn = (isHidden) => { tBtn.innerHTML = isHidden ? '👁️ Afișează Totalizare' : '🙈 Ascunde Totalizare'; };
        updBtn(hideExtraColsState === 'true');
        tBtn.addEventListener('click', e => {
            e.preventDefault();
            const hidden = document.body.classList.toggle('hide-extra-cols');
            localStorage.setItem('upsc_hide_extra_cols', hidden ? 'true' : 'false'); updBtn(hidden);
        });

        // Buton Absențe Pereche (Duble)
        let pairAbsState = localStorage.getItem('upsc_auto_pair_absences') !== null 
            ? localStorage.getItem('upsc_auto_pair_absences') === 'true' 
            : true;
        
        const pairAbsBtn = document.createElement('button');
        pairAbsBtn.id = 'toggle-pair-absences-btn';
        pairAbsBtn.className = 'upsc-btn';
        const updPairBtn = (isActive) => {
            pairAbsBtn.innerHTML = isActive 
                ? '🔗 Absențe Pereche: <b>ACTIV</b>' 
                : '🔗 Absențe Pereche: <b>OPRIT</b>';
            pairAbsBtn.title = isActive 
                ? 'Absențele puse la o oră se pun automat și la ora pereche din aceeași dată. Click pentru dezactivare.' 
                : 'Click pentru a activa duplicarea automată a absenței la orele pereche din aceeași dată.';
            if (isActive) pairAbsBtn.classList.add('active');
            else pairAbsBtn.classList.remove('active');
        };
        updPairBtn(pairAbsState);
        pairAbsBtn.addEventListener('click', e => {
            e.preventDefault();
            pairAbsState = !pairAbsState;
            localStorage.setItem('upsc_auto_pair_absences', pairAbsState ? 'true' : 'false');
            updPairBtn(pairAbsState);
            const settingsSwitch = document.getElementById('set-pair-absences');
            if (settingsSwitch) settingsSwitch.checked = pairAbsState;
            if (window.toastr) {
                if (pairAbsState) toastr.success("Absențe pereche activate! La notarea absenței ('a'), se va completa automat și ora pereche.", "UPSC Plus", { progressBar: true });
                else toastr.info("Absențe pereche dezactivate.", "UPSC Plus", { progressBar: true });
            }
        });

        // Buton Evidențiere Ore Trecute
        let highlightPastState = localStorage.getItem('upsc_highlight_past_cols') !== null 
            ? localStorage.getItem('upsc_highlight_past_cols') === 'true' 
            : true;

        const highlightPastBtn = document.createElement('button');
        highlightPastBtn.id = 'toggle-highlight-past-btn';
        highlightPastBtn.className = 'upsc-btn';
        const updHighlightPastBtn = (isActive) => {
            highlightPastBtn.innerHTML = isActive 
                ? '📅 Ore Trecute: <b>ACTIV</b>' 
                : '📅 Ore Trecute: <b>OPRIT</b>';
            highlightPastBtn.title = isActive 
                ? 'Coloanele până la ziua de azi sunt evidențiate cu o nuanță mai închisă. Click pentru dezactivare.' 
                : 'Click pentru a evidenția coloanele până la ziua de azi cu o nuanță mai închisă.';
            if (isActive) highlightPastBtn.classList.add('active');
            else highlightPastBtn.classList.remove('active');
        };
        updHighlightPastBtn(highlightPastState);
        highlightPastBtn.addEventListener('click', e => {
            e.preventDefault();
            highlightPastState = !highlightPastState;
            localStorage.setItem('upsc_highlight_past_cols', highlightPastState ? 'true' : 'false');
            updHighlightPastBtn(highlightPastState);
            const settingsSwitch = document.getElementById('set-highlight-past');
            if (settingsSwitch) settingsSwitch.checked = highlightPastState;
            highlightDateColumns();
            if (window.toastr) {
                if (highlightPastState) toastr.success("Evidențierea orelor trecute activată!", "UPSC Plus", { progressBar: true });
                else toastr.info("Evidențierea orelor trecute dezactivată.", "UPSC Plus", { progressBar: true });
            }
        });

        // Buton Ascunde/Afișează Date Trecute
        let hidePastColsState = localStorage.getItem('upsc_hide_past_cols') === 'true';
        if (hidePastColsState) document.body.classList.add('upsc-hide-past-cols');

        const hidePastBtn = document.createElement('button');
        hidePastBtn.id = 'toggle-hide-past-btn';
        hidePastBtn.className = 'upsc-btn';
        const updHidePastBtn = (isHidden) => {
            hidePastBtn.innerHTML = isHidden ? '👁️ Afișează Date Trecute' : '🙈 Ascunde Date Trecute';
            hidePastBtn.title = isHidden
                ? 'Coloanele lecțiilor din zilele anterioare sunt ascunse. Click pentru a le afișa.'
                : 'Ascunde coloanele lecțiilor trecute pentru a lucra fără derulare orizontală.';
            hidePastBtn.classList.toggle('active', isHidden);
        };
        updHidePastBtn(hidePastColsState);
        hidePastBtn.addEventListener('click', e => {
            e.preventDefault();
            hidePastColsState = document.body.classList.toggle('upsc-hide-past-cols');
            localStorage.setItem('upsc_hide_past_cols', hidePastColsState ? 'true' : 'false');
            updHidePastBtn(hidePastColsState);
            highlightDateColumns();
        });

        // Funcție Auto-Scroll orizontal la coloana AZI (sau ultima lecție trecută)
        function scrollToTodayColumn(smooth = true) {
            const pane = eregisterDivDom.closest('.tab-pane.scrollable-content');
            const tbl = document.querySelector('#eregister table.table-sm, #eregister table');
            if (!pane || !tbl) return;

            const headerRow = tbl.querySelector('thead tr.register-notes-header');
            if (!headerRow) return;

            const isVisible = (el) => el && el.offsetParent !== null;
            const todayTh = headerRow.querySelector('th[data-col-time="today"]');
            const pastThs = Array.from(headerRow.querySelectorAll('th[data-col-time="past"]')).filter(isVisible);
            const futureThs = Array.from(headerRow.querySelectorAll('th[data-col-time="future"]')).filter(isVisible);

            let targetTh = null;
            if (isVisible(todayTh)) {
                targetTh = todayTh;
            } else if (pastThs.length > 0) {
                targetTh = pastThs[pastThs.length - 1];
            } else if (futureThs.length > 0) {
                targetTh = futureThs[0];
            }

            if (!targetTh) {
                pane.scrollTo({ left: 0, behavior: smooth ? 'smooth' : 'auto' });
                return;
            }

            const stickyFirstCol = headerRow.querySelector('th.p-2') || headerRow.children[0];
            const stickyWidth = stickyFirstCol ? stickyFirstCol.getBoundingClientRect().width : 220;
            // Lăsăm ~1 coloană în stânga coloanei țintă pentru context
            const targetLeft = Math.max(0, targetTh.offsetLeft - stickyWidth - 52);
            pane.scrollTo({ left: targetLeft, behavior: smooth ? 'smooth' : 'auto' });
        }

        // Compactare automată a celor 2 carduri de sus într-o singură bandă rezumat (cu toggle Detalii)
        function initCompactRegisterHeader() {
            if (document.getElementById('upsc-register-summary-bar')) return;
            const eregRow = eregisterDivDom.closest('.row');
            const candidateRows = Array.from(document.querySelectorAll('.container-fluid > .row, .content > .row'));
            const topRow = candidateRows.find(r => r !== eregRow && !r.contains(eregisterDivDom) && r.querySelector('.list-group, .panel'));

            const getListVal = (labelPart) => {
                if (!topRow) return '';
                const items = Array.from(topRow.querySelectorAll('.list-group-item'));
                const found = items.find(li => (li.textContent || '').toLowerCase().includes(labelPart.toLowerCase()));
                if (!found) return '';
                const b = found.querySelector('b');
                return (b ? b.textContent : found.textContent).trim();
            };

            const groupName = getListVal('Grup');
            const cycleName = getListVal('Ciclul');
            const yearName = getListVal('Anul');
            const semName = getListVal('Semestru');
            const courseCell = topRow ? topRow.querySelector('.panel.panel-default tbody tr th, .panel.panel-default tbody tr td') : null;
            const courseName = courseCell ? courseCell.textContent.trim() : '';

            if (topRow) {
                topRow.classList.add('upsc-top-info-row');
            }

            const isCollapsed = localStorage.getItem('upsc_compact_header') !== 'false';
            document.body.classList.toggle('upsc-compact-header', isCollapsed);

            const summaryBar = document.createElement('div');
            summaryBar.id = 'upsc-register-summary-bar';
            summaryBar.className = 'upsc-register-summary-bar';

            const metaChips = [cycleName, yearName, semName].filter(Boolean)
                .map(txt => `<span class="upsc-summary-chip">${txt}</span>`)
                .join('');

            const currentRegId = String(getRegisterId() || '');
            let pinnedRegs = [];
            try {
                const rawPinned = localStorage.getItem('upsc_pinned_registers_v1');
                const parsed = rawPinned ? JSON.parse(rawPinned) : [];
                if (Array.isArray(parsed)) pinnedRegs = parsed.filter(r => r && r.href);
            } catch (err) {}

            const esc = (s) => String(s || '')
                .replace(/&/g, '&amp;').replace(/</g, '&lt;')
                .replace(/>/g, '&gt;').replace(/"/g, '&quot;');

            const switcherItemsHtml = pinnedRegs.length > 0
                ? pinnedRegs.map(r => {
                    const isCurr = String(r.id) === currentRegId;
                    return `
                        <a href="${esc(r.href)}" class="upsc-switcher-item ${isCurr ? 'current' : ''}">
                            <div class="upsc-switcher-top">
                                <span class="upsc-switcher-group">${esc(r.group)}</span>
                                <span class="upsc-switcher-year">${esc(r.year || '')}</span>
                            </div>
                            <div class="upsc-switcher-course">${esc(r.course)}</div>
                        </a>
                    `;
                }).join('')
                : `<div class="upsc-switcher-empty">Nu ai registre fixate încă.<br>Apasă simbolul Pin din lista principală.</div>`;

            summaryBar.innerHTML = `
                <div class="upsc-summary-left">
                    ${groupName ? `<span class="upsc-summary-group">${esc(groupName)}</span>` : ''}
                    ${courseName ? `<span class="upsc-summary-course">${esc(courseName)}</span>` : ''}
                    <div class="upsc-summary-chips">${metaChips}</div>
                </div>
                <div class="upsc-summary-actions">
                    <button type="button" id="upsc-pinned-switcher-btn" class="upsc-summary-toggle upsc-switcher-btn" title="Treci rapid la alt registru fixat">
                        📌 Registre${pinnedRegs.length > 0 ? ` (${pinnedRegs.length})` : ''} ▾
                    </button>
                    ${topRow ? `<button type="button" id="upsc-toggle-header-details" class="upsc-summary-toggle">${isCollapsed ? 'Detalii curs ▾' : 'Ascunde detalii ▴'}</button>` : ''}
                </div>
            `;

            const anchorNode = topRow || eregRow;
            if (anchorNode && anchorNode.parentNode) {
                anchorNode.parentNode.insertBefore(summaryBar, anchorNode);
            }

            // Montăm meniul direct în document.body (position: fixed, z-index maxim) ca să nu poată fi acoperit niciodată de tabel/tab-pane
            let switcherMenu = document.getElementById('upsc-pinned-switcher-menu');
            if (switcherMenu) switcherMenu.remove();
            switcherMenu = document.createElement('div');
            switcherMenu.id = 'upsc-pinned-switcher-menu';
            switcherMenu.className = 'upsc-switcher-menu';
            switcherMenu.innerHTML = `
                <div class="upsc-switcher-header">Registre fixate</div>
                <div class="upsc-switcher-list">${switcherItemsHtml}</div>
                <a href="${esc(getRegisterBaseUrl())}" class="upsc-switcher-all">← Toate registrele</a>
            `;
            document.body.appendChild(switcherMenu);

            const switcherBtn = document.getElementById('upsc-pinned-switcher-btn');
            if (switcherBtn && switcherMenu) {
                const positionMenu = () => {
                    const rect = switcherBtn.getBoundingClientRect();
                    const menuWidth = Math.min(340, Math.max(290, rect.width));
                    const leftPos = Math.max(10, Math.min(window.innerWidth - menuWidth - 10, rect.right - menuWidth));
                    switcherMenu.style.top = `${Math.round(rect.bottom + 6)}px`;
                    switcherMenu.style.left = `${Math.round(leftPos)}px`;
                    switcherMenu.style.width = `${menuWidth}px`;
                };

                switcherBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    const willOpen = !switcherMenu.classList.contains('open');
                    if (willOpen) {
                        positionMenu();
                        switcherMenu.classList.add('open');
                    } else {
                        switcherMenu.classList.remove('open');
                    }
                });
                window.addEventListener('scroll', () => {
                    if (switcherMenu.classList.contains('open')) positionMenu();
                }, { passive: true });
                window.addEventListener('resize', () => {
                    if (switcherMenu.classList.contains('open')) positionMenu();
                });
                document.addEventListener('click', (e) => {
                    if (!e.target.closest('#upsc-pinned-switcher-btn') && !e.target.closest('#upsc-pinned-switcher-menu')) {
                        switcherMenu.classList.remove('open');
                    }
                });
            }

            const toggleBtn = document.getElementById('upsc-toggle-header-details');
            if (toggleBtn) {
                toggleBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    const collapsed = document.body.classList.toggle('upsc-compact-header');
                    localStorage.setItem('upsc_compact_header', collapsed ? 'true' : 'false');
                    toggleBtn.textContent = collapsed ? 'Detalii curs ▾' : 'Ascunde detalii ▴';
                });
            }
        }
        initCompactRegisterHeader();

        // Buton Salt la Azi
        const jumpTodayBtn = document.createElement('button');
        jumpTodayBtn.id = 'btn-jump-today';
        jumpTodayBtn.className = 'upsc-btn';
        jumpTodayBtn.innerHTML = '📍 Azi';
        jumpTodayBtn.title = 'Derulează rapid la coloana zilei de azi (sau ultima lecție trecută).';
        jumpTodayBtn.addEventListener('click', (e) => {
            e.preventDefault();
            // Dacă vizualizarea nativă pe săptămâni este activă, sărim întâi la săptămâna curentă
            const weekViewActive = document.querySelector('#er-week-toolbar button[data-er-view="week"].is-active');
            const currentWeekBtn = document.querySelector('#er-week-toolbar button[data-er-current]');
            if (weekViewActive && currentWeekBtn && !currentWeekBtn.disabled) {
                currentWeekBtn.click();
            }
            setTimeout(() => {
                highlightDateColumns();
                scrollToTodayColumn(true);
            }, 40);
        });

        // Buton Mod Compact (densitate rânduri/coloane)
        let compactTableState = localStorage.getItem('upsc_compact_table') !== 'false';
        if (compactTableState) document.body.classList.add('upsc-compact-table');

        const compactBtn = document.createElement('button');
        compactBtn.id = 'toggle-compact-table-btn';
        compactBtn.className = 'upsc-btn';
        const updCompactBtn = (isCompact) => {
            compactBtn.innerHTML = '📐 Compact';
            compactBtn.title = isCompact
                ? 'Mod Compact activ (mai mulți studenți și date vizibile simultan). Click pentru dimensiune standard.'
                : 'Click pentru a activa Modul Compact (rânduri și coloane mai dense).';
            compactBtn.classList.toggle('active', isCompact);
        };
        updCompactBtn(compactTableState);
        compactBtn.addEventListener('click', (e) => {
            e.preventDefault();
            compactTableState = document.body.classList.toggle('upsc-compact-table');
            localStorage.setItem('upsc_compact_table', compactTableState ? 'true' : 'false');
            updCompactBtn(compactTableState);
        });

        // Buton Statistici
        const statsBtn = document.createElement('button');
        statsBtn.id = 'btn-show-stats';
        statsBtn.className = 'upsc-btn btn-stats';
        statsBtn.innerHTML = '📊 Statistici Grupă';
        
        // Buton Export Excel
        const exportBtn = document.createElement('button');
        exportBtn.id = 'btn-export-csv';
        exportBtn.className = 'upsc-btn btn-export';
        exportBtn.innerHTML = '📥 Descarcă Excel (CSV)';

        // Buton Import Date (Nou)
        const openImportBtn = document.createElement('button');
        openImportBtn.id = 'btn-open-import';
        openImportBtn.className = 'upsc-btn btn-open-import';
        openImportBtn.innerHTML = '📤 Importă din CSV';

        const brandBadge = document.createElement('div');
        brandBadge.className = 'upsc-brand-badge';
        brandBadge.innerHTML = '⚡ UPSC Plus <b>v16.1</b>';

        controlsBar.appendChild(brandBadge);
        controlsBar.appendChild(jumpTodayBtn);
        controlsBar.appendChild(hidePastBtn);
        controlsBar.appendChild(tBtn);
        controlsBar.appendChild(compactBtn);
        controlsBar.appendChild(pairAbsBtn);
        controlsBar.appendChild(highlightPastBtn);
        controlsBar.appendChild(statsBtn);
        controlsBar.appendChild(exportBtn);
        controlsBar.appendChild(openImportBtn);
        
        const scrollPane = eregisterDivDom.closest('.tab-pane.scrollable-content');
        if (scrollPane && scrollPane.parentNode) {
            scrollPane.parentNode.insertBefore(controlsBar, scrollPane);
        } else {
            eregisterDivDom.parentNode.insertBefore(controlsBar, eregisterDivDom);
        }

        // Auto-scroll la coloana AZI / ultima oră trecută la încărcarea catalogului
        setTimeout(() => {
            highlightDateColumns();
            scrollToTodayColumn(false);
        }, 180);

        // Injectăm modalul pentru import în body
        const importOverlay = document.createElement('div');
        importOverlay.id = 'upsc-import-overlay';
        importOverlay.innerHTML = `
            <div id="upsc-import-modal">
                <div class="upsc-modal-header">
                    <h3>📤 Import Date din Registru Fizic</h3>
                    <button class="upsc-modal-close" id="btn-close-import-x" title="Închide">✕</button>
                </div>
                <p style="font-size: 13.5px; color: #64748b; margin-bottom: 16px; line-height: 1.5;">
                    Urmează pașii de mai jos pentru a completa automat registrul digital folosind inteligența artificială (GPT).
                </p>
                
                <div style="font-weight: 700; font-size: 13.5px; margin-bottom: 8px; color: #004080;">Pasul 1: Copiază textul de mai jos și trimite-l către GPT împreună cu poza registrului:</div>
                <div class="prompt-box">
                    <button class="btn-copy-prompt" id="btn-copy-import-prompt">Copiază prompt</button>
                    <p class="prompt-text" id="import-prompt-text">Te rog să extragi datele din această fotografie a registrului universitar fizic. 
Generază un fișier de tip text în format CSV folosind ";" (punct și virgulă) ca separator. 
Coloanele trebuie să fie: "Nume Student" și apoi datele calendaristice identificate (ex: 15.09, 22.10). 
IMPORTANT: Dacă pentru o dată există două note, creează două coloane separate cu același nume de dată (ex: 15.09; 15.09; 22.10).
Notează absențele cu litera "a", "b" (pentru bolnav) sau "m" (pentru motivat). 
Asigură-te că numele studenților sunt extrase complet și corect.</p>
                </div>

                <div style="font-weight: 700; font-size: 13.5px; margin-bottom: 8px; color: #10b981;">Pasul 2: Încarcă fișierul CSV generat de GPT:</div>
                <div class="import-upload-zone" id="csv-drop-zone">
                    <div class="import-zone-icon">📄</div>
                    <span id="csv-file-name">Trage fișierul aici sau dă click pentru selectare</span>
                    <input type="file" id="csv-file-input" accept=".csv" style="display: none;">
                </div>

                <div id="import-progress-area" style="display: none; margin-top: 20px; padding: 16px; background: #f8fafc; border-radius: 12px; border: 1px solid #e2e8f0;">
                    <div style="font-weight: 700; font-size: 13px; margin-bottom: 6px; color: #334155;" id="import-status-text">Se procesează...</div>
                    <div style="height: 8px; background: #e2e8f0; border-radius: 9999px; overflow: hidden;">
                        <div id="import-progress-bar" style="height: 100%; background: linear-gradient(90deg, #10b981, #059669); width: 0%; transition: width 0.3s;"></div>
                    </div>
                </div>

                <button id="btn-close-import">Anulează</button>
            </div>
        `;
        document.body.appendChild(importOverlay);

        // LOGICA MODAL IMPORT
        openImportBtn.addEventListener('click', (e) => {
            e.preventDefault();
            importOverlay.classList.add('active');
        });

        const closeImport = () => importOverlay.classList.remove('active');
        document.getElementById('btn-close-import').addEventListener('click', closeImport);
        const closeImportX = document.getElementById('btn-close-import-x');
        if (closeImportX) closeImportX.addEventListener('click', closeImport);
        importOverlay.addEventListener('click', (e) => { if (e.target === importOverlay) closeImport(); });

        document.getElementById('btn-copy-import-prompt').addEventListener('click', () => {
            const text = document.getElementById('import-prompt-text').innerText;
            navigator.clipboard.writeText(text).then(() => {
                const btn = document.getElementById('btn-copy-import-prompt');
                btn.innerText = '✅ Copiat!';
                setTimeout(() => btn.innerText = 'Copiază prompt', 2000);
            });
        });

        const dropZone = document.getElementById('csv-drop-zone');
        const fileInput = document.getElementById('csv-file-input');
        
        dropZone.addEventListener('click', () => fileInput.click());
        fileInput.addEventListener('change', (e) => {
            if (e.target.files.length > 0) {
                const file = e.target.files[0];
                document.getElementById('csv-file-name').innerText = file.name;
                handleCSVImport(file);
            }
        });


        // ==========================================
        // TURBO CSV IMPORT (DIRECT AJAX CU PROGRES LIN)
        // ==========================================
        async function handleCSVImport(file) {
            const reader = new FileReader();
            reader.onload = async (e) => {
                const text = e.target.result;
                const lines = text.split(/\r?\n/).filter(line => line.trim() !== '');
                if (lines.length < 2) return alert("Fișierul CSV este gol sau invalid!");

                const allData = lines.map(line => line.split(';').map(v => v.replace(/"/g, '').trim()));
                const csvHeader = allData[0];
                const csvRows = allData.slice(1);

                const progressArea = document.getElementById('import-progress-area');
                const progressBar = document.getElementById('import-progress-bar');
                const statusText = document.getElementById('import-status-text');

                progressArea.style.display = 'block';
                progressBar.style.width = '0%';

                const allTheadRows = Array.from(document.querySelectorAll('#eregister thead tr'));
                let dateHeaderRow = null;
                const simuDateSlots = [];

                const monthMap = {
                    'ian': '01', 'feb': '02', 'mar': '03', 'apr': '04', 'mai': '05', 'iun': '06',
                    'iul': '07', 'aug': '08', 'sep': '09', 'oct': '10', 'nov': '11', 'dec': '12',
                    'jan': '01', 'may': '05', 'jun': '06', 'jul': '07'
                };

                allTheadRows.forEach(tr => {
                    const ths = Array.from(tr.querySelectorAll('th'));
                    let matches = 0;
                    ths.forEach(th => {
                        if (th.classList.contains('er-empty-week')) return;
                        const txt = (th.textContent || '').replace(/\s+/g, ' ').trim();
                        if (txt.match(/\d{1,2}\s+[a-z]{3}/i) || txt.match(/\d{1,2}[\.\/]\d{1,2}/)) matches++;
                    });
                    if (!dateHeaderRow || matches > dateHeaderRow.matches) { dateHeaderRow = { tr, matches, ths }; }
                });

                if (!dateHeaderRow || dateHeaderRow.matches === 0) {
                    alert("Nu am putut identifica nicio coloană cu date în antetul tabelului!");
                    progressArea.style.display = 'none'; return;
                }

                let currentVisualIdx = 0;
                dateHeaderRow.ths.forEach((th) => {
                    const colspan = parseInt(th.getAttribute('colspan') || '1');
                    if (!th.classList.contains('er-empty-week')) {
                        let txt = (th.textContent || '').replace(/\s+/g, ' ').toLowerCase().trim();
                        let m = txt.match(/(\d{1,2})\s+([a-z]{3})/) || txt.match(/(\d{1,2})[\.\/](\d{1,2})/);
                        if (m) {
                            let d = m[1].padStart(2, '0');
                            let monthPart = m[2];
                            let mon = isNaN(monthPart) ? monthMap[monthPart.substring(0,3)] : monthPart.padStart(2, '0');
                            if (mon) {
                                for (let c = 0; c < colspan; c++) { simuDateSlots.push({ date: `${d}.${mon}`, index: currentVisualIdx + c }); }
                            }
                        }
                    }
                    currentVisualIdx += colspan;
                });

                console.log("[Turbo Import] Harta sloturilor SIMU (Visual Index):", simuDateSlots);

                // Construim lista de studenți din tabelul SIMU
                const simuRows = Array.from(document.querySelectorAll('#eregister tbody tr:not(.register-notes-header)'));
                const simuStudents = simuRows.map(tr => {
                    const nameSpan = tr.querySelector('th.text-left span.text-dark');
                    const rawName = nameSpan ? nameSpan.innerText.trim() : '';
                    return {
                        tr,
                        name: rawName,
                        normalized: normalizeName(rawName)
                    };
                }).filter(s => s.name.length > 0);

                const tasksToSave = [];
                const unmatchedStudents = [];

                for (let i = 0; i < csvRows.length; i++) {
                    const row = csvRows[i];
                    const studentNameCSV = row[0] ? row[0].trim() : '';
                    if (!studentNameCSV) continue;

                    const matchedStudent = findMatchingStudent(studentNameCSV, simuStudents);
                    if (!matchedStudent) {
                        if (!unmatchedStudents.includes(studentNameCSV)) unmatchedStudents.push(studentNameCSV);
                        continue;
                    }

                    let usedSlots = [];
                    for (let j = 1; j < csvHeader.length; j++) {
                        const dateCSV = csvHeader[j] ? csvHeader[j].trim() : '';
                        const valCSV = row[j] ? row[j].trim() : '';
                        if (!valCSV) continue;

                        const slot = simuDateSlots.find(s => s.date === dateCSV && !usedSlots.includes(s.index));
                        if (slot) {
                            usedSlots.push(slot.index);
                            const cell = matchedStudent.tr.children[slot.index];
                            const input = cell ? cell.querySelector('input') : null;
                            if (input && !input.disabled) {
                                if (input.value.trim().toLowerCase() === valCSV.toLowerCase()) continue;
                                tasksToSave.push({
                                    studentName: matchedStudent.name,
                                    dateCSV,
                                    valCSV,
                                    input
                                });
                            }
                        }
                    }
                }

                if (tasksToSave.length === 0) {
                    progressArea.style.display = 'none';
                    if (unmatchedStudents.length > 0) {
                        alert("Nu s-au găsit note noi de actualizat! Studenți din CSV negăsiți:\n- " + unmatchedStudents.join('\n- '));
                    } else {
                        alert("Toate notele din CSV sunt deja la zi în catalog!");
                    }
                    return;
                }

                statusText.innerText = `Pornire Turbo Import: ${tasksToSave.length} note de salvat...`;

                const registerId = window.location.pathname.split('/').filter(Boolean).pop();
                const csrfToken = $('meta[name="csrf-token"]').attr('content') || document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');

                let completedTasks = 0;
                const totalTasks = tasksToSave.length;

                for (let task of tasksToSave) {
                    statusText.innerText = `[${completedTasks + 1}/${totalTasks}] Se salvează: ${task.studentName} (${task.dateCSV} -> ${task.valCSV})...`;
                    task.input.value = task.valCSV;
                    applyHeatmap();

                    try {
                        await saveNoteDirectAJAX(task.input, task.valCSV, registerId, csrfToken);
                        completedTasks++;
                    } catch (err) {
                        console.warn(`[Turbo Import] Eroare la ${task.studentName}:`, err);
                    }

                    progressBar.style.width = `${Math.round((completedTasks / totalTasks) * 100)}%`;
                    await new Promise(r => setTimeout(r, 120));
                }

                statusText.innerText = `✅ Salvare finalizată! Sincronizare catalog...`;

                const baseUrl = getRegisterBaseUrl();
                $('#eregister').load(`${baseUrl}/${registerId} #eregister > table`, function () {
                    runAllDecorations();
                    const $cardBody = getRegisterCardBody();
                    if ($cardBody && $cardBody.unblock) $cardBody.unblock();
                    if (window.toastr) {
                        toastr.success(`Turbo Import finalizat: ${completedTasks} note actualizate cu succes!`, "UPSC Plus", { progressBar: true });
                    }
                    if (unmatchedStudents.length > 0) {
                        setTimeout(() => {
                            alert(`Atenție: Următorii studenți din CSV nu au fost găsiți în catalog:\n- ${unmatchedStudents.join('\n- ')}`);
                        }, 500);
                    }
                    setTimeout(() => {
                        importOverlay.classList.remove('active');
                        progressArea.style.display = 'none';
                    }, 1200);
                });
            };
            reader.readAsText(file);
        }


        // Injectăm modalul pentru statistici în body
        const statsOverlay = document.createElement('div');
        statsOverlay.id = 'upsc-stats-overlay';
        statsOverlay.innerHTML = `
            <div id="upsc-stats-modal">
                <div class="upsc-modal-header">
                    <h3>📊 Statistici Evaluare Curentă</h3>
                    <button class="upsc-modal-close" id="btn-close-stats-x" title="Închide">✕</button>
                </div>
                <div class="stats-top-grid">
                    <div class="stat-card primary">
                        <div class="stat-val" id="stat-total-grades">0</div>
                        <div class="stat-desc">Note Totale</div>
                    </div>
                    <div class="stat-card danger">
                        <div class="stat-val" id="stat-absences">0</div>
                        <div class="stat-desc">Absențe (a, b, m) din total</div>
                    </div>
                    <div class="stat-card success">
                        <div class="stat-val" id="stat-avg">0.00</div>
                        <div class="stat-desc">Media Grupei</div>
                    </div>
                </div>
                
                <div class="stats-top-grid" id="periodic-eval-grid" style="display: none; margin-top: -10px;">
                    <div class="stat-card info" id="card-eval1" style="display: none;">
                        <div class="stat-val" id="stat-eval1">0.00</div>
                        <div class="stat-desc">Media Eval. Periodică 1</div>
                        <div class="stat-missing" id="stat-eval1-missing" style="display: none;"></div>
                    </div>
                    <div class="stat-card info" id="card-eval2" style="display: none;">
                        <div class="stat-val" id="stat-eval2">0.00</div>
                        <div class="stat-desc">Media Eval. Periodică 2</div>
                        <div class="stat-missing" id="stat-eval2-missing" style="display: none;"></div>
                    </div>
                </div>

                <div class="chart-wrap">
                    <div class="chart-title">Distribuția Notelor Curente</div>
                    <div id="chart-bars-container"></div>
                </div>
                <button id="btn-close-stats">Închide Statistici</button>
            </div>
        `;
        document.body.appendChild(statsOverlay);

        // LOGICA STATISTICI
        statsBtn.addEventListener('click', (e) => {
            e.preventDefault();
            let grades = [];
            let absences = 0;
            let totalProcessedCells = 0;
            let dist = {10:0, 9:0, 8:0, 7:0, 6:0, 5:0, 4:0, 3:0, 2:0, 1:0};
            
            let eval1Grades = [];
            let eval1Missing = 0;
            let eval2Grades = [];
            let eval2Missing = 0;

            document.querySelectorAll('input.student-note, input.student-evaluation').forEach(inp => {
                let td = inp.closest('td');
                if (!td) return;
                
                let tr = td.closest('tr');
                if (!tr || tr.classList.contains('register-notes-header')) return;

                let tdIndex = Array.from(tr.children).indexOf(td);
                let totalCols = tr.children.length;
                let val = inp.value.trim().toLowerCase();
                let n = parseFloat(val);

                // Extragem Evaluarea Periodică 1 (a 5-a de la sfârșit)
                if (tdIndex === totalCols - 5) {
                    if (val === '' || val === 'a' || val === 'b' || val === 'm') eval1Missing++; 
                    else if (!isNaN(n) && n >= 1 && n <= 10) eval1Grades.push(n);
                    return; 
                }
                
                // Extragem Evaluarea Periodică 2 (a 4-a de la sfârșit)
                if (tdIndex === totalCols - 4) {
                    if (val === '' || val === 'a' || val === 'b' || val === 'm') eval2Missing++;
                    else if (!isNaN(n) && n >= 1 && n <= 10) eval2Grades.push(n);
                    return; 
                }

                // Filtrăm restul ultimelor coloane să nu intre în notele curente
                if (tdIndex >= totalCols - 7) return; 

                totalProcessedCells++; 
                if(val === 'a' || val === 'b' || val === 'm') {
                    absences++;
                } else {
                    if(!isNaN(n) && n >= 1 && n <= 10) {
                        grades.push(n);
                        let rounded = Math.round(n);
                        dist[rounded] = (dist[rounded] || 0) + 1;
                    }
                }
            });

            document.getElementById('stat-total-grades').innerText = grades.length;
            document.getElementById('stat-absences').innerText = `${absences} din ${totalProcessedCells}`;
            let avg = grades.length > 0 ? (grades.reduce((a,b)=>a+b,0) / grades.length).toFixed(2).replace('.', ',') : '0,00';
            document.getElementById('stat-avg').innerText = avg;

            let card1 = document.getElementById('card-eval1');
            if (eval1Grades.length > 0) {
                document.getElementById('stat-eval1').innerText = (eval1Grades.reduce((a,b)=>a+b,0) / eval1Grades.length).toFixed(2).replace('.', ',');
                let missingBadge1 = document.getElementById('stat-eval1-missing');
                if (eval1Missing > 0) {
                    let totalEval1 = eval1Grades.length + eval1Missing;
					missingBadge1.innerText = `⚠️ ${eval1Missing} din ${totalEval1} fără notă`;
                    missingBadge1.style.display = 'inline-block';
                } else {
                    missingBadge1.style.display = 'none';
                }
                card1.style.display = 'block';
            } else {
                card1.style.display = 'none';
            }

            let card2 = document.getElementById('card-eval2');
            if (eval2Grades.length > 0) {
                document.getElementById('stat-eval2').innerText = (eval2Grades.reduce((a,b)=>a+b,0) / eval2Grades.length).toFixed(2).replace('.', ',');
                let missingBadge2 = document.getElementById('stat-eval2-missing');
                if (eval2Missing > 0) {
                    let totalEval2 = eval2Grades.length + eval2Missing;
                    missingBadge2.innerText = `⚠️ ${eval2Missing} din ${totalEval2} fără notă`;
                    missingBadge2.style.display = 'inline-block';
                } else {
                    missingBadge2.style.display = 'none';
                }
                card2.style.display = 'block';
            } else {
                card2.style.display = 'none';
            }
            let evalGrid = document.getElementById('periodic-eval-grid');
            if (eval1Grades.length > 0 || eval2Grades.length > 0) {
                evalGrid.style.display = 'grid';
                let activeCards = (eval1Grades.length > 0 ? 1 : 0) + (eval2Grades.length > 0 ? 1 : 0);
                evalGrid.style.gridTemplateColumns = activeCards === 1 ? '1fr' : '1fr 1fr';
            } else {
                evalGrid.style.display = 'none';
            }

            const chartContainer = document.getElementById('chart-bars-container');
            chartContainer.innerHTML = '';
            
            let maxFreq = Math.max(...Object.values(dist));
            if(maxFreq === 0) maxFreq = 1;

            for(let i = 10; i >= 1; i--) {
                let count = dist[i];
                let widthPct = (count / maxFreq) * 100;
                
                let barColor = '#f43f5e'; 
                if(i >= 9) barColor = '#10b981'; 
                else if(i >= 7) barColor = '#3b82f6'; 
                else if(i >= 5) barColor = '#f59e0b'; 

                chartContainer.innerHTML += `
                    <div class="bar-row">
                        <div class="bar-label">${i}</div>
                        <div class="bar-track">
                            <div class="bar-fill" style="width: 0%; background-color: ${barColor};" data-width="${widthPct}%"></div>
                        </div>
                        <div class="bar-count">${count}</div>
                    </div>
                `;
            }

            statsOverlay.classList.add('active');
            
            setTimeout(() => {
                document.querySelectorAll('.bar-fill').forEach(bar => {
                    bar.style.width = bar.getAttribute('data-width');
                });
            }, 50);
        });

        const closeStats = () => {
            statsOverlay.classList.remove('active');
            setTimeout(() => {
                document.querySelectorAll('.bar-fill').forEach(bar => bar.style.width = '0%');
            }, 300);
        };
        document.getElementById('btn-close-stats').addEventListener('click', closeStats);
        const closeStatsX = document.getElementById('btn-close-stats-x');
        if (closeStatsX) closeStatsX.addEventListener('click', closeStats);
        statsOverlay.addEventListener('click', (e) => { if (e.target === statsOverlay) closeStats(); });

        // LOGICA EXPORT CSV
        exportBtn.addEventListener('click', (e) => {
            e.preventDefault();
            if (!confirm("Descarc registrul complet în format Excel (CSV)?")) return;

            let csvArray = [];
            let rows = document.querySelectorAll('#eregister tbody tr:not(.register-notes-header)');
            
            if(rows.length === 0) {
                alert("Nu am găsit date pentru export!");
                return;
            }

            let groupName = "UPSC";
            const groupLi = Array.from(document.querySelectorAll('li.list-group-item'))
                                 .find(li => li.innerText.includes('Grup:'));
            if (groupLi) {
                groupName = groupLi.querySelector('b')?.innerText.trim() || "UPSC";
            }

            let headerRow = ["Nume Student"];
            let allHeaderThs = document.querySelectorAll('#eregister thead tr.register-notes-header th:not(.er-empty-week)');
            
            let monthMap = { 
                'Jan':'01', 'Ian':'01', 'Feb':'02', 'Mar':'03', 'Apr':'04', 
                'May':'05', 'Mai':'05', 'Jun':'06', 'Iun':'06', 'Jul':'07', 
                'Iul':'07', 'Aug':'08', 'Sep':'09', 'Oct':'10', 'Nov':'11', 'Dec':'12' 
            };

            allHeaderThs.forEach((th, index) => {
                if (index === 0) return; 

                let cleanText = (th.textContent || '').split('Sigur stergeti')[0]; 
                cleanText = cleanText.replace(/⚡\s*a|Sigur\?\s*⚡?|⏳\s*\.\.\./g, ' ');
                cleanText = cleanText.replace(/\s+/g, ' ').trim(); 
                cleanText = cleanText.replace(/Semestrul \d/gi, '').replace(groupName, '').trim();
                cleanText = cleanText.replace(/\bAZI\b/gi, '').trim();
                cleanText = cleanText.replace(/^[-–—\s]+|[-–—\s]+$/g, '');

                let parts = cleanText.split(' ');
                if (parts.length >= 2 && !isNaN(parts[0]) && monthMap[parts[1]]) {
                    let day = parts[0].padStart(2, '0');
                    let month = monthMap[parts[1]];
                    let year = new Date().getFullYear(); 
                    cleanText = `${day}.${month}.${year}`; 
                }
                
                if (cleanText === "") cleanText = `Coloana ${index}`;
                headerRow.push(`"${cleanText}"`);
            });
            
            csvArray.push(headerRow.join(";"));

            rows.forEach(tr => {
                let rowData = [];
                let nameSpan = tr.querySelector('th.text-left span.text-dark');
                let name = nameSpan ? nameSpan.textContent.trim() : "Necunoscut";
                rowData.push(`"${name}"`);

                tr.querySelectorAll('td:not(.er-empty-week) input').forEach(inp => {
                    rowData.push(`"${inp.value.trim()}"`);
                });
                
                csvArray.push(rowData.join(";"));
            });

            let csvString = csvArray.join("\n");
            let blob = new Blob(["\uFEFF" + csvString], { type: 'text/csv;charset=utf-8;' }); 
            let url = URL.createObjectURL(blob);
            
            let a = document.createElement("a");
            a.setAttribute("href", url);
            let dateStr = new Date().toLocaleDateString('ro-RO').replace(/\./g, '-');
            a.setAttribute("download", `Registru_${groupName}_${dateStr}.csv`);
            
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
        });
    }

    // Sectiunea Tematici
    const eregisterRow = document.getElementById('eregister')?.closest('.row');
    if (eregisterRow && !document.getElementById('upsc-topics-toolbar-wrapper')) {
        const topicsActionContainer = document.createElement('div');
        topicsActionContainer.id = 'upsc-topics-toolbar-wrapper';
        
        const toggleBtn = document.createElement('button');
        toggleBtn.id = 'toggle-topics-btn';
        toggleBtn.className = 'upsc-btn';
        toggleBtn.innerHTML = '📋 Gestionare teme curriculum';

        const getTopicEffectiveValue = (inp) => {
            if (!inp) return '';
            const val = (inp.value || '').trim();
            if (val !== '' || inp.dataset.upscTouched === '1') return val;
            return (inp.getAttribute('data-saved') || '').trim();
        };

        const updateTopicsCounter = () => {
            const allInputs = Array.from(document.querySelectorAll(TOPIC_INPUT_SELECTOR));
            const total = allInputs.length;
            if (total === 0) {
                toggleBtn.innerHTML = '📋 Gestionare teme curriculum';
                return;
            }
            const filled = allInputs.filter(inp => getTopicEffectiveValue(inp) !== '').length;
            const isComplete = filled === total;
            toggleBtn.innerHTML = `📋 Gestionare teme curriculum <span class="upsc-topics-counter ${isComplete ? 'done' : ''}">${filled}/${total}</span>`;
        };
        
        const buttonsToolbar = document.createElement('div');
        buttonsToolbar.id = 'upsc-topics-toolbar';
        buttonsToolbar.innerHTML = `
            <div style="display: flex; gap: 12px; width: 100%; margin-bottom: 12px; align-items: stretch;">
                <textarea id="upsc-bulk-topics-1" placeholder="Listă Tematici A (ex: Curs)" style="flex: 1; min-height: 100px; padding: 12px; border-radius: 10px; border: 1.5px solid #cbd5e1; font-size: 13.5px; font-family: inherit; resize: vertical; box-sizing: border-box;"></textarea>
                <textarea id="upsc-bulk-topics-2" placeholder="Listă Tematici B (ex: Seminar)" style="flex: 1; min-height: 100px; padding: 12px; border-radius: 10px; border: 1.5px solid #cbd5e1; font-size: 13.5px; font-family: inherit; resize: vertical; box-sizing: border-box;"></textarea>
            </div>
            <div style="display: flex; gap: 10px; width: 100%; flex-wrap: wrap; align-items: center;">
                <button class="upsc-btn upsc-btn-apply" id="btn-bulk-apply-topics">🚀 Aplică Temele (Alternat A-B)</button>
                <button class="upsc-btn upsc-btn-copy" id="btn-copy-topics">📄 Copiază în Memorie</button>
                <button class="upsc-btn upsc-btn-paste" id="btn-paste-topics">📋 Lipește din Memorie</button>
                <div style="font-size: 12px; color: #64748b; margin-top: 6px; width: 100%;">
                    💡 <b>Tip:</b> Temele se completează <b>doar în câmpurile libere</b> (temele deja introduse nu sunt suprascrise). Lista A merge la Curs/Teorie, iar Lista B la Seminar.
                </div>
            </div>
        `;

        topicsActionContainer.appendChild(toggleBtn);
        topicsActionContainer.appendChild(buttonsToolbar);
        eregisterRow.parentNode.insertBefore(topicsActionContainer, eregisterRow.nextSibling);

        let showTopicsToolbar = localStorage.getItem('upsc_show_topics_toolbar') === 'true';
        const updateToolbarUI = (show) => {
            buttonsToolbar.style.display = show ? 'flex' : 'none';
            toggleBtn.classList.toggle('active', show);
        };
        updateToolbarUI(showTopicsToolbar);
        updateTopicsCounter();
        setTimeout(updateTopicsCounter, 600);
        setTimeout(updateTopicsCounter, 1500);
        document.addEventListener('livewire:initialized', updateTopicsCounter);
        document.addEventListener('livewire:init', updateTopicsCounter);

        document.addEventListener('input', (e) => {
            if (e.target && e.target.matches && e.target.matches(TOPIC_INPUT_SELECTOR)) {
                e.target.dataset.upscTouched = '1';
                updateTopicsCounter();
            }
        });
        document.addEventListener('change', (e) => {
            if (e.target && e.target.matches && e.target.matches(TOPIC_INPUT_SELECTOR)) {
                e.target.dataset.upscTouched = '1';
                updateTopicsCounter();
            }
        });

        toggleBtn.addEventListener('click', (e) => {
            e.preventDefault();
            showTopicsToolbar = !showTopicsToolbar;
            localStorage.setItem('upsc_show_topics_toolbar', showTopicsToolbar);
            updateToolbarUI(showTopicsToolbar);
            updateTopicsCounter();
        });

        async function waitForLivewire() {
            return new Promise(resolve => {
                let checks = 0;
                let interval = setInterval(() => {
                    checks++;
                    if (!document.querySelector('.blockUI') || checks > 50) { clearInterval(interval); resolve(); }
                }, 100);
            });
        }

        document.getElementById('btn-bulk-apply-topics').addEventListener('click', async () => {
            const listA = document.getElementById('upsc-bulk-topics-1').value.split('\n').map(l => l.trim()).filter(l => l !== '');
            const listB = document.getElementById('upsc-bulk-topics-2').value.split('\n').map(l => l.trim()).filter(l => l !== '');
            
            if (listA.length === 0 && listB.length === 0) return showToast("⚠️ Introdu cel puțin o listă de teme!");

            // 1. Mapăm input-urile la secțiuni (Teorie vs Seminar)
            const inputMappings = [];
            const allTopicInputs = Array.from(document.querySelectorAll(TOPIC_INPUT_SELECTOR));
            allTopicInputs.forEach(inp => {
                const card = inp.closest('.er-topic-card');
                const tbl = inp.closest('table');
                let section = 'A';
                if (card && card.classList.contains('ert-4')) {
                    section = 'B';
                } else if (card && card.classList.contains('ert-1')) {
                    section = 'A';
                } else if (tbl) {
                    const theadText = (tbl.querySelector('thead')?.textContent || '').toUpperCase();
                    const theadHtml = tbl.querySelector('thead')?.innerHTML || '';
                    if (theadText.includes('SEMINAR') || theadHtml.includes('004080')) {
                        section = 'B';
                    } else if (theadText.includes('CURS') || theadText.includes('TEORIE') || theadHtml.includes('008000')) {
                        section = 'A';
                    }
                }
                inputMappings.push(section);
            });

            if (inputMappings.length === 0) return showToast("❌ Nu am găsit câmpuri de tematică!");

            const countA = inputMappings.filter(s => s === 'A').length;
            const countB = inputMappings.filter(s => s === 'B').length;

            showToast(`🚀 Pornesc: ${countA} Teorie, ${countB} Seminar...`);

            let idxA = 0;
            let idxB = 0;
            let totalSaved = 0;
            let skippedFilled = 0;

            // 2. Procesăm fiecare input folosind maparea salvată, completând DOAR câmpurile libere
            for (let i = 0; i < inputMappings.length; i++) {
                const sectionOfInput = inputMappings[i];
                const currentInputs = document.querySelectorAll(TOPIC_INPUT_SELECTOR);
                const topicInput = currentInputs[i];
                if (!topicInput) continue;

                // Nu suprascriem niciodată temele deja completate
                if (getTopicEffectiveValue(topicInput) !== '') {
                    skippedFilled++;
                    continue;
                }

                let theme = "";
                if (sectionOfInput === 'A') {
                    if (idxA < listA.length) theme = listA[idxA++];
                } else {
                    if (idxB < listB.length) theme = listB[idxB++];
                }

                if (theme) {
                    topicInput.value = theme;
                    topicInput.dataset.upscTouched = '1';
                    topicInput.dispatchEvent(new window.Event('input', { bubbles: true }));
                    topicInput.dispatchEvent(new window.Event('change', { bubbles: true }));
                    await new Promise(r => setTimeout(r, 220));
                    
                    const parentTr = topicInput.closest('tr');
                    const saveBtn = parentTr ? parentTr.querySelector('input[type="submit"][value="Salvare"]') : null;
                    if (saveBtn) { 
                        saveBtn.click(); 
                        totalSaved++; 
                        await new Promise(r => setTimeout(r, 600)); 
                        await waitForLivewire(); 
                    }
                }
            }
            updateTopicsCounter();
            if (totalSaved === 0 && skippedFilled > 0) {
                showToast(`ℹ️ Nu au fost locuri libere — toate cele ${skippedFilled} teme existente au fost păstrate.`);
            } else if (skippedFilled > 0) {
                showToast(`✅ Gata! S-au completat ${totalSaved} teme noi (${skippedFilled} deja completate au fost păstrate).`);
            } else {
                showToast(`✅ Gata! S-au completat ${totalSaved} teme.`);
            }
        });

        document.getElementById('btn-copy-topics').addEventListener('click', () => {
            const topicInputs = Array.from(document.querySelectorAll(TOPIC_INPUT_SELECTOR));
            const topics = topicInputs.map(inp => getTopicEffectiveValue(inp));
            if (topics.length === 0) return alert("Nu am găsit nicio temă pe această pagină.");
            localStorage.setItem('upsc_saved_topics', JSON.stringify(topics));
            alert(`S-au copiat ${topics.length} teme în memorie. Poți merge în alt tab să le lipești.`);
        });

        document.getElementById('btn-paste-topics').addEventListener('click', async () => {
            const savedTopics = JSON.parse(localStorage.getItem('upsc_saved_topics') || '[]');
            if (savedTopics.length === 0) return alert("Nu există teme copiate în memorie.");
            
            const totalInputs = document.querySelectorAll(TOPIC_INPUT_SELECTOR).length;
            if (totalInputs === 0) return alert("Această grupă nu are rânduri pentru tematici adăugate.");
            
            if (!confirm(`Lipim ${savedTopics.length} teme în locurile libere? Nu apăsa pe nimic pe durata procesului!`)) return;

            let pastedCount = 0;
            for (let i = 0; i < totalInputs; i++) {
                if (savedTopics[i] && savedTopics[i].trim() !== '') {
                    let currentInput = document.querySelectorAll(TOPIC_INPUT_SELECTOR)[i];
                    if (!currentInput) continue;

                    // Completăm doar câmpurile libere, fără a suprascrie temele deja introduse
                    if (getTopicEffectiveValue(currentInput) === '') {
                        currentInput.value = savedTopics[i];
                        currentInput.dataset.upscTouched = '1';
                        currentInput.dispatchEvent(new window.Event('input', { bubbles: true }));
                        currentInput.dispatchEvent(new window.Event('change', { bubbles: true }));
                        await new Promise(r => setTimeout(r, 220));
                        
                        let saveBtn = currentInput.closest('tr')?.querySelector('input[type="submit"][value="Salvare"]');
                        if (saveBtn) { saveBtn.click(); pastedCount++; await new Promise(r => setTimeout(r, 250)); await waitForLivewire(); }
                    }
                }
            }
            updateTopicsCounter();
            alert(`S-au completat cu succes ${pastedCount} teme noi (temele existente au fost păstrate)!`);
        });
    }

    // ==========================================
    // 4. UI EXTRAS (Heatmap, Data, Crosshair, Bulk)
    // ==========================================
    function applyHeatmap() {
        document.querySelectorAll('#eregister input.student-note, #eregister input.student-evaluation, #eregister tbody td input').forEach(input => {
            let val = (input.value || '').toLowerCase().trim();
            input.classList.remove('grade-excellent', 'grade-good', 'grade-ok', 'grade-bad', 'grade-abs', 'grade-bolnav', 'grade-motivat');
            if (val === 'a') {
                input.classList.add('grade-abs');
            } else if (val === 'b') {
                input.classList.add('grade-abs', 'grade-bolnav');
            } else if (val === 'm') {
                input.classList.add('grade-abs', 'grade-motivat');
            } else if (val !== '') {
                let n = parseFloat(val.replace(',', '.'));
                if (!isNaN(n)) {
                    if (n >= 8.5) input.classList.add('grade-excellent');
                    else if (n >= 6.5) input.classList.add('grade-good');
                    else if (n >= 4.5) input.classList.add('grade-ok');
                    else if (n > 0) input.classList.add('grade-bad');
                }
            }
        });
    }

    function reformatTopicDates() {
        document.querySelectorAll('tr[wire\\:id] td:nth-child(2) input[readonly]').forEach(input => {
            if (/^\d{4}-\d{2}-\d{2}$/.test(input.value)) {
                const p = input.value.split('-'); input.value = `${p[2]}.${p[1]}.${p[0]}`;
                input.style.cssText = "background-color:transparent; border:none; font-weight:bold; color:#5a5c69; box-shadow:none; padding:0;";
            }
        });
    }

    function highlightDateColumns() {
        const eregisterTable = document.querySelector('#eregister table.table-sm');
        if (!eregisterTable) return;

        const isEnabled = localStorage.getItem('upsc_highlight_past_cols') !== null 
            ? localStorage.getItem('upsc_highlight_past_cols') === 'true' 
            : true;

        const headerRow = eregisterTable.querySelector('thead tr.register-notes-header');
        const tbodyRows = Array.from(eregisterTable.querySelectorAll('tbody tr'));
        if (!headerRow || tbodyRows.length === 0) return;

        const headerCells = Array.from(headerRow.children);
        const totalCols = headerCells.length;

        // Dacă evidențierea vizuală este dezactivată, curățăm clasele vizuale, dar continuăm să marcăm data-col-time pentru ascunderea datelor trecute
        if (!isEnabled) {
            eregisterTable.querySelectorAll('.col-past, .col-today, .col-last-past').forEach(el => {
                el.classList.remove('col-past', 'col-today', 'col-last-past');
            });
            eregisterTable.querySelectorAll('.badge-today').forEach(el => el.remove());
            eregisterTable.querySelectorAll('.input-missing-past').forEach(el => el.classList.remove('input-missing-past'));
        }

        // Calculăm data curentă în format YYYY-MM-DD (ora locală a utilizatorului)
        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const day = String(now.getDate()).padStart(2, '0');
        const todayStr = `${year}-${month}-${day}`;

        let lastPastColIdx = -1;

        // Coloanele de lecții sunt de la indexul 1 până la totalCols - 7 exclusiv (ultimele 7 sunt de totalizare)
        const maxLessonCol = Math.max(1, totalCols - 7);

        for (let colIdx = 1; colIdx < maxLessonCol; colIdx++) {
            const th = headerCells[colIdx];
            if (!th || th.classList.contains('er-empty-week')) continue;

            // Obținem data coloanei din primul rând care conține un input cu data-date
            let colDate = null;
            for (let r = 0; r < Math.min(tbodyRows.length, 5); r++) {
                const cell = tbodyRows[r]?.children[colIdx];
                const inp = cell?.querySelector('input[data-date]');
                if (inp && inp.getAttribute('data-date')) {
                    colDate = inp.getAttribute('data-date').trim();
                    break;
                }
            }

            // Fallback dacă nu a fost găsit în tbody: căutăm în header wire:snapshot / wire:initial-data
            if (!colDate && th) {
                const headerHtml = th.innerHTML;
                const match = headerHtml.match(/["']date["']\s*:\s*["'](\d{4}-\d{2}-\d{2})["']/);
                if (match) colDate = match[1];
            }

            // Curățăm clasele vechi de pe header
            th.classList.remove('col-past', 'col-today', 'col-last-past');
            th.removeAttribute('data-col-time');
            const existingBadge = th.querySelector('.badge-today');

            if (!colDate || !/^\d{4}-\d{2}-\d{2}$/.test(colDate)) {
                if (existingBadge) existingBadge.remove();
                // Dacă nu avem o dată validă pentru coloană, curățăm și celulele
                tbodyRows.forEach(row => {
                    const td = row.children[colIdx];
                    if (td) {
                        td.classList.remove('col-past', 'col-today', 'col-last-past');
                        td.removeAttribute('data-col-time');
                        const inp = td.querySelector('input');
                        if (inp) inp.classList.remove('input-missing-past');
                    }
                });
                continue;
            }

            const isPast = colDate < todayStr;
            const isToday = colDate === todayStr;
            const timeTag = isPast ? 'past' : (isToday ? 'today' : 'future');
            th.setAttribute('data-col-time', timeTag);

            if (isEnabled) {
                if (isPast) {
                    th.classList.add('col-past');
                    lastPastColIdx = colIdx;
                    if (existingBadge) existingBadge.remove();
                } else if (isToday) {
                    th.classList.add('col-today');
                    lastPastColIdx = colIdx;
                    if (!existingBadge) {
                        const badge = document.createElement('span');
                        badge.className = 'badge-today';
                        badge.textContent = 'AZI';
                        th.appendChild(badge);
                    }
                } else {
                    if (existingBadge) existingBadge.remove();
                }
            }

            // Aplicăm atributul temporal și stilurile pe fiecare celulă din rândurile tabelului
            tbodyRows.forEach(row => {
                const td = row.children[colIdx];
                if (!td) return;

                td.setAttribute('data-col-time', timeTag);
                td.classList.remove('col-past', 'col-today', 'col-last-past');
                if (!isEnabled) return;
                const inp = td.querySelector('input.student-note, input.student-evaluation');

                if (isPast) {
                    td.classList.add('col-past');
                    if (inp) {
                        const val = inp.value.trim();
                        if (val === '' && !inp.disabled && !inp.readOnly) {
                            inp.classList.add('input-missing-past');
                            inp.title = "Atenție: Lecție trecută fără notă sau absență completată";
                        } else {
                            inp.classList.remove('input-missing-past');
                            if (inp.title === "Atenție: Lecție trecută fără notă sau absență completată") {
                                inp.removeAttribute('title');
                            }
                        }
                    }
                } else if (isToday) {
                    td.classList.add('col-today');
                    if (inp) {
                        inp.classList.remove('input-missing-past');
                        if (inp.title === "Atenție: Lecție trecută fără notă sau absență completată") {
                            inp.removeAttribute('title');
                        }
                    }
                } else {
                    if (inp) {
                        inp.classList.remove('input-missing-past');
                        if (inp.title === "Atenție: Lecție trecută fără notă sau absență completată") {
                            inp.removeAttribute('title');
                        }
                    }
                }
            });
        }

        // Aplicăm linia de demarcație pe ultima coloană din trecut sau de azi
        if (lastPastColIdx !== -1) {
            if (headerCells[lastPastColIdx]) {
                headerCells[lastPastColIdx].classList.add('col-last-past');
            }
            tbodyRows.forEach(row => {
                const td = row.children[lastPastColIdx];
                if (td) td.classList.add('col-last-past');
            });
        }
    }

    let lastHoveredCol = -1;
    let isMouseMoveThrottled = false;

    document.addEventListener('mousemove', e => { 
        const eregister = document.getElementById('eregister');
        if (!eregister) return;

        if (eregister.classList.contains('disable-hover')) {
            if (!document.activeElement || !document.activeElement.closest('#eregister')) {
                eregister.classList.remove('disable-hover');
            }
        }

        if (isMouseMoveThrottled) return;
        isMouseMoveThrottled = true;

        requestAnimationFrame(() => {
            isMouseMoveThrottled = false;
            let cell = e.target.closest('td, th');
            if (cell && cell.closest('#eregister')) {
                let tr = cell.closest('tr');
                if (tr) {
                    let index = Array.from(tr.children).indexOf(cell);
                    if (index !== lastHoveredCol && index >= 0) {
                        document.querySelectorAll('.hovered-col').forEach(el => el.classList.remove('hovered-col'));
                        document.querySelectorAll('#eregister tr').forEach(row => {
                            if (row.children[index]) row.children[index].classList.add('hovered-col');
                        });
                        lastHoveredCol = index;
                    }
                }
            }
        });
    }, { passive: true });
    document.addEventListener('focusin', e => {
        if (e.target.matches(`#eregister input, ${TOPIC_INPUT_SELECTOR}`)) {
            document.getElementById('eregister')?.classList.add('disable-hover');
            document.querySelectorAll('.hovered-col, .col-hover').forEach(el => {
                el.classList.remove('hovered-col');
                el.classList.remove('col-hover');
            });
            lastHoveredCol = -1; 

            document.querySelectorAll('.focused-row').forEach(el => el.classList.remove('focused-row'));
            document.querySelectorAll('.focused-col').forEach(el => el.classList.remove('focused-col'));

            let cell = e.target.closest('td, th');
            if (cell && cell.closest('#eregister')) {
                let tr = cell.closest('tr');
                tr.classList.add('focused-row');
                let index = Array.from(tr.children).indexOf(cell);
                document.querySelectorAll('#eregister tr').forEach(row => {
                    if (row.children[index]) row.children[index].classList.add('focused-col');
                });
            }
        }
    });

    document.addEventListener('focusout', e => {
        if (e.target.matches(`#eregister input, ${TOPIC_INPUT_SELECTOR}`)) {
            setTimeout(() => {
                if (!document.activeElement || !document.activeElement.closest('#eregister')) {
                    document.querySelectorAll('.focused-row').forEach(el => el.classList.remove('focused-row'));
                    document.querySelectorAll('.focused-col').forEach(el => el.classList.remove('focused-col'));
                }
            }, 60);
        }
    });

    document.addEventListener('click', e => {
        let th = e.target.closest('#eregister table.table-sm thead tr.register-notes-header th');
        if (th && th.closest('#eregister')) {
            let tr = th.closest('tr');
            let index = Array.from(tr.children).indexOf(th);
            if (index > 0) {
                document.querySelectorAll('.focused-row').forEach(el => el.classList.remove('focused-row'));
                document.querySelectorAll('.focused-col').forEach(el => el.classList.remove('focused-col'));
                document.querySelectorAll('#eregister tr').forEach(row => {
                    if (row.children[index]) row.children[index].classList.add('focused-col');
                });
            }
        }
    });

    // Curățare / actualizare alertă lipsă notă instant la tastare + reactualizare Heatmap culori
    document.addEventListener('input', e => {
        if (e.target.matches('#eregister input.student-note, #eregister input.student-evaluation, #eregister tbody td input')) {
            applyHeatmap();
            if (e.target.value.trim() !== '') {
                e.target.classList.remove('input-missing-past');
                if (e.target.title === "Atenție: Lecție trecută fără notă sau absență completată") {
                    e.target.removeAttribute('title');
                }
            } else if (e.target.closest('td.col-past')) {
                e.target.classList.add('input-missing-past');
                e.target.title = "Atenție: Lecție trecută fără notă sau absență completată";
            }
        }
    });

    async function fillAbsencesForColumn(colIdx, dateName) {
        const registerId = getRegisterId();
        const csrfToken = (window.jQuery && window.jQuery('meta[name="csrf-token"]').attr('content')) || document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');

        const rows = Array.from(document.querySelectorAll('#eregister tbody tr:not(.register-notes-header)'));
        const emptyInputs = [];
        for (let tr of rows) {
            const cell = tr.children[colIdx];
            const input = cell ? cell.querySelector('input.student-note, input.student-evaluation') : null;
            if (input && !input.disabled && input.value.trim() === '') {
                emptyInputs.push(input);
            }
        }

        if (emptyInputs.length === 0) {
            if (window.toastr) toastr.info("Toate celulele din această dată sunt deja completate!", "UPSC Plus");
            else showToast("Toate celulele din această dată sunt deja completate!");
            return;
        }

        const dateSuffix = dateName ? ` (${dateName})` : '';
        showToast(`⚡ Se pun absențe pentru ${emptyInputs.length} studenți...`, 4000);
        let processedCount = 0;

        for (let input of emptyInputs) {
            input.value = 'a';
            applyHeatmap();
            try {
                await saveNoteDirectAJAX(input, 'a', registerId, csrfToken);
                processedCount++;
            } catch (err) {
                console.warn('[Bulk Absences] Eroare la salvarea notei:', err);
            }
            await new Promise(r => setTimeout(r, 90));
        }

        if (processedCount > 0) {
            if (window.toastr) {
                toastr.success(`S-au marcat ${processedCount} absențe${dateSuffix}! Se sincronizează catalogul...`, "UPSC Plus", { progressBar: true });
            }
            const baseUrl = getRegisterBaseUrl();
            $('#eregister').load(`${baseUrl}/${registerId} #eregister > table`, function () {
                runAllDecorations();
                const $cardBody = getRegisterCardBody();
                if ($cardBody && $cardBody.unblock) $cardBody.unblock();
            });
        } else {
            if (window.toastr) {
                toastr.error("Nu s-a putut salva nicio absență. Verificați sesiunea sau consola (F12).", "Eroare Salvare", { progressBar: true });
            } else {
                showToast("⚠️ Nu s-a putut salva nicio absență.");
            }
        }
    }

    function initColumnBulkButtons() {
        const eregisterTable = document.querySelector('#eregister table.table-sm');
        if (!eregisterTable) return;

        const headerRow = eregisterTable.querySelector('thead tr.register-notes-header');
        if (!headerRow) return;

        const headerCells = Array.from(headerRow.children);
        const totalCols = headerCells.length;
        const maxLessonCol = Math.max(1, totalCols - 7);

        for (let colIdx = 1; colIdx < maxLessonCol; colIdx++) {
            const th = headerCells[colIdx];
            if (!th || th.classList.contains('er-empty-week')) continue;

            const thText = (th.textContent || '').replace(/\s+/g, ' ').trim();
            const isDateCol = thText.match(/\d{1,2}\s+[a-z]{3}/i) || 
                              thText.match(/\d{1,2}[\.\/]\d{1,2}/) || 
                              th.querySelector('span[style*="color"]');
            if (!isDateCol) continue;

            let bulkBtn = th.querySelector('.btn-bulk-abs-col');
            if (!bulkBtn) {
                bulkBtn = document.createElement('button');
                bulkBtn.type = 'button';
                bulkBtn.className = 'btn-bulk-abs-col';
                bulkBtn.innerHTML = '⚡ a';
                bulkBtn.title = "Click: Pune absență ('a') tuturor celor fără notă din această coloană.";
                
                let resetConfirmTimer = null;

                bulkBtn.addEventListener('click', async (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    e.stopImmediatePropagation();

                    if (bulkBtn.dataset.saving === 'true') return;

                    // Pasul 1: Primul click -> transformare inline în "Sigur? ⚡" (fără pop-up)
                    if (!bulkBtn.classList.contains('btn-bulk-confirming')) {
                        // Resetăm orice alt buton care așteaptă confirmare
                        document.querySelectorAll('.btn-bulk-abs-col.btn-bulk-confirming').forEach(b => {
                            b.classList.remove('btn-bulk-confirming');
                            b.innerHTML = '⚡ a';
                            b.title = "Click: Pune absență ('a') tuturor celor fără notă din această coloană.";
                        });

                        // Verificăm dacă sunt celule goale
                        const rows = document.querySelectorAll('#eregister tbody tr:not(.register-notes-header)');
                        let hasEmpty = false;
                        for (let r of rows) {
                            const cell = r.children[colIdx];
                            const inp = cell ? cell.querySelector('input.student-note, input.student-evaluation') : null;
                            if (inp && !inp.disabled && inp.value.trim() === '') {
                                hasEmpty = true;
                                break;
                            }
                        }
                        if (!hasEmpty) {
                            if (window.toastr) toastr.info("Toate celulele din această dată sunt deja completate!", "UPSC Plus");
                            else showToast("Toate celulele sunt deja completate!");
                            return;
                        }

                        bulkBtn.classList.add('btn-bulk-confirming');
                        bulkBtn.innerHTML = 'Sigur? ⚡';
                        bulkBtn.title = "Click din nou pentru a confirma marcarea absențelor ('a')";

                        if (resetConfirmTimer) clearTimeout(resetConfirmTimer);
                        resetConfirmTimer = setTimeout(() => {
                            bulkBtn.classList.remove('btn-bulk-confirming');
                            bulkBtn.innerHTML = '⚡ a';
                            bulkBtn.title = "Click: Pune absență ('a') tuturor celor fără notă din această coloană.";
                        }, 3500);
                        return;
                    }

                    // Pasul 2: Al doilea click -> Execuție salvare
                    if (resetConfirmTimer) clearTimeout(resetConfirmTimer);
                    bulkBtn.classList.remove('btn-bulk-confirming');
                    bulkBtn.dataset.saving = 'true';
                    bulkBtn.innerHTML = '⏳ ...';
                    bulkBtn.disabled = true;

                    const cleanDate = (th.textContent || '').replace(/AZI/g, '').replace(/⚡\s*a/g, '').replace(/Sigur\?\s*⚡?/g, '').replace(/\s+/g, ' ').trim();
                    try {
                        await fillAbsencesForColumn(colIdx, cleanDate);
                    } finally {
                        bulkBtn.dataset.saving = 'false';
                        bulkBtn.disabled = false;
                        bulkBtn.innerHTML = '⚡ a';
                        bulkBtn.title = "Click: Pune absență ('a') tuturor celor fără notă din această coloană.";
                    }
                });

                th.appendChild(bulkBtn);
            }
        }
    }

    // Resetare stare buton confirmare la click în afara lui
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.btn-bulk-abs-col.btn-bulk-confirming')) {
            document.querySelectorAll('.btn-bulk-abs-col.btn-bulk-confirming').forEach(b => {
                b.classList.remove('btn-bulk-confirming');
                b.innerHTML = '⚡ a';
                b.title = "Click: Pune absență ('a') tuturor celor fără notă din această coloană.";
            });
        }
    }, true);

    function initAutoCollapseSidebar() {
        const isRegisterPage = !!document.getElementById('eregister') || /\/electronicRegister\/\d+/.test(window.location.pathname);
        if (!isRegisterPage) return;

        const autoCollapse = localStorage.getItem('upsc_auto_collapse_sidebar') !== null
            ? localStorage.getItem('upsc_auto_collapse_sidebar') === 'true'
            : true;

        if (autoCollapse) {
            if (!document.body.classList.contains('open')) {
                document.body.classList.add('open');
            }
            if (window.jQuery) {
                try {
                    window.jQuery('li.menu-item-has-children').removeClass('show');
                    window.jQuery('ul.children').removeClass('show');
                } catch (err) {}
            }
        }
    }

    function runAllDecorations() {
        initAutoCollapseSidebar();
        applyHeatmap();
        reformatTopicDates();
        highlightDateColumns();
        initColumnBulkButtons();
    }

    let decorationTimeout = null;
    const observer = new MutationObserver((mutations) => {
        // Ignorăm mutațiile din propriile elemente de UI ale extensiei
        const isSelfUI = mutations.every(m => {
            const t = m.target;
            return t && (
                t.id === 'upsc-toast-msg' ||
                (t.closest && t.closest('#upsc-settings-panel, #upsc-stats-modal, #upsc-import-modal, #upsc-controls-bar, #upsc-toast-msg'))
            );
        });
        if (isSelfUI) return;

        if (decorationTimeout) clearTimeout(decorationTimeout);
        decorationTimeout = setTimeout(() => {
            observer.disconnect();
            try {
                runAllDecorations();
            } finally {
                const targetEl = document.getElementById('eregister') || document.body;
                observer.observe(targetEl, { childList: true, subtree: true });
            }
        }, 100);
    });

    runAllDecorations();
    const initialObsTarget = document.getElementById('eregister') || document.body;
    observer.observe(initialObsTarget, { childList: true, subtree: true });

    document.addEventListener('dblclick', async function(e) {
        let th = e.target.closest('th');
        if (th && th.closest('thead') && !th.classList.contains('er-empty-week')) {
            const thText = (th.textContent || '').replace(/\s+/g, ' ').trim();
            const isDateCol = thText.match(/\d{1,2}\s+[a-z]{3}/i) || th.querySelector('span[style*="color"]');
            if (!isDateCol) return;

            const rowCells = Array.from(th.parentNode.children);
            let visualColIndex = 0;
            for (let cell of rowCells) {
                if (cell === th) break;
                visualColIndex += parseInt(cell.getAttribute('colspan') || '1');
            }
            fillAbsencesForColumn(visualColIndex, '');
        }
    });
    // ==========================================
    // 5. FOCUS PERSISTENT ȘI NOTE TASTAURĂ
    // ==========================================
    let focusInterval = null;
    function enforcePersistentFocus(selector) {
        if (focusInterval) clearInterval(focusInterval);
        let attempts = 0;
        focusInterval = setInterval(() => {
            attempts++;
            const isBlocked = !!document.querySelector('.blockUI');
            const targetEl = document.querySelector(selector);
            if (!isBlocked && targetEl && !targetEl.disabled) {
                if (document.activeElement !== targetEl) { targetEl.focus(); targetEl.select(); }
            }
            if (attempts >= 40) clearInterval(focusInterval);
        }, 100);
    }

    const inputsSelector = 'input.student-note, input.student-evaluation';
    const topicSelector = TOPIC_INPUT_SELECTOR;

    function patchEvaluationPopupAndValidation() {
        if (typeof window.getInputEvaluationValue === 'function' && !window.getInputEvaluationValue.isPatched) {
            const originalGetInput = window.getInputEvaluationValue;
            window.getInputEvaluationValue = function(value) {
                if (!value) return '';
                const trimmed = String(value).trim().toLowerCase();
                if (trimmed === 'b' || trimmed === 'm') return trimmed;
                const res = originalGetInput(value);
                if (res) return res;
                const match = trimmed.match(/^(10|[1-9]|a|b|m)$/i);
                return match ? match[0].toLowerCase() : '';
            };
            window.getInputEvaluationValue.isPatched = true;
        }

        if (typeof window.initEvaluationPopup === 'function' && !window.initEvaluationPopup.isPatched) {
            const originalInit = window.initEvaluationPopup;
            window.initEvaluationPopup = function(event) {
                originalInit(event);
                ensureExtraPopupButtons();
            };
            window.initEvaluationPopup.isPatched = true;
        }
    }

    function ensureExtraPopupButtons() {
        const popup = document.getElementById('keyboardEvaluationsPopup');
        if (!popup) return;
        const row1 = popup.querySelector('#row1');
        const row2 = popup.querySelector('#row2');
        if (!row1 || !row2) return;

        const allButtons = Array.from(popup.querySelectorAll('button'));
        const hasB = allButtons.some(b => b.innerText.trim().toLowerCase() === 'b');
        const hasM = allButtons.some(b => b.innerText.trim().toLowerCase() === 'm');

        if (!hasB) {
            const btnB = document.createElement('button');
            btnB.className = 'btn btn-sm btn-outline-warning square-button m-1 upsc-btn-b';
            btnB.innerText = 'b';
            btnB.title = 'Bolnav (b)';
            row1.appendChild(btnB);
        }

        if (!hasM) {
            const btnM = document.createElement('button');
            btnM.className = 'btn btn-sm btn-outline-info square-button m-1 upsc-btn-m';
            btnM.innerText = 'm';
            btnM.title = 'Motivat (m)';
            const saveBtn = row2.querySelector('#saveEvaluationButton');
            if (saveBtn) {
                row2.insertBefore(btnM, saveBtn);
            } else {
                row2.appendChild(btnM);
            }
        }
    }

    function triggerAutoSaveNote(input, valueToSave) {
        if (!window.saveEvaluationButton || !window.saveEvaluationButton.isPatched) {
            patchSaveFunction();
        }
        patchEvaluationPopupAndValidation();

        if (window.jQuery) {
            window.activeEvaluationInputField = window.jQuery(input);
        }
        input.value = valueToSave;
        applyHeatmap();

        // Asigurăm prezența butoanelor b și m în pop-up
        ensureExtraPopupButtons();

        // Try to click the matching button in the popup (for student-note inputs where the new site requires choosing from the popup)
        const popup = document.getElementById('keyboardEvaluationsPopup');
        if (popup) {
            const buttons = Array.from(popup.querySelectorAll('button'));
            const targetBtn = buttons.find(b => b.innerText.trim().toLowerCase() === valueToSave.toLowerCase());
            if (targetBtn) {
                targetBtn.click();
            }
        }

        const currentTd = input.closest('td');
        const tdIndex = Array.from(currentTd.closest('tr').children).indexOf(currentTd);
        const nextRow = currentTd.closest('tr').nextElementSibling;
        
        if (nextRow) {
            const targetTd = nextRow.children[tdIndex];
            if (targetTd) {
                const targetInput = targetTd.querySelector(inputsSelector);
                if (targetInput && !targetInput.disabled) {
                    let selector = null;
                    if (targetInput.hasAttribute('data-event-id')) selector = `input[data-student-id="${targetInput.getAttribute('data-student-id')}"][data-event-id="${targetInput.getAttribute('data-event-id')}"]`;
                    else if (targetInput.hasAttribute('data-type')) selector = `input[data-student-id="${targetInput.getAttribute('data-student-id')}"][data-type="${targetInput.getAttribute('data-type')}"]`;
                    if (selector) enforcePersistentFocus(selector);
                }
            }
        }
        
        const saveBtn = document.querySelector('#saveEvaluationButton');
        if (saveBtn) saveBtn.click();
    }


    // ==========================================
    // EXCEL / GOOGLE SHEETS MULTI-CELL CLIPBOARD PASTE
    // ==========================================
    async function handleExcelPaste(e) {
        const active = document.activeElement;
        if (!active || !active.matches('input.student-note, input.student-evaluation')) return;

        const clipboardData = (e.clipboardData || window.clipboardData);
        if (!clipboardData) return;

        const rawText = clipboardData.getData('text') || '';
        if (!rawText) return;

        const lines = rawText.split(/\r?\n/).map(l => l.trim()).filter(l => l !== '');
        if (lines.length <= 1 && !lines[0]?.includes('\t')) {
            const raw = (lines[0] || '').trim().toLowerCase();
            let norm = raw;
            if (norm === '-' || norm === '/' || norm === 'abs') norm = 'a';
            else if (norm === 'mot' || norm === 'motivat') norm = 'm';
            else if (norm === 'bol' || norm === 'med' || norm === 'bolnav') norm = 'b';
            if (/^(10|[1-9]|a|b|m)$/i.test(norm)) {
                e.preventDefault();
                e.stopPropagation();
                e.stopImmediatePropagation();
                triggerAutoSaveNote(active, norm);
            }
            return;
        }

        // Avem date multi-celulă din Excel / Sheets!
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();

        const currentTd = active.closest('td');
        const currentTr = currentTd ? currentTd.closest('tr') : null;
        if (!currentTd || !currentTr) return;

        const currentTbody = currentTr.closest('tbody');
        const allRows = Array.from(currentTbody.querySelectorAll('tr:not(.register-notes-header)'));
        const startRowIndex = allRows.indexOf(currentTr);
        if (startRowIndex === -1) return;

        const tdIndex = Array.from(currentTr.children).indexOf(currentTd);
        const registerId = getRegisterId();
        const csrfToken = (window.jQuery && window.jQuery('meta[name="csrf-token"]').attr('content')) || document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');

        const validGradeRegex = /^(10|[1-9]|a|b|m)$/i;
        let savedCount = 0;
        showToast(`📋 Se lipesc ${lines.length} valori din Excel...`, 2000);

        for (let i = 0; i < lines.length; i++) {
            const targetRow = allRows[startRowIndex + i];
            if (!targetRow) break;

            const targetTd = targetRow.children[tdIndex];
            const targetInput = targetTd ? targetTd.querySelector('input.student-note, input.student-evaluation') : null;
            if (!targetInput || targetInput.disabled) continue;

            let val = lines[i].split('\t')[0].trim();
            if (val === '-' || val === '/' || val.toLowerCase() === 'abs') val = 'a';
            else if (val.toLowerCase() === 'mot' || val.toLowerCase() === 'motivat') val = 'm';
            else if (val.toLowerCase() === 'bol' || val.toLowerCase() === 'med' || val.toLowerCase() === 'bolnav') val = 'b';

            if (validGradeRegex.test(val)) {
                val = val.toLowerCase();
                targetInput.value = val;
                applyHeatmap();

                try {
                    await saveNoteDirectAJAX(targetInput, val, registerId, csrfToken);
                    savedCount++;
                } catch (err) {
                    console.warn('[Excel Paste] Eroare:', val, err);
                }
                await new Promise(r => setTimeout(r, 100));
            }
        }

        if (savedCount > 0) {
            if (window.toastr) {
                toastr.success(`S-au lipit și salvat ${savedCount} note din Excel!`, "UPSC Plus", { progressBar: true });
            } else {
                showToast(`✅ S-au lipit și salvat ${savedCount} note din Excel!`);
            }
            const baseUrl = getRegisterBaseUrl();
            $('#eregister').load(`${baseUrl}/${registerId} #eregister > table`, function() {
                runAllDecorations();
                const $cardBody = getRegisterCardBody();
                if ($cardBody && $cardBody.unblock) $cardBody.unblock();
            });
        } else {
            showToast("⚠️ Nicio notă sau absență validă (1-10, 'a', 'b', 'm') nu a putut fi extrasă.", 4000);
        }
    }

    document.addEventListener('paste', handleExcelPaste, true);
    document.addEventListener('keydown', function(e) {
        const key = e.key.toLowerCase();
        if (key.startsWith('arrow') || key === 'tab') { if (focusInterval) clearInterval(focusInterval); }

        if (e.target.matches(topicSelector)) {
            const currentTopicInput = e.target; const currentRow = currentTopicInput.closest('tr');
            const currentTable = currentRow ? currentRow.closest('table') : null;
            const visibleTopicInputs = currentTable
                ? Array.from(currentTable.querySelectorAll(topicSelector)).filter(inp => inp.offsetParent !== null)
                : [];
            const curTopicIdx = visibleTopicInputs.indexOf(currentTopicInput);
            if (key === 'tab' || key === 'arrowdown') {
                e.preventDefault();
                const nextInputEl = (curTopicIdx >= 0 && curTopicIdx + 1 < visibleTopicInputs.length) ? visibleTopicInputs[curTopicIdx + 1] : null;
                const nextRow = nextInputEl ? nextInputEl.closest('tr') : currentRow.nextElementSibling;
                const saveBtn = currentRow.querySelector('input[type="submit"][value="Salvare"]');
                if (saveBtn) saveBtn.click();
                if (nextRow) {
                    const wireId = nextRow.getAttribute('wire:id');
                    if (wireId) enforcePersistentFocus(`tr[wire\\:id="${wireId}"] input[data-er-field="topic"], tr[wire\\:id="${wireId}"] input[wire\\:model\\.live="topic"], tr[wire\\:id="${wireId}"] input[wire\\:model="topic"]`);
                    else if (nextInputEl) setTimeout(() => nextInputEl.focus(), 100);
                }
            } else if (key === 'arrowup' || (key === 'tab' && e.shiftKey)) {
                e.preventDefault();
                const prevInput = (curTopicIdx > 0) ? visibleTopicInputs[curTopicIdx - 1] : currentRow.previousElementSibling?.querySelector(topicSelector);
                if (prevInput) { prevInput.focus(); prevInput.select(); }
            }
            return;
        }

        if (!e.target.matches(inputsSelector)) return;
        const input = e.target;
        const currentTd = input.closest('td'); const currentRow = currentTd.closest('tr');
        const rowInputs = Array.from(currentRow.querySelectorAll(inputsSelector)).filter(inp => inp.offsetParent !== null);
        const currentInputIndex = rowInputs.indexOf(input); const tdIndex = Array.from(currentRow.children).indexOf(currentTd);

        let targetInput = null;
        if (key === 'arrowright' && currentInputIndex < rowInputs.length - 1) targetInput = rowInputs[currentInputIndex + 1];
        else if (key === 'arrowleft' && currentInputIndex > 0) targetInput = rowInputs[currentInputIndex - 1];
        else if (key === 'arrowdown') { const nextRow = currentRow.nextElementSibling; if (nextRow) targetInput = nextRow.children[tdIndex]?.querySelector(inputsSelector); }
        else if (key === 'arrowup') { const prevRow = currentRow.previousElementSibling; if (prevRow) targetInput = prevRow.children[tdIndex]?.querySelector(inputsSelector); }

        if (targetInput && !targetInput.disabled) { e.preventDefault(); targetInput.focus(); targetInput.select(); return; }

        if (key === 'enter') {
            e.preventDefault(); e.stopPropagation();
            const saveBtn = document.querySelector('#saveEvaluationButton');
            if (saveBtn) saveBtn.click();
            return;
        }

        if (key === 'backspace' || key === 'delete') {
            e.preventDefault(); e.stopPropagation();
            input.value = '';
            
            if (typeof window.deleteEvaluationButton === 'function') {
                const $input = window.jQuery ? window.jQuery(input) : input;
                window.deleteEvaluationButton($input);
            } else {
                // Fallback to DOM buttons if JS function is not available
                if (input.classList.contains('student-evaluation')) {
                    const deleteBtn = document.querySelector('#deleteEvaluationButton');
                    if (deleteBtn) deleteBtn.click();
                } else {
                    const popup = document.getElementById('keyboardEvaluationsPopup');
                    if (popup) {
                        popup.querySelectorAll('button').forEach(btn => btn.classList.remove('active'));
                    }
                    const saveBtn = document.querySelector('#saveEvaluationButton');
                    if (saveBtn) {
                        saveBtn.disabled = false;
                        saveBtn.click();
                    }
                }
            }
            return;
        }

        const validKeys = ['a', 'b', 'm', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];
        if (validKeys.includes(key)) {
            e.preventDefault(); e.stopPropagation();
            if (key === 'a' || key === 'b' || key === 'm' || (key >= '2' && key <= '9')) triggerAutoSaveNote(input, key);
            else if (key === '1') {
                input.value = '1';
                // Click the button "1" in the popup to set it as active preview
                const popup = document.getElementById('keyboardEvaluationsPopup');
                if (popup) {
                    const buttons = Array.from(popup.querySelectorAll('button'));
                    const targetBtn = buttons.find(b => b.innerText.trim() === '1');
                    if (targetBtn) targetBtn.click();
                }
            }
            else if (key === '0') { if (input.value === '1') triggerAutoSaveNote(input, '10'); else input.value = ''; }
        } else if (key !== 'backspace' && key !== 'delete' && key !== 'tab') { e.preventDefault(); }
    }, true);

    function patchDeleteFunction() {
        if (typeof window.deleteEvaluationButton === 'function' && !window.deleteEvaluationButton.isPatched) {
            const originalDelete = window.deleteEvaluationButton;
            window.deleteEvaluationButton = function(noteData) {
                if (noteData && !noteData.hasClass('student-evaluation')) {
                    $('#keyboardEvaluationsPopup').addClass('d-none');

                    let note = noteData.val();
                    let data = {
                        student_id: noteData.attr('data-student-id'),
                        note: note,
                        date: noteData.attr('data-date'),
                        event_id: noteData.attr('data-event-id')
                    };

                    let registerId = getRegisterId();
                    const baseUrl = getRegisterBaseUrl();
                    let url = `${baseUrl}/deleteNote/${registerId}`;

                    $.ajax({
                        headers: {
                            'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content')
                        },
                        url: url,
                        type: 'POST',
                        data: data,
                        beforeSend: function () {
                            const $cardBody = getRegisterCardBody();
                            if ($cardBody && $cardBody.block) {
                                $cardBody.block({
                                    message: '<div class="custom-loader"></div>',
                                    overlayCSS: {backgroundColor: "#fff"},
                                    css: {backgroundColor: "transparent", border: "none"},
                                });
                            }
                        },
                        success: function(response) {
                            console.log(response);
                            const $cardBody = getRegisterCardBody();
                            if (response.type == 'success') {
                                toastr.success(response.message, 'Success', {progressBar: true});
                                $('#eregister').load(`${baseUrl}/${registerId} #eregister > table`, function () {
                                    noteData.removeClass('border-primary border-danger');
                                    if ($cardBody && $cardBody.unblock) $cardBody.unblock();
                                });
                            } else {
                                toastr.warning(response.message, 'Warning', {progressBar: true});
                                if ($cardBody && $cardBody.unblock) $cardBody.unblock();
                            }
                        },
                        error: function (e) {
                            const $cardBody = getRegisterCardBody();
                            if (e.status === 419 && window.toastr) {
                                toastr.error('Sesiunea SIMU a expirat! Te rugăm să reîmprospătezi pagina (F5).', 'Sesiune Expirată', {progressBar: true});
                                if ($cardBody && $cardBody.unblock) $cardBody.unblock();
                                return;
                            }
                            if (e.status === 404 || e.status === 405) {
                                console.warn("[UPSC SIMU Plus] deleteNote endpoint not found. Falling back to setNote with empty value.");
                                if (typeof window.saveEvaluationButton === 'function') {
                                    window.saveEvaluationButton(noteData);
                                    return;
                                }
                            }
                            try {
                                toastr.error(JSON.parse(e.responseText).message, 'Error', {progressBar: true});
                            } catch(err) {
                                toastr.error('Eroare la ștergerea notei.', 'Error', {progressBar: true});
                            }
                            if ($cardBody && $cardBody.unblock) $cardBody.unblock();
                        }
                    });
                } else {
                    originalDelete(noteData);
                }
            };
            window.deleteEvaluationButton.isPatched = true;
            console.log("[UPSC SIMU Plus] Successfully patched deleteEvaluationButton.");
        }
    }

    function patchSaveFunction() {
        if (typeof window.saveEvaluationButton === 'function' && !window.saveEvaluationButton.isPatched) {
            const originalSave = window.saveEvaluationButton;
            let isProcessingPairSave = false;

            window.saveEvaluationButton = function(noteData) {
                const autoPair = localStorage.getItem('upsc_auto_pair_absences') !== null 
                    ? localStorage.getItem('upsc_auto_pair_absences') === 'true' 
                    : true;
                const noteVal = (noteData && typeof noteData.val === 'function' ? noteData.val() : '').trim().toLowerCase();
                const isAbsence = noteVal === 'a' || noteVal === 'b' || noteVal === 'm';

                if (!isProcessingPairSave && autoPair && isAbsence && noteData && !noteData.hasClass('student-evaluation')) {
                    const currentEl = noteData.get(0);
                    const tr = currentEl ? currentEl.closest('tr') : null;
                    const currentDate = noteData.attr('data-date');
                    const studentId = noteData.attr('data-student-id');

                    if (tr && currentDate) {
                        const sameDateInputs = Array.from(tr.querySelectorAll(`input.student-note[data-date="${currentDate}"]`))
                            .filter(inp => !inp.disabled);

                        if (sameDateInputs.length > 1) {
                            const curIdx = sameDateInputs.indexOf(currentEl);
                            let pairEl = null;

                            // Căutăm celula alăturată din aceeași dată (dreapta sau stânga)
                            if (curIdx >= 0) {
                                if (curIdx + 1 < sameDateInputs.length) {
                                    pairEl = sameDateInputs[curIdx + 1];
                                } else if (curIdx - 1 >= 0) {
                                    pairEl = sameDateInputs[curIdx - 1];
                                }
                            }

                            // Duplicăm absența doar dacă celula pereche este liberă / goală
                            if (pairEl && pairEl.value.trim() === '') {
                                isProcessingPairSave = true;

                                // Feedback vizual instantaneu în tabel
                                pairEl.value = noteVal;
                                pairEl.classList.remove('grade-excellent', 'grade-good', 'grade-ok', 'grade-bad', 'grade-bolnav', 'grade-motivat');
                                pairEl.classList.add('grade-abs');
                                if (noteVal === 'b') pairEl.classList.add('grade-bolnav');
                                if (noteVal === 'm') pairEl.classList.add('grade-motivat');

                                if (window.jQuery) {
                                    $('#keyboardEvaluationsPopup').addClass('d-none');
                                    const $cardBody = getRegisterCardBody();
                                    if ($cardBody && $cardBody.length && $cardBody.block) {
                                        $cardBody.block({
                                            message: '<div class="custom-loader"></div>',
                                            overlayCSS: { backgroundColor: "#fff" },
                                            css: { backgroundColor: "transparent", border: "none" }
                                        });
                                    }
                                }

                                const registerId = getRegisterId();
                                const baseUrl = getRegisterBaseUrl();
                                const url = `${baseUrl}/setNote/${registerId}`;
                                const token = $('meta[name="csrf-token"]').attr('content') || document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');

                                const pairData = {
                                    student_id: pairEl.getAttribute('data-student-id') || studentId,
                                    note: noteVal,
                                    date: pairEl.getAttribute('data-date') || currentDate,
                                    event_id: pairEl.getAttribute('data-event-id')
                                };

                                $.ajax({
                                    headers: { 'X-CSRF-TOKEN': token },
                                    url: url,
                                    type: 'POST',
                                    data: pairData,
                                    success: function(resp) {
                                        console.log("[UPSC SIMU Plus] Absență duplicată pe pereche:", resp);
                                        if (window.toastr) {
                                            const tipAbs = noteVal === 'b' ? 'medicală (bolnav)' : (noteVal === 'm' ? 'motivată' : 'ordinară');
                                            toastr.info(`Absența ${tipAbs} a fost aplicată și la ora pereche din aceeași dată.`, "UPSC Plus", { progressBar: true, timeOut: 3000 });
                                        }
                                    },
                                    error: function(err) {
                                        console.warn("[UPSC SIMU Plus] Eroare la duplicarea absenței:", err);
                                    },
                                    complete: function() {
                                        // Salvăm nota originală prin funcția SIMU (care reîncarcă tabelul)
                                        originalSave(noteData);
                                        isProcessingPairSave = false;
                                    }
                                });
                                return;
                            }
                        }
                    }
                }

                // Curs normal pentru orice alt caz
                originalSave(noteData);
            };

            window.saveEvaluationButton.isPatched = true;
            console.log("[UPSC SIMU Plus] Successfully patched saveEvaluationButton for pair absences.");
        }
    }

    // Optimizări pentru pagina de selectare a registrelor (categorii pe cicluri, 4 coloane, sortare, încărcare completă)
    let upscSelectionInitialized = false;

    function initSelectionPageOptimizations() {
        // Dacă suntem pe pagina catalogului propriu-zis (există #eregister), oprim optimizările de selectare
        if (document.getElementById('eregister')) return;
        if (upscSelectionInitialized || document.getElementById('upsc-registers-dashboard')) return;

        // Căutăm tabelul nativ ce conține link-uri către registre
        const nativeTable = Array.from(document.querySelectorAll('.card-body table, table')).find(tbl => {
            return Array.from(tbl.querySelectorAll('a[href]')).some(a => {
                const href = a.href || a.getAttribute('href') || '';
                return /\/electronicRegister\/\d+(\/|$|\?)/.test(href);
            });
        });

        if (!nativeTable) return;

        upscSelectionInitialized = true;
        document.body.classList.add('upsc-selection-page');
        console.log("[UPSC SIMU Plus] Detected register selection table. Initializing categorized dashboard.");

        const cardBody = nativeTable.closest('.card-body') || nativeTable.parentElement;
        const card = nativeTable.closest('.card');
        const cardHeader = card ? card.querySelector('.card-header') : null;
        const tableFooter = cardBody ? cardBody.querySelector('.table-footer') : null;

        const escapeHtml = (str) => String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');

        const normalizeText = (str) => String(str || '')
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .trim();

        const extractNumber = (str) => {
            const m = String(str || '').match(/\d+/);
            return m ? parseInt(m[0], 10) : 99;
        };

        const classifyCycle = (rawCycle) => {
            const norm = normalizeText(rawCycle);
            if (norm.includes('ciclul ii') || norm.includes('master')) {
                return 'c2_master';
            }
            if (norm.includes('f/r') || norm.includes('redus') || /\bfr\b/.test(norm)) {
                return 'c1_fr';
            }
            if (norm.includes('ciclul i') || norm.includes('zi')) {
                return 'c1_zi';
            }
            return 'other';
        };

        const parseRegistersFromDoc = (doc) => {
            const tbl = Array.from(doc.querySelectorAll('.card-body table, table')).find(t => {
                return Array.from(t.querySelectorAll('a[href]')).some(a => {
                    const href = a.getAttribute('href') || a.href || '';
                    return /\/electronicRegister\/\d+(\/|$|\?)/.test(href);
                });
            });
            if (!tbl) return [];

            const tbody = tbl.querySelector('tbody') || tbl;
            const rows = Array.from(tbody.querySelectorAll('tr'));
            const items = [];
            let lastCtx = { cycle: '', program: '', group: '', year: '', semester: '' };

            rows.forEach(tr => {
                const links = Array.from(tr.querySelectorAll('a[href]'));
                const regLink = links.find(a => {
                    const href = a.getAttribute('href') || a.href || '';
                    return /\/electronicRegister\/(\d+)(\/|$|\?)/.test(href);
                });
                if (!regLink) return;

                const rawHref = regLink.getAttribute('href') || regLink.href || '';
                const absHref = new URL(rawHref, window.location.origin).href;
                const idMatch = absHref.match(/\/electronicRegister\/(\d+)/);
                const id = idMatch ? idMatch[1] : absHref;

                const tds = Array.from(tr.querySelectorAll('td'));
                let cycle = '';
                let program = '';
                let group = '';
                let year = '';
                let semester = '';
                let course = '';

                if (tds.length >= 8) {
                    // Rând complet: [0]Ciclul, [1]Facultate, [2]Program, [3]Grup, [4]Anul, [5]Semestru, [6]Curs, [7]Profesor, [8]Acțiuni
                    cycle = (tds[0].textContent || '').trim();
                    program = (tds[2].textContent || '').trim();
                    group = (tds[3].textContent || '').trim();
                    year = (tds[4].textContent || '').trim();
                    semester = (tds[5].textContent || '').trim();
                    course = (tds[6].textContent || '').trim();
                    lastCtx = { cycle, program, group, year, semester };
                } else if (tds.length >= 2) {
                    // Rând continuare (<th colspan="6">): moștenește contextul grupei/ciclului anterior
                    cycle = lastCtx.cycle;
                    program = lastCtx.program;
                    group = lastCtx.group;
                    year = lastCtx.year;
                    semester = lastCtx.semester;
                    course = (tds[0].textContent || '').trim();
                } else {
                    return;
                }

                items.push({
                    id,
                    href: absHref,
                    cycle,
                    category: classifyCycle(cycle),
                    program,
                    group,
                    year,
                    yearNum: extractNumber(year),
                    semester,
                    semesterNum: extractNumber(semester),
                    course
                });
            });

            return items;
        };

        const CATEGORIES = [
            { key: 'c1_zi', label: 'Ciclul I — Zi', icon: '🎓' },
            { key: 'c1_fr', label: 'Ciclul I — Frecvență Redusă', icon: '📅' },
            { key: 'c2_master', label: 'Ciclul II — Masterat', icon: '🏛️' },
            { key: 'other', label: 'Alte registre', icon: '📁' }
        ];

        const PIN_STORAGE_KEY = 'upsc_pinned_registers_v1';

        const loadPinnedMap = () => {
            try {
                const raw = localStorage.getItem(PIN_STORAGE_KEY);
                const arr = raw ? JSON.parse(raw) : [];
                const map = new Map();
                if (Array.isArray(arr)) {
                    arr.forEach(item => {
                        if (item && item.id) map.set(String(item.id), item);
                    });
                }
                return map;
            } catch (err) {
                return new Map();
            }
        };

        const savePinnedMap = (map) => {
            try {
                localStorage.setItem(PIN_STORAGE_KEY, JSON.stringify(Array.from(map.values())));
            } catch (err) {}
        };

        const state = {
            registers: [],
            archiveRegisters: [],
            pinnedMap: loadPinnedMap(),
            archiveLoaded: false,
            loadingArchive: false,
            activeCategory: 'all',
            searchQuery: '',
            sortKey: 'default',
            sortDir: 'asc'
        };

        const PIN_SVG = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/></svg>`;

        const findRegisterById = (id) => {
            const sid = String(id);
            return state.registers.find(r => r.id === sid)
                || state.archiveRegisters.find(r => r.id === sid)
                || state.pinnedMap.get(sid)
                || null;
        };

        const togglePinRegister = (id) => {
            const sid = String(id);
            if (state.pinnedMap.has(sid)) {
                state.pinnedMap.delete(sid);
                savePinnedMap(state.pinnedMap);
                showToast('Registrul a fost desprins.', 2000);
            } else {
                const reg = findRegisterById(sid);
                if (reg) {
                    state.pinnedMap.set(sid, reg);
                    savePinnedMap(state.pinnedMap);
                    showToast('📌 Registrul a fost fixat sus.', 2000);
                }
            }
            renderDashboard();
        };

        // Colectăm link-urile către celelalte pagini din paginația SIMU (pag. 2, 3, 4...) fără a le încărca automat
        const currentUrlClean = window.location.href.split('#')[0];
        const pageUrlsMap = new Map();
        document.querySelectorAll('.pagination a.page-link[href]').forEach(a => {
            try {
                const url = new URL(a.getAttribute('href'), window.location.origin).href.split('#')[0];
                if (url && url !== currentUrlClean && url.includes('/electronicRegister')) {
                    const pageMatch = url.match(/[?&]page=(\d+)/);
                    const pageNum = pageMatch ? parseInt(pageMatch[1], 10) : 999;
                    if (!pageUrlsMap.has(url)) {
                        pageUrlsMap.set(url, pageNum);
                    }
                }
            } catch (err) {}
        });

        const archivePageEntries = Array.from(pageUrlsMap.entries())
            .sort((a, b) => a[1] - b[1])
            .slice(0, 15);
        const archivePageUrls = archivePageEntries.map(e => e[0]);
        const archivePageNums = archivePageEntries.map(e => e[1]).filter(n => n < 999);
        const archivePagesLabel = archivePageNums.length > 1
            ? `pag. ${archivePageNums[0]}–${archivePageNums[archivePageNums.length - 1]}`
            : (archivePageNums.length === 1 ? `pag. ${archivePageNums[0]}` : 'alte pagini');

        const loadArchivePages = () => {
            if (state.archiveLoaded || state.loadingArchive || archivePageUrls.length === 0) return;
            state.loadingArchive = true;
            renderDashboard();

            Promise.allSettled(
                archivePageUrls.map(url =>
                    fetch(url, { credentials: 'same-origin' })
                        .then(resp => (resp.ok ? resp.text() : ''))
                        .then(html => {
                            if (!html) return [];
                            const parser = new DOMParser();
                            const doc = parser.parseFromString(html, 'text/html');
                            return parseRegistersFromDoc(doc);
                        })
                        .catch(() => [])
                )
            ).then(results => {
                const existingIds = new Set(state.registers.map(r => r.id));
                const archiveById = new Map();
                results.forEach(res => {
                    if (res.status === 'fulfilled' && Array.isArray(res.value)) {
                        res.value.forEach(r => {
                            if (!existingIds.has(r.id) && !archiveById.has(r.id)) {
                                archiveById.set(r.id, r);
                            }
                        });
                    }
                });
                state.archiveRegisters = Array.from(archiveById.values());
                state.archiveLoaded = true;
                state.loadingArchive = false;
                renderDashboard();
                console.log(`[UPSC SIMU Plus] Loaded ${state.archiveRegisters.length} archive registers from ${archivePageUrls.length} page(s).`);
            });
        };

        const sortRegisters = (items) => {
            const mult = state.sortDir === 'desc' ? -1 : 1;
            return [...items].sort((a, b) => {
                if (state.sortKey === 'default' || state.sortKey === 'year') {
                    if (a.yearNum !== b.yearNum) return (a.yearNum - b.yearNum) * mult;
                    const courseCmp = a.course.localeCompare(b.course, 'ro', { sensitivity: 'base' });
                    if (courseCmp !== 0) return courseCmp;
                    const groupCmp = a.group.localeCompare(b.group, 'ro', { numeric: true, sensitivity: 'base' });
                    if (groupCmp !== 0) return groupCmp;
                    return a.semesterNum - b.semesterNum;
                }
                if (state.sortKey === 'course') {
                    const cmp = a.course.localeCompare(b.course, 'ro', { sensitivity: 'base' }) * mult;
                    if (cmp !== 0) return cmp;
                    if (a.yearNum !== b.yearNum) return a.yearNum - b.yearNum;
                    return a.group.localeCompare(b.group, 'ro', { numeric: true, sensitivity: 'base' });
                }
                if (state.sortKey === 'group') {
                    const cmp = a.group.localeCompare(b.group, 'ro', { numeric: true, sensitivity: 'base' }) * mult;
                    if (cmp !== 0) return cmp;
                    if (a.yearNum !== b.yearNum) return a.yearNum - b.yearNum;
                    return a.course.localeCompare(b.course, 'ro', { sensitivity: 'base' });
                }
                if (state.sortKey === 'program') {
                    const cmp = a.program.localeCompare(b.program, 'ro', { sensitivity: 'base' }) * mult;
                    if (cmp !== 0) return cmp;
                    if (a.yearNum !== b.yearNum) return a.yearNum - b.yearNum;
                    return a.course.localeCompare(b.course, 'ro', { sensitivity: 'base' });
                }
                return 0;
            });
        };

        // Ascundem tabelul nativ, paginația nativă și restrângem filtrele SIMU implicite
        nativeTable.classList.add('upsc-native-hidden');
        if (tableFooter) tableFooter.classList.add('upsc-native-hidden');
        const isSearchActive = window.location.pathname.includes('/search') && window.location.search.length > 1;
        if (cardHeader && !isSearchActive) {
            cardHeader.classList.add('upsc-filters-collapsed');
        }

        // Construim containerul principal al noului dashboard
        const dashboard = document.createElement('div');
        dashboard.id = 'upsc-registers-dashboard';
        cardBody.insertBefore(dashboard, cardBody.firstChild);

        const getSortArrow = (colKey) => {
            if (state.sortKey === colKey || (state.sortKey === 'default' && colKey === 'year')) {
                return `<span class="upsc-sort-ind">${state.sortDir === 'desc' ? '▼' : '▲'}</span>`;
            }
            return '';
        };

        const renderRowHtml = (r) => {
            const yearLabel = r.year || (r.yearNum < 99 ? `Anul ${r.yearNum}` : '—');
            const semLabel = r.semesterNum < 99 ? `S${r.semesterNum}` : '';
            const isPinned = state.pinnedMap.has(r.id);
            return `
                <tr data-href="${escapeHtml(r.href)}" data-reg-id="${escapeHtml(r.id)}" class="${isPinned ? 'upsc-row-pinned' : ''}" title="Click pentru a deschide registrul (Ctrl+Click pentru filă nouă)">
                    <td class="upsc-reg-col-year">
                        <span class="upsc-year-pill" data-year="${r.yearNum}">${escapeHtml(yearLabel)}</span>${semLabel ? `<span class="upsc-sem-sub">${escapeHtml(semLabel)}</span>` : ''}
                    </td>
                    <td class="upsc-reg-col-course">
                        <div class="upsc-course-name">${escapeHtml(r.course)}</div>
                    </td>
                    <td class="upsc-reg-col-group">
                        <span class="upsc-group-tag">${escapeHtml(r.group)}</span>
                    </td>
                    <td class="upsc-reg-col-program">
                        <div class="upsc-program-cell-inner">
                            <span class="upsc-program-text">${escapeHtml(r.program)}</span>
                            <button type="button" class="upsc-pin-btn ${isPinned ? 'pinned' : ''}" data-pin-id="${escapeHtml(r.id)}" title="${isPinned ? 'Desprinde registrul' : 'Fixează registrul sus'}" aria-label="${isPinned ? 'Desprinde registrul' : 'Fixează registrul sus'}">${PIN_SVG}</button>
                        </div>
                    </td>
                </tr>
            `;
        };

        const renderTableCard = (catKey, iconHtml, titleText, items) => {
            const sorted = sortRegisters(items);
            const countLabel = sorted.length === 1 ? '1 registru' : `${sorted.length} registre`;
            return `
                <div class="upsc-reg-section" data-cat="${escapeHtml(catKey)}">
                    <div class="upsc-reg-section-header">
                        <div class="upsc-reg-section-title">
                            <span class="upsc-section-icon">${iconHtml}</span>
                            <span>${escapeHtml(titleText)}</span>
                        </div>
                        <span class="upsc-reg-section-badge">${countLabel}</span>
                    </div>
                    <div class="upsc-reg-table-wrap">
                        <table class="upsc-reg-table">
                            <thead>
                                <tr>
                                    <th class="upsc-reg-col-year" data-sort="year">Anul${getSortArrow('year')}</th>
                                    <th class="upsc-reg-col-course" data-sort="course">Curs${getSortArrow('course')}</th>
                                    <th class="upsc-reg-col-group" data-sort="group">Grupă${getSortArrow('group')}</th>
                                    <th class="upsc-reg-col-program" data-sort="program">Program de studii${getSortArrow('program')}</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${sorted.map(renderRowHtml).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>
            `;
        };

        const renderSectionsForList = (itemsList, filterCat) => {
            const counts = { c1_zi: 0, c1_fr: 0, c2_master: 0, other: 0 };
            itemsList.forEach(r => {
                counts[r.category] = (counts[r.category] || 0) + 1;
            });

            const visibleCats = CATEGORIES.filter(c => {
                if (filterCat !== 'all' && filterCat !== c.key) return false;
                return (counts[c.key] || 0) > 0;
            });

            if (visibleCats.length === 0) {
                return `<div class="upsc-reg-empty">Nu au fost găsite registre pentru filtrul curent.</div>`;
            }

            return visibleCats.map(cat => {
                const catItems = itemsList.filter(r => r.category === cat.key);
                return renderTableCard(cat.key, cat.icon, cat.label, catItems);
            }).join('');
        };

        const renderDashboard = () => {
            const q = normalizeText(state.searchQuery);
            const matchesQuery = (r) => {
                if (!q) return true;
                const hay = normalizeText(`${r.year} ${r.course} ${r.group} ${r.program} ${r.semester}`);
                return hay.includes(q);
            };

            const filteredMain = state.registers.filter(matchesQuery);
            const filteredArchive = state.archiveRegisters.filter(matchesQuery);

            const counts = { all: filteredMain.length, c1_zi: 0, c1_fr: 0, c2_master: 0, other: 0 };
            filteredMain.forEach(r => {
                counts[r.category] = (counts[r.category] || 0) + 1;
            });

            const filtersCollapsed = cardHeader ? cardHeader.classList.contains('upsc-filters-collapsed') : true;

            const archiveBadgeText = state.loadingArchive
                ? '…'
                : (state.archiveLoaded ? String(filteredArchive.length) : archivePagesLabel);

            const archivePillHtml = archivePageUrls.length > 0
                ? `
                    <button type="button" class="upsc-reg-pill ${state.activeCategory === 'archive' ? 'active' : ''}" data-cat="archive" title="Încarcă registrele de pe ${escapeHtml(archivePagesLabel)}">
                        <span>📦 Registre anterioare</span>
                        <span class="upsc-reg-pill-count">${escapeHtml(archiveBadgeText)}</span>
                    </button>
                `
                : '';

            const pillsHtml = `
                <button type="button" class="upsc-reg-pill ${state.activeCategory === 'all' ? 'active' : ''}" data-cat="all">
                    <span>Toate</span>
                    <span class="upsc-reg-pill-count">${counts.all}</span>
                </button>
                ${CATEGORIES.filter(c => c.key !== 'other' || counts.other > 0).map(c => `
                    <button type="button" class="upsc-reg-pill ${state.activeCategory === c.key ? 'active' : ''}" data-cat="${c.key}">
                        <span>${c.icon} ${c.label}</span>
                        <span class="upsc-reg-pill-count">${counts[c.key] || 0}</span>
                    </button>
                `).join('')}
                ${archivePillHtml}
            `;

            const loadingHtml = state.loadingArchive
                ? `<span class="upsc-reg-loading-badge"><span class="upsc-reg-spinner"></span>Se încarcă ${escapeHtml(archivePagesLabel)}...</span>`
                : '';

            const resetSearchHtml = isSearchActive
                ? `<a href="${escapeHtml(getRegisterBaseUrl())}" class="upsc-reg-toggle-native" style="text-decoration:none;">↺ Resetează filtrul SIMU</a>`
                : '';

            let contentHtml = '';
            if (state.activeCategory === 'archive') {
                if (state.loadingArchive) {
                    contentHtml = `<div class="upsc-reg-empty"><span class="upsc-reg-spinner" style="display:inline-block;vertical-align:middle;margin-right:8px;"></span>Se încarcă registrele anterioare (${escapeHtml(archivePagesLabel)})...</div>`;
                } else {
                    contentHtml = renderSectionsForList(filteredArchive, 'all');
                }
            } else {
                const pinnedList = Array.from(state.pinnedMap.values()).filter(matchesQuery);
                const pinnedHtml = (state.activeCategory === 'all' && pinnedList.length > 0)
                    ? renderTableCard('pinned', PIN_SVG, 'Registre fixate', pinnedList)
                    : '';
                contentHtml = pinnedHtml + renderSectionsForList(filteredMain, state.activeCategory);
                if (archivePageUrls.length > 0) {
                    contentHtml += `
                        <div class="upsc-reg-archive-banner" id="upsc-open-archive-banner">
                            <span>📦 Mai există registre pe <b>${escapeHtml(archivePagesLabel)}</b> (semestre / ani anteriori).</span>
                            <span class="upsc-reg-archive-banner-btn">${state.archiveLoaded ? `Vezi cele ${state.archiveRegisters.length} registre anterioare →` : 'Încarcă registrele anterioare →'}</span>
                        </div>
                    `;
                }
            }

            const activeEl = document.activeElement;
            const keepSearchFocus = activeEl && activeEl.id === 'upsc-reg-search-input';
            const selStart = keepSearchFocus ? activeEl.selectionStart : null;
            const selEnd = keepSearchFocus ? activeEl.selectionEnd : null;

            dashboard.innerHTML = `
                <div class="upsc-reg-toolbar">
                    <div class="upsc-reg-pills">${pillsHtml}</div>
                    <div class="upsc-reg-controls">
                        ${loadingHtml}
                        ${resetSearchHtml}
                        <div class="upsc-reg-search-wrap">
                            <span class="upsc-reg-search-icon">🔍</span>
                            <input type="text" id="upsc-reg-search-input" class="upsc-reg-search" placeholder="Caută curs, grupă, program..." value="${escapeHtml(state.searchQuery)}" autocomplete="off">
                            <button type="button" id="upsc-reg-search-clear" class="upsc-reg-search-clear ${state.searchQuery ? 'visible' : ''}" title="Șterge căutarea">✕</button>
                        </div>
                        ${cardHeader ? `<button type="button" id="upsc-reg-toggle-filters" class="upsc-reg-toggle-native">${filtersCollapsed ? '⚙️ Filtre SIMU' : '✕ Ascunde filtre'}</button>` : ''}
                    </div>
                </div>
                ${contentHtml}
            `;

            if (keepSearchFocus) {
                const newInput = document.getElementById('upsc-reg-search-input');
                if (newInput) {
                    newInput.focus();
                    if (selStart !== null && selEnd !== null) {
                        newInput.setSelectionRange(selStart, selEnd);
                    }
                }
            }
        };

        // Delegare evenimente pe dashboard (un singur listener stabil)
        dashboard.addEventListener('click', (e) => {
            const pinBtn = e.target.closest('.upsc-pin-btn[data-pin-id]');
            if (pinBtn) {
                e.preventDefault();
                e.stopPropagation();
                togglePinRegister(pinBtn.getAttribute('data-pin-id'));
                return;
            }

            const pill = e.target.closest('.upsc-reg-pill');
            if (pill) {
                const cat = pill.getAttribute('data-cat') || 'all';
                state.activeCategory = cat;
                if (cat === 'archive' && !state.archiveLoaded) {
                    loadArchivePages();
                } else {
                    renderDashboard();
                }
                return;
            }

            if (e.target.closest('#upsc-open-archive-banner')) {
                state.activeCategory = 'archive';
                if (!state.archiveLoaded) {
                    loadArchivePages();
                } else {
                    renderDashboard();
                }
                return;
            }

            if (e.target.closest('#upsc-reg-search-clear')) {
                state.searchQuery = '';
                renderDashboard();
                return;
            }

            if (e.target.closest('#upsc-reg-toggle-filters') && cardHeader) {
                cardHeader.classList.toggle('upsc-filters-collapsed');
                renderDashboard();
                return;
            }

            const th = e.target.closest('.upsc-reg-table thead th[data-sort]');
            if (th) {
                const key = th.getAttribute('data-sort');
                if (state.sortKey === key || (state.sortKey === 'default' && key === 'year')) {
                    state.sortDir = state.sortDir === 'asc' ? 'desc' : 'asc';
                    state.sortKey = key;
                } else {
                    state.sortKey = key;
                    state.sortDir = 'asc';
                }
                renderDashboard();
                return;
            }

            const tr = e.target.closest('.upsc-reg-table tbody tr[data-href]');
            if (tr) {
                const href = tr.getAttribute('data-href');
                if (!href) return;
                if (e.ctrlKey || e.metaKey || e.button === 1) {
                    window.open(href, '_blank');
                } else {
                    window.location.href = href;
                }
            }
        });

        dashboard.addEventListener('auxclick', (e) => {
            if (e.button === 1) {
                const tr = e.target.closest('.upsc-reg-table tbody tr[data-href]');
                if (tr) {
                    e.preventDefault();
                    window.open(tr.getAttribute('data-href'), '_blank');
                }
            }
        });

        dashboard.addEventListener('input', (e) => {
            if (e.target && e.target.id === 'upsc-reg-search-input') {
                state.searchQuery = e.target.value;
                renderDashboard();
            }
        });

        // Parsăm imediat DOAR pagina curentă (paginile 2, 3, 4... se încarcă la cerere pe categoria „Registre anterioare”)
        const initialById = new Map();
        parseRegistersFromDoc(document).forEach(r => {
            if (!initialById.has(r.id)) initialById.set(r.id, r);
        });
        state.registers = Array.from(initialById.values());
        renderDashboard();
    }

    if (!document.getElementById('eregister')) {
        initSelectionPageOptimizations();
        const selectionPageObserver = new MutationObserver(initSelectionPageOptimizations);
        selectionPageObserver.observe(document.body, { childList: true, subtree: true });
    }

    initAutoCollapseSidebar();
    setTimeout(initAutoCollapseSidebar, 50);
    setTimeout(initAutoCollapseSidebar, 300);

    patchDeleteFunction();
    setTimeout(patchDeleteFunction, 200);
    setTimeout(patchDeleteFunction, 1000);

    patchSaveFunction();
    setTimeout(patchSaveFunction, 200);
    setTimeout(patchSaveFunction, 1000);
    setTimeout(patchSaveFunction, 2500);

    patchEvaluationPopupAndValidation();
    setTimeout(patchEvaluationPopupAndValidation, 200);
    setTimeout(patchEvaluationPopupAndValidation, 1000);
    setTimeout(patchEvaluationPopupAndValidation, 2500);

    document.addEventListener('focusin', (e) => {
        if (e.target.matches && e.target.matches(inputsSelector)) {
            patchEvaluationPopupAndValidation();
            setTimeout(ensureExtraPopupButtons, 10);
            setTimeout(ensureExtraPopupButtons, 100);
        }
    }, true);

})();