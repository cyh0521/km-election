// ================= 數據與設定區 =================
const APP_VERSION = "260317-1";

window.candidatePortraitPlaceholder = function(sex) {
    const kind = /女|female/i.test(sex || '') ? 'female' : /男|male/i.test(sex || '') ? 'male' : 'neutral';
    return `<span class="portrait-placeholder portrait-placeholder--${kind}" role="img" aria-label="無照片">
        <img src="images/portraits/${kind === 'female' ? 'female' : 'male'}-placeholder.png" alt="" aria-hidden="true" width="82" height="82" decoding="async">
    </span>`;
};

function getPageScrollY() {
    const page = document.getElementById('page-scroll');
    return page ? page.scrollTop : window.scrollY;
}

function scrollPageTo(y) {
    const page = document.getElementById('page-scroll');
    if (page) page.scrollTop = y;
    else window.scrollTo(0, y);
}

// Soften content changes without delaying navigation or animating individual result rows.
(function setupPageTransition() {
    const content = document.getElementById('content');
    if (!content) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let currentAnimation = null;
    new MutationObserver(records => {
        if (!records.some(record => record.type === 'childList')) return;
        if (reducedMotion.matches || content.querySelector(':scope > .loading-state')) return;
        currentAnimation?.cancel();
        currentAnimation = content.animate(
            [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'translateY(0)' }],
            { duration: 180, easing: 'ease-out' }
        );
    }).observe(content, { childList: true });
})();

// Mobile header follows scroll direction without reacting to tiny movements.
(function setupMobileHeader() {
    const page = document.getElementById('page-scroll');
    const header = document.querySelector('header');
    if (!page || !header) return;
    const mobile = window.matchMedia('(max-width: 600px)');
    let previousY = 0;
    let direction = 0;
    let distance = 0;
    const reset = () => {
        header.classList.remove('is-scroll-hidden');
        previousY = Math.max(0, page.scrollTop);
        direction = 0;
        distance = 0;
    };
    mobile.addEventListener('change', reset);
    header.addEventListener('focusin', reset);
    page.addEventListener('scroll', () => {
        if (!mobile.matches) return;
        const y = Math.max(0, Math.min(page.scrollTop, page.scrollHeight - page.clientHeight));
        const delta = y - previousY;
        previousY = y;
        if (y <= 56) { reset(); return; }
        const nextDirection = Math.sign(delta);
        if (!nextDirection) return;
        if (nextDirection !== direction) distance = 0;
        direction = nextDirection;
        distance += Math.abs(delta);
        if (distance >= 12) {
            header.classList.toggle('is-scroll-hidden', direction > 0);
            distance = 0;
        }
    }, {passive: true});
})();

// Align the header action with the actual content edge, including scrollbar width.
(function alignHeaderAction() {
    const container = document.querySelector('.page-scroll > .container');
    const header = document.querySelector('header');
    if (!container || !header) return;
    const update = () => {
        const bounds = container.getBoundingClientRect();
        const padding = parseFloat(getComputedStyle(container).paddingRight) || 0;
        header.style.setProperty('--content-right-edge', `${window.innerWidth - bounds.right + padding}px`);
    };
    new ResizeObserver(update).observe(container);
    window.addEventListener('resize', update, {passive: true});
    update();
})();

