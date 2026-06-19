(function() {
    'use strict';

    const CONFIG = {
        siteUrl: 'https://cns-sportslottery.com',
        keyword: '体彩网',
        cardContainerId: 'site-helper-cards',
        badgeContainerId: 'keyword-badges',
        infoContainerId: 'access-info'
    };

    const cardsData = [
        { title: '官方入口', description: '通过安全链接访问' + CONFIG.siteUrl + ' 获取最新动态', type: 'info' },
        { title: '提示卡片', description: '浏览时请确认地址栏显示为 ' + CONFIG.keyword + ' 的域名', type: 'warning' },
        { title: '安全提醒', description: '仅使用官方渠道，避免伪造站点', type: 'danger' }
    ];

    const badgesData = [
        { text: CONFIG.keyword, style: 'primary' },
        { text: '体彩', style: 'secondary' },
        { text: '体育彩票', style: 'success' },
        { text: '官方', style: 'info' },
        { text: '安全', style: 'warning' },
        { text: '备用链接', style: 'danger' }
    ];

    const accessSteps = [
        '1. 确认当前页面来自 ' + CONFIG.siteUrl,
        '2. 核对页面标题或内容包含“' + CONFIG.keyword + '”字样',
        '3. 不要从第三方不明链接直接输入密码',
        '4. 如遇异常，请关闭页面并重新从官方入口进入'
    ];

    function createElement(tag, attrs, children) {
        const el = document.createElement(tag);
        if (attrs) {
            Object.keys(attrs).forEach(function(key) {
                if (key === 'className') {
                    el.className = attrs[key];
                } else if (key === 'innerHTML') {
                    el.innerHTML = attrs[key];
                } else {
                    el.setAttribute(key, attrs[key]);
                }
            });
        }
        if (children) {
            children.forEach(function(child) {
                if (typeof child === 'string') {
                    el.appendChild(document.createTextNode(child));
                } else {
                    el.appendChild(child);
                }
            });
        }
        return el;
    }

    function renderCards(containerId) {
        var container = document.getElementById(containerId);
        if (!container) return;
        container.innerHTML = '';
        cardsData.forEach(function(card) {
            var cardDiv = createElement('div', { className: 'helper-card helper-card-' + card.type });
            var titleEl = createElement('h4', { className: 'helper-card-title' }, [card.title]);
            var descEl = createElement('p', { className: 'helper-card-desc' }, [card.description]);
            cardDiv.appendChild(titleEl);
            cardDiv.appendChild(descEl);
            container.appendChild(cardDiv);
        });
    }

    function renderBadges(containerId) {
        var container = document.getElementById(containerId);
        if (!container) return;
        container.innerHTML = '';
        badgesData.forEach(function(badge) {
            var span = createElement('span', { className: 'helper-badge helper-badge-' + badge.style }, [badge.text]);
            container.appendChild(span);
        });
    }

    function renderAccessInfo(containerId) {
        var container = document.getElementById(containerId);
        if (!container) return;
        container.innerHTML = '';
        var list = createElement('ul', { className: 'helper-access-list' });
        accessSteps.forEach(function(step) {
            var li = createElement('li', {}, [step]);
            list.appendChild(li);
        });
        container.appendChild(list);
    }

    function injectStyles() {
        if (document.getElementById('site-helper-styles')) return;
        var style = document.createElement('style');
        style.id = 'site-helper-styles';
        style.textContent = [
            '.helper-card { border: 1px solid #ddd; border-radius: 6px; padding: 12px 16px; margin: 8px 0; background: #f9f9f9; }',
            '.helper-card-title { margin: 0 0 6px 0; font-size: 1.1em; }',
            '.helper-card-desc { margin: 0; font-size: 0.9em; color: #555; }',
            '.helper-card-info { border-left: 4px solid #3498db; }',
            '.helper-card-warning { border-left: 4px solid #f39c12; }',
            '.helper-card-danger { border-left: 4px solid #e74c3c; }',
            '.helper-badge { display: inline-block; padding: 4px 10px; margin: 4px; border-radius: 12px; font-size: 0.8em; color: #fff; }',
            '.helper-badge-primary { background: #2c3e50; }',
            '.helper-badge-secondary { background: #95a5a6; }',
            '.helper-badge-success { background: #27ae60; }',
            '.helper-badge-info { background: #2980b9; }',
            '.helper-badge-warning { background: #f39c12; }',
            '.helper-badge-danger { background: #e74c3c; }',
            '.helper-access-list { padding-left: 20px; }',
            '.helper-access-list li { margin: 4px 0; }'
        ].join('\n');
        document.head.appendChild(style);
    }

    function init() {
        injectStyles();
        renderCards(CONFIG.cardContainerId);
        renderBadges(CONFIG.badgeContainerId);
        renderAccessInfo(CONFIG.infoContainerId);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();