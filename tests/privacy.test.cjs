const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const source = fs.readFileSync('public/js/analytics.js', 'utf8');
function boot(saved = null, hostname = 'magicspingame.com') {
    const nodes = new Map(), scripts = [], cookies = [], storage = new Map();
    if (saved) storage.set('magicspin_stats_v1', JSON.stringify(saved));
    const node = key => {
        if (!nodes.has(key)) nodes.set(key, { checked: false, dataset: { choice: key }, addEventListener: (_,fn) => { node(key).click = fn; }, focus() {} });
        return nodes.get(key);
    };
    const panel = { hidden: false, setAttribute() {}, querySelector: node, querySelectorAll: () => [node('reject'),node('save')] };
    let reloads = 0;
    const document = { head: { append: s => scripts.push(s.src) }, body: { append() {} },
        createElement: tag => tag === 'section' ? panel : {}, querySelectorAll: () => [node('settings')],
        get cookie() { return '_ga=abc; _ga_KWHRW9CS9F=def; essential=1'; }, set cookie(v) { cookies.push(v); } };
    const context = { document, location: { hostname, reload() { reloads++; } }, localStorage: { getItem:k=>storage.get(k)||null, setItem:(k,v)=>storage.set(k,v) } };
    context.window = context; vm.runInNewContext(source,context);
    return { context, scripts, nodes, cookies, panel, reloads:()=>reloads };
}
test('first visit and rejection make no optional requests or gameplay events', () => {
    const b=boot(); assert.equal(b.panel.hidden,false); assert.deepEqual(b.scripts,[]);
    b.context.trackGameEvent('game_start'); assert.equal(b.context.dataLayer.length,1);
    b.nodes.get('reject').click(); assert.deepEqual(b.scripts,[]); assert.equal(b.panel.hidden,true);
});
test('statistics consent loads only GA and emits game events', () => {
    const b=boot(); b.panel.querySelector('#privacy-analytics').checked=true; b.nodes.get('save').click();
    assert.equal(b.scripts.length,1); assert.match(b.scripts[0],/googletagmanager/);
    b.context.trackGameEvent('game_start',{mode:'solo'});
    assert.equal(b.context.dataLayer.at(-1)[1],'game_start');
});

test('revocation disables measurement, removes GA cookies and reloads optional scripts away', () => {
    const b=boot({analytics:true,marketing:true}); b.nodes.get('reject').click();
    assert.equal(b.context['ga-disable-G-KWHRW9CS9F'],true); assert.equal(b.reloads(),1);
    assert.equal(b.cookies.length,6); assert.ok(b.cookies.every(c=>c.startsWith('_ga')));
});
test('localhost never sends measurement or loads marketing', () => {
    const b=boot({analytics:true,marketing:true},'localhost'); b.context.trackGameEvent('game_start');
    assert.deepEqual(b.scripts,[]); assert.equal(b.context.dataLayer.length,1);
});