// ================= SEO：動態更新頁面 Meta =================
function updatePageMeta(title, description) {
    const siteName = '金門政治山︱最完整的金門選舉資料庫';

    // <title>
    document.title = title ? `${title} | ${siteName}` : siteName;

    // <meta name="description">
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
        metaDesc.setAttribute('content', description ||
            '金門縣選舉歷史資料庫，收錄1972年至今各類選舉完整得票數據。');
    }

    // Open Graph
    const ogTitle = document.querySelector('meta[property="og:title"]');
    const ogDesc  = document.querySelector('meta[property="og:description"]');
    const ogUrl   = document.querySelector('meta[property="og:url"]');
    if (ogTitle) ogTitle.setAttribute('content', title ? `${title} | ${siteName}` : siteName);
    if (ogDesc && description) ogDesc.setAttribute('content', description);
    if (ogUrl)  ogUrl.setAttribute('content', window.location.href);
}
    
    const availableElections = [

        {file: "elections/A/A2024.csv",year: "2024",type: "總統副總統",uiName: "2024年 總統副總統選舉",summaryData: null},
        {file: "elections/A/A2020.csv",year: "2020",type: "總統副總統",uiName: "2020年 總統副總統選舉",summaryData: null},
        {file: "elections/A/A2016.csv",year: "2016",type: "總統副總統",uiName: "2016年 總統副總統選舉",summaryData: null},
        {file: "elections/A/A2012.csv",year: "2012",type: "總統副總統",uiName: "2012年 總統副總統選舉",summaryData: null},
        {file: "elections/A/A2008.csv",year: "2008",type: "總統副總統",uiName: "2008年 總統副總統選舉",summaryData: null},
        {file: "elections/A/A2004.csv",year: "2004",type: "總統副總統",uiName: "2004年 總統副總統選舉",summaryData: null},
        {file: "elections/A/A2000.csv",year: "2000",type: "總統副總統",uiName: "2000年 總統副總統選舉",summaryData: null},
        {file: "elections/A/A1996.csv",year: "1996",type: "總統副總統",uiName: "1996年 總統副總統選舉",summaryData: null},

        {file: "elections/B/B2024.csv",year: "2024",type: "區域立委",uiName: "2024年 立法委員選舉",summaryData: null},
        {file: "elections/B/B2020.csv",year: "2020",type: "區域立委",uiName: "2020年 立法委員選舉",summaryData: null},
        {file: "elections/B/B2019.csv",year: "2019",type: "區域立委",uiName: "2019年 立法委員補選",summaryData: null},
        {file: "elections/B/B2016.csv",year: "2016",type: "區域立委",uiName: "2016年 立法委員選舉",summaryData: null},
        {file: "elections/B/B2012.csv",year: "2012",type: "區域立委",uiName: "2012年 立法委員選舉",summaryData: null},
        {file: "elections/B/B2008.csv",year: "2008",type: "區域立委",uiName: "2008年 立法委員選舉",summaryData: null},
        {file: "elections/B/B2004.csv",year: "2004",type: "區域立委",uiName: "2004年 立法委員選舉",summaryData: null},
        {file: "elections/B/B2001.csv",year: "2001",type: "區域立委",uiName: "2001年 立法委員選舉",summaryData: null},
        {file: "elections/B/B1998.csv",year: "1998",type: "區域立委",uiName: "1998年 立法委員選舉",summaryData: null},
        {file: "elections/B/B1995.csv",year: "1995",type: "區域立委",uiName: "1995年 立法委員選舉",summaryData: null},
        {file: "elections/B/B1992.csv",year: "1992",type: "區域立委",uiName: "1992年 立法委員選舉",summaryData: null},
        {file: "elections/B/B1989.csv",year: "1989",type: "區域立委",uiName: "1989年 第6次增額立委選舉",summaryData: null},
        {file: "elections/B/B1986.csv",year: "1986",type: "區域立委",uiName: "1986年 第5次增額立委選舉",summaryData: null},
        {file: "elections/B/B1983.csv",year: "1983",type: "區域立委",uiName: "1983年 第4次增額立委選舉",summaryData: null},
        {file: "elections/B/B1980.csv",year: "1980",type: "區域立委",uiName: "1980年 第3次增額立委選舉",summaryData: null},
        {file: "elections/B/B1975.csv",year: "1975",type: "區域立委",uiName: "1975年 第2次增額立委選舉",summaryData: null},
        {file: "elections/B/B1972.csv",year: "1972",type: "區域立委",uiName: "1972年 第1次增額立委選舉",summaryData: null},

        {file: "elections/C/C2024.csv",year: "2024",type: "不分區立委",uiName: "2024年 不分區立委選舉",summaryData: null},
        {file: "elections/C/C2020.csv",year: "2020",type: "不分區立委",uiName: "2020年 不分區立委選舉",summaryData: null},
        {file: "elections/C/C2016.csv",year: "2016",type: "不分區立委",uiName: "2016年 不分區立委選舉",summaryData: null},
        {file: "elections/C/C2012.csv",year: "2012",type: "不分區立委",uiName: "2012年 不分區立委選舉",summaryData: null},
        {file: "elections/C/C2008.csv",year: "2008",type: "不分區立委",uiName: "2008年 不分區立委選舉",summaryData: null},

        {file: "elections/D/D2005.csv",year: "2005",type: "國大代表",uiName: "2005年 任務型國代選舉",summaryData: null},
        {file: "elections/D/D1996.csv",year: "1996",type: "國大代表",uiName: "1996年 國大代表選舉",summaryData: null},
        {file: "elections/D/D1991.csv",year: "1991",type: "國大代表",uiName: "1991年 國大代表選舉",summaryData: null},

        {file: "elections/E/E2026.csv",year: "2026",type: "縣長",uiName: "2026年 縣長選舉",summaryData: null},
        {file: "elections/E/E2022.csv",year: "2022",type: "縣長",uiName: "2022年 縣長選舉",summaryData: null},
        {file: "elections/E/E2018.csv",year: "2018",type: "縣長",uiName: "2018年 縣長選舉",summaryData: null},
        {file: "elections/E/E2014.csv",year: "2014",type: "縣長",uiName: "2014年 縣長選舉",summaryData: null},
        {file: "elections/E/E2009.csv",year: "2009",type: "縣長",uiName: "2009年 縣長選舉",summaryData: null},
        {file: "elections/E/E2005.csv",year: "2005",type: "縣長",uiName: "2005年 縣長選舉",summaryData: null},
        {file: "elections/E/E2001.csv",year: "2001",type: "縣長",uiName: "2001年 縣長選舉",summaryData: null},
        {file: "elections/E/E1997.csv",year: "1997",type: "縣長",uiName: "1997年 縣長選舉",summaryData: null},
        {file: "elections/E/E1993.csv",year: "1993",type: "縣長",uiName: "1993年 縣長選舉",summaryData: null},

        {file: "elections/F/F2026-D3.csv",year: "2026",type: "縣議員",uiName: "2026年 縣議員選舉第3選區",summaryData: null},
        {file: "elections/F/F2026-D2.csv",year: "2026",type: "縣議員",uiName: "2026年 縣議員選舉第2選區",summaryData: null},
        {file: "elections/F/F2026-D1.csv",year: "2026",type: "縣議員",uiName: "2026年 縣議員選舉第1選區",summaryData: null},
        {file: "elections/F/F2022-D3.csv",year: "2022",type: "縣議員",uiName: "2022年 縣議員選舉第3選區",summaryData: null},
        {file: "elections/F/F2022-D2.csv",year: "2022",type: "縣議員",uiName: "2022年 縣議員選舉第2選區",summaryData: null},
        {file: "elections/F/F2022-D1.csv",year: "2022",type: "縣議員",uiName: "2022年 縣議員選舉第1選區",summaryData: null},
        {file: "elections/F/F2018-D3.csv",year: "2018",type: "縣議員",uiName: "2018年 縣議員選舉第3選區",summaryData: null},
        {file: "elections/F/F2018-D2.csv",year: "2018",type: "縣議員",uiName: "2018年 縣議員選舉第2選區",summaryData: null},
        {file: "elections/F/F2018-D1.csv",year: "2018",type: "縣議員",uiName: "2018年 縣議員選舉第1選區",summaryData: null},
        {file: "elections/F/F2014-D3.csv",year: "2014",type: "縣議員",uiName: "2014年 縣議員選舉第3選區",summaryData: null},
        {file: "elections/F/F2014-D2.csv",year: "2014",type: "縣議員",uiName: "2014年 縣議員選舉第2選區",summaryData: null},
        {file: "elections/F/F2014-D1.csv",year: "2014",type: "縣議員",uiName: "2014年 縣議員選舉第1選區",summaryData: null},
        {file: "elections/F/F2009-D2.csv",year: "2009",type: "縣議員",uiName: "2009年 縣議員選舉第2選區",summaryData: null},
        {file: "elections/F/F2009-D1.csv",year: "2009",type: "縣議員",uiName: "2009年 縣議員選舉第1選區",summaryData: null},
        {file: "elections/F/F2005.csv",year: "2005",type: "縣議員",uiName: "2005年 縣議員選舉",summaryData: null},
        {file: "elections/F/F2002.csv",year: "2002",type: "縣議員",uiName: "2002年 縣議員選舉",summaryData: null},
        {file: "elections/F/F1998.csv",year: "1998",type: "縣議員",uiName: "1998年 縣議員選舉",summaryData: null},
        {file: "elections/F/F1994-D5.csv",year: "1994",type: "縣議員",uiName: "1994年 縣議員選舉第5選區",summaryData: null},
        {file: "elections/F/F1994-D4.csv",year: "1994",type: "縣議員",uiName: "1994年 縣議員選舉第4選區",summaryData: null},
        {file: "elections/F/F1994-D3.csv",year: "1994",type: "縣議員",uiName: "1994年 縣議員選舉第3選區",summaryData: null},
        {file: "elections/F/F1994-D2.csv",year: "1994",type: "縣議員",uiName: "1994年 縣議員選舉第2選區",summaryData: null},
        {file: "elections/F/F1994-D1.csv",year: "1994",type: "縣議員",uiName: "1994年 縣議員選舉第1選區",summaryData: null},
        {file: "elections/F/F1990-D5.csv",year: "1990",type: "縣議員",uiName: "1990年 諮詢代表選舉-烈嶼鄉",summaryData: null},
        {file: "elections/F/F1990-D4.csv",year: "1990",type: "縣議員",uiName: "1990年 諮詢代表選舉-金沙鎮",summaryData: null},
        {file: "elections/F/F1990-D3.csv",year: "1990",type: "縣議員",uiName: "1990年 諮詢代表選舉-金湖鎮",summaryData: null},
        {file: "elections/F/F1990-D2.csv",year: "1990",type: "縣議員",uiName: "1990年 諮詢代表選舉-金寧鄉",summaryData: null},
        {file: "elections/F/F1990-D1.csv",year: "1990",type: "縣議員",uiName: "1990年 諮詢代表選舉-金城鎮",summaryData: null},

        {file: "elections/G/G2026F.csv",year: "2026",type: "鄉鎮長",uiName: "2026年 烏坵鄉長選舉",summaryData: null},
        {file: "elections/G/G2026E.csv",year: "2026",type: "鄉鎮長",uiName: "2026年 烈嶼鄉長選舉",summaryData: null},
        {file: "elections/G/G2026D.csv",year: "2026",type: "鄉鎮長",uiName: "2026年 金沙鎮長選舉",summaryData: null},
        {file: "elections/G/G2026C.csv",year: "2026",type: "鄉鎮長",uiName: "2026年 金湖鎮長選舉",summaryData: null},
        {file: "elections/G/G2026B.csv",year: "2026",type: "鄉鎮長",uiName: "2026年 金寧鄉長選舉",summaryData: null},
        {file: "elections/G/G2026A.csv",year: "2026",type: "鄉鎮長",uiName: "2026年 金城鎮長選舉",summaryData: null},
        {file: "elections/G/G2023F.csv",year: "2023",type: "鄉鎮長",uiName: "2023年 烏坵鄉長補選",summaryData: null},
        {file: "elections/G/G2022F.csv",year: "2022",type: "鄉鎮長",uiName: "2022年 烏坵鄉長選舉",summaryData: null},
        {file: "elections/G/G2022E.csv",year: "2022",type: "鄉鎮長",uiName: "2022年 烈嶼鄉長選舉",summaryData: null},
        {file: "elections/G/G2022D.csv",year: "2022",type: "鄉鎮長",uiName: "2022年 金沙鎮長選舉",summaryData: null},
        {file: "elections/G/G2022C.csv",year: "2022",type: "鄉鎮長",uiName: "2022年 金湖鎮長選舉",summaryData: null},
        {file: "elections/G/G2022B.csv",year: "2022",type: "鄉鎮長",uiName: "2022年 金寧鄉長選舉",summaryData: null},
        {file: "elections/G/G2022A.csv",year: "2022",type: "鄉鎮長",uiName: "2022年 金城鎮長選舉",summaryData: null},
        {file: "elections/G/G2018F.csv",year: "2018",type: "鄉鎮長",uiName: "2018年 烏坵鄉長選舉",summaryData: null},
        {file: "elections/G/G2018E.csv",year: "2018",type: "鄉鎮長",uiName: "2018年 烈嶼鄉長選舉",summaryData: null},
        {file: "elections/G/G2018D.csv",year: "2018",type: "鄉鎮長",uiName: "2018年 金沙鎮長選舉",summaryData: null},
        {file: "elections/G/G2018C.csv",year: "2018",type: "鄉鎮長",uiName: "2018年 金湖鎮長選舉",summaryData: null},
        {file: "elections/G/G2018B.csv",year: "2018",type: "鄉鎮長",uiName: "2018年 金寧鄉長選舉",summaryData: null},
        {file: "elections/G/G2018A.csv",year: "2018",type: "鄉鎮長",uiName: "2018年 金城鎮長選舉",summaryData: null},
        {file: "elections/G/G2014F.csv",year: "2014",type: "鄉鎮長",uiName: "2014年 烏坵鄉長選舉",summaryData: null},
        {file: "elections/G/G2014E.csv",year: "2014",type: "鄉鎮長",uiName: "2014年 烈嶼鄉長選舉",summaryData: null},
        {file: "elections/G/G2014D.csv",year: "2014",type: "鄉鎮長",uiName: "2014年 金沙鎮長選舉",summaryData: null},
        {file: "elections/G/G2014C.csv",year: "2014",type: "鄉鎮長",uiName: "2014年 金湖鎮長選舉",summaryData: null},
        {file: "elections/G/G2014B.csv",year: "2014",type: "鄉鎮長",uiName: "2014年 金寧鄉長選舉",summaryData: null},
        {file: "elections/G/G2014A.csv",year: "2014",type: "鄉鎮長",uiName: "2014年 金城鎮長選舉",summaryData: null},
        {file: "elections/G/G2009F.csv",year: "2009",type: "鄉鎮長",uiName: "2009年 烏坵鄉長選舉",summaryData: null},
        {file: "elections/G/G2009E.csv",year: "2009",type: "鄉鎮長",uiName: "2009年 烈嶼鄉長選舉",summaryData: null},
        {file: "elections/G/G2009D.csv",year: "2009",type: "鄉鎮長",uiName: "2009年 金沙鎮長選舉",summaryData: null},
        {file: "elections/G/G2009C.csv",year: "2009",type: "鄉鎮長",uiName: "2009年 金湖鎮長選舉",summaryData: null},
        {file: "elections/G/G2009B.csv",year: "2009",type: "鄉鎮長",uiName: "2009年 金寧鄉長選舉",summaryData: null},
        {file: "elections/G/G2009A.csv",year: "2009",type: "鄉鎮長",uiName: "2009年 金城鎮長選舉",summaryData: null},
        {file: "elections/G/G2006F.csv",year: "2006",type: "鄉鎮長",uiName: "2006年 烏坵鄉長補選",summaryData: null},
        {file: "elections/G/G2003C.csv",year: "2003",type: "鄉鎮長",uiName: "2003年 金湖鎮長補選",summaryData: null},
        {file: "elections/G/G2002F.csv",year: "2002",type: "鄉鎮長",uiName: "2002年 烏坵鄉長選舉",summaryData: null},
        {file: "elections/G/G2002E.csv",year: "2002",type: "鄉鎮長",uiName: "2002年 烈嶼鄉長選舉",summaryData: null},
        {file: "elections/G/G2002D.csv",year: "2002",type: "鄉鎮長",uiName: "2002年 金沙鎮長選舉",summaryData: null},
        {file: "elections/G/G2002C.csv",year: "2002",type: "鄉鎮長",uiName: "2002年 金湖鎮長選舉",summaryData: null},
        {file: "elections/G/G2002B.csv",year: "2002",type: "鄉鎮長",uiName: "2002年 金寧鄉長選舉",summaryData: null},
        {file: "elections/G/G2002A.csv",year: "2002",type: "鄉鎮長",uiName: "2002年 金城鎮長選舉",summaryData: null},
        {file: "elections/G/G2005F.csv",year: "2005",type: "鄉鎮長",uiName: "2005年 烏坵鄉長選舉",summaryData: null},
        {file: "elections/G/G2005E.csv",year: "2005",type: "鄉鎮長",uiName: "2005年 烈嶼鄉長選舉",summaryData: null},
        {file: "elections/G/G2005D.csv",year: "2005",type: "鄉鎮長",uiName: "2005年 金沙鎮長選舉",summaryData: null},
        {file: "elections/G/G2005C.csv",year: "2005",type: "鄉鎮長",uiName: "2005年 金湖鎮長選舉",summaryData: null},
        {file: "elections/G/G2005B.csv",year: "2005",type: "鄉鎮長",uiName: "2005年 金寧鄉長選舉",summaryData: null},
        {file: "elections/G/G2005A.csv",year: "2005",type: "鄉鎮長",uiName: "2005年 金城鎮長選舉",summaryData: null},
        {file: "elections/G/G1998F.csv",year: "1998",type: "鄉鎮長",uiName: "1998年 烏坵鄉長選舉",summaryData: null},
        {file: "elections/G/G1998E.csv",year: "1998",type: "鄉鎮長",uiName: "1998年 烈嶼鄉長選舉",summaryData: null},
        {file: "elections/G/G1998D.csv",year: "1998",type: "鄉鎮長",uiName: "1998年 金沙鎮長選舉",summaryData: null},
        {file: "elections/G/G1998C.csv",year: "1998",type: "鄉鎮長",uiName: "1998年 金湖鎮長選舉",summaryData: null},
        {file: "elections/G/G1998B.csv",year: "1998",type: "鄉鎮長",uiName: "1998年 金寧鄉長選舉",summaryData: null},
        {file: "elections/G/G1998A.csv",year: "1998",type: "鄉鎮長",uiName: "1998年 金城鎮長選舉",summaryData: null},

        {file: "elections/H/H2006E.csv",year: "2006",type: "鄉鎮民代表",uiName: "2006年 烈嶼鄉民代表選舉",summaryData: null},
        {file: "elections/H/H2010F.csv",year: "2010",type: "鄉鎮民代表",uiName: "2010年 烏坵鄉民代表選舉",summaryData: null},
        {file: "elections/H/H2010E.csv",year: "2010",type: "鄉鎮民代表",uiName: "2010年 烈嶼鄉民代表選舉",summaryData: null},
        {file: "elections/H/H2010D.csv",year: "2010",type: "鄉鎮民代表",uiName: "2010年 金沙鎮民代表選舉",summaryData: null},
        {file: "elections/H/H2010C.csv",year: "2010",type: "鄉鎮民代表",uiName: "2010年 金湖鎮民代表選舉",summaryData: null},
        {file: "elections/H/H2010B.csv",year: "2010",type: "鄉鎮民代表",uiName: "2010年 金寧鄉民代表選舉",summaryData: null},
        {file: "elections/H/H2010A.csv",year: "2010",type: "鄉鎮民代表",uiName: "2010年 金城鎮民代表選舉",summaryData: null},
        {file: "elections/H/H2014F.csv",year: "2014",type: "鄉鎮民代表",uiName: "2014年 烏坵鄉民代表選舉",summaryData: null},
        {file: "elections/H/H2014E.csv",year: "2014",type: "鄉鎮民代表",uiName: "2014年 烈嶼鄉民代表選舉",summaryData: null},
        {file: "elections/H/H2014D.csv",year: "2014",type: "鄉鎮民代表",uiName: "2014年 金沙鎮民代表選舉",summaryData: null},
        {file: "elections/H/H2014C.csv",year: "2014",type: "鄉鎮民代表",uiName: "2014年 金湖鎮民代表選舉",summaryData: null},
        {file: "elections/H/H2014B.csv",year: "2014",type: "鄉鎮民代表",uiName: "2014年 金寧鄉民代表選舉",summaryData: null},
        {file: "elections/H/H2014A.csv",year: "2014",type: "鄉鎮民代表",uiName: "2014年 金城鎮民代表選舉",summaryData: null},
        {file: "elections/H/H2018F.csv",year: "2018",type: "鄉鎮民代表",uiName: "2018年 烏坵鄉民代表選舉",summaryData: null},
        {file: "elections/H/H2018E.csv",year: "2018",type: "鄉鎮民代表",uiName: "2018年 烈嶼鄉民代表選舉",summaryData: null},
        {file: "elections/H/H2018D.csv",year: "2018",type: "鄉鎮民代表",uiName: "2018年 金沙鎮民代表選舉",summaryData: null},
        {file: "elections/H/H2018C.csv",year: "2018",type: "鄉鎮民代表",uiName: "2018年 金湖鎮民代表選舉",summaryData: null},
        {file: "elections/H/H2018B.csv",year: "2018",type: "鄉鎮民代表",uiName: "2018年 金寧鄉民代表選舉",summaryData: null},
        {file: "elections/H/H2018A.csv",year: "2018",type: "鄉鎮民代表",uiName: "2018年 金城鎮民代表選舉",summaryData: null},
        {file: "elections/H/H2022F.csv",year: "2022",type: "鄉鎮民代表",uiName: "2022年 烏坵鄉民代表選舉",summaryData: null},
        {file: "elections/H/H2022E.csv",year: "2022",type: "鄉鎮民代表",uiName: "2022年 烈嶼鄉民代表選舉",summaryData: null},
        {file: "elections/H/H2022D.csv",year: "2022",type: "鄉鎮民代表",uiName: "2022年 金沙鎮民代表選舉",summaryData: null},
        {file: "elections/H/H2022C.csv",year: "2022",type: "鄉鎮民代表",uiName: "2022年 金湖鎮民代表選舉",summaryData: null},
        {file: "elections/H/H2022B.csv",year: "2022",type: "鄉鎮民代表",uiName: "2022年 金寧鄉民代表選舉",summaryData: null},
        {file: "elections/H/H2022A.csv",year: "2022",type: "鄉鎮民代表",uiName: "2022年 金城鎮民代表選舉",summaryData: null},
        {file: "elections/H/H2026F.csv",year: "2026",type: "鄉鎮民代表",uiName: "2026年 烏坵鄉民代表選舉",summaryData: null},
        {file: "elections/H/H2026E.csv",year: "2026",type: "鄉鎮民代表",uiName: "2026年 烈嶼鄉民代表選舉",summaryData: null},
        {file: "elections/H/H2026D.csv",year: "2026",type: "鄉鎮民代表",uiName: "2026年 金沙鎮民代表選舉",summaryData: null},
        {file: "elections/H/H2026C.csv",year: "2026",type: "鄉鎮民代表",uiName: "2026年 金湖鎮民代表選舉",summaryData: null},
        {file: "elections/H/H2026B.csv",year: "2026",type: "鄉鎮民代表",uiName: "2026年 金寧鄉民代表選舉",summaryData: null},
        {file: "elections/H/H2026A.csv",year: "2026",type: "鄉鎮民代表",uiName: "2026年 金城鎮民代表選舉",summaryData: null},

        {file: "elections/I/I2026A-1.csv",year: "2026",type: "村里長",uiName: "2026年 金城鎮東門里長選舉",summaryData: null},
        {file: "elections/I/I2026A-2.csv",year: "2026",type: "村里長",uiName: "2026年 金城鎮南門里長選舉",summaryData: null},
        {file: "elections/I/I2026A-3.csv",year: "2026",type: "村里長",uiName: "2026年 金城鎮西門里長選舉",summaryData: null},
        {file: "elections/I/I2026A-4.csv",year: "2026",type: "村里長",uiName: "2026年 金城鎮北門里長選舉",summaryData: null},
        {file: "elections/I/I2026A-5.csv",year: "2026",type: "村里長",uiName: "2026年 金城鎮賢庵里長選舉",summaryData: null},
        {file: "elections/I/I2026A-6.csv",year: "2026",type: "村里長",uiName: "2026年 金城鎮金水里長選舉",summaryData: null},
        {file: "elections/I/I2026A-7.csv",year: "2026",type: "村里長",uiName: "2026年 金城鎮古城里長選舉",summaryData: null},
        {file: "elections/I/I2026A-8.csv",year: "2026",type: "村里長",uiName: "2026年 金城鎮珠沙里長選舉",summaryData: null},
        {file: "elections/I/I2026B-1.csv",year: "2026",type: "村里長",uiName: "2026年 金寧鄉古寧村長選舉",summaryData: null},
        {file: "elections/I/I2026B-2.csv",year: "2026",type: "村里長",uiName: "2026年 金寧鄉安美村長選舉",summaryData: null},
        {file: "elections/I/I2026B-3.csv",year: "2026",type: "村里長",uiName: "2026年 金寧鄉湖埔村長選舉",summaryData: null},
        {file: "elections/I/I2026B-4.csv",year: "2026",type: "村里長",uiName: "2026年 金寧鄉榜林村長選舉",summaryData: null},
        {file: "elections/I/I2026B-5.csv",year: "2026",type: "村里長",uiName: "2026年 金寧鄉盤山村長選舉",summaryData: null},
        {file: "elections/I/I2026B-6.csv",year: "2026",type: "村里長",uiName: "2026年 金寧鄉后盤村長選舉",summaryData: null},
        {file: "elections/I/I2026C-1.csv",year: "2026",type: "村里長",uiName: "2026年 金湖鎮新市里長選舉",summaryData: null},
        {file: "elections/I/I2026C-2.csv",year: "2026",type: "村里長",uiName: "2026年 金湖鎮山外里長選舉",summaryData: null},
        {file: "elections/I/I2026C-3.csv",year: "2026",type: "村里長",uiName: "2026年 金湖鎮溪湖里長選舉",summaryData: null},
        {file: "elections/I/I2026C-4.csv",year: "2026",type: "村里長",uiName: "2026年 金湖鎮蓮庵里長選舉",summaryData: null},
        {file: "elections/I/I2026C-5.csv",year: "2026",type: "村里長",uiName: "2026年 金湖鎮料羅里長選舉",summaryData: null},
        {file: "elections/I/I2026C-6.csv",year: "2026",type: "村里長",uiName: "2026年 金湖鎮新湖里長選舉",summaryData: null},
        {file: "elections/I/I2026C-7.csv",year: "2026",type: "村里長",uiName: "2026年 金湖鎮正義里長選舉",summaryData: null},
        {file: "elections/I/I2026C-8.csv",year: "2026",type: "村里長",uiName: "2026年 金湖鎮瓊林里長選舉",summaryData: null},
        {file: "elections/I/I2026D-1.csv",year: "2026",type: "村里長",uiName: "2026年 金沙鎮汶沙里長選舉",summaryData: null},
        {file: "elections/I/I2026D-2.csv",year: "2026",type: "村里長",uiName: "2026年 金沙鎮何斗里長選舉",summaryData: null},
        {file: "elections/I/I2026D-3.csv",year: "2026",type: "村里長",uiName: "2026年 金沙鎮浦山里長選舉",summaryData: null},
        {file: "elections/I/I2026D-4.csv",year: "2026",type: "村里長",uiName: "2026年 金沙鎮西園里長選舉",summaryData: null},
        {file: "elections/I/I2026D-5.csv",year: "2026",type: "村里長",uiName: "2026年 金沙鎮官嶼里長選舉",summaryData: null},
        {file: "elections/I/I2026D-6.csv",year: "2026",type: "村里長",uiName: "2026年 金沙鎮三山里長選舉",summaryData: null},
        {file: "elections/I/I2026D-7.csv",year: "2026",type: "村里長",uiName: "2026年 金沙鎮大洋里長選舉",summaryData: null},
        {file: "elections/I/I2026D-8.csv",year: "2026",type: "村里長",uiName: "2026年 金沙鎮光前里長選舉",summaryData: null},
        {file: "elections/I/I2026E-1.csv",year: "2026",type: "村里長",uiName: "2026年 烈嶼鄉林湖村長選舉",summaryData: null},
        {file: "elections/I/I2026E-2.csv",year: "2026",type: "村里長",uiName: "2026年 烈嶼鄉黃埔村長選舉",summaryData: null},
        {file: "elections/I/I2026E-3.csv",year: "2026",type: "村里長",uiName: "2026年 烈嶼鄉西口村長選舉",summaryData: null},
        {file: "elections/I/I2026E-4.csv",year: "2026",type: "村里長",uiName: "2026年 烈嶼鄉上林村長選舉",summaryData: null},
        {file: "elections/I/I2026E-5.csv",year: "2026",type: "村里長",uiName: "2026年 烈嶼鄉上岐村長選舉",summaryData: null},
        {file: "elections/I/I2026F-1.csv",year: "2026",type: "村里長",uiName: "2026年 烏坵鄉大坵村長選舉",summaryData: null},
        {file: "elections/I/I2026F-2.csv",year: "2026",type: "村里長",uiName: "2026年 烏坵鄉小坵村長選舉",summaryData: null},

        {file: "elections/I/I2024D-7.csv",year: "2024",type: "村里長",uiName: "2024年 金沙鎮大洋里長補選",summaryData: null},
        {file: "elections/I/I2024D-8.csv",year: "2024",type: "村里長",uiName: "2024年 金沙鎮光前里長補選",summaryData: null},
        {file: "elections/I/I2023F-1.csv",year: "2023",type: "村里長",uiName: "2023年 烏坵鄉大坵村長補選",summaryData: null},

        {file: "elections/I/I2022A-1.csv",year: "2022",type: "村里長",uiName: "2022年 金城鎮東門里長選舉",summaryData: null},
        {file: "elections/I/I2022A-2.csv",year: "2022",type: "村里長",uiName: "2022年 金城鎮南門里長選舉",summaryData: null},
        {file: "elections/I/I2022A-3.csv",year: "2022",type: "村里長",uiName: "2022年 金城鎮西門里長選舉",summaryData: null},
        {file: "elections/I/I2022A-4.csv",year: "2022",type: "村里長",uiName: "2022年 金城鎮北門里長選舉",summaryData: null},
        {file: "elections/I/I2022A-5.csv",year: "2022",type: "村里長",uiName: "2022年 金城鎮賢庵里長選舉",summaryData: null},
        {file: "elections/I/I2022A-6.csv",year: "2022",type: "村里長",uiName: "2022年 金城鎮金水里長選舉",summaryData: null},
        {file: "elections/I/I2022A-7.csv",year: "2022",type: "村里長",uiName: "2022年 金城鎮古城里長選舉",summaryData: null},
        {file: "elections/I/I2022A-8.csv",year: "2022",type: "村里長",uiName: "2022年 金城鎮珠沙里長選舉",summaryData: null},
        {file: "elections/I/I2022B-1.csv",year: "2022",type: "村里長",uiName: "2022年 金寧鄉古寧村長選舉",summaryData: null},
        {file: "elections/I/I2022B-2.csv",year: "2022",type: "村里長",uiName: "2022年 金寧鄉安美村長選舉",summaryData: null},
        {file: "elections/I/I2022B-3.csv",year: "2022",type: "村里長",uiName: "2022年 金寧鄉湖埔村長選舉",summaryData: null},
        {file: "elections/I/I2022B-4.csv",year: "2022",type: "村里長",uiName: "2022年 金寧鄉榜林村長選舉",summaryData: null},
        {file: "elections/I/I2022B-5.csv",year: "2022",type: "村里長",uiName: "2022年 金寧鄉盤山村長選舉",summaryData: null},
        {file: "elections/I/I2022B-6.csv",year: "2022",type: "村里長",uiName: "2022年 金寧鄉后盤村長選舉",summaryData: null},
        {file: "elections/I/I2022C-1.csv",year: "2022",type: "村里長",uiName: "2022年 金湖鎮新市里長選舉",summaryData: null},
        {file: "elections/I/I2022C-2.csv",year: "2022",type: "村里長",uiName: "2022年 金湖鎮山外里長選舉",summaryData: null},
        {file: "elections/I/I2022C-3.csv",year: "2022",type: "村里長",uiName: "2022年 金湖鎮溪湖里長選舉",summaryData: null},
        {file: "elections/I/I2022C-4.csv",year: "2022",type: "村里長",uiName: "2022年 金湖鎮蓮庵里長選舉",summaryData: null},
        {file: "elections/I/I2022C-5.csv",year: "2022",type: "村里長",uiName: "2022年 金湖鎮料羅里長選舉",summaryData: null},
        {file: "elections/I/I2022C-6.csv",year: "2022",type: "村里長",uiName: "2022年 金湖鎮新湖里長選舉",summaryData: null},
        {file: "elections/I/I2022C-7.csv",year: "2022",type: "村里長",uiName: "2022年 金湖鎮正義里長選舉",summaryData: null},
        {file: "elections/I/I2022C-8.csv",year: "2022",type: "村里長",uiName: "2022年 金湖鎮瓊林里長選舉",summaryData: null},
        {file: "elections/I/I2022D-1.csv",year: "2022",type: "村里長",uiName: "2022年 金沙鎮汶沙里長選舉",summaryData: null},
        {file: "elections/I/I2022D-2.csv",year: "2022",type: "村里長",uiName: "2022年 金沙鎮何斗里長選舉",summaryData: null},
        {file: "elections/I/I2022D-3.csv",year: "2022",type: "村里長",uiName: "2022年 金沙鎮浦山里長選舉",summaryData: null},
        {file: "elections/I/I2022D-4.csv",year: "2022",type: "村里長",uiName: "2022年 金沙鎮西園里長選舉",summaryData: null},
        {file: "elections/I/I2022D-5.csv",year: "2022",type: "村里長",uiName: "2022年 金沙鎮官嶼里長選舉",summaryData: null},
        {file: "elections/I/I2022D-6.csv",year: "2022",type: "村里長",uiName: "2022年 金沙鎮三山里長選舉",summaryData: null},
        {file: "elections/I/I2022D-7.csv",year: "2022",type: "村里長",uiName: "2022年 金沙鎮大洋里長選舉",summaryData: null},
        {file: "elections/I/I2022D-8.csv",year: "2022",type: "村里長",uiName: "2022年 金沙鎮光前里長選舉",summaryData: null},
        {file: "elections/I/I2022E-1.csv",year: "2022",type: "村里長",uiName: "2022年 烈嶼鄉林湖村長選舉",summaryData: null},
        {file: "elections/I/I2022E-2.csv",year: "2022",type: "村里長",uiName: "2022年 烈嶼鄉黃埔村長選舉",summaryData: null},
        {file: "elections/I/I2022E-3.csv",year: "2022",type: "村里長",uiName: "2022年 烈嶼鄉西口村長選舉",summaryData: null},
        {file: "elections/I/I2022E-4.csv",year: "2022",type: "村里長",uiName: "2022年 烈嶼鄉上林村長選舉",summaryData: null},
        {file: "elections/I/I2022E-5.csv",year: "2022",type: "村里長",uiName: "2022年 烈嶼鄉上岐村長選舉",summaryData: null},
        {file: "elections/I/I2022F-1.csv",year: "2022",type: "村里長",uiName: "2022年 烏坵鄉大坵村長選舉",summaryData: null},
        {file: "elections/I/I2022F-2.csv",year: "2022",type: "村里長",uiName: "2022年 烏坵鄉小坵村長選舉",summaryData: null},

        {file: "elections/I/I2018A-1.csv",year: "2018",type: "村里長",uiName: "2018年 金城鎮東門里長選舉",summaryData: null},
        {file: "elections/I/I2018A-2.csv",year: "2018",type: "村里長",uiName: "2018年 金城鎮南門里長選舉",summaryData: null},
        {file: "elections/I/I2018A-3.csv",year: "2018",type: "村里長",uiName: "2018年 金城鎮西門里長選舉",summaryData: null},
        {file: "elections/I/I2018A-4.csv",year: "2018",type: "村里長",uiName: "2018年 金城鎮北門里長選舉",summaryData: null},
        {file: "elections/I/I2018A-5.csv",year: "2018",type: "村里長",uiName: "2018年 金城鎮賢庵里長選舉",summaryData: null},
        {file: "elections/I/I2018A-6.csv",year: "2018",type: "村里長",uiName: "2018年 金城鎮金水里長選舉",summaryData: null},
        {file: "elections/I/I2018A-7.csv",year: "2018",type: "村里長",uiName: "2018年 金城鎮古城里長選舉",summaryData: null},
        {file: "elections/I/I2018A-8.csv",year: "2018",type: "村里長",uiName: "2018年 金城鎮珠沙里長選舉",summaryData: null},
        {file: "elections/I/I2018B-1.csv",year: "2018",type: "村里長",uiName: "2018年 金寧鄉古寧村長選舉",summaryData: null},
        {file: "elections/I/I2018B-2.csv",year: "2018",type: "村里長",uiName: "2018年 金寧鄉安美村長選舉",summaryData: null},
        {file: "elections/I/I2018B-3.csv",year: "2018",type: "村里長",uiName: "2018年 金寧鄉湖埔村長選舉",summaryData: null},
        {file: "elections/I/I2018B-4.csv",year: "2018",type: "村里長",uiName: "2018年 金寧鄉榜林村長選舉",summaryData: null},
        {file: "elections/I/I2018B-5.csv",year: "2018",type: "村里長",uiName: "2018年 金寧鄉盤山村長選舉",summaryData: null},
        {file: "elections/I/I2018B-6.csv",year: "2018",type: "村里長",uiName: "2018年 金寧鄉后盤村長選舉",summaryData: null},
        {file: "elections/I/I2018C-1.csv",year: "2018",type: "村里長",uiName: "2018年 金湖鎮新市里長選舉",summaryData: null},
        {file: "elections/I/I2018C-2.csv",year: "2018",type: "村里長",uiName: "2018年 金湖鎮山外里長選舉",summaryData: null},
        {file: "elections/I/I2018C-3.csv",year: "2018",type: "村里長",uiName: "2018年 金湖鎮溪湖里長選舉",summaryData: null},
        {file: "elections/I/I2018C-4.csv",year: "2018",type: "村里長",uiName: "2018年 金湖鎮蓮庵里長選舉",summaryData: null},
        {file: "elections/I/I2018C-5.csv",year: "2018",type: "村里長",uiName: "2018年 金湖鎮料羅里長選舉",summaryData: null},
        {file: "elections/I/I2018C-6.csv",year: "2018",type: "村里長",uiName: "2018年 金湖鎮新湖里長選舉",summaryData: null},
        {file: "elections/I/I2018C-7.csv",year: "2018",type: "村里長",uiName: "2018年 金湖鎮正義里長選舉",summaryData: null},
        {file: "elections/I/I2018C-8.csv",year: "2018",type: "村里長",uiName: "2018年 金湖鎮瓊林里長選舉",summaryData: null},
        {file: "elections/I/I2018D-1.csv",year: "2018",type: "村里長",uiName: "2018年 金沙鎮汶沙里長選舉",summaryData: null},
        {file: "elections/I/I2018D-2.csv",year: "2018",type: "村里長",uiName: "2018年 金沙鎮何斗里長選舉",summaryData: null},
        {file: "elections/I/I2018D-3.csv",year: "2018",type: "村里長",uiName: "2018年 金沙鎮浦山里長選舉",summaryData: null},
        {file: "elections/I/I2018D-4.csv",year: "2018",type: "村里長",uiName: "2018年 金沙鎮西園里長選舉",summaryData: null},
        {file: "elections/I/I2018D-5.csv",year: "2018",type: "村里長",uiName: "2018年 金沙鎮官嶼里長選舉",summaryData: null},
        {file: "elections/I/I2018D-6.csv",year: "2018",type: "村里長",uiName: "2018年 金沙鎮三山里長選舉",summaryData: null},
        {file: "elections/I/I2018D-7.csv",year: "2018",type: "村里長",uiName: "2018年 金沙鎮大洋里長選舉",summaryData: null},
        {file: "elections/I/I2018D-8.csv",year: "2018",type: "村里長",uiName: "2018年 金沙鎮光前里長選舉",summaryData: null},
        {file: "elections/I/I2018E-1.csv",year: "2018",type: "村里長",uiName: "2018年 烈嶼鄉林湖村長選舉",summaryData: null},
        {file: "elections/I/I2018E-2.csv",year: "2018",type: "村里長",uiName: "2018年 烈嶼鄉黃埔村長選舉",summaryData: null},
        {file: "elections/I/I2018E-3.csv",year: "2018",type: "村里長",uiName: "2018年 烈嶼鄉西口村長選舉",summaryData: null},
        {file: "elections/I/I2018E-4.csv",year: "2018",type: "村里長",uiName: "2018年 烈嶼鄉上林村長選舉",summaryData: null},
        {file: "elections/I/I2018E-5.csv",year: "2018",type: "村里長",uiName: "2018年 烈嶼鄉上岐村長選舉",summaryData: null},
        {file: "elections/I/I2018F-1.csv",year: "2018",type: "村里長",uiName: "2018年 烏坵鄉大坵村長選舉",summaryData: null},
        {file: "elections/I/I2018F-2.csv",year: "2018",type: "村里長",uiName: "2018年 烏坵鄉小坵村長選舉",summaryData: null},

        {file: "elections/I/I2014A-1.csv",year: "2014",type: "村里長",uiName: "2014年 金城鎮東門里長選舉",summaryData: null},
        {file: "elections/I/I2014A-2.csv",year: "2014",type: "村里長",uiName: "2014年 金城鎮南門里長選舉",summaryData: null},
        {file: "elections/I/I2014A-3.csv",year: "2014",type: "村里長",uiName: "2014年 金城鎮西門里長選舉",summaryData: null},
        {file: "elections/I/I2014A-4.csv",year: "2014",type: "村里長",uiName: "2014年 金城鎮北門里長選舉",summaryData: null},
        {file: "elections/I/I2014A-5.csv",year: "2014",type: "村里長",uiName: "2014年 金城鎮賢庵里長選舉",summaryData: null},
        {file: "elections/I/I2014A-6.csv",year: "2014",type: "村里長",uiName: "2014年 金城鎮金水里長選舉",summaryData: null},
        {file: "elections/I/I2014A-7.csv",year: "2014",type: "村里長",uiName: "2014年 金城鎮古城里長選舉",summaryData: null},
        {file: "elections/I/I2014A-8.csv",year: "2014",type: "村里長",uiName: "2014年 金城鎮珠沙里長選舉",summaryData: null},
        {file: "elections/I/I2014B-1.csv",year: "2014",type: "村里長",uiName: "2014年 金寧鄉古寧村長選舉",summaryData: null},
        {file: "elections/I/I2014B-2.csv",year: "2014",type: "村里長",uiName: "2014年 金寧鄉安美村長選舉",summaryData: null},
        {file: "elections/I/I2014B-3.csv",year: "2014",type: "村里長",uiName: "2014年 金寧鄉湖埔村長選舉",summaryData: null},
        {file: "elections/I/I2014B-4.csv",year: "2014",type: "村里長",uiName: "2014年 金寧鄉榜林村長選舉",summaryData: null},
        {file: "elections/I/I2014B-5.csv",year: "2014",type: "村里長",uiName: "2014年 金寧鄉盤山村長選舉",summaryData: null},
        {file: "elections/I/I2014B-6.csv",year: "2014",type: "村里長",uiName: "2014年 金寧鄉后盤村長選舉",summaryData: null},
        {file: "elections/I/I2014C-1.csv",year: "2014",type: "村里長",uiName: "2014年 金湖鎮新市里長選舉",summaryData: null},
        {file: "elections/I/I2014C-2.csv",year: "2014",type: "村里長",uiName: "2014年 金湖鎮山外里長選舉",summaryData: null},
        {file: "elections/I/I2014C-3.csv",year: "2014",type: "村里長",uiName: "2014年 金湖鎮溪湖里長選舉",summaryData: null},
        {file: "elections/I/I2014C-4.csv",year: "2014",type: "村里長",uiName: "2014年 金湖鎮蓮庵里長選舉",summaryData: null},
        {file: "elections/I/I2014C-5.csv",year: "2014",type: "村里長",uiName: "2014年 金湖鎮料羅里長選舉",summaryData: null},
        {file: "elections/I/I2014C-6.csv",year: "2014",type: "村里長",uiName: "2014年 金湖鎮新湖里長選舉",summaryData: null},
        {file: "elections/I/I2014C-7.csv",year: "2014",type: "村里長",uiName: "2014年 金湖鎮正義里長選舉",summaryData: null},
        {file: "elections/I/I2014C-8.csv",year: "2014",type: "村里長",uiName: "2014年 金湖鎮瓊林里長選舉",summaryData: null},
        {file: "elections/I/I2014D-1.csv",year: "2014",type: "村里長",uiName: "2014年 金沙鎮汶沙里長選舉",summaryData: null},
        {file: "elections/I/I2014D-2.csv",year: "2014",type: "村里長",uiName: "2014年 金沙鎮何斗里長選舉",summaryData: null},
        {file: "elections/I/I2014D-3.csv",year: "2014",type: "村里長",uiName: "2014年 金沙鎮浦山里長選舉",summaryData: null},
        {file: "elections/I/I2014D-4.csv",year: "2014",type: "村里長",uiName: "2014年 金沙鎮西園里長選舉",summaryData: null},
        {file: "elections/I/I2014D-5.csv",year: "2014",type: "村里長",uiName: "2014年 金沙鎮官嶼里長選舉",summaryData: null},
        {file: "elections/I/I2014D-6.csv",year: "2014",type: "村里長",uiName: "2014年 金沙鎮三山里長選舉",summaryData: null},
        {file: "elections/I/I2014D-7.csv",year: "2014",type: "村里長",uiName: "2014年 金沙鎮大洋里長選舉",summaryData: null},
        {file: "elections/I/I2014D-8.csv",year: "2014",type: "村里長",uiName: "2014年 金沙鎮光前里長選舉",summaryData: null},
        {file: "elections/I/I2014E-1.csv",year: "2014",type: "村里長",uiName: "2014年 烈嶼鄉林湖村長選舉",summaryData: null},
        {file: "elections/I/I2014E-2.csv",year: "2014",type: "村里長",uiName: "2014年 烈嶼鄉黃埔村長選舉",summaryData: null},
        {file: "elections/I/I2014E-3.csv",year: "2014",type: "村里長",uiName: "2014年 烈嶼鄉西口村長選舉",summaryData: null},
        {file: "elections/I/I2014E-4.csv",year: "2014",type: "村里長",uiName: "2014年 烈嶼鄉上林村長選舉",summaryData: null},
        {file: "elections/I/I2014E-5.csv",year: "2014",type: "村里長",uiName: "2014年 烈嶼鄉上岐村長選舉",summaryData: null},
        {file: "elections/I/I2014F-1.csv",year: "2014",type: "村里長",uiName: "2014年 烏坵鄉大坵村長選舉",summaryData: null},
        {file: "elections/I/I2014F-2.csv",year: "2014",type: "村里長",uiName: "2014年 烏坵鄉小坵村長選舉",summaryData: null},

        {file: "elections/I/I2012D-8.csv",year: "2012",type: "村里長",uiName: "2012年 金沙鎮光前里長補選",summaryData: null},
        {file: "elections/I/I2012A-3.csv",year: "2012",type: "村里長",uiName: "2012年 金城鎮西門里長補選",summaryData: null},

        {file: "elections/I/I2010A-1.csv",year: "2010",type: "村里長",uiName: "2010年 金城鎮東門里長選舉",summaryData: null},
        {file: "elections/I/I2010A-2.csv",year: "2010",type: "村里長",uiName: "2010年 金城鎮南門里長選舉",summaryData: null},
        {file: "elections/I/I2010A-3.csv",year: "2010",type: "村里長",uiName: "2010年 金城鎮西門里長選舉",summaryData: null},
        {file: "elections/I/I2010A-4.csv",year: "2010",type: "村里長",uiName: "2010年 金城鎮北門里長選舉",summaryData: null},
        {file: "elections/I/I2010A-5.csv",year: "2010",type: "村里長",uiName: "2010年 金城鎮賢庵里長選舉",summaryData: null},
        {file: "elections/I/I2010A-6.csv",year: "2010",type: "村里長",uiName: "2010年 金城鎮金水里長選舉",summaryData: null},
        {file: "elections/I/I2010A-7.csv",year: "2010",type: "村里長",uiName: "2010年 金城鎮古城里長選舉",summaryData: null},
        {file: "elections/I/I2010A-8.csv",year: "2010",type: "村里長",uiName: "2010年 金城鎮珠沙里長選舉",summaryData: null},
        {file: "elections/I/I2010B-1.csv",year: "2010",type: "村里長",uiName: "2010年 金寧鄉古寧村長選舉",summaryData: null},
        {file: "elections/I/I2010B-2.csv",year: "2010",type: "村里長",uiName: "2010年 金寧鄉安美村長選舉",summaryData: null},
        {file: "elections/I/I2010B-3.csv",year: "2010",type: "村里長",uiName: "2010年 金寧鄉湖埔村長選舉",summaryData: null},
        {file: "elections/I/I2010B-4.csv",year: "2010",type: "村里長",uiName: "2010年 金寧鄉榜林村長選舉",summaryData: null},
        {file: "elections/I/I2010B-5.csv",year: "2010",type: "村里長",uiName: "2010年 金寧鄉盤山村長選舉",summaryData: null},
        {file: "elections/I/I2010B-6.csv",year: "2010",type: "村里長",uiName: "2010年 金寧鄉后盤村長選舉",summaryData: null},
        {file: "elections/I/I2010C-1.csv",year: "2010",type: "村里長",uiName: "2010年 金湖鎮新市里長選舉",summaryData: null},
        {file: "elections/I/I2010C-2.csv",year: "2010",type: "村里長",uiName: "2010年 金湖鎮山外里長選舉",summaryData: null},
        {file: "elections/I/I2010C-3.csv",year: "2010",type: "村里長",uiName: "2010年 金湖鎮溪湖里長選舉",summaryData: null},
        {file: "elections/I/I2010C-4.csv",year: "2010",type: "村里長",uiName: "2010年 金湖鎮蓮庵里長選舉",summaryData: null},
        {file: "elections/I/I2010C-5.csv",year: "2010",type: "村里長",uiName: "2010年 金湖鎮料羅里長選舉",summaryData: null},
        {file: "elections/I/I2010C-6.csv",year: "2010",type: "村里長",uiName: "2010年 金湖鎮新湖里長選舉",summaryData: null},
        {file: "elections/I/I2010C-7.csv",year: "2010",type: "村里長",uiName: "2010年 金湖鎮正義里長選舉",summaryData: null},
        {file: "elections/I/I2010C-8.csv",year: "2010",type: "村里長",uiName: "2010年 金湖鎮瓊林里長選舉",summaryData: null},
        {file: "elections/I/I2010D-1.csv",year: "2010",type: "村里長",uiName: "2010年 金沙鎮汶沙里長選舉",summaryData: null},
        {file: "elections/I/I2010D-2.csv",year: "2010",type: "村里長",uiName: "2010年 金沙鎮何斗里長選舉",summaryData: null},
        {file: "elections/I/I2010D-3.csv",year: "2010",type: "村里長",uiName: "2010年 金沙鎮浦山里長選舉",summaryData: null},
        {file: "elections/I/I2010D-4.csv",year: "2010",type: "村里長",uiName: "2010年 金沙鎮西園里長選舉",summaryData: null},
        {file: "elections/I/I2010D-5.csv",year: "2010",type: "村里長",uiName: "2010年 金沙鎮官嶼里長選舉",summaryData: null},
        {file: "elections/I/I2010D-6.csv",year: "2010",type: "村里長",uiName: "2010年 金沙鎮三山里長選舉",summaryData: null},
        {file: "elections/I/I2010D-7.csv",year: "2010",type: "村里長",uiName: "2010年 金沙鎮大洋里長選舉",summaryData: null},
        {file: "elections/I/I2010D-8.csv",year: "2010",type: "村里長",uiName: "2010年 金沙鎮光前里長選舉",summaryData: null},
        {file: "elections/I/I2010E-1.csv",year: "2010",type: "村里長",uiName: "2010年 烈嶼鄉林湖村長選舉",summaryData: null},
        {file: "elections/I/I2010E-2.csv",year: "2010",type: "村里長",uiName: "2010年 烈嶼鄉黃埔村長選舉",summaryData: null},
        {file: "elections/I/I2010E-3.csv",year: "2010",type: "村里長",uiName: "2010年 烈嶼鄉西口村長選舉",summaryData: null},
        {file: "elections/I/I2010E-4.csv",year: "2010",type: "村里長",uiName: "2010年 烈嶼鄉上林村長選舉",summaryData: null},
        {file: "elections/I/I2010E-5.csv",year: "2010",type: "村里長",uiName: "2010年 烈嶼鄉上岐村長選舉",summaryData: null},
        {file: "elections/I/I2010F-1.csv",year: "2010",type: "村里長",uiName: "2010年 烏坵鄉大坵村長選舉",summaryData: null},
        {file: "elections/I/I2010F-2.csv",year: "2010",type: "村里長",uiName: "2010年 烏坵鄉小坵村長選舉",summaryData: null},

        {file: "elections/I/I2006E-1.csv",year: "2006",type: "村里長",uiName: "2006年 烈嶼鄉林湖村長選舉",summaryData: null},
        {file: "elections/I/I2006E-2.csv",year: "2006",type: "村里長",uiName: "2006年 烈嶼鄉黃埔村長選舉",summaryData: null},
        {file: "elections/I/I2006E-3.csv",year: "2006",type: "村里長",uiName: "2006年 烈嶼鄉西口村長選舉",summaryData: null},
        {file: "elections/I/I2006E-4.csv",year: "2006",type: "村里長",uiName: "2006年 烈嶼鄉上林村長選舉",summaryData: null},
        {file: "elections/I/I2006E-5.csv",year: "2006",type: "村里長",uiName: "2006年 烈嶼鄉上岐村長選舉",summaryData: null},

        {file: "elections/J/J2026-A22.csv", year: "2026", type: "全國性公投", uiName: "2026年 全國性公投第22案（廢除非核家園）",summaryData: null},
        {file: "elections/J/J2025-A21.csv", year: "2025", type: "全國性公投", uiName: "2025年 全國性公投第21案（核三延役）",summaryData: null},
        {file: "elections/J/J2022-B01.csv", year: "2022", type: "全國性公投", uiName: "2022年 修憲複決第1案（18歲公民權）",summaryData: null},
        {file: "elections/J/J2021-A20.csv", year: "2021", type: "全國性公投", uiName: "2021年 全國性公投第20案（天然氣接收站遷離藻礁海岸）",summaryData: null},
        {file: "elections/J/J2021-A19.csv", year: "2021", type: "全國性公投", uiName: "2021年 全國性公投第19案（公投綁大選）",summaryData: null},
        {file: "elections/J/J2021-A18.csv", year: "2021", type: "全國性公投", uiName: "2021年 全國性公投第18案（反萊豬進口）",summaryData: null},
        {file: "elections/J/J2021-A17.csv", year: "2021", type: "全國性公投", uiName: "2021年 全國性公投第17案（核四商轉）",summaryData: null},
        {file: "elections/J/J2018-A16.csv", year: "2018", type: "全國性公投", uiName: "2018年 全國性公投第16案（廢止電業法非核家園條文）",summaryData: null},
        {file: "elections/J/J2018-A15.csv", year: "2018", type: "全國性公投", uiName: "2018年 全國性公投第15案（國中小性平教育明定入法）",summaryData: null},
        {file: "elections/J/J2018-A14.csv", year: "2018", type: "全國性公投", uiName: "2018年 全國性公投第14案（以民法保障同性婚姻）",summaryData: null},
        {file: "elections/J/J2018-A13.csv", year: "2018", type: "全國性公投", uiName: "2018年 全國性公投第13案（東奧台灣正名）",summaryData: null},
        {file: "elections/J/J2018-A12.csv", year: "2018", type: "全國性公投", uiName: "2018年 全國性公投第12案（非民法保障同性共同生活）",summaryData: null},
        {file: "elections/J/J2018-A11.csv", year: "2018", type: "全國性公投", uiName: "2018年 全國性公投第11案（國中小不實施同志教育）",summaryData: null},
        {file: "elections/J/J2018-A10.csv", year: "2018", type: "全國性公投", uiName: "2018年 全國性公投第10案（民法婚姻限定一男一女）",summaryData: null},
        {file: "elections/J/J2018-A09.csv", year: "2018", type: "全國性公投", uiName: "2018年 全國性公投第09案（反日本核食進口）",summaryData: null},
        {file: "elections/J/J2018-A08.csv", year: "2018", type: "全國性公投", uiName: "2018年 全國性公投第08案（反燃煤發電）",summaryData: null},
        {file: "elections/J/J2018-A07.csv", year: "2018", type: "全國性公投", uiName: "2018年 全國性公投第07案（反空污）",summaryData: null},
        {file: "elections/J/J2008-A06.csv", year: "2008", type: "全國性公投", uiName: "2008年 全國性公投第06案（務實返聯）",summaryData: null},
        {file: "elections/J/J2008-A05.csv", year: "2008", type: "全國性公投", uiName: "2008年 全國性公投第05案（台灣入聯）",summaryData: null},
        {file: "elections/J/J2008-A04.csv", year: "2008", type: "全國性公投", uiName: "2008年 全國性公投第04案（反貪腐）",summaryData: null},
        {file: "elections/J/J2008-A03.csv", year: "2008", type: "全國性公投", uiName: "2008年 全國性公投第03案（討黨產）",summaryData: null},
        {file: "elections/J/J2004-A02.csv", year: "2004", type: "全國性公投", uiName: "2004年 全國性公投第02案（對等談判）",summaryData: null},
        {file: "elections/J/J2004-A01.csv", year: "2004", type: "全國性公投", uiName: "2004年 全國性公投第01案（強化國防）",summaryData: null},

        {file: "elections/K/K2006-01.csv",year: "2006",type: "地方性公投",uiName: "2006年 地方性公投第1案（觀光博弈）",summaryData: null}

    

    ];

