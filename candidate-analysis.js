/* Candidate distribution: pure data functions shared by the UI and checks. */
(function (root) {
    'use strict';
    const types = ['縣長', '縣議員', '鄉鎮長', '鄉鎮民代表', '村里長'];
    const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    const number = value => /^\d+$/.test(String(value).trim()) ? Number(value) : null;
    const sum = values => values.some(v => v === null) ? null : values.reduce((a, b) => a + b, 0);
    const ratio = (a, b) => a !== null && b > 0 ? a / b * 100 : null;
    const fmt = value => value === null ? '—' : value.toLocaleString('zh-TW');
    const pct = value => value === null ? '—' : value.toFixed(2) + '%';
    function csv(text) {
        const rows = []; let row = [], field = '', quoted = false;
        for (let i = 0; i < text.length; i++) {
            const c = text[i];
            if (c === '"') { if (quoted && text[i + 1] === '"') { field += '"'; i++; } else quoted = !quoted; }
            else if (!quoted && (c === ',' || c === '\n')) { row.push(field.trim()); field = ''; if (c === '\n') { rows.push(row); row = []; } }
            else if (c !== '\r') field += c;
        }
        row.push(field.trim()); rows.push(row);
        return rows.filter(r => r.some(Boolean));
    }
    function parse(text) {
        const rows = csv(text.replace(/^\uFEFF/, ''));
        if (rows.length < 4) throw new Error('目前尚無可分析的得票資料。');
        const stations = rows[2][2] === '投開票所編號', start = stations ? 4 : 2;
        const candidates = []; let col = start;
        while (rows[0][col] && rows[1][col]) {
            const raw = rows[1][col];
            candidates.push({id: rows[0][col], name: raw.replace(/\[.*?\]/g, '').replace(/[*!#?]/g, '').trim(), party: rows[2][col] === '無' ? '無黨籍' : rows[2][col], winner: raw.includes('*')}); col++;
        }
        if (!candidates.length) throw new Error('尚無候選人資料。');
        const records = rows.slice(3).filter(r => r[0] && r[0] !== '鄉鎮').map(r => ({town: r[0], village: r[1] || '', station: stations ? r[2] : '', location: stations ? r[3] : '', votes: candidates.map((_, i) => number(r[start + i] ?? '')), valid: number(r[col] ?? '')}));
        if (!records.length) throw new Error('目前尚無可分析的得票資料。');
        return {candidates, records};
    }
    function aggregate(records, index) {
        const votes = records[0].votes.map((_, i) => sum(records.map(r => r.votes[i])));
        const valid = sum(records.map(r => r.valid)), value = votes[index];
        const complete = votes.every(v => v !== null);
        return {votes: value, valid, rate: ratio(value, valid), rank: complete ? 1 + votes.filter(v => v > value).length : null, tied: complete && votes.filter(v => v === value).length > 1, count: votes.length};
    }
    function distribution(data, index, level, town = '', village = '') {
        const groups = new Map();
        data.records.filter(r => (!town || r.town === town) && (!village || r.village === village)).forEach(r => {
            if ((level === 'village' && !r.village) || (level === 'station' && !r.station)) return;
            const parts = level === 'town' ? [r.town] : level === 'village' ? [r.town, r.village] : [r.town, r.village, r.station];
            const key = JSON.stringify(parts);
            if (!groups.has(key)) groups.set(key, {town: r.town, village: level === 'town' ? '' : r.village, station: level === 'station' ? r.station : '', label: level === 'station' ? `第 ${r.station} 投開票所` : parts.at(-1), location: r.location, records: []});
            groups.get(key).records.push(r);
        });
        const total = aggregate(data.records, index).votes;
        const townOrder = ['金城鎮', '金寧鄉', '金湖鎮', '金沙鎮', '烈嶼鄉', '烏坵鄉'];
        return [...groups.values()].sort((a,b) => townOrder.indexOf(a.town) - townOrder.indexOf(b.town) || (level === 'station' ? a.station.localeCompare(b.station, 'en', {numeric:true}) : 0)).map((g, order) => ({...g, order, ...aggregate(g.records, index), share: ratio(aggregate(g.records, index).votes, total)}));
    }
    const api = {parse, aggregate, distribution};
    if (typeof module !== 'undefined') module.exports = api;
    if (!root.document) return;
    document.addEventListener('click', event => {
        const link = event.target.closest('a.ca-entry');
        if (!link || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault(); root.renderCandidateAnalysis();
    });
    const cache = new Map();
    const townOrder = ['金城鎮', '金寧鄉', '金湖鎮', '金沙鎮', '烈嶼鄉', '烏坵鄉'];
    let request = 0, state = {}, catalog = [], data, election, rows = [];
    const unique = values => [...new Set(values)];
    const rank = r => r.rank === null ? '—' : `${r.tied ? '並列 ' : ''}${r.rank} / ${r.count}`;
    const options = (items, selected) => items.map(([v,t]) => `<option value="${esc(v)}" ${v === selected ? 'selected' : ''}>${esc(t)}</option>`).join('');
    const select = (label,key,items) => `<label>${label}<select aria-label="${label}" data-key="${key}">${options(items,state[key])}</select></label>`;
    function save(push = false) {
        const params = {view:'candidateAnalysis', ...state};
        const query = new URLSearchParams(Object.entries(params).filter(([,v]) => v !== ''));
        if (push && location.search !== '?' + query) history.pushState(params,'','?' + query);
        else history.replaceState(params,'','?' + query);
    }
    function breadcrumbs(detail) {
        for (const id of ['breadcrumb','breadcrumb-bottom']) {
            const el = document.getElementById(id); el.style.display = '';
            el.innerHTML = `<a href="?view=main" data-ca-nav="home">首頁</a> / <a href="?view=local2026" data-ca-nav="local">2026 地方公職人員選舉</a> / ${detail ? '<a href="?view=candidateAnalysis" data-ca-nav="search">候選人得票查詢</a>' : '<span class="active">候選人得票查詢</span>'}`;
        }
    }
    document.addEventListener('click', event => {
        const link = event.target.closest('[data-ca-nav]');
        if (!link || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        if (link.dataset.caNav === 'home') root.renderMainMenu(true);
        else if (link.dataset.caNav === 'local') root.renderLocal2026('', '', true);
        else open({q:state.q,type:state.type},catalog,true);
    });
    async function open(params, elections, push = true) {
        const ticket = ++request;
        catalog = elections.filter(e => String(e.year) === '2026' && types.includes(e.type))
            .sort((a,b) => types.indexOf(a.type)-types.indexOf(b.type) || a.file.localeCompare(b.file,'en',{numeric:true}));
        state = {q:params.q || '', type:params.type || '', file:params.file || '', candidate:String(params.candidate || ''), level:params.level || '', town:params.town || '', village:params.village || '', sort:params.sort || 'order', direction:params.direction || 'desc'};
        if (!types.includes(state.type)) state.type = '';
        election = catalog.find(e => e.file === state.file);
        if (!election || !state.candidate) {
            state.file = ''; state.candidate = ''; save(push); breadcrumbs(false); renderSearch();
            if (push) root.scrollPageTo(0);
            return;
        }
        save(push); breadcrumbs(true);
        try {
            if (!cache.has(state.file)) {
                document.getElementById('content').innerHTML = '<p class="loading-state" role="status">正在載入得票資料…</p>';
                const file = state.file;
                const response = await fetch(file);
                if (!response.ok) throw new Error('資料載入失敗，請稍後重試。');
                cache.set(file,parse(await response.text()));
            }
            if (ticket !== request || new URLSearchParams(location.search).get('view') !== 'candidateAnalysis') return;
            data = cache.get(state.file);
            if (!data.candidates.some(c => c.id === state.candidate)) throw new Error('找不到這位候選人的參選資料，請重新搜尋。');
            normalize(); save(false); renderDetail();
            if (push) root.scrollPageTo(0);
        } catch(error) {
            if (ticket !== request || new URLSearchParams(location.search).get('view') !== 'candidateAnalysis') return;
            document.getElementById('content').innerHTML = `<div class="ca-error"><p role="alert">${esc(error.message)}</p><button id="ca-retry">重試</button> <a href="?view=candidateAnalysis" data-ca-nav="search">回到搜尋</a></div>`;
            document.getElementById('ca-retry').onclick = () => open(state,catalog,false);
        }
    }
    function renderSearch() {
        root.updatePageMeta('候選人得票查詢','搜尋2026地方選舉候選人，查詢各鄉鎮、村里與投開票所得票。');
        document.getElementById('content').innerHTML = `<section class="ca-page ca-search-page">
            <h2 class="ca-title">候選人得票查詢</h2>
            <form class="ca-search-form" role="search"><label for="ca-search">2026 地方公職人員選舉</label><div class="ca-search-field"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg><input id="ca-search" name="q" type="search" autocomplete="off" placeholder="輸入候選人姓名" value="${esc(state.q)}" aria-label="搜尋候選人姓名"><button type="submit">搜尋</button></div></form>
            <div class="ca-type-filter" role="group" aria-label="選舉類別">${[['','全部'],...types.map(t=>[t,t])].map(([v,t])=>`<button data-type="${v}" aria-pressed="${state.type===v}">${t}</button>`).join('')}</div>
            <div id="ca-results"></div></section>`;
        const input = document.getElementById('ca-search');
        input.oninput = () => {state.q=input.value;save();renderResults();};
        document.querySelector('.ca-search-form').onsubmit = event => {event.preventDefault();state.q=input.value;save();renderResults();document.getElementById('ca-result-count')?.focus();};
        document.querySelector('.ca-type-filter').onclick = event => {
            const button=event.target.closest('[data-type]');if(!button)return;
            state.type=button.dataset.type;save();
            document.querySelectorAll('[data-type]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.type===state.type)));
            renderResults();
        };
        document.getElementById('ca-results').onclick = event => {
            const link=event.target.closest('[data-candidate-file]');
            if(!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)return;
            event.preventDefault();open({...state,file:link.dataset.candidateFile,candidate:link.dataset.candidateId,level:'',town:'',village:'',sort:'order'},catalog,true);
        };
        renderResults();
    }
    function renderResults() {
        const query=state.q.replace(/\s/g,'');
        const results=catalog.filter(e=>!state.type||e.type===state.type).map(e=>({e,candidates:(e.summaryData?.allCandidates || []).filter(c=>!query||c.name.replace(/\s/g,'').includes(query)).sort((a,b)=>Number(a.number)-Number(b.number))})).filter(g=>g.candidates.length);
        const count=results.reduce((n,g)=>n+g.candidates.length,0);
        const target=document.getElementById('ca-results');
        if(!query&&!state.type) {
            target.innerHTML='<p class="ca-search-help">輸入全名或部分姓名，或選擇上方選舉類別瀏覽候選人。</p>';return;
        }
        target.innerHTML=`<p id="ca-result-count" class="ca-result-count" tabindex="-1" role="status">${query ? `「${esc(state.q.trim())}」· ` : ''}${count} 位候選人</p>${count ? results.map(({e,candidates})=>`<section class="ca-result-group"><h3>${esc(e.uiName.replace(/^2026年\s*/,''))}</h3><div class="ca-result-list">${candidates.map(c=>{
            const href='?'+new URLSearchParams({view:'candidateAnalysis',file:e.file,candidate:c.number,q:state.q,type:state.type});
            return `<a href="${esc(href)}" data-candidate-file="${esc(e.file)}" data-candidate-id="${esc(c.number)}"><span class="ca-result-number">${esc(c.number)}</span><strong>${esc(c.name)}</strong><span class="ca-result-party">${esc(c.party.replace(/-\d+$/,'').replace(/^無$/,'無黨籍'))}</span><span class="ca-result-action">得票分布</span></a>`;
        }).join('')}</div></section>`).join('') : '<p class="ca-search-help">沒有符合的候選人。試試部分姓名，或將類別切換為「全部」。</p>'}`;
    }
    function levels() {
        return [['town','鄉鎮'],['village','村里'],['station','投開票所']].filter(([key])=>data.records.some(r=>r[key])&&!(key==='town'&&['鄉鎮長','鄉鎮民代表','村里長'].includes(election.type))&&!(key==='village'&&election.type==='村里長'));
    }
    function normalize() {
        if(!levels().some(([key])=>key===state.level))state.level=levels()[0]?.[0]||'town';
        if(!data.records.some(r=>r.town===state.town))state.town='';
        if(!data.records.some(r=>(!state.town||r.town===state.town)&&r.village===state.village))state.village='';
        if(state.level==='town'){state.town='';state.village='';}
        if(state.level==='village')state.village='';
        if(!['order','votes','rate','rank','share'].includes(state.sort))state.sort='order';
        if(!['asc','desc'].includes(state.direction))state.direction='desc';
    }
    function renderDetail() {
        const index=data.candidates.findIndex(c=>c.id===state.candidate),candidate=data.candidates[index];
        const total=aggregate(data.records,index);
        const profile = (typeof globalCandidateData !== 'undefined' ? globalCandidateData[candidate.name] : null) || {};
        const placeholder = `images/portraits/${/女|female/i.test(profile.sex || '') ? 'female' : 'male'}-placeholder.png`;
        const portrait = profile.photo ? `candidates/${profile.photo}` : placeholder;
        root.updatePageMeta(`${candidate.name}｜得票分布`,`${election.uiName}候選人得票分析`);
        document.getElementById('content').innerHTML=`<section class="ca-page ca-detail">
            <div class="ca-election-line"><p>${esc(election.uiName)}</p><a href="?view=candidateAnalysis" data-ca-nav="search">更換候選人</a></div>
            <div class="ca-profile-header">
                <img class="ca-portrait" src="${esc(portrait)}" alt="${esc(profile.photo ? candidate.name+'的照片' : candidate.name+'（暫無照片）')}" width="88" height="108">
                <div class="ca-identity"><p class="ca-ballot">${esc(candidate.id)} 號候選人</p><h2>${esc(candidate.name)}</h2><p class="ca-affiliation"><span>${esc(candidate.party)}</span>${candidate.winner?'<span class="ca-elected">當選</span>':''}</p></div>
            </div>
            <dl class="ca-overall"><div><dt>全選區得票</dt><dd>${fmt(total.votes)}<small> 票</small></dd></div><div><dt>得票率</dt><dd>${pct(total.rate)}</dd></div><div><dt>選區排名</dt><dd>${rank(total)}</dd></div></dl>
            <div class="ca-data-sheet">
                <div class="ca-sheet-toolbar"><div class="ca-levels" role="group" aria-label="分析層級">${levels().map(([key,label])=>`<button data-level="${key}" aria-pressed="${key===state.level}">${label}</button>`).join('')}</div><div class="ca-tools"><button id="ca-export">匯出</button><button id="ca-share">複製連結</button></div></div>
                <div id="ca-geography"></div>
                <div class="ca-table-top"><p id="ca-scope" aria-live="polite"></p><button id="ca-reset-sort">行政順序</button></div>
                <p class="ca-mobile-hint">表格可左右滑動 · 點欄名排序</p>
                <div class="ca-table-wrap" tabindex="0" role="region" aria-label="各地得票表"><table class="ca-table"><caption class="ca-sr-only">${esc(candidate.name)}各地得票，點選欄名可排序</caption><thead></thead><tbody></tbody><tfoot></tfoot></table></div>
            </div>
            <div class="ca-foot"><p>得票率＝當地得票 ÷ 當地有效票；票源占比＝當地得票 ÷ 本人全選區總票數。</p><details><summary>排名與資料說明</summary><p>排名比較本場選舉在當地的所有候選人，同票並列（1、1、3）。地方排名不代表當選。缺漏顯示「—」；有效票為零時不計算得票率。表內長條以 100% 為滿格。票源占比的分母不隨地區篩選改變。</p></details></div><p id="ca-status" role="status"></p>
            </section>`;
        const page=document.querySelector('.ca-detail');
        const photo = page.querySelector('.ca-portrait');
        photo.onerror = () => {
            photo.onerror = null;
            photo.src = placeholder;
            photo.alt = candidate.name + '（暫無照片）';
        };
        page.onclick=event=>{
            const level=event.target.closest('[data-level]'), town=event.target.closest('[data-town]'), drill=event.target.closest('[data-row]'), sort=event.target.closest('[data-sort]');
            if(level)change('level',level.dataset.level);
            else if(town)change('town',town.dataset.town);
            else if(drill){const r=rows[Number(drill.dataset.row)];state.town=r.town;if(state.level==='village')state.village=r.village;change('level',state.level==='town'?'village':'station');}
            else if(sort){const key=sort.dataset.sort;state.direction=state.sort===key?(state.direction==='asc'?'desc':'asc'):(key==='rank'?'asc':'desc');change('sort',key);}
        };
        page.onchange=event=>{if(event.target.matches('select[data-key]'))change(event.target.dataset.key,event.target.value);};
        document.getElementById('ca-reset-sort').onclick=()=>change('sort','order');
        document.getElementById('ca-export').onclick=exportCSV;
        document.getElementById('ca-share').onclick=async()=>{try{await navigator.clipboard.writeText(location.href);document.getElementById('ca-status').textContent='已複製連結。';}catch{document.getElementById('ca-status').textContent='請複製瀏覽器網址分享目前結果。';}};
        updateTable();
    }
    function updateTable() {
        const index=data.candidates.findIndex(c=>c.id===state.candidate);
        rows=distribution(data,index,state.level,state.town,state.village);
        rows.sort((a,b)=>state.sort==='order'?a.order-b.order:a[state.sort]===null?(b[state.sort]===null?0:1):b[state.sort]===null?-1:(a[state.sort]-b[state.sort])*(state.direction==='asc'?1:-1)||a.order-b.order);
        const records=data.records.filter(r=>(!state.town||r.town===state.town)&&(!state.village||r.village===state.village));
        const shown=aggregate(records,index),total=aggregate(data.records,index);
        const towns=unique(data.records.map(r=>r.town)).sort((a,b)=>townOrder.indexOf(a)-townOrder.indexOf(b));
        const geography=document.getElementById('ca-geography');
        geography.innerHTML=state.level!=='town'&&towns.length>1?`<div class="ca-town-filter" role="group" aria-label="篩選鄉鎮">${['',...towns].map(t=>`<button data-town="${t}" aria-pressed="${state.town===t}">${t||'全部鄉鎮'}</button>`).join('')}</div>`:'';
        if(state.level==='station') {
            const choices=unique(data.records.filter(r=>!state.town||r.town===state.town).map(r=>r.village));
            if(choices.length>1)geography.innerHTML+=`<div class="ca-village-filter">${select('村里','village',[['','全部村里'],...choices.map(v=>[v,v])])}</div>`;
        }
        geography.hidden=!geography.innerHTML;
        document.querySelectorAll('[data-level]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.level===state.level)));
        const scope=[state.town,state.village].filter(Boolean).join(' · ');
        document.getElementById('ca-scope').textContent=`${scope||'全選區'} · ${rows.length} ${({town:'個鄉鎮',village:'個村里',station:'個投開票所'})[state.level]}`;
        document.getElementById('ca-reset-sort').hidden=state.sort==='order';
        const headers=[['地區','order'],['得票數','votes'],['得票率','rate'],['排名','rank'],['票源占比','share']];
        document.querySelector('.ca-table thead').innerHTML='<tr>'+headers.map(([label,key])=>`<th scope="col" aria-sort="${state.sort===key&&key!=='order'?(state.direction==='asc'?'ascending':'descending'):'none'}">${key==='order'?`<span>${state.level==='station'?'投開票所':'地區'}</span>`:`<button data-sort="${key}" aria-label="依${label}排序">${label}<span class="ca-sort-mark" aria-hidden="true">${state.sort===key?(state.direction==='asc'?'↑':'↓'):'↕'}</span></button>`}</th>`).join('')+'</tr>';
        const canDrill=state.level!=='station'&&levels().some(([k])=>k===(state.level==='town'?'village':'station'));
        document.querySelector('.ca-table tbody').innerHTML=rows.map((r,i)=>`<tr><th scope="row">${canDrill?`<button class="ca-drill" data-row="${i}" aria-label="查看${r.label}的${state.level==='town'?'村里':'投開票所'}">${esc(r.label)}<svg viewBox="0 0 12 12" aria-hidden="true"><path d="m4 2 4 4-4 4"/></svg></button>`:`<span class="ca-station-number">${esc(r.station)}</span>`}${state.level==='station'?`<small>${esc(r.location)}</small><small class="ca-muted">${esc(r.town+' '+r.village)}</small>`:state.level==='village'&&!state.town?`<small class="ca-muted">${esc(r.town)}</small>`:''}</th><td>${fmt(r.votes)}</td><td class="ca-rate-cell"><span>${pct(r.rate)}</span><span class="ca-rate-track" aria-hidden="true"><i style="width:${Math.min(100,r.rate||0)}%"></i></span></td><td>${rank(r)}</td><td class="ca-share-cell">${pct(r.share)}</td></tr>`).join('');
        document.querySelector('.ca-table tfoot').innerHTML=`<tr><th scope="row">${scope?'篩選合計':'全選區合計'}</th><td>${fmt(shown.votes)}</td><td>${pct(shown.rate)}</td><td>${rank(shown)}</td><td>${pct(ratio(shown.votes,total.votes))}</td></tr>`;
    }
    function change(key,value) {
        const scroll=document.getElementById('page-scroll');const y=scroll.scrollTop;
        const active=document.activeElement;
        const focusKey=active?.dataset.sort?`[data-sort="${active.dataset.sort}"]`:active?.dataset.key?`[data-key="${active.dataset.key}"]`:active?.dataset.town!==undefined?`[data-town="${value}"]`:null;
        state[key]=value;if(key==='town')state.village='';normalize();save(true);updateTable();
        scroll.scrollTop=y;
        if(focusKey)document.querySelector(focusKey)?.focus({preventScroll:true});
        else if(key==='level')document.querySelector(`[data-level="${state.level}"]`)?.focus({preventScroll:true});
    }
    function exportCSV() {
        const c=data.candidates.find(c=>c.id===state.candidate);
        const body=[['選舉','候選人','鄉鎮','村里','投開票所','位置','得票數','當地有效票','得票率(%)','當地排名','同票並列','候選人數','占本人總得票(%)'],...rows.map(r=>[election.uiName,c.name,r.town,r.village,r.station,r.station?r.location:'',r.votes,r.valid,r.rate===null?'':r.rate.toFixed(4),r.rank,r.tied?'是':'否',r.count,r.share===null?'':r.share.toFixed(4)])];
        const text=body.map(row=>row.map(v=>'"'+String(v??'').replace(/^[=+@-]/,"'$&").replace(/"/g,'""')+'"').join(',')).join('\r\n');
        const url=URL.createObjectURL(new Blob(['\uFEFF'+text],{type:'text/csv;charset=utf-8;'}));
        const a=document.createElement('a');a.href=url;a.download=`${election.uiName}-${c.name}-${state.level}.csv`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
        document.getElementById('ca-status').textContent=`已匯出 ${rows.length} 筆資料。`;
    }
    root.CandidateAnalysis={...api,open};
})(typeof window !== 'undefined' ? window : globalThis);