// =========================
// 行政層級定義（新）
// =========================
const ADMIN_LEVEL = {
    COUNTY: 'county',
    TOWN: 'town',
    VILLAGE: 'village'
};

// =========================
// 選舉層級規則（新）
// =========================
const ELECTION_LEVEL_RULES = {
    "總統副總統": { minLevel: ADMIN_LEVEL.COUNTY, maxLevel: ADMIN_LEVEL.VILLAGE },
    "區域立委":   { minLevel: ADMIN_LEVEL.COUNTY, maxLevel: ADMIN_LEVEL.VILLAGE },
    "不分區立委": { minLevel: ADMIN_LEVEL.COUNTY, maxLevel: ADMIN_LEVEL.VILLAGE },
    "國大代表":   { minLevel: ADMIN_LEVEL.COUNTY, maxLevel: ADMIN_LEVEL.VILLAGE },
    "縣長":       { minLevel: ADMIN_LEVEL.COUNTY, maxLevel: ADMIN_LEVEL.VILLAGE },
    "縣議員":     { minLevel: ADMIN_LEVEL.COUNTY, maxLevel: ADMIN_LEVEL.VILLAGE },
    "鄉鎮長":     { minLevel: ADMIN_LEVEL.TOWN,   maxLevel: ADMIN_LEVEL.VILLAGE },
    "鄉鎮民代表": { minLevel: ADMIN_LEVEL.TOWN,   maxLevel: ADMIN_LEVEL.VILLAGE },
    "村里長":     { minLevel: ADMIN_LEVEL.VILLAGE,maxLevel: ADMIN_LEVEL.VILLAGE },
    "全國性公投": { minLevel: ADMIN_LEVEL.COUNTY, maxLevel: ADMIN_LEVEL.VILLAGE },
    "地方性公投": { minLevel: ADMIN_LEVEL.COUNTY, maxLevel: ADMIN_LEVEL.VILLAGE }
};

// =========================
// 偵測資料實際包含的行政層級（新）
// =========================
function detectAvailableLevels(data) {
    if (!data) return { hasCounty: false, hasTown: false, hasVillage: false };

    const hasCounty = !!data.county && Object.keys(data.county).length > 0;

    const hasTown = !!data.towns && Object.keys(data.towns).length > 0;

    const hasVillage = hasTown && Object.values(data.towns).some(t =>
        t && t.villages && Object.keys(t.villages).length > 0
    );

    return { hasCounty, hasTown, hasVillage };
}

// =========================
// 計算本次選舉「應顯示」的層級（規則 + 實際資料）（新）
// =========================
function getDisplayLevels(electionType, data) {
    const rule = ELECTION_LEVEL_RULES[electionType];
    const available = detectAvailableLevels(data);

    const isFixedSingleLevel = rule.minLevel === rule.maxLevel;

    // 若沒有規則：保守依資料顯示（由上而下）
    if (!rule) {
        if (available.hasCounty) return [ADMIN_LEVEL.COUNTY];
        if (available.hasTown) return [ADMIN_LEVEL.TOWN];
        if (available.hasVillage) return [ADMIN_LEVEL.VILLAGE];
        return [];
    }

    const levels = [];

    // 依規則的最小層級起跳
    if (rule.minLevel === ADMIN_LEVEL.COUNTY && available.hasCounty) levels.push(ADMIN_LEVEL.COUNTY);
    if (rule.minLevel === ADMIN_LEVEL.TOWN && available.hasTown) levels.push(ADMIN_LEVEL.TOWN);
    if (rule.minLevel === ADMIN_LEVEL.VILLAGE && available.hasVillage) levels.push(ADMIN_LEVEL.VILLAGE);

    // 依規則往下延伸（且資料真的存在）
    if (rule.maxLevel === ADMIN_LEVEL.VILLAGE && available.hasVillage) {
        if (!isFixedSingleLevel && !levels.includes(ADMIN_LEVEL.TOWN) && available.hasTown) levels.push(ADMIN_LEVEL.TOWN);
        if (!levels.includes(ADMIN_LEVEL.VILLAGE)) levels.push(ADMIN_LEVEL.VILLAGE);
    } else if (!isFixedSingleLevel && (rule.maxLevel === ADMIN_LEVEL.TOWN || rule.maxLevel === ADMIN_LEVEL.VILLAGE) && available.hasTown) {
        if (!levels.includes(ADMIN_LEVEL.TOWN)) levels.push(ADMIN_LEVEL.TOWN);
    }

    // 排序固定：county -> town -> village
    const order = [ADMIN_LEVEL.COUNTY, ADMIN_LEVEL.TOWN, ADMIN_LEVEL.VILLAGE];
    return order.filter(l => levels.includes(l));
}

// =========================
// 判斷 town 欄位是否其實代表「全縣/全選區」總計（新）
// =========================
function isCountyPseudoTownName(name) {
    if (!name) return true; // 空值視為非鄉鎮資料
    const n = String(name).trim();
    return ['全縣', '全選區', '全縣總計', '全縣合計', '金門縣', '全縣合併'].includes(n);
}


    // *** 判斷是否為「政黨票」選舉 (不分區、任務型國代等) ***
    function isPartyListElection(electionName) {
        const partyListElections = [

            "2024年 不分區立委選舉", //範例

        ];
            // 判斷若名稱包含關鍵字，標題列隱藏推薦政黨
            if (electionName && (electionName.includes("不分區") || electionName.includes("任務型") || electionName.includes("公投")|| electionName.includes("修憲複決") || electionName.includes("政黨票"))) {
            return true;
            }
        return partyListElections.includes(electionName);
    }

    // *** 判斷是否為「公投/複決」選舉（用於表頭/互動行為的例外處理） ***
    function isReferendumElection(electionName) {
        if (!electionName) return false;
        const n = String(electionName);
        // 常見命名：全國性公投／公投／修憲複決…
        return n.includes("公民投票") || n.includes("公投") || n.includes("修憲複決") || n.includes("複決");
    }

    // 為每個選舉產生唯一的 ID ***
    availableElections.forEach((e, index) => {
        // 使用索引值產生如 "elec-0", "elec-1" 這樣的唯一 ID
        e.uniqueId = `elec-${index}`;
    });
    
    const electionCategories = [
    { type: "總統副總統", iconKey: "president" },
    { type: "立法委員",   iconKey: "legislator" },
    { type: "國大代表",   iconKey: "assembly" },
    { type: "縣長",       iconKey: "magistrate" },
    { type: "縣議員",     iconKey: "council" },
    { type: "鄉鎮長",     iconKey: "mayor" }, 
    { type: "鄉鎮民代表", iconKey: "representative" },
    { type: "村里長",     iconKey: "village" }, 
    { type: "公民投票",   iconKey: "referendum" }
];

// 首頁類別圖示：以職務、議事與投票行為區分九種選舉資料。
const homeCategoryIcons = {
    local2026: '<path d="M14 6h27l9 9v43H14zM41 6v11h9M22 45h20M22 51h14"/><path class="category-icon-accent" d="m23 30 7 7 13-14"/>',
    president: "<path d=\"M12 5h40v54H12zM20 49h24\"/><circle cx=\"24\" cy=\"22\" r=\"4\"/><circle cx=\"40\" cy=\"22\" r=\"4\"/><path d=\"M17 38v-3c0-5 3-8 7-8s7 3 7 8v3m2 0v-3c0-5 3-8 7-8s7 3 7 8v3\"/><circle class=\"category-icon-accent\" cx=\"32\" cy=\"12\" r=\"2\"/><path class=\"category-icon-accent\" d=\"M20 42h24\"/>",
    legislator: "<path d=\"M10 6h30l8 8v24M40 6v10h8M17 35h18M17 42h11M10 6v51h21\"/><text x=\"17\" y=\"29\">法</text><circle class=\"category-icon-accent\" cx=\"45\" cy=\"47\" r=\"12\"/><path class=\"category-icon-accent\" d=\"m39 47 4 4 8-9\"/>",
    assembly: "<path d=\"M32 15c-7-5-15-6-24-3v39c9-3 17-2 24 3 7-5 15-6 24-3V12c-9-3-17-2-24 3ZM32 15v39M13 47c5-1 10 0 14 2m10 0c4-2 9-3 14-2\"/><text x=\"13\" y=\"34\">憲</text><path class=\"category-icon-accent\" d=\"M39 24h10M39 31h10M39 38h7\"/>",
    magistrate: "<path d=\"M7 51V13h34v17M13 13V7h22v6M14 21h4m9 0h4M14 29h4m9 0h4M14 37h4M5 53h20\"/><circle class=\"category-icon-accent\" cx=\"43\" cy=\"43\" r=\"16\"/><circle cx=\"43\" cy=\"38\" r=\"4\"/><path d=\"M34 51c0-5 3-8 9-8s9 3 9 8\"/>",
    council: "<circle cx=\"15\" cy=\"17\" r=\"3\"/><circle cx=\"32\" cy=\"12\" r=\"3\"/><circle cx=\"49\" cy=\"17\" r=\"3\"/><path d=\"M8 29c3-4 11-4 14 0m3-6c3-4 11-4 14 0m3 6c3-4 11-4 14 0M6 35c13-6 39-6 52 0v14H6zM12 49v7m40-7v7\"/><path class=\"category-icon-accent\" d=\"M32 42V30l6-4m-1-2 3 4\"/>",
    mayor: "<path d=\"m5 26 19-15 18 14M9 25v28h15M16 32h7M16 39h7M24 11V5m0 0h10v6H24\"/><circle class=\"category-icon-accent\" cx=\"43\" cy=\"43\" r=\"16\"/><circle cx=\"43\" cy=\"38\" r=\"4\"/><path d=\"M34 51c0-5 3-8 9-8s9 3 9 8\"/>",
    representative: "<path d=\"M7 9h33v20H23l-9 7v-7H7z\"/><path class=\"category-icon-accent\" d=\"M15 17h17M15 23h10\"/><circle cx=\"19\" cy=\"43\" r=\"4\"/><circle cx=\"43\" cy=\"43\" r=\"4\"/><path d=\"M8 57c0-6 4-10 11-10s11 4 11 10m2 0c0-6 4-10 11-10s11 4 11 10\"/>",
    village: "<path d=\"m4 22 13-11 13 11M8 20v20h15M13 40V29h8v11m11-22 12-10 16 14M35 20v13m20-13v20h-6M41 25h7\"/><circle class=\"category-icon-accent\" cx=\"33\" cy=\"40\" r=\"5\"/><path class=\"category-icon-accent\" d=\"M21 58v-4c0-5 4-9 12-9s12 4 12 9v4\"/>",
    referendum: "<path d=\"M7 33h50v24H7zM15 39h34M19 7h26v29H19z\"/><circle class=\"category-icon-accent\" cx=\"27\" cy=\"17\" r=\"3\"/><path d=\"M35 17h5\"/><path class=\"category-icon-accent\" d=\"m24 25 6 6m0-6-6 6\"/><path d=\"M35 28h5\"/>"
};

function homeCategoryIcon(iconKey) {
    return `<svg class="category-icon" viewBox="0 0 64 64" fill="none" stroke="var(--primary)" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${homeCategoryIcons[iconKey] || homeCategoryIcons.referendum}</svg>`;
}

// Simplified official boundaries; menu illustrations, not historical election maps.
function administrativeMenuIcon(town, village = '') {
    const icons = window.ADMINISTRATIVE_ICONS;
    const filename = village
        ? icons?.villages[`${town}/${village}`]
        : icons?.towns[town];
    if (!filename) return homeCategoryIcon(village ? 'village' : 'mayor');
    return `<img class="administrative-icon" src="images/administrative-icons/${filename}?v=3" width="32" height="32" alt="" decoding="async">`;
}

    const partyColors = {
        "中國國民黨": "#3887B0",
        "民主進步黨": "#008800", 
        "台灣民眾黨": "#28C8C8",
        "親民黨": "#F27C00",
        "新黨": "#ECBE00",
        "金門高粱黨": "#990033",
        "台灣基進": "#A23D23",
        "無黨團結聯盟": "#69032B",
    	"台灣團結聯盟": "#A66000",
        "連署參選": "#8D7A96",
        "無黨籍": "#7F8C8D",
        "同意": "#0B5880",
        "不同意": "#537073",
        "default": "#537073"
    };

    let appState = {
        data: {},
        countyMetadata: {}, 
        currentLevel: 'mainMenu', 
        currentTown: null,
        currentVillage: null,
        sortConfig: { key: 'number', direction: 'asc' }, 
        globalTotalVotes: 0,
        electionName: "選舉資料",
        chartInstances: [] 
    };

    // *** 新增：取得顯示用名稱 (移除字尾數字) ***
    function getDisplayName(name) {
        if (!name) return "";
    
	// 移除名字末端的數字 (例如 "蔡建偉1" -> "蔡建偉")
	    return name.replace(/\d+$/, '');
    }

    // *** 新增：全域候選人詳細資料暫存 ***
    let globalCandidateData = {};

    window.candidateHistoryLink = function(id) {
        if (!id) return '';
        return `<a class="history-show-all" href="?view=candidateHistory&amp;candidateId=${encodeURIComponent(id)}" target="_blank" rel="noopener">顯示全部</a>`;
    };
    
    function hexToRgb(hex) {
        const shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
        hex = hex.replace(shorthandRegex, function(m, r, g, b) {
            return r + r + g + g + b + b;
        });
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16)
        } : { r: 0, b: 0, g: 0 };
    }

    function getPartyColor(party) {
        const isIndependent = party.startsWith('無黨籍');
        if (isIndependent) {
            return partyColors[party] || partyColors['無黨籍']; 
        }
        return partyColors[party] || partyColors['default'];
    }

    function getShortPartyName(party) {
        const shortNamesMap = {
            "中國國民黨": "中國國民黨",
            "民主進步黨": "民主進步黨",
            "台灣民眾黨": "台灣民眾黨",
            "親民黨": "親民黨","新黨": "新黨",
            "台灣團聯聯盟": "台灣團聯聯盟",
            "金門高粱黨": "金門高粱黨","龍黨": "龍黨","教科文預算保障e聯盟": "教科文聯盟",
            "台灣基進": "台灣基進",
            "中華新住民黨": "中華新住民黨",
            "中國生產黨": "中國生產黨",
            "中華統一促進黨": "統一促進黨",
            "軍公教聯盟黨": "軍公教聯盟",
            "台灣工黨": "台灣工黨",
            "健保免費連線": "健保免費連線",
            "無黨團結聯盟": "無黨團結聯盟",
            "公民黨": "公民黨",
            "中華民族致公黨": "民族致公黨",
            "青年陽光黨": "青年陽光黨",
            "連署參選": "連署參選",
            "無黨籍-1": "無黨籍","無黨籍-2": "無黨籍",
            "無黨籍-3": "無黨籍",
            "無黨籍-4": "無黨籍",
            "無黨籍": "無黨籍",
            "default": "無"
        };
        const key = party.split('-')[0];
        return shortNamesMap[party] || shortNamesMap[key] || party; 
    }
    
    function getLongPartyName(party) {
        const longNamesMap = {
            "中國國民黨": "中國國民黨",
            "民主進步黨": "民主進步黨",
            "台灣民眾黨": "台灣民眾黨",
            "親民黨": "親民黨","新黨": "新黨",
            "台灣團結聯盟": "台灣團結聯盟",
            "金門高粱黨": "金門高粱黨","龍黨": "龍黨","教科文預算保障e聯盟": "教科文預算保障e聯盟",
            "台灣基進": "台灣基進",
            "中華新住民黨": "中華新住民黨",
            "中國生產黨": "中國生產黨",
            "中華統一促進黨": "中華統一促進黨",
            "軍公教聯盟黨": "軍公教聯盟黨",
            "台灣工黨": "台灣工黨",
            "健保免費連線": "健保免費連線",
            "無黨團結聯盟": "無黨團結聯盟",
            "公民黨": "公民黨",
            "中華民族致公黨": "中華民族致公黨",
            "青年陽光黨": "青年陽光黨",
            "無黨籍-1": "無黨籍","無黨籍-2": "無黨籍",
            "無黨籍-3": "無黨籍",
            "無黨籍-4": "無黨籍",
            "無黨籍": "無黨籍",
            "default": "無"
        };
        const key = party.split('-')[0];
        return longNamesMap[party] || longNamesMap[key] || party; 
    }


    const dom = {
        content: document.getElementById("content"),
        breadcrumb: document.getElementById("breadcrumb"),
        breadcrumbBottom: document.getElementById("breadcrumb-bottom"),
        header: document.querySelector('header')
    };

    // ================= 首次載入：票匭數據載入進度（CSV 計數） =================
    let bootTotalCsv = 0;
    let bootLoadedCsv = 0;

    function renderBootLoadingUI(total) {
        if (!dom.content) return;
        bootTotalCsv = Math.max(0, parseInt(total, 10) || 0);
        bootLoadedCsv = 0;
        dom.content.innerHTML = `
          <div class="loading-state">
            <div class="loading-title">正在載入選票數據</div>
            <div class="loading-progress" aria-hidden="true">
              <div class="loading-progress-bar" id="loading-progress-bar"></div>
            </div>
            <div class="loading-count" id="loading-count">0/${bootTotalCsv || 0}</div>
          </div>
        `;
        updateBootProgress(0, bootTotalCsv);
    }

    function updateBootProgress(loaded, total) {
        const bar = document.getElementById('loading-progress-bar');
        const txt = document.getElementById('loading-count');
        const t = Math.max(1, parseInt(total, 10) || 1);
        const l = Math.max(0, parseInt(loaded, 10) || 0);
        const pct = Math.min(100, Math.round((l / t) * 100));
        if (bar) bar.style.width = pct + '%';
        if (txt) txt.textContent = `${l}/${t}`;
    }

    function bootStep() {
        bootLoadedCsv += 1;
        updateBootProgress(bootLoadedCsv, bootTotalCsv);
    }

    // ================= 歷史記錄 API 輔助函式 =================
    
    function getCurrentUrlParams() {
        const params = new URLSearchParams(window.location.search);
        return {
            view: params.get('view') || 'main',
            type: params.get('type'),
            election: params.get('election'),
            town: params.get('town'),
            village: params.get('village'),
            candidateId: params.get('candidateId'),
            file: params.get('file'), candidate: params.get('candidate'),
            level: params.get('level'), sort: params.get('sort'), metric: params.get('metric'),
            q: params.get('q'), direction: params.get('direction')
        };
    }

// 文字正規化：避免空白/編碼差異導致找不到選舉
function normalizeText(str) {
    return (str || '')
        .toString()
        .replace(/\+/g, ' ')
        .trim()
        .replace(/\s+/g, ' ');
}
    
    function updateUrl(state, title, url, push = true) {
        if (push) {
            // [新增] 在推入新歷史紀錄前，先把"當前"頁面的捲動位置存入當前的 state
            const currentState = history.state || {};
            currentState.scrollY = getPageScrollY();
            history.replaceState(currentState, document.title, window.location.href);

            // 推入新的歷史紀錄
            history.pushState(state, title, url);
        } else {
            history.replaceState({ ...state, scrollY: history.state?.scrollY ?? 0 }, title, url);
        }
    }

    // ================= 候選人詳細資料載入與處理 (修改) =================
    
    async function loadCandidateData() {
        try {
            const response = await fetch(`candidates.csv?v=${APP_VERSION}`);
            if (!response.ok) throw new Error('無法讀取 candidates.csv');
            const text = await response.text();

            // 解析 CSV
            const rows = text.split('\n').map(r => r.trim()).filter(r => r);
    
            // 跳過標題列 (index 0)
            for (let i = 1; i < rows.length; i++) {
                const cols = rows[i].split(',');
    
                // ★ 新增：讀取 candidateId
                const candidateId = cols[0] ? cols[0].trim() : '';
                const name        = cols[1] ? cols[1].trim() : '';
                const sex         = cols[2] ? cols[2].trim() : '';
                const birthYear   = cols[3] ? cols[3].trim() : '';
                const birthPlace  = cols[4] ? cols[4].trim() : '';
                const photo       = cols[5] ? cols[5].trim() : '';
    
                if (!name || !candidateId) continue;
    
                // ★ 關鍵：把 id 一起存進去
                globalCandidateData[name] = {
                    id: candidateId,
                    sex,
                    birthYear,
                    birthPlace,
                    photo
                };
            }
        } catch (e) {
            console.warn("載入候選人資料失敗或檔案不存在", e);
        } finally {
            // 首次載入進度：candidates.csv 也算一個 CSV
            if (bootTotalCsv > 0) bootStep();
        }
    }
    
    // 開啟候選人 Modal
    window.showCandidateModal = function(name, currentElectionYear) {
        // 如果是政黨票選舉，則不顯示 Modal
        if (isPartyListElection(appState.electionName)) return;

        // ★ GA4 事件追蹤：記錄候選人小卡被查看
        if (typeof gtag === 'function') {
            gtag('event', 'view_candidate', {
                candidate_name: getDisplayName(name),
                election_name: appState.electionName,
                election_year: currentElectionYear || ''
            });
        }

        const modal = document.getElementById('candidate-modal');
        const modalBody = document.getElementById('modal-body');
        
        // 1. 取得基本資料
        const info = globalCandidateData[name] || { sex: '未知', birthYear: '', birthPlace: '', photo: '' };
        
        // 2. 準備顯示文字：第一行 (性別．參選年紀 XX 歲)
        let line1Parts = [];
        
        // 加入性別
        if (info.sex) line1Parts.push(info.sex);
        
        // 計算並加入年紀 (參選年紀 XX 歲)
        let ageHtml = '';
        if (info.birthYear && currentElectionYear) {
            const age = parseInt(currentElectionYear) - parseInt(info.birthYear);
            ageHtml = `參選年紀 ${age} 歲`;
            line1Parts.push(ageHtml);
        }
        
        const line1Html = line1Parts.join('．'); // 用全形點連接

        // 3. 準備顯示文字：第二行 (年份／出生地 出生)
        let line2Html = "";
        if (info.birthYear || info.birthPlace) {
            const yearPart = info.birthYear ? `${info.birthYear}年` : '';
            const placePart = info.birthPlace || '';
           // 使用「／」來分隔年份與出生地，最後加上「出生」
            let combinedPart = [yearPart, placePart].filter(p => p).join('／');
           if (combinedPart) {
                 line2Html = `${combinedPart} 出生`;
            }
        }

        const photoSrc = info.photo ? `candidates/${info.photo}` : '';
        
	// 4. 搜尋參選經歷
	const historyList = [];
	
	// ★ 關鍵門禁：先確認這個人有沒有 ID
	const targetId = globalCandidateData[name]?.id;
	if (!targetId) {
	    console.warn(`找不到候選人資料：${name}`);
	} else {
	    availableElections.forEach(e => {
	        if (e.summaryData && e.summaryData.allCandidates) {
	
	            const match = e.summaryData.allCandidates.find(c =>
	                globalCandidateData[c.name]?.id === targetId
	            );
	
	            if (match) {
	                historyList.push({
	                    year: e.year,
	                    electionName: displayElectionName(e.uiName),
	                    party: match.party,
	                    isWinner: match.isWinner,
	                    isPending: e.uiName.includes('!'), isIncumbent: match.isIncumbent
	                });
	            }
	        }
	    });
	}

        historyList.sort((a, b) => parseInt(b.year) - parseInt(a.year));
        
        let historyHtml = ''; 
        if (historyList.length > 0) {
            historyHtml += `<div class="history-title">參選經歷（${historyList.length}次）${candidateHistoryLink(targetId)}</div><ul class="history-list">`;
            historyList.forEach(h => {
                const electionNameWithoutYear = h.electionName.replace(/^\d+年\s*/, '');    const resultClass = h.isPending ? 'result-pending' : h.isWinner ? 'result-won' : 'result-lost';
                const resultText = h.isPending ? '未開票' : h.isWinner ? '當選' : '未當選';
                const partyName = getLongPartyName(h.party);
                historyHtml += `
                    <li class="history-item">
                        <div>
                            <span class="history-year-tag">${h.year}</span>
                            <span class="history-name">${electionNameWithoutYear}</span> <span class="history-party">${partyName}</span>
                        </div>
                        <div class="history-result ${resultClass}">
                            ${resultText}
                        </div>
                    </li>
                `;
            });
            historyHtml += `</ul>`;
        } else {
            historyHtml = `<div style="color:#999; margin-top:20px;">無其他參選紀錄</div>`;
        }
        
    // 5. 組合 HTML 
        const portraitFallback = candidatePortraitPlaceholder(info.sex);
        const imgDisplay = photoSrc
            ? `<span class="portrait-photo-wrap"><img src="${photoSrc}" class="profile-photo" alt="${name}" onerror="this.style.display='none';this.nextElementSibling.style.display='block'">${portraitFallback}</span>`
            : portraitFallback;
        
        modalBody.innerHTML = `
            <div class="profile-header">
                ${imgDisplay}
                <div class="profile-info">
                    <h2>${getDisplayName(name)}</h2>
                    <div class="profile-detail">
                        <div style="margin-bottom: 2px;">
                            ${line1Html}
                        </div>
                        <div style="color: var(--text-sub);">
                            ${line2Html}
                        </div>
                    </div>
                </div>
            </div>
            ${historyHtml}
        `;
        
        const analysisElection = availableElections.find(e => e.uiName === appState.electionName && e.year === '2026' && ['縣長', '縣議員', '鄉鎮長', '鄉鎮民代表', '村里長'].includes(e.type));
        const analysisCandidate = analysisElection?.summaryData?.allCandidates?.find(c => c.name === name);
        if (analysisCandidate) {
            const link = document.createElement('a');
            link.className = 'ca-link';
            link.href = '?' + new URLSearchParams({view: 'candidateAnalysis', file: analysisElection.file, candidate: analysisCandidate.number});
            link.textContent = '分析本次得票分布';
            link.onclick = event => {
                if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                closeModal();
                renderCandidateAnalysis({file: analysisElection.file, candidate: analysisCandidate.number});
            };
            modalBody.prepend(link);
        }
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; 
    };
    
    window.closeModal = function() {
        document.getElementById('candidate-modal').classList.remove('active');
        document.body.style.overflow = '';
    };

    // ================= 資料載入與解析 =================
    
    function parseCSV(text) {
    const rows = text.split('\n')
        .map(r => r.trim())
        .filter(r => r)
        .map(r => r.split(','));

    if (rows.length < 4) return;

    // 讀取 A1 (選舉名稱) 和 B1 (投票日期)
    const electionNameFromCSV = rows[0][0] ? rows[0][0].trim() : '';
    const electionDateFromCSV = rows[0][1] ? rows[0][1].trim() : '';

    // 解析候選人欄位範圍（從第 3 欄開始連續）
    const hasStations = rows[2][2]?.trim() === '投開票所編號';
    const headerRowIndices = [];
    let currentIdx = rows[2][2]?.trim() === '投開票所編號' ? 4 : 2;
    while (rows[0][currentIdx] && rows[1][currentIdx]) {
        headerRowIndices.push(currentIdx);
        currentIdx++;
    }

    const seatsCount = rows[1] && rows[1][0] ? rows[1][0].trim() : "";

    const VOTES_COL = currentIdx;
    const INVALID_COL = currentIdx + 1;
    const ELIGIBLE_COL = currentIdx + 2;

    const candInfo = [];
    let independentCounter = 1;

    headerRowIndices.forEach(colIndex => {
        const number = rows[0][colIndex] ? rows[0][colIndex].trim() : '';
        let name = rows[1][colIndex] ? rows[1][colIndex].trim() : '';
        let party = rows[2][colIndex] ? rows[2][colIndex].trim() : '';

        // 處理 [] 中的文字
        const bracketMatch = name.match(/\[(.*?)\]/);
        const bracketText = bracketMatch ? bracketMatch[1] : null;

        const isWomenQuota = name.includes('*!');
        const isIncumbent = name.includes('#');
        const isWinner = name.includes('*') || isWomenQuota;

        // 清理名字，移除所有標記
        name = name.replace(/\[.*?\]/g, '').replace('*!', '').replace('*', '').replace('#', '').replaceAll('?', '').trim();
        party = party === '無' ? '無黨籍' : party;

        if (name && number) {
            if (party === '無黨籍') {
                if (!partyColors[`無黨籍-${independentCounter}`] && independentCounter <= 4) {
                    partyColors[`無黨籍-${independentCounter}`] = partyColors['無黨籍'];
                }
                party = `無黨籍-${independentCounter}`;
                independentCounter++;
            }

            candInfo.push({
                number: String(number),
                name,
                party,
                colIndex,
                isWinner,
                isWomenQuota,
                isIncumbent,
                bracketText
            });
        }
    });

    const candidates = {};
    const towns = {};
    const townOrder = [];

    let globalValidVotes = 0;
    let globalInvalidVotes = 0;
    let globalEligibleVoters = 0;

    const parseNum = (val) => parseInt(String(val || '').replace(/[^0-9]/g, '')) || 0;

    for (let i = 3; i < rows.length; i++) {
        const row = rows[i];
        if (row.length < (ELIGIBLE_COL + 1)) continue;

        // 跳過表頭/分隔列
        if ((row[0] || '').includes('鄉鎮')) continue;

        const townRaw = (row[0] || '').trim();
        const stationId = hasStations ? row[2].trim() : '';
        const village = (row[1] || '').trim();

        const validVotes = parseNum(row[VOTES_COL]);
        const invalidVotes = parseNum(row[INVALID_COL]);
        const eligibleVoters = parseNum(row[ELIGIBLE_COL]);

        // 無論是否有鄉鎮/村里，都要計入全縣總計
        globalValidVotes += validVotes;
        globalInvalidVotes += invalidVotes;
        globalEligibleVoters += eligibleVoters;

        const isTownRow = townRaw && !isCountyPseudoTownName(townRaw);
        const town = townRaw;

        // ✅ 鄉鎮層：只有真的是鄉鎮列，才建立 towns 結構並累加
        if (isTownRow) {
            if (!towns[town]) {
                towns[town] = {
                    villages: {},
                    validVotes: 0,
                    invalidVotes: 0,
                    eligibleVoters: 0,
                    candidates: {}
                };
                townOrder.push(town);
            }

            towns[town].validVotes += validVotes;
            towns[town].invalidVotes += invalidVotes;
            towns[town].eligibleVoters += eligibleVoters;

            // ✅ 村里層：village 有值才建立
            if (village) {
                if (!towns[town].villages[village]) {
                    towns[town].villages[village] = {
                        validVotes: 0,
                        invalidVotes: 0,
                        eligibleVoters: 0,
                        candidates: {}
                    };
                }
                towns[town].villages[village].validVotes += validVotes;
                towns[town].villages[village].invalidVotes += invalidVotes;
                towns[town].villages[village].eligibleVoters += eligibleVoters;
            }
        }

        // 候選人票數累加（全縣）
        if (stationId && isTownRow && village) {
            const villageData = towns[town].villages[village];
            const stations = villageData.stations ??= new Map();
            const station = stations.get(stationId) ?? {
                location: '', validVotes: 0, invalidVotes: 0, eligibleVoters: 0, candidates: {}
            };
            station.location ||= row[3].trim();
            station.validVotes += validVotes;
            station.invalidVotes += invalidVotes;
            station.eligibleVoters += eligibleVoters;
            candInfo.forEach(c => {
                const candidate = station.candidates[c.name] ??= { ...c, votes: 0 };
                candidate.votes += parseNum(row[c.colIndex]);
            });
            stations.set(stationId, station);
        }

        candInfo.forEach(c => {
            const votes = parseNum(row[c.colIndex]);

            if (!candidates[c.name]) {
                candidates[c.name] = {
                    number: c.number,
                    party: c.party,
                    votes: 0,
                    isWinner: c.isWinner,
                    isWomenQuota: c.isWomenQuota,
                    isIncumbent: c.isIncumbent,
                    bracketText: c.bracketText
                };
            }
            candidates[c.name].votes += votes;

            // 鄉鎮/村里（只有 isTownRow 才寫）
            if (isTownRow) {
                if (!towns[town].candidates[c.name]) {
                    towns[town].candidates[c.name] = {
                        number: c.number,
                        party: c.party,
                        votes: 0,
                        isWinner: c.isWinner,
                        isWomenQuota: c.isWomenQuota,
                        isIncumbent: c.isIncumbent,
                        bracketText: c.bracketText
                    };
                }
                towns[town].candidates[c.name].votes += votes;

                if (village) {
                    if (!towns[town].villages[village].candidates[c.name]) {
                        towns[town].villages[village].candidates[c.name] = {
                            number: c.number,
                            party: c.party,
                            votes: 0,
                            isWinner: c.isWinner,
                            isWomenQuota: c.isWomenQuota,
                            isIncumbent: c.isIncumbent,
                            bracketText: c.bracketText
                        };
                    }
                    towns[town].villages[village].candidates[c.name].votes += votes;
                }
            }
        });
    }

    appState.data = {
        county: candidates,
        towns: towns,
        townOrder: [...new Set(townOrder)]
    };

    appState.countyMetadata = {
        validVotes: globalValidVotes,
        invalidVotes: globalInvalidVotes,
        eligibleVoters: globalEligibleVoters,
        seatsCount: seatsCount,
        electionNameFromCSV: electionNameFromCSV,
        electionDateFromCSV: electionDateFromCSV
    };

    appState.globalTotalVotes = globalValidVotes;
}

function displayElectionName(uiName) {
    return uiName.replace(/!/g, '');
}

function loadData(file, uiName, pushState = true) {
        dom.content.innerHTML = `<div class="loading-state">正在載入 ${displayElectionName(uiName)} 完整數據...</div>`;

        appState.electionName = uiName;
        // ✅ 若此選舉屬於鄉鎮長/鄉鎮民代表：確保類型存在（鄉鎮名稱由子選單先行設定）
        const currentEle = availableElections.find(e => e.uiName === uiName);
        if (currentEle && (currentEle.type === '鄉鎮長' || currentEle.type === '鄉鎮民代表')) {
            appState.currentTownshipType = currentEle.type;
            // appState.currentTownshipName 會在 renderElectionListByTown() 由使用者選擇鄉鎮時設定
        }
        fetch(`${file}?v=${APP_VERSION}`)
            .then(r => {
                if (!r.ok) throw new Error("檔案讀取失敗，請檢查檔案名稱與路徑。");
                return r.text();
            })
            .then(csvText => {
                parseCSV(csvText);

                // 重置排序與圖表
                appState.sortConfig = { key: 'number', direction: 'asc' };
                appState.chartInstances.forEach(chart => chart.destroy());
                appState.chartInstances = [];

                const currentElectionObj = availableElections.find(e => e.uiName === appState.electionName);
                const electionType = currentElectionObj ? currentElectionObj.type : '';
                const displayLevels = getDisplayLevels(electionType, appState.data);

                // 若第一層是鄉鎮（例如：鄉鎮長 / 鄉鎮民代表），直接進入第一個鄉鎮
                if (displayLevels.length > 0 && displayLevels[0] === ADMIN_LEVEL.TOWN) {
                    const firstTown = appState.data && appState.data.townOrder ? appState.data.townOrder[0] : null;
                    if (firstTown) {
                        renderTown(firstTown, true, pushState);
                        return;
                    }
                }

                
                // 若第一層是村里（例如：村里長），直接進入第一個鄉鎮/村里
                if (displayLevels.length > 0 && displayLevels[0] === ADMIN_LEVEL.VILLAGE) {
                    const firstTown = (appState.data && appState.data.townOrder && appState.data.townOrder[0]) 
                        || (appState.data && appState.data.towns ? Object.keys(appState.data.towns)[0] : null);
                    if (firstTown) {
                        const townData = appState.data.towns[firstTown];
                        const firstVillage = (townData && townData.villageOrder && townData.villageOrder[0])
                            || (townData && townData.villages ? Object.keys(townData.villages)[0] : null);
                        if (firstVillage) {
                            renderVillage(firstTown, firstVillage, true, pushState);
                            return;
                        }
                    }
                }

// 其他情況預設進入縣層
                renderCounty(true, pushState);
            })
            .catch(error => {
                console.error("載入錯誤:", error);
                dom.content.innerHTML = `<div class="loading-state" style="color:red">讀取 ${file} 失敗: ${error.message}<br>請檢查檔案是否上傳成功。</div>`;
            });
}

function extractCountySummary(text) {
        const rows = text.split('\n').map(r => r.trim()).filter(r => r).map(r => r.split(','));

        if (rows.length < 4) return null;

        // 讀取 A1 (選舉名稱/公投主文) 與 B1 (投票日期)
        const electionNameFromCSV = rows[0] && rows[0][0] ? rows[0][0].trim() : '';
        const electionDateFromCSV = rows[0] && rows[0][1] ? rows[0][1].trim() : '';

        const headerRowIndices = []; 
        let currentIdx = rows[2][2]?.trim() === '投開票所編號' ? 4 : 2;
        while(rows[0][currentIdx] && rows[1][currentIdx]) {
            headerRowIndices.push(currentIdx);
            currentIdx++;
        }
        
        const seatsCount = rows[1] && rows[1][0] ? rows[1][0].trim() : "";
        
        const VOTES_COL = currentIdx; 
        const INVALID_COL = currentIdx + 1;
        const ELIGIBLE_COL = currentIdx + 2;

        const candInfo = [];
        let independentCounter = 1;
        
        headerRowIndices.forEach(colIndex => {
            const number = rows[0][colIndex] ? rows[0][colIndex].trim() : '';
            let name = rows[1][colIndex] ? rows[1][colIndex].trim() : '';
            let party = rows[2][colIndex] ? rows[2][colIndex].trim() : '';
           
            // *** 修改：處理 [] 中的文字 ***
            const bracketMatch = name.match(/\[(.*?)\]/);
            const bracketText = bracketMatch ? bracketMatch[1] : null;

            const isWomenQuota = name.includes('*!');
            const isIncumbent = name.includes('#');
            const isWinner = name.includes('*') || isWomenQuota;

            name = name.replace(/\[.*?\]/g, '').replace('*!', '').replace('*', '').replace('#', '').replaceAll('?', '').trim();
            party = party === '無' ? '無黨籍' : party;

            if (name && number) {
                 if (party === '無黨籍') {
                    if (!partyColors[`無黨籍-${independentCounter}`] && independentCounter <= 4) {
                       partyColors[`無黨籍-${independentCounter}`] = partyColors['無黨籍'];        }
                    party = `無黨籍-${independentCounter}`;
                    independentCounter++;
                }
                candInfo.push({ number: String(number), name, party, colIndex, isWinner, isWomenQuota, isIncumbent, bracketText });}
        });
        
        const candidates = {}; 
        let globalValidVotes = 0; 
        let globalInvalidVotes = 0; 
        let globalEligibleVoters = 0; 
        
        for (let i = 3; i < rows.length; i++) {
            const row = rows[i];
           if (row.length < (ELIGIBLE_COL + 1) || (row[0] || '').includes("鄉鎮")) continue;

            const parseNum = (val) => parseInt(String(val).replace(/[^0-9]/g, '')) || 0;

            const validVotes = parseNum(row[VOTES_COL]);const invalidVotes = parseNum(row[INVALID_COL]);const eligibleVoters = parseNum(row[ELIGIBLE_COL]);
            globalValidVotes += validVotes;
            globalInvalidVotes += invalidVotes;
            globalEligibleVoters += eligibleVoters;
           candInfo.forEach(c => {
                const votes = parseNum(row[c.colIndex]);
                if (!candidates[c.name]) candidates[c.name] = { number: c.number, party: c.party, votes: 0, isWinner: c.isWinner, isWomenQuota: c.isWomenQuota, isIncumbent: c.isIncumbent, bracketText: c.bracketText };    candidates[c.name].votes += votes;
            });
        }
        
        let allCandidatesList = Object.keys(candidates).map(key => ({ name: key, ...candidates[key] }));
        
        return {
            allCandidates: allCandidatesList,
            metadata: {
                validVotes: globalValidVotes,
                invalidVotes: globalInvalidVotes,
                eligibleVoters: globalEligibleVoters,
                seatsCount: seatsCount,
                electionNameFromCSV: electionNameFromCSV,
                electionDateFromCSV: electionDateFromCSV}
        };
    }
    
    async function loadAllElectionSummaries(elections) {
        const summaryPromises = elections.map(async e => {
            try {
                const response = await fetch(`${e.file}?v=${APP_VERSION}`);
                if (!response.ok) throw new Error("檔案讀取失敗，請檢查檔案名稱與路徑。");
                const csvText = await response.text();
                   const summary = extractCountySummary(csvText);
                   if (summary) {
                    const initialSortConfig = { key: 'number', direction: 'asc' };
                    const sortedAllCands = getSortedCandidatesFromList(summary.allCandidates, initialSortConfig);
                           e.summaryData = {
                        allCandidates: sortedAllCands,
                        metadata: summary.metadata,
                        topCandidates: sortedAllCands.slice(0, 3),
                        sortConfig: initialSortConfig        };
                       } else {
                    e.summaryData = null;
                }
            } catch (error) {
                console.error(`載入 ${e.file} 摘要失敗:`, error.message);
                e.summaryData = null;}
            finally {
                // 更新首次載入進度（不論成功/失敗都算讀取完成）
                if (bootTotalCsv > 0) bootStep();
            }
            return e;
        });

        await Promise.all(summaryPromises);
    }

    // ================= 排序與更新邏輯 =================
    
    window.sortTable = function(key) {
        
        const currentKey = appState.sortConfig.key;
        const currentDirection = appState.sortConfig.direction;
        
        let newDirection = 'desc'; 
        
        if (key === 'number' || key === 'name' || key === 'party') {
             newDirection = 'asc'; 
        }

        if (currentKey === key) {
            newDirection = currentDirection === 'asc' ? 'desc' : 'asc';
        }

        appState.sortConfig = { key: key, direction: newDirection };

        if (appState.currentLevel === 'county') {
            renderCounty(false, false); 
        } else if (appState.currentLevel === 'town') {
            renderTown(appState.currentTown, false, false); 
        } else if (appState.currentLevel === 'village') {
            renderVillage(appState.currentTown, appState.currentVillage, false, false);
        }
    };
    
    window.sortTableInCard = function(cardId, key) {
        
        const targetUniqueId = cardId.replace('summary-', '');
        const election = availableElections.find(e => e.uniqueId === targetUniqueId);

        if (!election || !election.summaryData) return;
        
        let { sortConfig, allCandidates, metadata } = election.summaryData;
        
        const currentKey = sortConfig.key;
        const currentDirection = sortConfig.direction;
        
        let newDirection = 'desc'; 
        
        if (key === 'number' || key === 'name' || key === 'party') {
             newDirection = 'asc'; 
        }

        if (currentKey === key) {
            newDirection = currentDirection === 'asc' ? 'desc' : 'asc';
        }

        sortConfig = { key: key, direction: newDirection }; 
        election.summaryData.sortConfig = sortConfig; 

        const sortedList = getSortedCandidatesFromList(allCandidates, sortConfig);
        
        const isPartyList = isPartyListElection(election.uiName);
        
        updateTableContent(cardId, sortedList, metadata.validVotes, true, election.year, isPartyList); 
        
        updateSortIconsInCard(cardId, sortConfig);
    };

    function getSortedCandidates(candObj) {
        let list = Object.keys(candObj).map(key => ({ name: key, ...candObj[key] }));
        const { key, direction } = appState.sortConfig;
        
        list.sort((a, b) => {
            let valA = a[key], valB = b[key];

            if (key === 'number' || key === 'votes') {    valA = parseInt(valA) || 0;    valB = parseInt(valB) || 0;
            } else if (typeof valA === 'string') {
                 valA = valA.toLowerCase();
                 valB = valB.toLowerCase();
            }

            let comparison = 0;
            if (valA < valB) {
                comparison = -1;
            } else if (valA > valB) {
                comparison = 1;
            }

            return direction === 'asc' ? comparison : comparison * -1;
        });
        
        return list;
    }
    
    function getSortedCandidatesFromList(list, sortConfig = { key: 'votes', direction: 'desc' }) {
        let { key, direction } = sortConfig;
        
        list.sort((a, b) => {
            let valA = a[key], valB = b[key];

            if (key === 'number' || key === 'votes') {    valA = parseInt(valA) || 0;    valB = parseInt(valB) || 0;
            } else if (typeof valA === 'string') {
                 valA = valA.toLowerCase();
                 valB = valB.toLowerCase();
            }

            let comparison = 0;
            if (valA < valB) {
                comparison = -1;
            } else if (valA > valB) {
                comparison = 1;
            }

            return direction === 'asc' ? comparison : comparison * -1;
        });
        
        return list;
    }
    
    /**
     * 生成表格內容 HTML (帶有動畫屬性)
     */
    function generateTableBodyHTML(candidates, validVotes, animate, currentElectionYear, isPartyList, enableCandidateModal = true) {
        return candidates.map(c => {
            const rate = validVotes > 0 ? (c.votes / validVotes * 100).toFixed(2) : 0;
            const partyColorHex = getPartyColor(c.party);
            const rgb = hexToRgb(partyColorHex);
            const lightColorRGBA = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.30)`;
            const rowStyle = `
                background-image: linear-gradient(
                    to right,        ${lightColorRGBA} 0%,        ${lightColorRGBA} 100%
                );
                --bar-width: ${rate}%;
            `;
            const animateClass = animate ? 'animate-bar-grow' : '';
            const badgeClass = c.isWinner ? 'number-badge is-winner' : 'number-badge';const partyLongName = getLongPartyName(c.party);const partyShortName = getShortPartyName(c.party);
            
            const womenQuotaBadge = c.isWomenQuota    ? '<div class="women-quota-badge">婦女保障名額</div>'    : '';
            
            // *** 修改：渲染 [] 內容標籤 ***
            const bracketBadge = c.bracketText ? `<div class="bracket-label-badge">${c.bracketText}</div>` : '';

            const incumbentBadge = c.isIncumbent    ? '<span class="incumbent-badge">現</span>'    : '';
            const modalEnabled = !!enableCandidateModal;
            const nameClickAction = (isPartyList || !modalEnabled) ? 'event.stopPropagation()' : `event.stopPropagation(); showCandidateModal('${c.name}', '${currentElectionYear || ''}')`;
            const nameLinkClass = (isPartyList || !modalEnabled) ? 'candidate-name' : 'candidate-name candidate-link';
            const partyCellClass = isPartyList ? 'col-party hidden-party' : 'party-cell col-party';
            const partyCellHtml = `
                <td class="${partyCellClass}">
                    <span class="party-badge party-long" style="background:${partyColorHex}">${partyLongName}</span>
                    <span class="party-badge party-short" style="background:${partyColorHex}">${partyShortName}</span>
                </td>
            `;

            return `
                <tr style="${rowStyle}" class="${animateClass}">
                    <td class="number-cell col-number">
                        <span class="${badgeClass}">${c.number}</span>
                    </td>
                    <td>
			<span class="${nameLinkClass}" onclick="${nameClickAction}">
  			  ${getDisplayName(c.name)}${incumbentBadge}
			</span>
                        ${womenQuotaBadge}
                        ${bracketBadge}
                    </td>
                    ${partyCellHtml}
                    <td style="text-align:right">${c.votes.toLocaleString()}</td>
                    <td style="text-align:right;">${rate}%</td> </tr>
            `;
        }).join('');
    }
    
    /**
     * 更新表格內容 (用於排序/更新時)
     */
    function updateTableContent(cardId, candidates, validVotes, triggerAnimation = false, currentElectionYear, isPartyList = false) {
        const mainTableBody = document.querySelector(`#card-${cardId} table tbody`); 
        if (mainTableBody) {
            // 依目前選舉名稱判斷是否為總統選舉（總統不開候選人資訊小卡）
            const enableCandidateModal = !(/總統/.test(appState.electionName || ''));
            mainTableBody.innerHTML = generateTableBodyHTML(candidates, validVotes, triggerAnimation, currentElectionYear, isPartyList, enableCandidateModal);
        }
    }
    
    function updateSortIcons() {
        const { key, direction } = appState.sortConfig;
        document.querySelectorAll('th .sort-icon').forEach(icon => {
            const iconKey = icon.getAttribute('data-key');
            icon.className = 'sort-icon';
            if (iconKey === key) {
                icon.classList.add(direction);
            }
        });
    }

    function updateSortIconsInCard(cardId, sortConfig) {
        const { key, direction } = sortConfig;
        const cardElement = document.getElementById(`card-${cardId}`);
        if (!cardElement) return;

        cardElement.querySelectorAll('th .sort-icon').forEach(icon => {
            const iconKey = icon.getAttribute('data-key');
            icon.className = 'sort-icon';
            if (iconKey === key) {
                icon.classList.add(direction);
            }
        });
    }

    // ================= 頁面渲染函式 =================
    
    function generateSummaryCardHTML(election) {
        if (!election.summaryData) {
            return `<div class="card failed">
                <div class="card-title">${displayElectionName(election.uiName)}</div>
                <div class="card-stats" style="color:red; margin-left:0;">資料載入失敗或檔案遺失。</div>
            </div>`;
        }
        const { allCandidates, metadata, sortConfig } = election.summaryData;
        
        const cardId = `summary-${election.uniqueId}`;

        return generateCardHTML(
            cardId,displayElectionName(election.uiName),allCandidates,metadata,true,`loadData('${election.file}', '${election.uiName}', true)`,true,true, sortConfig,
            true,
            election.year 
        );
    }

    window.renderCandidateHistory = function(candidateId, pushState = false) {
        const profiles = Object.entries(globalCandidateData).filter(([, info]) => info.id === candidateId);
        const name = profiles.length ? getDisplayName(profiles[0][0]) : '';
        const elections = profiles.length ? availableElections.filter(e =>
            e.summaryData?.allCandidates?.some(c => globalCandidateData[c.name]?.id === candidateId)
        ).sort((a, b) => Number(b.year) - Number(a.year) || a.uiName.localeCompare(b.uiName, 'zh-TW')) : [];
        updateUrl({view: 'candidateHistory', candidateId}, '',
            `?view=candidateHistory&candidateId=${encodeURIComponent(candidateId)}`, pushState);
        document.title = `${name || '候選人'}參選經歷 - 金門政治山`;
        updatePageMeta(`${name || '候選人'}參選經歷`, '集中查看候選人歷次參選的完整選舉結果與詳細票數。');
        appState.currentLevel = 'candidateHistory';
        appState.chartInstances.forEach(chart => chart.destroy());
        appState.chartInstances = [];
        closeModal();
        for (const breadcrumb of [dom.breadcrumb, dom.breadcrumbBottom]) {
            breadcrumb.style.display = '';
            breadcrumb.innerHTML = `<span onclick="renderMainMenu(true)">首頁</span> / <span class="active">參選經歷</span>`;
        }
        dom.content.innerHTML = `<div class="main-section election-list-heading">
            <div class="menu-section-title" id="candidate-history-heading"></div>
        </div>${elections.length
            ? `<div class="election-list-grid">${elections.map(e => generateSummaryCardHTML(e)).join('')}</div>`
            : '<div class="loading-state">找不到此候選人的參選紀錄。</div>'}`;
        document.getElementById('candidate-history-heading').textContent =
            `${name || '候選人'}參選經歷（${elections.length}次）`;
        if (pushState) scrollPageTo(0);
    };

    const local2026Types = ['縣長', '縣議員', '鄉鎮長', '鄉鎮民代表', '村里長'];
    window.renderCandidateAnalysis = function(params = {}, pushState = true) {
        appState.currentLevel = 'candidateAnalysis';
        appState.chartInstances.forEach(chart => chart.destroy());
        appState.chartInstances = [];
        window.CandidateAnalysis.open(params, availableElections, pushState);
    };
    const local2026Towns = ['金城鎮', '金寧鄉', '金湖鎮', '金沙鎮', '烈嶼鄉', '烏坵鄉'];

    function local2026MenuHTML() {
        const icons = ['magistrate', 'council', 'mayor', 'representative', 'village'];
        return `<a class="ca-entry" href="?view=candidateAnalysis"><span><strong>候選人得票查詢</strong><small>依姓名查詢各地得票</small></span><span>開始查詢</span></a><div class="main-menu-grid is-tile-menu">${local2026Types.map((type, i) =>
            `<button class="menu-button" type="button" onclick="renderLocal2026('${type}', '', true)">
                <span class="menu-line-icon" aria-hidden="true">${homeCategoryIcon(icons[i])}</span>
                <span class="menu-text">${type}</span><span class="menu-arrow" aria-hidden="true">›</span>
            </button>`).join('')}</div>`;
    }

    window.renderLocal2026 = function(type, town = '', pushState = true) {
        if (!type) {
            updateUrl({view: 'local2026'}, '', '?view=local2026', pushState);
            updatePageMeta('2026 地方公職人員選舉', '選擇2026年金門地方公職人員選舉類別。');
            appState.currentLevel = 'local2026';
            appState.chartInstances.forEach(chart => chart.destroy());
            appState.chartInstances = [];
            for (const breadcrumb of [dom.breadcrumb, dom.breadcrumbBottom]) {
                breadcrumb.style.display = '';
                breadcrumb.innerHTML = `<span onclick="renderMainMenu(true)">首頁</span> / <span class="active">2026 地方公職人員選舉</span>`;
            }
            dom.content.innerHTML = `<div class="main-section"><div class="menu-section-title">2026 地方公職人員選舉</div>${local2026MenuHTML()}</div>`;
            if (pushState) scrollPageTo(0);
            return;
        }
        if (!local2026Types.includes(type)) { renderMainMenu(pushState); return; }
        if (!local2026Towns.includes(town)) town = '';
        updateUrl({view: 'local2026', type, town}, '',
            `?view=local2026&type=${encodeURIComponent(type)}${town ? `&town=${encodeURIComponent(town)}` : ''}`, pushState);
        updatePageMeta(`2026 地方公職人員選舉｜${town}${type}`, '2026年金門地方公職人員選舉結果。');
        appState.currentLevel = 'local2026';
        appState.chartInstances.forEach(chart => chart.destroy());
        appState.chartInstances = [];
        const breadcrumbHTML = `<span onclick="renderMainMenu(true)">首頁</span> / <span onclick="renderLocal2026('', '', true)">2026 地方公職人員選舉</span> / <span onclick="renderLocal2026('${type}', '', true)">${type}</span>${town ? ` / <span class="active">${town}</span>` : ''}`;
        for (const breadcrumb of [dom.breadcrumb, dom.breadcrumbBottom]) {
            breadcrumb.style.display = '';
            breadcrumb.innerHTML = breadcrumbHTML;
        }
        let html = `<div class="main-section"><div class="menu-section-title">2026年 ${town}${type}${type === '村里長' && !town ? '：請選擇鄉鎮' : '選舉'}</div>`;
        if (type === '村里長' && !town) {
            html += `<div class="main-menu-grid township-submenu">${local2026Towns.map(t =>
                `<button class="menu-button" type="button" onclick="renderLocal2026('村里長', '${t}', true)">
                    <span class="menu-icon" aria-hidden="true">${administrativeMenuIcon(t)}</span>
                    <span class="menu-text">${t}</span><span class="menu-chevron" aria-hidden="true">›</span>
                </button>`).join('')}</div></div>`;
        } else {
            const elections = availableElections.filter(e => String(e.year) === '2026' && e.type === type
                && (!town || e.uiName.includes(town)))
                .sort((a, b) => a.file.localeCompare(b.file, 'en', { numeric: true }));
            html += `</div>${elections.length ? `<div class="election-list-grid">${elections.map(generateSummaryCardHTML).join('')}</div>`
                : '<div class="loading-state">目前尚無此類別的2026年選舉資料。</div>'}`;
        }
        dom.content.innerHTML = html;
        if (pushState) scrollPageTo(0);
        else setTimeout(() => scrollPageTo(history.state?.scrollY || 0), 0);
    };

    window.renderMainMenu = function(pushState = true) { 
        
        const url = `?view=main`;
        const state = { view: 'main' };
        updateUrl(state, "金門政治山 - 首頁", url, pushState);
        updatePageMeta(
            null,
            '金門縣選舉歷史資料庫，收錄1972年至今總統、立委、縣長、縣議員、鄉鎮長、鄉鎮民代表、村里長等各類選舉完整得票數據。'
        );

        appState.currentLevel = 'mainMenu';
        
        // [修改] 捲動邏輯：如果是上一頁(pushState=false)，則恢復記憶的位置
        if (pushState) {
            scrollPageTo(0);
        } else {
            const savedY = (history.state && history.state.scrollY) ? history.state.scrollY : 0;
            setTimeout(() => scrollPageTo(savedY), 0);
        }

        updateBreadcrumb(); 
        
        appState.chartInstances.forEach(chart => chart.destroy()); 
        appState.chartInstances = [];
        
        let html = '';

        html += `<div class="main-section">
	            <section class="home-welcome" aria-label="選舉紀錄與島嶼政治">
	                <div class="home-welcome-copy">
	                    <span class="home-welcome-kicker">島嶼政治 × 選舉資料庫</span>
	                    <img class="home-welcome-tagline" src="images/illustrations/welcome-tagline.png?v=1" alt="記錄每一張選票，看見島上的政治起伏與脈絡。" width="440" height="87" decoding="async">
	                </div>
	                <img class="home-welcome-art" src="images/illustrations/taiwu-editorial.svg?v=2" alt="太武山稜線與轉播塔的幾何插畫" width="1200" height="220" decoding="async">
	            </section>
	            <div class="home-recent-tabs home-browse-title">
	                <div class="home-recent-tab is-static is-active">選舉及公投類別</div>
	            </div>
            <div class="main-menu-grid is-home is-tile-menu">
                <button class="menu-button menu-button--local2026" type="button" onclick="renderLocal2026('', '', true)">
                    <span class="menu-line-icon" aria-hidden="true">${homeCategoryIcon('local2026')}</span>
                    <span class="menu-text">2026 地方公職人員選舉</span>
                    <span class="menu-arrow" aria-hidden="true">›</span>
                </button>`;
        
    electionCategories.forEach((cat) => {
        // 判斷：如果是公民投票或立法委員，點擊時執行對應的 SubMenu
        let clickAction;
        if (cat.type === '公民投票') {
             clickAction = `renderReferendumSubMenu(true)`;
        } else if (cat.type === '立法委員') {
             clickAction = `renderLegislatorSubMenu(true)`;
        } else if (cat.type === '鄉鎮長' || cat.type === '鄉鎮民代表') {
             clickAction = `renderTownshipSubMenu('${cat.type}', true)`;
        } else if (cat.type === '村里長') {
             clickAction = `renderVillageChiefTownSubMenu(true)`;
        } else {
             clickAction = `renderElectionList('${cat.type}', true)`;
        }

        html += `<button class="menu-button category-${cat.iconKey}" type="button" onclick="${clickAction}">
            <span class="menu-line-icon" aria-hidden="true">${homeCategoryIcon(cat.iconKey)}</span>
            <span class="menu-text">${cat.type}</span>
            <span class="menu-arrow" aria-hidden="true">›</span>
        </button>`;
    });

        html += `</div></div>`;

        // =========================
        // 首頁：近期（Tab）
        // - 重要選舉：最近一次的「總統 / 區域立委 / 縣長 / 縣議員」(各取 1 場)
        // - 近期公投：最近 5 次全國/地方性公投；若第 6 次與第 5 次同年份，則同年份公投列完再結束
        // - 可由 window.HOME_RECENT_IMPORTANT_UI_NAMES / window.HOME_RECENT_REFERENDUM_UI_NAMES 指定 uiName 清單覆蓋
        // =========================

        const HOME_RECENT_IMPORTANT_UI_NAMES = window.HOME_RECENT_IMPORTANT_UI_NAMES || [];
        const HOME_RECENT_REFERENDUM_UI_NAMES = window.HOME_RECENT_REFERENDUM_UI_NAMES || [];

        const isReferendumElection = (e) => {
            const t = String(e.type || '');
            const n = String(e.uiName || '');
            return t.includes('公民投票') || t.includes('公投') || t.includes('複決') ||
                   n.includes('公民投票') || n.includes('公投') || n.includes('複決');
        };

        const sortByNewest = (list) => {
            return [...list].sort((a, b) => {
                const yearA = parseInt(a.year);
                const yearB = parseInt(b.year);
                if (yearA !== yearB) return yearB - yearA;
                return String(a.uiName || '').localeCompare(String(b.uiName || ''), 'zh-TW');
            });
        };

        const pickByUiNameList = (uiNames) => {
            const wanted = new Set(uiNames);
            return sortByNewest(availableElections.filter(e => wanted.has(e.uiName)));
        };

        // ---- 近期重要選舉（預設規則） ----
        const pickLatestByKind = (matchFn) => {
            const list = sortByNewest(availableElections.filter(e => matchFn(e)));
            return list.length ? list[0] : null;
        };

        const matchPresident = (e) => !isReferendumElection(e) && String(e.uiName || '').includes('總統');
        const matchCountyMagistrate = (e) => !isReferendumElection(e) && (String(e.type || '') === '縣長' || String(e.uiName || '').includes('縣長'));

        // 縣議員：要收錄「最近一次」的「全部選區」→ 先找最新年份，再把該年份同類型全收進來
        const matchCountyCouncilor = (e) => {
            if (isReferendumElection(e)) return false;
            const t = String(e.type || '');
            const n = String(e.uiName || '');
            return t === '縣議員' || n.includes('縣議員');
        };

        // 區域立委：依你的要求，直接抓最近一次 type ===「區域立委」
        const matchDistrictLegislator = (e) => {
            if (isReferendumElection(e)) return false;
            const t = String(e.type || '');
            const n = String(e.uiName || '');
            return t === '區域立委' || n.includes('區域立委');
        };

        const pickAllLatestByKind = (matchFn) => {
            const list = sortByNewest(availableElections.filter(e => matchFn(e)));
            if (!list.length) return [];
            const maxYear = parseInt(list[0].year);
            return list.filter(e => parseInt(e.year) === maxYear);
        };

        let importantList = [];
        if (HOME_RECENT_IMPORTANT_UI_NAMES.length > 0) {
            importantList = pickByUiNameList(HOME_RECENT_IMPORTANT_UI_NAMES);
        } else {
            const picked = [
                pickLatestByKind(matchPresident),
                pickLatestByKind(matchDistrictLegislator),
                pickLatestByKind(matchCountyMagistrate),
                ...pickAllLatestByKind(matchCountyCouncilor)
            ].filter(Boolean);

            // 去重（避免同場被重複收錄）
            const seen = new Set();
            importantList = sortByNewest(picked.filter(e => {
                if (seen.has(e.uiName)) return false;
                seen.add(e.uiName);
                return true;
            }));
        }

        // ---- 近期公投（預設規則） ----
        let referendumList = [];
        if (HOME_RECENT_REFERENDUM_UI_NAMES.length > 0) {
            referendumList = pickByUiNameList(HOME_RECENT_REFERENDUM_UI_NAMES);
        } else {
            const allRefs = sortByNewest(availableElections.filter(e => isReferendumElection(e)));
            referendumList = allRefs.slice(0, 5);

            // 若第 6 次與第 5 次同年份，則把該年份公投列完
            if (referendumList.length === 5) {
                const lastYear = parseInt(referendumList[4].year);
                let i = 5;
                while (i < allRefs.length) {
                    const y = parseInt(allRefs[i].year);
                    if (!Number.isNaN(lastYear) && y === lastYear) {
                        referendumList.push(allRefs[i]);
                        i += 1;
                    } else {
                        break;
                    }
                }
            }
        }

        const hasAnyRecent = (importantList.length + referendumList.length) > 0;
        if (hasAnyRecent) {
            const defaultTab = (importantList.length > 0) ? 'important' : 'referendum';

            html += `<div class="main-section home-recent" data-default-tab="${defaultTab}">
                <h2 class="home-recent-title">近期選舉與公投</h2>
                <div class="home-recent-tabs" role="tablist" aria-label="近期選舉與公投">
                    <button class="home-recent-tab ${defaultTab === 'important' ? 'is-active' : ''}" role="tab" aria-selected="${defaultTab === 'important'}" data-tab="important" type="button">重要選舉</button>
                    <button class="home-recent-tab ${defaultTab === 'referendum' ? 'is-active' : ''}" role="tab" aria-selected="${defaultTab === 'referendum'}" data-tab="referendum" type="button">公投</button>
                </div>
                <div class="home-recent-panels">
                    <div class="home-recent-panel ${defaultTab === 'important' ? 'is-active' : ''}" role="tabpanel" data-panel="important">
                        <div class="election-list-grid">${importantList.map(e => generateSummaryCardHTML(e)).join('')}</div>
                    </div>
                    <div class="home-recent-panel ${defaultTab === 'referendum' ? 'is-active' : ''}" role="tabpanel" data-panel="referendum">
                        <div class="election-list-grid">${referendumList.map(e => generateSummaryCardHTML(e)).join('')}</div>
                    </div>
                </div>
            </div>`;
        }

        dom.content.innerHTML = html;

        // Tab interactions（首頁限定）
        try {
            const root = dom.content.querySelector('.home-recent');
            if (root) {
                const tabs = Array.from(root.querySelectorAll('.home-recent-tab'));
                const panels = Array.from(root.querySelectorAll('.home-recent-panel'));
                const activate = (key) => {
                    tabs.forEach(btn => {
                        const active = btn.dataset.tab === key;
                        btn.classList.toggle('is-active', active);
                        btn.setAttribute('aria-selected', active ? 'true' : 'false');
                    });
                    panels.forEach(p => {
                        const active = p.dataset.panel === key;
                        p.classList.toggle('is-active', active);
                    });
                };

                tabs.forEach(btn => btn.addEventListener('click', () => activate(btn.dataset.tab)));
            }
        } catch (e) { /* no-op */ }
    };

    window.renderReferendumSubMenu = function(pushState = true) {
        
        const url = `?view=referendumMenu`;
        const state = { view: 'referendumMenu' };
        updateUrl(state, "金門政治山 - 公民投票類別", url, pushState);
        updatePageMeta('公民投票', '金門縣公民投票歷年結果，包含全國性公投與地方性公投在金門的投票數據。');

        appState.currentLevel = 'referendumMenu'; 
        
        if (pushState) {
            scrollPageTo(0);
        } else {
            const savedY = (history.state && history.state.scrollY) ? history.state.scrollY : 0;
            setTimeout(() => scrollPageTo(savedY), 0);
        }

        updateBreadcrumb(); 
        
        appState.chartInstances.forEach(chart => chart.destroy()); 
        appState.chartInstances = [];
        
        let html = '';

	html += `<div class="main-section">
            <div class="menu-section-title">請選擇公投類別</div>
            <div class="main-menu-grid is-tile-menu">
                <button class="menu-button" type="button" onclick="renderElectionList('全國性公投', true)">
                    <span class="menu-line-icon" aria-hidden="true">${homeCategoryIcon('referendum')}</span>
                    <span class="menu-text">全國性公投</span>
                    <span class="menu-arrow" aria-hidden="true">›</span>
                </button>

                <button class="menu-button" type="button" onclick="renderElectionList('地方性公投', true)">
                    <span class="menu-line-icon" aria-hidden="true">${homeCategoryIcon('referendum')}</span>
                    <span class="menu-text">地方性公投</span>
                    <span class="menu-arrow" aria-hidden="true">›</span>
                </button>
            </div>
        </div>`;

        dom.content.innerHTML = html;
    };

    window.renderLegislatorSubMenu = function(pushState = true) {
        
        const url = `?view=legislatorMenu`;
        const state = { view: 'legislatorMenu' };
        updateUrl(state, "金門政治山 - 立法委員類別", url, pushState);
        updatePageMeta('立法委員選舉', '金門縣歷屆立法委員選舉結果，包含區域立委與不分區立委得票數據。');

        appState.currentLevel = 'legislatorMenu'; 
        
        if (pushState) {
            scrollPageTo(0);
        } else {
            const savedY = (history.state && history.state.scrollY) ? history.state.scrollY : 0;
            setTimeout(() => scrollPageTo(savedY), 0);
        }

        updateBreadcrumb(); 
        
        appState.chartInstances.forEach(chart => chart.destroy()); 
        appState.chartInstances = [];
        
        let html = '';

	html += `<div class="main-section">
            <div class="menu-section-title">請選擇立委類別</div>
            <div class="main-menu-grid is-tile-menu">
                <button class="menu-button" type="button" onclick="renderElectionList('區域立委', true)">
                    <span class="menu-line-icon" aria-hidden="true">${homeCategoryIcon('legislator')}</span>
                    <span class="menu-text">區域立委</span>
                    <span class="menu-arrow" aria-hidden="true">›</span>
                </button>

                <button class="menu-button" type="button" onclick="renderElectionList('不分區立委', true)">
                    <span class="menu-line-icon" aria-hidden="true">${homeCategoryIcon('legislator')}</span>
                    <span class="menu-text">不分區立委</span>
                    <span class="menu-arrow" aria-hidden="true">›</span>
                </button>
            </div>
        </div>`;

        dom.content.innerHTML = html;
    };
    
    

    // ================= 鄉鎮長 / 鄉鎮民代表 子選單（新增） =================
    window.renderTownshipSubMenu = function(type, pushState = true) {
        const url = `?view=townshipMenu&type=${encodeURIComponent(type)}`;
        const state = { view: 'townshipMenu', type: type };
        updateUrl(state, `金門政治山 - ${type}（依鄉鎮）`, url, pushState);
        updatePageMeta(`${type}`, `金門縣${type}歷屆選舉結果，請選擇鄉鎮查看詳細得票數據。`);

        appState.currentLevel = 'townshipMenu';
        appState.currentTownshipType = type;
        appState.currentTownshipName = null;

        if (pushState) {
            scrollPageTo(0);
        } else {
            const savedY = (history.state && history.state.scrollY) ? history.state.scrollY : 0;
            setTimeout(() => scrollPageTo(savedY), 0);
        }

        updateBreadcrumb();

        appState.chartInstances.forEach(chart => chart.destroy());
        appState.chartInstances = [];

        const towns = ["金城鎮","金寧鄉","金湖鎮","金沙鎮","烈嶼鄉","烏坵鄉"];

        let html = `<div class="main-section">
            <div class="menu-section-title">請選擇鄉鎮</div>
            <div class="main-menu-grid township-submenu">`;

        towns.forEach(t => {
            html += `<div class="menu-button" role="button" tabindex="0" data-town="${t}" onclick="renderElectionListByTown('${type}', '${t}', true)">
                <span class="menu-icon" aria-hidden="true">${administrativeMenuIcon(t)}</span>
                <span class="menu-text">${t}</span>
                <span class="menu-chevron" aria-hidden="true">›</span>
            </div>`;
        });

        html += `</div></div>`;
        dom.content.innerHTML = html;
    };

    
    // ================= 村里長：兩層子分類（鄉鎮 → 村里）（新增） =================
    window.renderVillageChiefTownSubMenu = function(pushState = true) {
        const type = '村里長';
        const url = `?view=villageChiefTownMenu&type=${encodeURIComponent(type)}`;
        const state = { view: 'villageChiefTownMenu', type: type };
        updateUrl(state, `金門政治山 - ${type}（依鄉鎮 / 村里）`, url, pushState);
        updatePageMeta('村里長選舉', '金門縣村里長歷屆選舉結果，請選擇鄉鎮與村里查看得票數據。');

        appState.currentLevel = 'villageChiefTownMenu';
        appState.currentVillageChiefTown = null;
        appState.currentVillageChiefName = null;

        if (pushState) {
            scrollPageTo(0);
        } else {
            const savedY = (history.state && history.state.scrollY) ? history.state.scrollY : 0;
            setTimeout(() => scrollPageTo(savedY), 0);
        }

        updateBreadcrumb();

        appState.chartInstances.forEach(chart => chart.destroy());
        appState.chartInstances = [];

        const towns = ["金城鎮","金寧鄉","金湖鎮","金沙鎮","烈嶼鄉","烏坵鄉"];

        let html = `<div class="main-section">
            <div class="menu-section-title">請選擇鄉鎮</div>
            <div class="main-menu-grid township-submenu">`;

        towns.forEach(t => {
            html += `<div class="menu-button" role="button" tabindex="0" data-town="${t}" onclick="renderVillageChiefVillageSubMenu('${t}', true)">
                <span class="menu-icon" aria-hidden="true">${administrativeMenuIcon(t)}</span>
                <span class="menu-text">${t}</span>
                <span class="menu-chevron" aria-hidden="true">›</span>
            </div>`;
        });

        html += `</div></div>`;
        dom.content.innerHTML = html;
    };

    // 第二層：列出指定鄉鎮底下的村里（由 uiName 判斷）
    window.renderVillageChiefVillageSubMenu = function(townName, pushState = true) {
        const type = '村里長';
        const url = `?view=villageChiefVillageMenu&type=${encodeURIComponent(type)}&town=${encodeURIComponent(townName)}`;
        const state = { view: 'villageChiefVillageMenu', type: type, town: townName };
        updateUrl(state, `金門政治山 - ${type}（${townName}）`, url, pushState);
        updatePageMeta(`村里長（${townName}）`, `金門縣${townName}村里長歷屆選舉結果，請選擇村里查看詳細得票數據。`);

        appState.currentLevel = 'villageChiefVillageMenu';
        appState.currentVillageChiefTown = townName;
        appState.currentVillageChiefName = null;

        if (pushState) {
            scrollPageTo(0);
        } else {
            const savedY = (history.state && history.state.scrollY) ? history.state.scrollY : 0;
            setTimeout(() => scrollPageTo(savedY), 0);
        }

        updateBreadcrumb();

        appState.chartInstances.forEach(chart => chart.destroy());
        appState.chartInstances = [];

        // 解析 uiName：例「2022年 金城鎮東門里長選舉」「2022年 金寧鄉古寧村長選舉」
        // 也要支援補選：例「2024年 金沙鎮大洋里長補選」「2023年 烏坵鄉大坵村長補選」
        const villageSet = new Set();
        availableElections
            .filter(e => e.type === type && (e.uiName || '').includes(townName))
            .forEach(e => {
                const ui = displayElectionName(e.uiName || '').replace(/^\s*\d{4}\s*年\s*/,'').trim();
                const afterTown = ui.includes(townName) ? ui.split(townName).slice(1).join(townName) : ui;
                const afterTownClean = (afterTown || '').replace(/\s+/g,'').trim();

                let v = '';
                const m = afterTownClean.match(/^(.+?)(里|村)長(?:選舉|補選)$/);
                if (m) {
                    v = `${m[1]}${m[2]}`; // ✅ 保留「里/村」字尾：例如「東門里」「古寧村」
                } else {
                    v = afterTownClean.replace(/(里長|村長)\s*(?:選舉|補選)\s*$/,'').trim();
                    // 保底：若解析後沒有「里/村」字尾，依原字串補回
                    if (v && !/[村里]$/.test(v)) {
                        if (afterTownClean.includes('村長')) v += '村';
                        else if (afterTownClean.includes('里長')) v += '里';
                    }
                }
                if (v) villageSet.add(v);
            });

        const villages = Array.from(villageSet).sort((a,b)=>a.localeCompare(b,'zh-TW'));

        let html = `<div class="main-section">
            <div class="menu-section-title">請選擇村里</div>
            <div class="main-menu-grid">`;

        if (villages.length > 0) {
            villages.forEach(v => {
                html += `<div class="menu-button" role="button" tabindex="0"
                            onclick="renderElectionListByVillage('${type}', '${townName}', '${v}', true)">
                            <span class="menu-icon" aria-hidden="true">${administrativeMenuIcon(townName, v)}</span>
                            <span class="menu-text">${v}</span>
                            <span class="menu-chevron" aria-hidden="true">›</span>
                         </div>`;
            });
        } else {
            html += `<div class="loading-state" style="padding:40px;">該鄉鎮目前無村里長選舉資料。</div>`;
        }

        html += `</div></div>`;
        dom.content.innerHTML = html;
    };

    // 村里長：依「鄉鎮＋村里」列出選舉列表（通常會是不同年份）
    window.renderElectionListByVillage = function(type, townName, villageName, pushState = true) {
        const url = `?view=villageChiefList&type=${encodeURIComponent(type)}&town=${encodeURIComponent(townName)}&village=${encodeURIComponent(villageName)}`;
        const state = { view: 'villageChiefList', type: type, town: townName, village: villageName };
        updateUrl(state, `金門政治山 - ${type}（${townName}${villageName}）`, url, pushState);
        updatePageMeta(`村里長（${townName}${villageName}）`, `金門縣${townName}${villageName}村里長歷屆選舉結果與得票數據。`);

        appState.currentLevel = 'villageChiefList';
        appState.currentVillageChiefTown = townName;
        appState.currentVillageChiefName = villageName;

        if (pushState) {
            scrollPageTo(0);
        } else {
            const savedY = (history.state && history.state.scrollY) ? history.state.scrollY : 0;
            setTimeout(() => scrollPageTo(savedY), 0);
        }

        updateBreadcrumb();

        appState.chartInstances.forEach(chart => chart.destroy());
        appState.chartInstances = [];

        const matchingElections = availableElections
            .filter(e => e.type === type && (e.uiName || '').includes(townName) && (e.uiName || '').includes(villageName))
            .sort((a, b) => {
                const yearA = parseInt(a.year);
                const yearB = parseInt(b.year);
                if (yearA !== yearB) return yearB - yearA;
                return (a.uiName || '').localeCompare((b.uiName || ''), 'zh-TW');
            });

        let html = `<div class="main-section election-list-heading">
            <div class="menu-section-title">${type}（${townName}${villageName}）選舉列表</div>
        </div>`;

        if (matchingElections.length > 0) {
            html += `<div class="election-list-grid">`;
            matchingElections.forEach(e => { html += generateSummaryCardHTML(e); });
            html += `</div>`;
        } else {
            html += `<div class="loading-state" style="padding:40px;">該村里目前無資料可供查詢。</div>`;
        }

        dom.content.innerHTML = html;
    };

// ================= 鄉鎮長 / 鄉鎮民代表：依鄉鎮列出選舉（新增） =================
    window.renderElectionListByTown = function(type, townName, pushState = true) {

        const url = `?view=townshipList&type=${encodeURIComponent(type)}&town=${encodeURIComponent(townName)}`;
        const state = { view: 'townshipList', type: type, town: townName };
        updateUrl(state, `金門政治山 - ${type}（${townName}）`, url, pushState);
        updatePageMeta(`${type}（${townName}）`, `金門縣${townName}${type}歷屆選舉結果，各年度完整得票數據。`);

        appState.currentLevel = 'townshipList';
        appState.currentTownshipType = type;
        appState.currentTownshipName = townName;

        if (pushState) {
            scrollPageTo(0);
        } else {
            const savedY = (history.state && history.state.scrollY) ? history.state.scrollY : 0;
            setTimeout(() => scrollPageTo(savedY), 0);
        }

        updateBreadcrumb();

        appState.chartInstances.forEach(chart => chart.destroy());
        appState.chartInstances = [];

        const matchingElections = availableElections
            .filter(e => e.type === type && (e.uiName || '').includes(townName))
            .sort((a, b) => {
                const yearA = parseInt(a.year);
                const yearB = parseInt(b.year);
                if (yearA !== yearB) return yearB - yearA;
                return a.uiName.localeCompare(b.uiName, 'zh-TW');
            });

        let html = `<div class="main-section election-list-heading">
            <div class="menu-section-title">${type}（${townName}）選舉列表</div>
        </div>`;

        if (matchingElections.length > 0) {
            html += `<div class="election-list-grid">`;
            matchingElections.forEach(e => {
                html += generateSummaryCardHTML(e);
            });
            html += `</div>`;
        } else {
            html += `<div class="loading-state" style="padding:40px;">此鄉鎮目前無資料可供查詢。</div>`;
        }

        dom.content.innerHTML = html;
    };

window.renderElectionList = function(type, pushState = true) { 
        
        const url = `?view=list&type=${encodeURIComponent(type)}`;
        const state = { view: 'list', type: type };
        updateUrl(state, `金門政治山 - ${type} 列表`, url, pushState);
        updatePageMeta(`${type}選舉`, `金門縣${type}歷屆選舉結果列表，包含各年度完整得票數據。`);

        appState.currentLevel = 'electionList';
        appState.currentTown = type; 

        if (pushState) {
            scrollPageTo(0);
        } else {
            const savedY = (history.state && history.state.scrollY) ? history.state.scrollY : 0;
            setTimeout(() => scrollPageTo(savedY), 0);
        }

        updateBreadcrumb(); 
        
        appState.chartInstances.forEach(chart => chart.destroy()); 
        appState.chartInstances = [];

        const matchingElections = availableElections.filter(e => e.type === type);
        matchingElections.sort((a, b) => {
             const yearA = parseInt(a.year);
             const yearB = parseInt(b.year);
             if (yearA !== yearB) {
                 return yearB - yearA; }
             return a.uiName.localeCompare(b.uiName, 'zh-TW'); 
        });

        let html = `<div class="main-section election-list-heading">
            <div class="menu-section-title">${type} 選舉列表</div>
        </div>`;
        
        if (matchingElections.length > 0) {
            html += `<div class="election-list-grid">`;
            matchingElections.forEach(e => {
                html += generateSummaryCardHTML(e);});
            html += `</div>`;
        } else {
             html += `<div class="loading-state" style="padding:40px;">該類別目前無資料可供查詢。</div>`;
        }

        dom.content.innerHTML = html;
    };

    
window.renderCounty = function(shouldScroll = true, pushState = true) {
        const candidates = getSortedCandidates(appState.data.county); 
        const metadata = appState.countyMetadata;
        const currentElectionObj = availableElections.find(e => e.uiName === appState.electionName);
        const currentYear = currentElectionObj ? currentElectionObj.year : "";
        const electionType = currentElectionObj ? currentElectionObj.type : '';
        const displayLevels = getDisplayLevels(electionType, appState.data);

        const shouldRenderTowns = displayLevels.includes(ADMIN_LEVEL.TOWN);
        const shouldRenderVillages = displayLevels.includes(ADMIN_LEVEL.VILLAGE);
        const shouldRenderCounty = displayLevels.includes(ADMIN_LEVEL.COUNTY);

        const isPartyList = isPartyListElection(appState.electionName);

        // 鄉鎮長：特殊顯示（全鄉鎮總表 + 村里列表），但只有資料真的有村里時才顯示村里
        const isTownshipMayor = (currentElectionObj && currentElectionObj.type === "鄉鎮長");

        if (!shouldScroll) {
            // 更新排序內容 (不捲動)
            
            // 更新下方列表
            if (isTownshipMayor) {
                // 鄉鎮長：更新村里列表
                const townName = appState.data.townOrder[0];
                if (townName && appState.data.towns[townName]) {
                    const townData = appState.data.towns[townName];
                    if (shouldRenderVillages) {
                    Object.keys(townData.villages || {}).forEach(village => {
                         const vData = townData.villages[village];
                         const vCands = getSortedCandidates(vData.candidates);
                         updateTableContent(`village-${village}`, vCands, vData.validVotes, true, currentYear, isPartyList);
                    });
                }
                }
            } else if (shouldRenderTowns) {
                // 一般選舉：更新鄉鎮列表
                appState.data.townOrder.forEach(town => {
                    const townData = appState.data.towns[town];
                    const townCands = getSortedCandidates(townData.candidates);
                    updateTableContent(`town-${town}`, townCands, townData.validVotes, true, currentYear, isPartyList);
                });
            }
            updateSortIcons();
            return; 
        }

        if (pushState) {
            const url = `?view=county&election=${encodeURIComponent(displayElectionName(appState.electionName))}`;
            const state = { view: 'county', election: appState.electionName };
            updateUrl(state, `金門政治山 - ${displayElectionName(appState.electionName)}`, url, pushState);
            updatePageMeta(displayElectionName(appState.electionName), `${displayElectionName(appState.electionName)}金門縣完整得票數據，包含各鄉鎮開票結果。`);
        }
        
        appState.currentLevel = 'county';
        appState.currentTown = null;
        
        if (pushState) {
            scrollPageTo(0);
        } else {
            const savedY = (history.state && history.state.scrollY) ? history.state.scrollY : 0;
            setTimeout(() => scrollPageTo(savedY), 0);
        }

        updateBreadcrumb();

        let html = `<div class="main-section">
            <div class="section-header"><span class="section-title">${displayElectionName(appState.electionName)}</span></div>
        `;
        
        // 顯示此層投票概況，票數卡由下方的下一層級列表提供。
        
        if (isTownshipMayor) {
            html += `<div class="top-summary-grid">
                ${generateSummaryPanelHTML(candidates, metadata, "全鄉鎮")}
            </div>`;
        } else if (shouldRenderCounty) {
            html += `<div class="top-summary-grid">
                ${generateSummaryPanelHTML(candidates, metadata, electionType === '縣議員' ? '全選區' : '全縣')}
            </div>`;
        }

        html += `</div>`; // Close first main-section

        // 下方列表區塊邏輯：
        // 1. 如果是鄉鎮長選舉 -> 顯示該鄉鎮的「村里列表」
        // 2. 如果是其他選舉 -> 顯示「鄉鎮列表」
        
        if (isTownshipMayor) {
            // 取得第一個鄉鎮的名稱 (因為鄉鎮長選舉檔案通常是單一鄉鎮)
            const townName = appState.data.townOrder[0];
            if (townName) {
                html += `<div class="main-section">
                    <div class="section-header"><span class="section-title">各村里開票結果</span></div>
                    <div class="sub-area-grid">`;
                
                const townData = appState.data.towns[townName];
                const villageList = Object.keys(townData.villages || {});
                
                villageList.forEach(village => {
                    const vData = townData.villages[village];
                    const vCands = getSortedCandidates(vData.candidates);
                    const villageMetadata = {
                        validVotes: vData.validVotes,
                        invalidVotes: vData.invalidVotes,
                        eligibleVoters: vData.eligibleVoters
                    };
                    html += generateCardHTML(`village-${village}`, village, vCands, villageMetadata, true, `renderVillage('${townName}', '${village}', true, true)`, true, false, null, true, currentYear);
                });
                html += `</div></div>`;
            }
        } else if (shouldRenderTowns) {
            html += `<div class="main-section">
                <div class="section-header"><span class="section-title">各鄉鎮開票結果</span></div>
                <div class="sub-area-grid">`;
           appState.data.townOrder.forEach(town => {
                const townData = appState.data.towns[town];
                const townCands = getSortedCandidates(townData.candidates);
                   const townMetadata = {
                    validVotes: townData.validVotes,
                    invalidVotes: townData.invalidVotes,
                    eligibleVoters: townData.eligibleVoters
                };

                html += generateCardHTML(`town-${town}`, town, townCands, townMetadata, true, `renderTown('${town}', true, true)`, true, false, null, true, currentYear);
            });
            html += `</div></div>`;
        }

        dom.content.innerHTML = html;
        updateSortIcons();
    };

    window.renderTown = function(townName, shouldScroll = true, pushState = true) {
        const townData = appState.data.towns[townName];
        const candidates = getSortedCandidates(townData.candidates);
        const townMetadata = {
            validVotes: townData.validVotes,
            invalidVotes: townData.invalidVotes,
            eligibleVoters: townData.eligibleVoters,
            electionNameFromCSV: appState.countyMetadata.electionNameFromCSV,
            electionDateFromCSV: appState.countyMetadata.electionDateFromCSV
        };
        const currentElectionObj = availableElections.find(e => e.uiName === appState.electionName);
        const currentYear = currentElectionObj ? currentElectionObj.year : "";
        const electionType = currentElectionObj ? currentElectionObj.type : '';
        const displayLevels = getDisplayLevels(electionType, appState.data);

        const isPartyList = isPartyListElection(appState.electionName);
        
        if (!shouldScroll) {
            const shouldRenderVillages =
                displayLevels.includes(ADMIN_LEVEL.VILLAGE) &&
                Object.keys(townData.villages || {}).length > 0;

            if (shouldRenderVillages) {
                const villageList = Object.keys(townData.villages || {});
                villageList.forEach(village => {
                    const vData = townData.villages[village];
                    const vCands = getSortedCandidates(vData.candidates);
                    updateTableContent(`village-${village}`, vCands, vData.validVotes, true, currentYear, isPartyList);
                });
            }

            updateSortIcons();
            return;
        }

        if (pushState) {
            const url = `?view=town&election=${encodeURIComponent(displayElectionName(appState.electionName))}&town=${encodeURIComponent(townName)}`;
            const state = { view: 'town', election: appState.electionName, town: townName };
            updateUrl(state, `金門政治山 - ${displayElectionName(appState.electionName)} (${townName})`, url, pushState);
            updatePageMeta(`${displayElectionName(appState.electionName)}・${townName}`, `${displayElectionName(appState.electionName)}${townName}開票結果與各村里得票數據。`);
        }
        
        appState.currentLevel = 'town';
        appState.currentTown = townName;
        
        if (pushState) {
            scrollPageTo(0);
        } else {
            const savedY = (history.state && history.state.scrollY) ? history.state.scrollY : 0;
            setTimeout(() => scrollPageTo(savedY), 0);
        }
        
        updateBreadcrumb();
        
        appState.chartInstances.forEach(chart => chart.destroy()); 
        appState.chartInstances = [];
        
        const villageList = Object.keys(townData.villages || {});

        let html = `<div class="main-section">
            <div class="section-header"><span class="section-title">${displayElectionName(appState.electionName)}</span></div>
            <div class="top-summary-grid">
                ${generateSummaryPanelHTML(candidates, townMetadata, townName)}
            </div>
        </div>`;
        
        const shouldRenderVillages = displayLevels.includes(ADMIN_LEVEL.VILLAGE) && Object.keys(townData.villages || {}).length > 0; 

        if (shouldRenderVillages) {
            html += `<div class="main-section">
                <div class="section-header"><span class="section-title">各村里開票結果</span></div>
                <div class="sub-area-grid">`;
           villageList.forEach(village => {
                const vData = townData.villages[village];
                const vCands = getSortedCandidates(vData.candidates);
                   const villageMetadata = {
                    validVotes: vData.validVotes,
                    invalidVotes: vData.invalidVotes,
                    eligibleVoters: vData.eligibleVoters
                };

                html += generateCardHTML(`village-${village}`, village, vCands, villageMetadata, true, `renderVillage('${townName}', '${village}', true, true)`, true, false, null, true, currentYear);
            });
            html += `</div></div>`; 
        }

        dom.content.innerHTML = html;
        updateSortIcons();
    };

    // ================= 村里層級渲染（新增） =================
    window.renderVillage = function(townName, villageName, shouldScroll = true, pushState = true) {
        const townData = appState.data.towns[townName];
        const vData = townData && townData.villages ? townData.villages[villageName] : null;
        if (!vData) {
            dom.content.innerHTML = `<div class="loading-state" style="color:red">找不到村里資料：${villageName}</div>`;
            return;
        }

        const candidates = getSortedCandidates(vData.candidates);
        const villageMetadata = {
            validVotes: vData.validVotes,
            invalidVotes: vData.invalidVotes,
            eligibleVoters: vData.eligibleVoters,
            electionNameFromCSV: appState.countyMetadata.electionNameFromCSV,
            electionDateFromCSV: appState.countyMetadata.electionDateFromCSV
        };

        const currentElectionObj = availableElections.find(e => e.uiName === appState.electionName);
        const currentYear = currentElectionObj ? currentElectionObj.year : "";
        const isPartyList = isPartyListElection(appState.electionName);

        if (!shouldScroll) {
            let index = 0;
            for (const station of vData.stations?.values() || []) {
                updateTableContent(`station-${index++}`, getSortedCandidates(station.candidates), station.validVotes, true, currentYear, isPartyList);
            }
            updateSortIcons();
            return;
        }

        if (pushState) {
            const url = `?view=village&election=${encodeURIComponent(displayElectionName(appState.electionName))}&town=${encodeURIComponent(townName)}&village=${encodeURIComponent(villageName)}`;
            const state = { view: 'village', election: appState.electionName, town: townName, village: villageName };
            updateUrl(state, `金門政治山 - ${displayElectionName(appState.electionName)} (${townName} / ${villageName})`, url, pushState);
            updatePageMeta(`${displayElectionName(appState.electionName)}・${townName}${villageName}`, `${displayElectionName(appState.electionName)}${townName}${villageName}開票結果與得票數據。`);
        }

        appState.currentLevel = 'village';
        appState.currentTown = townName;
        appState.currentVillage = villageName;

        if (pushState) {
            scrollPageTo(0);
        } else {
            const savedY = (history.state && history.state.scrollY) ? history.state.scrollY : 0;
            setTimeout(() => scrollPageTo(savedY), 0);
        }

        updateBreadcrumb();

        appState.chartInstances.forEach(chart => chart.destroy());
        appState.chartInstances = [];

        let html = `<div class="main-section">
            <div class="section-header"><span class="section-title">${displayElectionName(appState.electionName)}</span></div>
            <div class="top-summary-grid">
                ${generateSummaryPanelHTML(candidates, villageMetadata, villageName)}
            </div>
        </div>`;

        if (vData.stations?.size) {
            html += '<div class="sub-area-grid">';
            let index = 0;
            for (const [id, station] of vData.stations) {
                const safeId = id.replace(/[&<>]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[char]);
                const location = station.location.replace(/[&<>]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[char]);
                const subtitle = location ? `<span style="display:block;margin-top:4px;font-size:0.75em;font-weight:500;color:var(--text-sub);overflow-wrap:anywhere">${location}</span>` : '';
                html += generateCardHTML('station-' + index++, `第 ${safeId} 投開票所${subtitle}`,
                    getSortedCandidates(station.candidates), station, false, null, true,
                    false, null, true, currentYear);
            }
            html += '</div>';
        }

        dom.content.innerHTML = html;
        updateSortIcons();
    };


    function updateBreadcrumb() {
        const level = appState.currentLevel;
        let html = '';

        if (level === 'mainMenu') {
            dom.breadcrumb.style.display = 'none';
            dom.breadcrumbBottom.style.display = 'none';
            return;
        }

        html += `<span onclick="renderMainMenu(true)">首頁</span> / `;

        
        if (level === 'villageChiefTownMenu') {
            html += `<span class="active">村里長</span>`;
            dom.breadcrumb.innerHTML = html;
            dom.breadcrumbBottom.innerHTML = html;
            dom.breadcrumb.style.display = 'block';
            dom.breadcrumbBottom.style.display = 'block';
            return;
        }
        if (level === 'villageChiefVillageMenu') {
            const town = appState.currentVillageChiefTown || '';
            html += `<span onclick="renderVillageChiefTownSubMenu(true)">村里長</span> / `;
            html += `<span class="active">${town}</span>`;
            dom.breadcrumb.innerHTML = html;
            dom.breadcrumbBottom.innerHTML = html;
            dom.breadcrumb.style.display = 'block';
            dom.breadcrumbBottom.style.display = 'block';
            return;
        }
        if (level === 'villageChiefList') {
            const town = appState.currentVillageChiefTown || '';
            const village = appState.currentVillageChiefName || '';
            html += `<span onclick="renderVillageChiefTownSubMenu(true)">村里長</span> / `;
            if (town) html += `<span onclick="renderVillageChiefVillageSubMenu('${town}', true)">${town}</span> / `;
            html += `<span class="active">${village || '村里'}</span>`;
            dom.breadcrumb.innerHTML = html;
            dom.breadcrumbBottom.innerHTML = html;
            dom.breadcrumb.style.display = 'block';
            dom.breadcrumbBottom.style.display = 'block';
            return;
        }

if (level === 'referendumMenu') {
             html += `<span class="active">公民投票</span>`;
        } 
        else if (level === 'legislatorMenu') {
             html += `<span class="active">立法委員</span>`;
        }
        else if (level === 'townshipMenu') {
             // 鄉鎮長 / 鄉鎮民代表：此層就是分類入口，不顯示「依鄉鎮」
             html += `<span class="active">${appState.currentTownshipType}</span>`;
        }
        else if (level === 'townshipList') {
             html += `<span onclick="renderTownshipSubMenu('${appState.currentTownshipType}', true)">${appState.currentTownshipType}</span> / `;
             html += `<span class="active">${appState.currentTownshipName}</span>`;
        }
        else if (level === 'electionList') {
            if (['全國性公投', '地方性公投'].includes(appState.currentTown)) {
                html += `<span onclick="renderReferendumSubMenu(true)">公民投票</span> / `;
                html += `<span class="active">${appState.currentTown}</span>`;
            } else if (['區域立委', '不分區立委'].includes(appState.currentTown)) {
                html += `<span onclick="renderLegislatorSubMenu(true)">立法委員</span> / `;
                html += `<span class="active">${appState.currentTown}</span>`;
            } else {
                html += `<span class="active">${appState.currentTown}</span>`;
            }
        } 
        else if (level === 'county') {
    const currentEle = availableElections.find(e => e.uiName === appState.electionName);
    const electionType = currentEle ? currentEle.type : '';

    // ✅ 鄉鎮長 / 鄉鎮民代表：此層會顯示「選舉名稱」即可（不走全縣層）
    if (electionType === '鄉鎮長' || electionType === '鄉鎮民代表') {
        const type = appState.currentTownshipType || electionType;
        const township = appState.currentTownshipName || appState.currentTown;

        html += `<span onclick="renderTownshipSubMenu('${type}', true)">${type}</span> / `;
        if (township) {
            html += `<span onclick="renderElectionListByTown('${type}', '${township}', true)">${township}</span> / `;
        }
        html += `<span class="active">${displayElectionName(appState.electionName)}</span>`;
    } else if (electionType === '村里長') {
        const type = '村里長';
        const town = appState.currentVillageChiefTown;
        const village = appState.currentVillageChiefName;

        html += `<span onclick="renderVillageChiefTownSubMenu(true)">${type}</span> / `;
        if (town) html += `<span onclick="renderVillageChiefVillageSubMenu('${town}', true)">${town}</span> / `;
        if (town && village) html += `<span onclick="renderElectionListByVillage('${type}', '${town}', '${village}', true)">${village}</span> / `;
        html += `<span class="active">${displayElectionName(appState.electionName)}</span>`;
    } else {
        if (['全國性公投', '地方性公投'].includes(electionType)) {
             html += `<span onclick="renderReferendumSubMenu(true)">公民投票</span> / `;
             html += `<span onclick="renderElectionList('${electionType}', true)">${electionType}</span> / `;
        } else if (['區域立委', '不分區立委'].includes(electionType)) {
             html += `<span onclick="renderLegislatorSubMenu(true)">立法委員</span> / `;
             html += `<span onclick="renderElectionList('${electionType}', true)">${electionType}</span> / `;
        } else {
             html += `<span onclick="renderElectionList('${electionType}', true)">${electionType}</span> / `;
        }
        html += `<span class="active">${displayElectionName(appState.electionName)}</span>`;
    }
} 
        else if (level === 'town') {
     const currentEle = availableElections.find(e => e.uiName === appState.electionName);
     const electionType = currentEle ? currentEle.type : '';

     // ✅ 鄉鎮長 / 鄉鎮民代表：路徑固定為「首頁 / 類型 / 鄉鎮 / 選舉名稱」
     // 這一層（town）就是該鄉鎮的總表，不再額外顯示一次鄉鎮名稱
     if (electionType === '鄉鎮長' || electionType === '鄉鎮民代表') {
         const type = appState.currentTownshipType || electionType;
         const township = appState.currentTownshipName || appState.currentTown;

         html += `<span onclick="renderTownshipSubMenu('${type}', true)">${type}</span> / `;
         if (township) {
             html += `<span onclick="renderElectionListByTown('${type}', '${township}', true)">${township}</span> / `;
         }
         html += `<span class="active">${displayElectionName(appState.electionName)}</span>`;
     } else {
         // 其他類型：維持既有路徑（公投 / 立委有上層分類）
         if (['全國性公投', '地方性公投'].includes(electionType)) {
             html += `<span onclick="renderReferendumSubMenu(true)">公民投票</span> / `;
             html += `<span onclick="renderElectionList('${electionType}', true)">${electionType}</span> / `;
         } else if (['區域立委', '不分區立委'].includes(electionType)) {
             html += `<span onclick="renderLegislatorSubMenu(true)">立法委員</span> / `;
             html += `<span onclick="renderElectionList('${electionType}', true)">${electionType}</span> / `;
         } else {
             html += `<span onclick="renderElectionList('${electionType}', true)">${electionType}</span> / `;
         }
         html += `<span onclick="renderCounty(true, true)">${displayElectionName(appState.electionName)}</span> / `;
         html += `<span class="active">${appState.currentTown}</span>`;
     }
}

        
        
else if (level === 'village') {
    const currentEle = availableElections.find(e => e.uiName === appState.electionName);
    const electionType = currentEle ? currentEle.type : '';

    // ✅ 村里長：從「村里長 / 鄉鎮 / 村里」進來時，選舉名稱要放在最後
    if (electionType === '村里長') {
        const town = appState.currentVillageChiefTown || appState.currentTown || '';
        const village = appState.currentVillageChiefName || appState.currentVillage || '';

        html += `<span onclick="renderVillageChiefTownSubMenu(true)">村里長</span> / `;
        if (town) html += `<span onclick="renderVillageChiefVillageSubMenu('${town}', true)">${town}</span> / `;
        if (town && village) html += `<span onclick="renderElectionListByVillage('村里長', '${town}', '${village}', true)">${village}</span> / `;
        html += `<span class="active">${displayElectionName(appState.electionName)}</span>`;
    }

    // ✅ 鄉鎮長 / 鄉鎮民代表：麵包屑以「依鄉鎮」的導覽路徑為主
    else if (electionType === '鄉鎮長' || electionType === '鄉鎮民代表') {
        // 期望：首頁 / 鄉鎮長 / 金城鎮 / 2022年金城鎮長選舉 / 東門里
        const town = appState.currentTown || appState.currentTownshipName;
        html += `<span onclick="renderTownshipSubMenu('${electionType}', true)">${electionType}</span> / `;

        if (town) {
            html += `<span onclick="renderElectionListByTown('${electionType}', '${town}', true)">${town}</span> / `;
        }

        html += `<span onclick="renderTown('${town}', true, true)">${displayElectionName(appState.electionName)}</span> / `;
        html += `<span class="active">${appState.currentVillage}</span>`;
    }
    else {
        // 其他類型：維持既有路徑（公投 / 立委有上層分類）
        if (['全國性公投', '地方性公投'].includes(electionType)) {
            html += `<span onclick="renderReferendumSubMenu(true)">公民投票</span> / `;
            html += `<span onclick="renderElectionList('${electionType}', true)">${electionType}</span> / `;
        } else if (['區域立委', '不分區立委'].includes(electionType)) {
            html += `<span onclick="renderLegislatorSubMenu(true)">立法委員</span> / `;
            html += `<span onclick="renderElectionList('${electionType}', true)">${electionType}</span> / `;
        } else {
            html += `<span onclick="renderElectionList('${electionType}', true)">${electionType}</span> / `;
        }

        html += `<span onclick="renderCounty(true, true)">${displayElectionName(appState.electionName)}</span> / `;
        html += `<span onclick="renderTown('${appState.currentTown}', true, true)">${appState.currentTown}</span> / `;
        html += `<span class="active">${appState.currentVillage}</span>`;
    }
}

dom.breadcrumb.innerHTML = html;
        dom.breadcrumb.style.display = 'block';
        dom.breadcrumbBottom.innerHTML = html;
        dom.breadcrumbBottom.style.display = 'block';
    }
    
    function formatElectionDate(date) {
        const match = String(date || '').trim().match(/^(\d{4})\s*(?:年|[\/.-])\s*(\d{1,2})\s*(?:月|[\/.-])\s*(\d{1,2})\s*日?$/);
        return match ? `${match[1]} 年 ${Number(match[2])} 月 ${Number(match[3])} 日` : date;
    }

    function generateSummaryPanelHTML(candidates, metadata, title) {
        const { validVotes, invalidVotes, eligibleVoters, electionNameFromCSV, electionDateFromCSV } = metadata;
        const totalBallots = validVotes + invalidVotes;
        const turnoutRate = eligibleVoters > 0 ? (totalBallots / eligibleVoters * 100).toFixed(2) : "0.00";
        
        let subtitleHtml = '';
        if (electionNameFromCSV) {
            subtitleHtml = `<div style="color: var(--primary); font-weight: 700; font-size: 16px; margin-bottom: 15px; text-align: left; line-height: 1.4;">${electionNameFromCSV}</div>`;
        }

        let extraRows = '';
        if (electionDateFromCSV) {
            extraRows += `<li><span>投票日期</span><span class="stat-value">${formatElectionDate(electionDateFromCSV)}</span></li>`;
        }
        
        let html = `
        <div class="summary-panel">
            <h3>${title === '全選區' ? '投票概況（全選區）' : `投票概況 (${title})`}</h3>
            ${subtitleHtml} <ul class="summary-list">
                ${extraRows}
                <li><span>投票率</span><span class="stat-value" style="color:var(--brand-red);">${turnoutRate}%</span></li>
                <li><span>有效票數</span><span class="stat-value">${validVotes.toLocaleString()} 票</span></li>
                <li><span>無效票數</span><span class="stat-value">${invalidVotes.toLocaleString()} 票</span></li>
                <li><span>選舉人數</span><span class="stat-value">${eligibleVoters.toLocaleString()} 人</span></li>
            </ul>
        </div>`; 

        return html;
    }

    /**
     * 生成卡片 HTML (通用模板)
     */
    function generateCardHTML(id, title, candidates, metadata, isClickable, onClickAction, isCompact = false, isSummary = false, localSortConfig = null, triggerAnimation = false, currentElectionYear) {
        
	const clickClass = isClickable ? 'clickable' : ''; // ✅ 保留 hover 升起＋藍框效果
	const clickAttr = ''; // ✅ 卡片本體不再可點
	const actionText = isClickable
	    ? `<span class="card-action"
  	          onclick="event.stopPropagation(); ${onClickAction}">
                  <span>詳細票數</span>
                  <svg class="card-action-chevron" viewBox="0 0 6 10" aria-hidden="true" focusable="false"><path d="M1 1 5 5 1 9" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
  	     </span>`
 	   : '';
        const summaryClass = isSummary ? 'is-summary' : '';
        const tableSizeClass = isCompact ? '' : ' large-table';
        const { validVotes, invalidVotes, eligibleVoters, seatsCount } = metadata;
        const totalBallots = validVotes + invalidVotes;
        const turnoutRate = eligibleVoters > 0 ? (totalBallots / eligibleVoters * 100).toFixed(2) : "0.00";

        let cardStatsHTML;
        if (isSummary || isCompact) {
             cardStatsHTML = `
                <div class="card-stats" style="margin-left: 0;">
                    <span style="white-space: nowrap;">
                        有效票: ${validVotes.toLocaleString()} 票<span style="color:var(--text-sub);">︱</span>投票率: <span class="rate">${turnoutRate}%</span>
                    </span>
                </div>
            `;
        } else {
             cardStatsHTML = `
                <div class="card-stats">
                    <span style="font-size:14px;">有效票: ${validVotes.toLocaleString()} 票</span>        | 無效票: ${invalidVotes.toLocaleString()} 票        <br>
                    <span style="white-space: nowrap;">
                        選舉人數: ${eligibleVoters.toLocaleString()} 人            | 投票率: <span class="rate">${turnoutRate}%</span>
                    </span>
                </div>
            `;
        }

        const currentConfig = isSummary ? localSortConfig : appState.sortConfig;
        const { key: currentSortKey, direction: currentSortDirection } = currentConfig;

        let isPartyList = isPartyListElection(title);
        if (!isPartyList && appState.currentLevel !== 'mainMenu' && appState.currentLevel !== 'electionList') {
             isPartyList = isPartyListElection(appState.electionName);
        }

        // 公投/複決：雖然沿用「不顯示政黨欄」的規則，但名稱欄應顯示「選項」而非「政黨」
        const isReferendum = isReferendumElection(title) || isReferendumElection(appState.electionName);

        // 總統選舉：點候選人姓名不開候選人資訊小卡
        const isPresidential = /總統/.test(title) || /總統/.test(appState.electionName || '');
        const enableCandidateModal = !isPresidential;

        function renderTableHeader(title, sortKey, style = '', className = '') {
           const isCurrentKey = currentSortKey === sortKey;
            const iconClass = isCurrentKey ? currentSortDirection : '';
            const iconHtml = `<span data-key="${sortKey}" class="sort-icon ${iconClass}"></span>`;
           let headerTextHtml = title;
            let finalClassName = className;

            if (sortKey === 'party') {
                headerTextHtml = `<span class="party-title-desktop">推薦政黨</span><span class="party-title-mobile">政黨</span>`;
                finalClassName = `${className} col-party`;
            } else if (sortKey === 'name' && isPartyList) {
                 headerTextHtml = isReferendum ? `選項` : `政黨`;
            }

            const headerClass = isPartyList && sortKey === 'party' ? 'col-party hidden-party' : finalClassName;

            const sortAction = isSummary    ? `sortTableInCard('${id}', '${sortKey}')`    : `sortTable('${sortKey}')`;
           const headerContent = sortKey === 'votes'
               ? `${iconHtml}${headerTextHtml}`
               : `${headerTextHtml} ${iconHtml}`;
           return `<th style="${style}" class="${headerClass}" onclick="event.stopPropagation(); ${sortAction}">${headerContent}</th>`;
        }
        
        const tableBodyHTML = generateTableBodyHTML(candidates, validVotes, triggerAnimation, currentElectionYear, isPartyList, enableCandidateModal);

        // ✅ 公投：在「投票數據表格下方」顯示 CSV A1（公投主文）
        // A1 已由 parseCSV / extractCountySummary 存到 metadata.electionNameFromCSV
        const escapeHtml = (s) => String(s ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');

        const isReferendumCard = /公投|公民投票|複決/.test(String(title || ''));
        const referendumTopic = (metadata && metadata.electionNameFromCSV) ? String(metadata.electionNameFromCSV).trim() : '';
        const referendumTopicHTML = (isReferendumCard && referendumTopic)
            ? `<div class="referendum-topic">${escapeHtml(referendumTopic)}</div>`
            : '';
        
        let footerHTML = '';
        if (seatsCount) {
             const displayStat = isNaN(Number(seatsCount)) ? seatsCount : `應選 ${seatsCount} 席`;
             footerHTML = `<div class="card-footer-info">${displayStat}</div>`;
        }
        
        return `
        <div class="card ${clickClass} ${summaryClass}" ${clickAttr} id="card-${id}">
            <div class="card-header">
                <div class="card-header-left">
                    <div class="card-title">${title}</div>
                    ${cardStatsHTML}
                </div>
                ${actionText}
            </div>
            <div class="table-area table-responsive">
                <table class="${tableSizeClass}">
                    <thead>
                        <tr>
                            ${renderTableHeader('#', 'number', 'width:40px; text-align:center;', 'col-number')}                ${renderTableHeader('候選人', 'name', '', '')}
                            ${renderTableHeader('推薦政黨', 'party', '', 'col-party')}
                            ${renderTableHeader('得票', 'votes', 'text-align:right', 'col-numeric')}
                            ${renderTableHeader('%', 'votes', 'text-align:right; width:50px', 'col-numeric')}
                        </tr>
                    </thead>
                    <tbody>
                        ${tableBodyHTML}
                    </tbody>
                </table>
            </div>
            ${referendumTopicHTML}
            ${footerHTML}
        </div>`;
    }

    // ================= 歷史記錄處理 =================
    
    function checkUrlAndRender(params, pushState = false) {

    // 優先使用 history.state（返回/前進時）
    const state = window.history.state;
    if (state && state.view) {
        params = state;
    }

    if (!params || !params.view) {
        renderMainMenu(pushState);
        return;
    }

    if (params.view === 'main') {
        renderMainMenu(pushState);
        return;
    }

    if (params.view === 'candidateAnalysis') {
        renderCandidateAnalysis(params, pushState);
        return;
    }

    if (params.view === 'candidateHistory') {
        renderCandidateHistory(params.candidateId || '', pushState);
        return;
    }

    if (params.view === 'local2026') {
        renderLocal2026(params.type, params.town || '', pushState);
        return;
    }

    if (params.view === 'referendumMenu') {
        renderReferendumSubMenu(pushState);
        return;
    }

    if (params.view === 'legislatorMenu') {
        renderLegislatorSubMenu(pushState);
        return;
    }

    if (params.view === 'townshipMenu' && params.type) {
        renderTownshipSubMenu(params.type, pushState);
        return;
    }


    if (params.view === 'villageChiefTownMenu') {
        renderVillageChiefTownSubMenu(pushState);
        return;
    }

    if (params.view === 'villageChiefVillageMenu' && params.town) {
        const town = decodeURIComponent((params.town || '').replace(/\+/g, ' '));
        renderVillageChiefVillageSubMenu(town, pushState);
        return;
    }

    if (params.view === 'villageChiefList' && params.type && params.town && params.village) {
        const type = decodeURIComponent((params.type || '').replace(/\+/g, ' '));
        const town = decodeURIComponent((params.town || '').replace(/\+/g, ' '));
        const village = decodeURIComponent((params.village || '').replace(/\+/g, ' '));
        renderElectionListByVillage(type, town, village, pushState);
        return;
    }

    if (params.view === 'townshipList' && params.type && params.town) {
        // 可能含編碼
        const type = decodeURIComponent((params.type || '').replace(/\+/g, ' '));
        const town = decodeURIComponent((params.town || '').replace(/\+/g, ' '));
        renderElectionListByTown(type, town, pushState);
        return;
    }

    if (params.view === 'list' && params.type) {
        const type = decodeURIComponent((params.type || '').replace(/\+/g, ' '));
        renderElectionList(type, pushState);
        return;
    }

    // ========== County ==========
    if (params.view === 'county' && params.election) {
        const electionName = decodeURIComponent((params.election || '').replace(/\+/g, ' '));
        const election =
            availableElections.find(e => e.uiName === electionName) ||
            availableElections.find(e => normalizeText(displayElectionName(e.uiName)) === normalizeText(displayElectionName(electionName)));

        if (election) {
            loadData(election.file, election.uiName, pushState);
        } else {
            renderMainMenu(pushState);
        }
        return;
    }

    // ========== Town ==========
    if (params.view === 'town' && params.election && params.town) {
        const electionName = decodeURIComponent((params.election || '').replace(/\+/g, ' '));
        const townName = decodeURIComponent((params.town || '').replace(/\+/g, ' '));

        const election =
            availableElections.find(e => e.uiName === electionName) ||
            availableElections.find(e => normalizeText(displayElectionName(e.uiName)) === normalizeText(displayElectionName(electionName)));

        if (!election) {
            renderMainMenu(pushState);
            return;
        }

        const file = election.file;
        const uiName = election.uiName;

        dom.content.innerHTML = `<div class="loading-state">正在載入 ${displayElectionName(uiName)} 完整數據 (回溯到 ${townName})...</div>`;
        appState.electionName = uiName;

        fetch(`${file}?v=${APP_VERSION}`)
            .then(r => { if (!r.ok) throw new Error("檔案讀取失敗，請檢查檔案名稱與路徑。"); return r.text(); })
            .then(csvText => {
                parseCSV(csvText);
                appState.sortConfig = { key: 'number', direction: 'asc' };
                appState.chartInstances.forEach(chart => chart.destroy());
                appState.chartInstances = [];
                renderTown(townName, true, false);
            })
            .catch(error => {
                console.error("載入錯誤:", error);
                dom.content.innerHTML = `<div class="loading-state" style="color:red">讀取 ${file} 失敗: ${error.message}<br>請檢查檔案是否上傳成功。</div>`;
            });

        return;
    }

    // ========== Village（關鍵：重整不回首頁） ==========
    if (params.view === 'village' && params.election && params.town && params.village) {
        const electionName = decodeURIComponent((params.election || '').replace(/\+/g, ' '));
        const townName = decodeURIComponent((params.town || '').replace(/\+/g, ' '));
        const villageName = decodeURIComponent((params.village || '').replace(/\+/g, ' '));

        const election =
            availableElections.find(e => e.uiName === electionName) ||
            availableElections.find(e => normalizeText(displayElectionName(e.uiName)) === normalizeText(displayElectionName(electionName)));

        if (!election) {
            renderMainMenu(pushState);
            return;
        }

        const file = election.file;
        const uiName = election.uiName;

        dom.content.innerHTML = `<div class="loading-state">正在載入 ${displayElectionName(uiName)} 完整數據 (回溯到 ${townName} / ${villageName})...</div>`;
        appState.electionName = uiName;

        fetch(`${file}?v=${APP_VERSION}`)
            .then(r => { if (!r.ok) throw new Error("檔案讀取失敗，請檢查檔案名稱與路徑。"); return r.text(); })
            .then(csvText => {
                parseCSV(csvText);
                appState.sortConfig = { key: 'number', direction: 'asc' };
                appState.chartInstances.forEach(chart => chart.destroy());
                appState.chartInstances = [];
                renderVillage(townName, villageName, true, false);
            })
            .catch(error => {
                console.error("載入錯誤:", error);
                dom.content.innerHTML = `<div class="loading-state" style="color:red">讀取 ${file} 失敗: ${error.message}<br>請檢查檔案是否上傳成功。</div>`;
            });

        return;
    }

    // fallback
    renderMainMenu(pushState);
}
    
    window.onpopstate = function(event) {
        document.getElementById('candidate-modal').classList.remove('active');
        document.body.style.overflow = '';

        if (event.state) {
             checkUrlAndRender(event.state, false); 
        } else {
             checkUrlAndRender(getCurrentUrlParams(), false);
        }
    };


    // ================= 初始化 =================

    (function init() {
        // 首次載入：票軌數據（所有選舉 CSV + candidates.csv）
        renderBootLoadingUI((availableElections?.length || 0) + 1);
        
        Promise.all([
            loadAllElectionSummaries(availableElections),
            loadCandidateData()
        ]).then(() => {
           const params = getCurrentUrlParams();
           if (params.view && params.view !== 'main') {
                 checkUrlAndRender(params, false);} else {
                 const state = { view: 'main' };
                 updateUrl(state, "金門政治山 - 首頁", "?view=main", false);     renderMainMenu(false);}
        });
    })();
