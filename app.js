let isDarkTheme = true;
let currentFontSize = 14;

const templates = [
    {
        name: "10-Question T/F Quiz",
        shorthand: "[panel] True or False Quiz\n+++ ![radio]\n- True\n- False\n1. Question One\n2. Question Two\n3. Question Three\n4. Question Four\n5. Question Five\n6. Question Six\n7. Question Seven\n8. Question Eight\n9. Question Nine\n10. Question Ten\n+++"
    },
    {
        name: "General Acknowledgement",
        shorthand: "[panel] General Acknowledgement\n[content] <p style=\"margin-bottom: 15px;\">By checking the box below and providing my signature, I formally acknowledge that I have received, read, and fully understand the contents of this document. I agree to abide by the guidelines, procedures, and expectations outlined herein, and I understand that it is my responsibility to seek clarification on any points I do not understand.</p>\n![checkbox] I have read and understand the contents of this document.\n![signature] Employee Signature\n![date] Date Signed"
    },
    {
        name: "Jobsite Hazard Assessment",
        shorthand: "[panel] Jobsite Hazard Assessment (JHA)\n[textfield] Project Name\n[textfield] Job Location\n![date] Date of Assessment\n![textfield] Supervisor / Competent Person\n\n[well] Required PPE\n[selectboxes] Personal Protective Equipment (PPE) Check\n- Hard Hat\n- Safety Glasses\n- Steel Toe Boots\n- High Visibility Vest\n- Gloves\n- Fall Protection\n- Hearing Protection\n\n[panel] Hazard Identification\n[content] <p>Please list the potential hazards identified for today's tasks and the control measures that will be implemented.</p>\n[repeat: 5] Hazard & Control Measure\n![textfield] Task / Activity\n![select] Hazard Type\n- Fall Hazard\n- Electrical\n- Struck-By\n- Caught-In/Between\n- Chemical / Hazardous Material\n- Ergonomic / Manual Lifting\n![textarea] Mitigation / Control Strategy\n\n\n[panel] Crew Sign-Off\n[content] <p>All crew members must sign below indicating they have been briefed on the hazards and controls.</p>\n[signature] Crew Member 1\n[signature] Crew Member 2\n[signature] Crew Member 3"
    },
    {
        name: "Time & Materials",
        shorthand: "[panel] Time & Materials\n[textfield] Job Description\n![date] Work Date\n[fieldset] Labor\n![number] Labor Hours\n![currency] Hourly Rate\n[currency: =Labor Hours * Hourly Rate] Labor Total\n\n[fieldset] Materials\n[currency] Materials Cost\n[number: 0-100] Markup Percent\n[currency: =Materials Cost + Materials Cost * Markup Percent / 100] Materials Total\n\n[fieldset] Totals\n[currency: =Labor Total + Materials Total] Subtotal\n[number: 0-20] Tax Rate Percent\n[currency: =Subtotal * Tax Rate Percent / 100] Tax\n[currency: =Subtotal + Tax] Grand Total\n\n[chart: Labor Total, Materials Total, Tax] Cost Breakdown"
    },
    {
        name: "Service Record (T&M)",
        shorthand: "[panel] Materials & Parts Used\n[editgrid: Qty#(s), !Part # / Description(xl), Unit(s), Unit Price$, Ext. Price$] Materials\n= Ext. Price: Qty * Unit Price\n\n\n[panel] Labor & Other Charges\n[editgrid: !Labor / Charge Description(l), Hours#(s), Rate$, Amount$, Notes(l)] Labor\n= Amount: Hours * Rate\n\n\n[panel] Summary / Billing\n[textarea] Technician Recommendations\n[currency: =SUM(Ext. Price)] Materials Subtotal\n[currency: =SUM(Amount)] Labor Subtotal\n[currency] Travel / Equipment\n[currency] Other Charges\n[currency] Sales Tax\n[currency: =Materials Subtotal + Labor Subtotal + \"Travel / Equipment\" + Other Charges + Sales Tax] Total"
    },
    {
        name: "How-To: Formulas & Charts",
        shorthand: [
            '[panel] How-To: Formulas & Charts',
            '~collapsible',
            '[content] <p><strong>How to use this example:</strong> type numbers into the fields and watch the totals and the chart update. The grey hint under each field explains what its shorthand line does. Delete the [content] lines once you have the hang of it.</p>',
            '[fieldset] 1. Formulas use labels',
            '[content] <p>Shorthand: <code>[currency: =Hours * Rate] Labor Total</code>. Write formulas with field labels; the compiler fills in the real keys every time it compiles.</p>',
            '[number] Hours',
            '~description: "Try 8"',
            '[currency] Rate',
            '~description: "Try 50"',
            '[currency: =Hours * Rate] Labor Total',
            '~description: "Calculated: Hours x Rate, rounded to cents, read-only"',
            '',
            '[fieldset] 2. Labels with symbols need quotes',
            '[content] <p>Shorthand: <code>[currency: =Labor Total + "Travel / Equipment"] Subtotal</code>. A label containing + - * / ( ) must be in quotes inside a formula.</p>',
            '[currency] Travel / Equipment',
            '~description: "Try 75"',
            '[currency: =Labor Total + "Travel / Equipment"] Subtotal',
            '~description: "Calculated: Labor Total + Travel / Equipment"',
            '',
            '[fieldset] 3. Grid columns and SUM()',
            '[content] <p>Shorthand: <code>[editgrid: !Item(xl), Qty#(s), Price$, Line Total$] Parts</code> then <code>= Line Total: Qty * Price</code> on the next line. <code>$</code> = currency, <code>#</code> = number, <code>!</code> = required, <code>(s)/(l)/(xl)</code> = width. <code>SUM(Line Total)</code> adds a column across every row.</p>',
            '[editgrid: !Item(xl), Qty#(s), Price$, Line Total$] Parts',
            '= Line Total: Qty * Price',
            '~description: "Click Add Another: Line Total fills in from Qty x Price"',
            '',
            '[currency: =SUM(Line Total)] Parts Total',
            '~description: "Calculated: SUM(Line Total) across every row of Parts"',
            '',
            '[fieldset] 4. Charts',
            '[content] <p>Shorthand: <code>[chart: Labor Total, "Travel / Equipment", Parts Total] Cost Breakdown</code>. List any number of number or currency fields by label (quotes and SUM() work here too). Each bar shows its amount and share of the total, and redraws as you type.</p>',
            '[chart: Labor Total, "Travel / Equipment", Parts Total] Cost Breakdown',
            '',
            '[fieldset] 5. ~ settings',
            '[content] <p>Every grey hint on this page is a <code>~description</code> line under its field. On a new line under any field, type <code>~</code> to browse all of its Form.io settings with explanations.</p>',
            '[textfield] Try It',
            '~placeholder: "Type here"',
            '~tooltip: "Added with ~tooltip"',
            '~description: "Added with ~description"'
        ].join('\n')
    },
    {
        name: "~ Settings Showcase",
        shorthand: "[panel] ~ Settings Showcase\n~collapsible\n[content] <p>Every field here is customized with <strong>~ lines</strong>. Hover the ⓘ in the margin next to any ~ line to see what it does, or type <strong>~</strong> on a new line under any field to browse all of its settings.</p>\n[textfield] Full Name\n~placeholder: \"First and last name\"\n~tooltip: \"As it appears on your ID\"\n~validate.maxLength: 60\n~showCharCount\n![email] Email\n~description: \"We'll only use this for receipts\"\n[textfield] Employee ID\n~labelPosition: left-left\n~labelWidth: 25\n~prefix: \"#\"\n[number] Hours Worked\n~suffix: \"hrs\"\n~validate.min: 0\n~validate.max: 24\n[select] Department\n~widget: html5\n~placeholder: \"Choose a department\"\n- Field Operations\n- Service\n- Office\n[radio] Shift\n~inline\n- Day\n- Night\n- Weekend\n[textarea] Work Summary\n~rows: 4\n~showWordCount\n~validate.maxWords: 200\n[signature] Technician Signature\n~footer: \"Sign above the line\""
    },
    {
        name: "Fillable PDF Showcase",
        shorthand: [
            '# Equipment Inspection',
            '#! pdf',
            '[panel] Inspection Details',
            '![textfield] Site',
            '![date] Inspection Date',
            '![textfield] Inspector',
            '![radio] Shift',
            '- Day',
            '- Night',
            '',
            '[panel] Checklist',
            '+++ ![radio] Guards and shields in place?',
            'Emergency stop works?',
            'Fluid levels correct?',
            '- Pass',
            '- Fail',
            '!+ Explain if Fail',
            '+++',
            '![radio] Overall Condition',
            '- Good',
            '- Needs Repair',
            '- Out of Service',
            '![textarea] Repair Needed',
            '~showWhen: Overall Condition = Needs Repair',
            '',
            '[panel] Parts & Labor',
            '[editgrid: Date, !Task(xl), Hours#(s), Done?(s), Cost$] Work Log',
            '~rows: 8',
            '',
            '',
            '[panel] Defects Found',
            '[repeat: 2] Defect',
            '[textfield] Defect',
            '[textarea] Action Taken',
            '',
            '',
            '[panel] Sign Off',
            '![signature] Inspector Signature',
            '![date] Date Signed'
        ].join('\n')
    },
    {
        name: "Mobile PDF (Phone)",
        shorthand: [
            '# Daily Field Report',
            '#! pdf phone',
            '[panel] Report',
            '![date] Report Date',
            '![textfield] Job Site',
            '![textfield] Foreman',
            '![radio] Weather',
            '- Clear',
            '- Rain',
            '- Snow',
            '- Wind',
            '[number] Crew Size',
            '',
            '[panel] Site Checks',
            '+++ ![radio] Toolbox talk held?',
            'Site secured overnight?',
            'Any injuries today?',
            '- Yes',
            '- No',
            '+ Notes',
            '+++',
            '',
            '[panel] Hours',
            '[editgrid: !Worker(l), Trade, Hours#(s), Overtime?(s)] Crew Hours',
            '~rows: 6',
            '',
            '',
            '[panel] Notes & Sign Off',
            '[textarea] Work Completed Today',
            '[textarea] Delays or Issues',
            '![signature] Foreman Signature'
        ].join('\n')
    },
    {
        name: "Safety Toolbox Talk",
        shorthand: [
            '# Safety Toolbox Talk',
            '[print: document]',
            '![textfield] Title',
            '~hideLabel',
            '~placeholder: "Title, e.g. Ladder Safety"',
            '~attributes: {"style": "font-size: 3rem; font-weight: 700; height: auto; padding: 4px 12px;"}',
            '![textarea] Talk',
            '~hideLabel',
            '~editor: ckeditor',
            '~placeholder: "Paste or write your talk here. A good talk covers why it matters, what to know, what workers can do, questions for the crew, and how to report a concern."'
        ].join('\n')
    },
    {
        name: "Upload Diagnostics",
        shorthand: "# Upload Diagnostics\n[print]\n[panel] Upload Diagnostics\n![textfield] Company\n![textfield] Your Name\n[diagnostics] Device, Connection & Photo Test\n[textarea] Anything else we should know?\n~placeholder: \"What happens when uploads fail? Which device, where, how often?\""
    }
];

const editor = ace.edit("json-editor");
editor.setTheme("ace/theme/tomorrow_night");
editor.session.setMode("ace/mode/json");
editor.setReadOnly(true);
editor.setOptions({
    fontSize: currentFontSize + "px",
    showPrintMargin: false,
    tabSize: 2,
    useWorker: false
});

const Range = ace.require('ace/range').Range;
const shorthand = ace.edit('shorthand-input');
shorthand.setTheme("ace/theme/tomorrow_night");
shorthand.session.setMode("ace/mode/text");
shorthand.setOptions({
    fontSize: "14px",
    fontFamily: "'JetBrains Mono', monospace",
    showPrintMargin: false,
    useWorker: false,
    wrap: true,
    enableLiveAutocompletion: true,
    placeholder: "# Title (optional)\nType [ to add a component..."
});
shorthand.renderer.setScrollMargin(12, 12);

document.getElementById('btn-theme').addEventListener('click', () => {
    isDarkTheme = !isDarkTheme;
    document.body.className = isDarkTheme ? 'theme-dark' : 'theme-light';
    const aceTheme = isDarkTheme ? "ace/theme/tomorrow_night" : "ace/theme/github";
    editor.setTheme(aceTheme);
    shorthand.setTheme(aceTheme);
});

document.getElementById('btn-font-inc').addEventListener('click', () => {
    if(currentFontSize < 32) currentFontSize += 2;
    editor.setFontSize(currentFontSize + "px");
});

document.getElementById('btn-font-dec').addEventListener('click', () => {
    if(currentFontSize > 8) currentFontSize -= 2;
    editor.setFontSize(currentFontSize + "px");
});

const layout = { leftWidth: null, previewWidth: null, previewOpen: false, jsonOpen: true };
try { Object.assign(layout, JSON.parse(localStorage.getItem('layout')) || {}); } catch (e) {}
const saveLayout = () => { try { localStorage.setItem('layout', JSON.stringify(layout)); } catch (e) {} };

const leftPane = document.getElementById('left-pane');
const editorPanel = document.getElementById('editor-panel');
const previewPane = document.getElementById('preview-pane');
const dragResizer = document.getElementById('drag-resizer');
const previewResizer = document.getElementById('preview-resizer');
const MIN_PANE = 120, STRIP_W = 36, RESIZER_W = 6;
const copyHome = document.getElementById('btn-download');
const stripTools = document.getElementById('json-strip-tools');

// Widths are clamped so the panes always fit the window; otherwise the browser squeezes the dividers to nothing
function applyLayout() {
    const isPhone = window.matchMedia('(max-width: 767px)').matches;
    const jsonOpen = layout.jsonOpen !== false || isPhone;
    const copy = document.getElementById('btn-copy');
    if (jsonOpen && copy.parentNode !== copyHome.parentNode) copyHome.parentNode.insertBefore(copy, copyHome);
    if (!jsonOpen && copy.parentNode !== stripTools) stripTools.appendChild(copy);
    editorPanel.classList.toggle('collapsed', !jsonOpen);
    dragResizer.classList.toggle('hidden', !jsonOpen);
    previewPane.classList.toggle('collapsed', !layout.previewOpen);
    previewResizer.classList.toggle('hidden', !layout.previewOpen);
    const gaps = RESIZER_W * ((jsonOpen ? 1 : 0) + (layout.previewOpen ? 1 : 0));
    const leftMin = parseFloat(getComputedStyle(leftPane).minWidth) || MIN_PANE;
    if (!jsonOpen) {
        leftPane.style.width = 'auto';
        leftPane.style.flex = '1 1 0';
    } else if (layout.leftWidth) {
        const room = window.innerWidth - gaps - MIN_PANE - (layout.previewOpen ? MIN_PANE : STRIP_W);
        leftPane.style.width = Math.max(leftMin, Math.min(layout.leftWidth, room)) + 'px';
        leftPane.style.flex = 'none';
    } else {
        leftPane.style.width = '45%';
        leftPane.style.flex = '';
    }
    if (layout.previewOpen) {
        const others = jsonOpen ? leftPane.offsetWidth + MIN_PANE : leftMin + STRIP_W;
        const want = layout.previewWidth || Math.round(window.innerWidth / 3);
        previewPane.style.width = Math.max(MIN_PANE, Math.min(want, window.innerWidth - gaps - others)) + 'px';
    } else {
        previewPane.style.width = '';
    }
    editor.resize();
    shorthand.resize();
}

let layoutFrame = 0;
window.addEventListener('resize', () => {
    cancelAnimationFrame(layoutFrame);
    layoutFrame = requestAnimationFrame(applyLayout);
});

function resetLayout() {
    const third = Math.round(window.innerWidth / 3);
    layout.leftWidth = third;
    layout.previewWidth = third;
    layout.jsonOpen = true;
    applyLayout();
    saveLayout();
}
dragResizer.addEventListener('dblclick', resetLayout);
previewResizer.addEventListener('dblclick', resetLayout);

document.getElementById('btn-json-close').addEventListener('click', () => {
    layout.jsonOpen = false;
    applyLayout();
    saveLayout();
});
document.getElementById('btn-json-open').addEventListener('click', () => {
    layout.jsonOpen = true;
    applyLayout();
    saveLayout();
});

function makeResizer(resizer, onMove) {
    let isResizing = false;
    resizer.addEventListener('mousedown', (e) => {
        isResizing = true;
        document.body.style.cursor = 'col-resize';
        resizer.style.background = 'var(--accent)';
        if (previewFrame) previewFrame.style.pointerEvents = 'none';
        e.preventDefault();
    });
    document.addEventListener('mousemove', (e) => {
        if (isResizing) onMove(e.clientX);
    });
    document.addEventListener('mouseup', () => {
        if (!isResizing) return;
        isResizing = false;
        document.body.style.cursor = 'default';
        resizer.style.background = '';
        if (previewFrame) previewFrame.style.pointerEvents = '';
        saveLayout();
        editor.resize();
        shorthand.resize();
    });
}

makeResizer(dragResizer, (x) => {
    const gaps = RESIZER_W * (1 + (layout.previewOpen ? 1 : 0));
    if (x > MIN_PANE && x < window.innerWidth - previewPane.offsetWidth - MIN_PANE - gaps) {
        layout.leftWidth = x;
        leftPane.style.width = x + 'px';
        leftPane.style.flex = 'none';
    }
});

makeResizer(previewResizer, (x) => {
    const w = window.innerWidth - x - RESIZER_W;
    const jsonOpen = layout.jsonOpen !== false;
    const gaps = RESIZER_W * (jsonOpen ? 1 : 0);
    const others = jsonOpen ? leftPane.offsetWidth + MIN_PANE : (parseFloat(getComputedStyle(leftPane).minWidth) || MIN_PANE) + STRIP_W;
    if (w > MIN_PANE && x > others + gaps) {
        layout.previewWidth = w;
        previewPane.style.width = w + 'px';
    }
});

const previewDemoValues = {
    fsworkers: ['John Smith', 'Maria Garcia', 'David Chen', 'Aisha Patel', 'Robert Johnson'],
    fsproject: ['Main Street Renovation', 'Riverside Office Tower', 'Highway 9 Overpass', 'Lakeview Apartments', 'North Plant Expansion'],
    fsequipment: ['Excavator CAT 320', 'Skid Steer S650', 'Boom Lift 600S', 'Concrete Mixer', 'Generator 20kW'],
    fscompany: ['Acme Construction', 'Summit Builders', 'BlueLine Electric', 'Granite Paving Co.', 'Northstar Mechanical'],
    fsdivision: ['Civil', 'Electrical', 'Mechanical', 'Structural', 'Safety']
};

const PREVIEW_HTML = `<!DOCTYPE html>
<html><head><meta charset="UTF-8">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@4.6.2/dist/css/bootstrap.min.css">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/formiojs@4/dist/formio.full.min.css">
<style>body { margin: 0; padding: 16px; background: #fff; } .preview-error { color: #b00020; font-family: monospace; white-space: pre-wrap; }
.sync-focus { outline: 2px solid #007acc; outline-offset: 4px; border-radius: 4px; }</style>
</head><body><div id="form"></div>
<script src="https://cdn.jsdelivr.net/npm/formiojs@4/dist/formio.full.min.js"></script>
<script>
var form = null, pending = null, busy = false, focusKey = null, el = document.getElementById('form');
function showError(msg) { el.innerHTML = '<div class="preview-error"></div>'; el.firstChild.textContent = msg; form = null; }
// Outline the synced component; center it when it just changed, otherwise only keep it in view
function applyFocus(center) {
    var prev = document.querySelector('.sync-focus');
    if (prev) prev.classList.remove('sync-focus');
    if (!focusKey) return;
    var target = document.querySelector('.formio-component-' + CSS.escape(focusKey));
    if (!target || target.offsetParent === null) return;
    target.classList.add('sync-focus');
    target.scrollIntoView({ block: center ? 'center' : 'nearest', behavior: 'smooth' });
}
// Clicking a field tells the compiler which component it is, so the other panes can center on it
document.addEventListener('click', function (e) {
    var comp = e.target.closest ? e.target.closest('.formio-component') : null;
    if (!comp) return;
    var keys = Array.prototype.slice.call(comp.classList)
        .filter(function (c) { return c.indexOf('formio-component-') === 0; })
        .map(function (c) { return c.slice('formio-component-'.length); });
    parent.postMessage({ type: 'preview-click', keys: keys }, '*');
}, true);
function render(schema) {
    if (typeof Formio === 'undefined') return showError('Could not load the Form.io renderer. Check your internet connection.');
    if (busy) { pending = schema; return; }
    busy = true;
    var done = function () { busy = false; if (pending) { var s = pending; pending = null; render(s); } else applyFocus(); };
    var p = form ? Promise.resolve(form.setForm(schema)) : Formio.createForm(el, schema).then(function (f) { form = f; });
    p.then(done, function (err) { showError(String(err)); done(); });
}
window.addEventListener('message', function (e) {
    if (e.source !== parent || !e.data) return;
    if (e.data.type === 'render') render(e.data.schema);
    if (e.data.type === 'focus') { focusKey = e.data.key; if (!busy) applyFocus(e.data.center); }
    if (e.data.type === 'scrollTo') window.scrollTo({ top: e.data.end ? document.documentElement.scrollHeight : 0, behavior: 'smooth' });
});
parent.postMessage({ type: 'preview-ready' }, '*');
<\/script></body></html>`;

let previewFrame = null;
let previewReady = false;
let previewTimer = null;
let lastComponents = [];

function previewSchema() {
    const components = JSON.parse(JSON.stringify(lastComponents));
    const addDemo = (list) => list.forEach(c => {
        if (c.type === 'select' && !c.dataSrc && String(c.key).startsWith('fs')) {
            const term = Object.keys(previewDemoValues).find(t => c.key.startsWith(t));
            const opts = term ? previewDemoValues[term] : [1, 2, 3, 4, 5].map(n => 'Sample ' + n);
            c.dataSrc = 'values';
            c.data = { values: opts.map(o => ({ label: o, value: o })) };
        }
        if (c.type === 'file' && !c.storage) c.storage = 'base64';
        childListsOf(c).forEach(addDemo);
    });
    addDemo(components);
    return { display: 'form', components };
}

function sendPreview() {
    if (!layout.previewOpen) return;
    if (pdfMode && window.FormioPdf) return sendPdfPreview();
    if (pdfPreviewFrame) pdfPreviewFrame.style.display = 'none';
    if (previewFrame) previewFrame.style.display = '';
    if (previewFrame && previewReady) {
        previewFrame.contentWindow.postMessage({ type: 'render', schema: previewSchema() }, '*');
    }
}

function schedulePreview() {
    clearTimeout(previewTimer);
    previewTimer = setTimeout(sendPreview, pdfMode ? 1200 : 400);
}

let pdfPreviewFrame = null, pdfPreviewUrl = null, pdfPreviewRun = 0;
function sendPdfPreview() {
    if (!pdfPreviewFrame) {
        pdfPreviewFrame = document.createElement('iframe');
        pdfPreviewFrame.id = 'preview-pdf';
        pdfPreviewFrame.style.cssText = 'flex: 1; width: 100%; border: none; background: #fff;';
        document.getElementById('preview-frame-wrap').appendChild(pdfPreviewFrame);
    }
    if (previewFrame) previewFrame.style.display = 'none';
    pdfPreviewFrame.style.display = '';
    const run = ++pdfPreviewRun;
    window.FormioPdf.build().then(bytes => {
        if (run !== pdfPreviewRun) return;
        const old = pdfPreviewUrl;
        pdfPreviewUrl = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
        pdfPreviewFrame.removeAttribute('srcdoc');
        pdfPreviewFrame.src = pdfPreviewUrl + '#view=FitH';
        if (old) setTimeout(() => URL.revokeObjectURL(old), 5000);
    }).catch(err => {
        if (run !== pdfPreviewRun) return;
        pdfPreviewFrame.removeAttribute('src');
        pdfPreviewFrame.srcdoc = '<p style="font: 14px monospace; color: #b00020; padding: 16px;">Could not build the PDF: ' +
            escapeHtml((err && err.message) || err) + '</p>';
    });
}

function ensurePreviewFrame() {
    if (previewFrame) return;
    previewFrame = document.createElement('iframe');
    previewFrame.id = 'preview-frame';
    previewFrame.srcdoc = PREVIEW_HTML;
    document.getElementById('preview-frame-wrap').appendChild(previewFrame);
}

window.addEventListener('message', (e) => {
    if (previewFrame && e.source === previewFrame.contentWindow && e.data && e.data.type === 'preview-ready') {
        previewReady = true;
        sendPreview();
        focusPreview();
    }
});

function focusPreview() {
    if (previewFrame && previewReady && layout.previewOpen && lastSyncKey) {
        previewFrame.contentWindow.postMessage({ type: 'focus', key: lastSyncKey, center: true }, '*');
    }
}

document.getElementById('btn-preview-open').addEventListener('click', () => {
    if (!layout.previewWidth) {
        const third = Math.round(window.innerWidth / 3);
        layout.previewWidth = third;
        if (!layout.leftWidth) layout.leftWidth = third;
    }
    layout.previewOpen = true;
    applyLayout();
    saveLayout();
    ensurePreviewFrame();
    sendPreview();
});

document.getElementById('btn-preview-close').addEventListener('click', () => {
    layout.previewOpen = false;
    applyLayout();
    saveLayout();
});

applyLayout();
if (layout.previewOpen) ensurePreviewFrame();

const phoneQuery = window.matchMedia('(max-width: 767px)');
const tabButtons = document.querySelectorAll('#mobile-tabs button');
function showTab(tab) {
    document.body.dataset.tab = tab;
    tabButtons.forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
    if (tab === 'preview') {
        layout.previewOpen = true;
        ensurePreviewFrame();
        sendPreview();
        focusPreview();
    }
    requestAnimationFrame(() => {
        if (tab === 'shorthand') { shorthand.resize(true); shorthand.renderer.scrollCursorIntoView(null, 0.5); }
        if (tab === 'json') { editor.resize(true); if (lastSyncKey) highlightJson(lastSyncKey, true); }
    });
}
tabButtons.forEach(b => b.addEventListener('click', () => showTab(b.dataset.tab)));
function applyPhoneLayout() {
    if (phoneQuery.matches) showTab(document.body.dataset.tab || 'shorthand');
    else {
        delete document.body.dataset.tab;
        try { layout.previewOpen = (JSON.parse(localStorage.getItem('layout')) || {}).previewOpen || false; } catch (e) {}
        applyLayout();
    }
}
phoneQuery.addEventListener('change', applyPhoneLayout);
if (phoneQuery.matches) document.body.dataset.tab = 'shorthand';

const lookupLabels = { fsworkers: 'Worker', fsproject: 'Project', fsequipment: 'Equipment', fscompany: 'Company', fsdivision: 'Division' };
let usedLookupKeys = new Set();
const repeatFirstKey = new WeakMap();
const asIsComps = new WeakSet();
let compileWarnings = [];
let formTitle = '';
let compileHints = [];
let pdfMode = false;
let pdfPage = 'letter';
let pdfLeaveOut = new Set();
let pdfRows = new Map();
const formulaOf = new WeakMap();

const WIDTH_WEIGHTS = { s: 1, normal: 2, l: 3, xl: 5 };
const REPEAT_COPIES = 3;
const PDF_GRID_ROWS = 5;

function parseGridColumns(columnsStr) {
    return columnsStr.split(',').map(s => s.trim()).filter(Boolean).map(raw => {
        let text = raw;
        const required = text.startsWith('!');
        if (required) text = text.slice(1).trim();
        let width = 'normal';
        const w = text.match(/\((s|l|xl)\)\s*$/i);
        if (w) { width = w[1].toLowerCase(); text = text.slice(0, w.index).trim(); }
        let type = 'textfield';
        const marker = text.match(/[^\s]([$#?])$/);
        if (marker) { type = { $: 'currency', '#': 'number', '?': 'checkbox' }[marker[1]]; text = text.slice(0, -1).trim(); }
        return { label: text, type, required, width };
    });
}

function gridColumnUnits(columns) {
    const weights = columns.map(c => WIDTH_WEIGHTS[c.width]);
    const total = weights.reduce((a, b) => a + b, 0);
    const units = weights.map(w => Math.max(1, Math.round(w * 10 / total)));
    let diff = 10 - units.reduce((a, b) => a + b, 0);
    while (diff !== 0) {
        const i = units.indexOf(Math.max(...units));
        if (diff < 0 && units[i] <= 1) break;
        units[i] += Math.sign(diff);
        diff -= Math.sign(diff);
    }
    return units;
}

function gridTemplates(widthByKey) {
    const w = JSON.stringify(widthByKey);
    return {
        header: `<div class="row">{% var w = ${w}; %}{% util.eachComponent(components, function(component) { %}{% if (displayValue(component)) { %}<div class="col-sm-{{ w[component.key] || 2 }}">{{ t(component.label) }}</div>{% } %}{% }) %}<div class="col-sm-2"></div></div>`,
        row: `<div class="row">{% var w = ${w}; %}{% util.eachComponent(components, function(component) { %}{% if (displayValue(component)) { %}<div class="col-sm-{{ w[component.key] || 2 }}">{{ isVisibleInRow(component) ? getView(component, row[component.key]) : '' }}</div>{% } %}{% }) %}{% if (!instance.options.readOnly && !instance.disabled) { %}<div class="col-sm-2"><div class="btn-group pull-right"><button class="btn btn-default btn-light btn-sm editRow"><i class="{{ iconClass('edit') }}"></i></button>{% if (!instance.hasRemoveButtons || instance.hasRemoveButtons()) { %}<button class="btn btn-danger btn-sm removeRow"><i class="{{ iconClass('trash') }}"></i></button>{% } %}</div></div>{% } %}</div>`
    };
}

function addRowFormula(grid, text, row) {
    const m = text.match(/^=\s*(?:"([^"]+)"|([^:]+)):(.+)$/);
    if (!m) {
        compileWarnings.push({ row, text: 'Row formula format: = Column Name: formula   (e.g. = Line Total: Qty * Unit Price)' });
        return;
    }
    const target = (m[1] || m[2]).trim();
    const column = grid.components.find(c => (c.label || '').trim().toLowerCase() === target.toLowerCase());
    if (!column) {
        compileWarnings.push({ row, text: `Row formula: this grid has no column "${target}"` });
        return;
    }
    const scope = new Map(grid.components.map(c => [(c.label || '').trim().toLowerCase(), [c.key]]));
    const { expr, problems } = translateFormula(m[3].trim(), column, scope, null, 'row');
    applyCalculation(column, expr, problems, row, `${column.label} = ${m[3].trim()} (each row)`);
}

const asIsValue = (opt) => String(opt).trim().replace(/\s+/g, ' ');
const choiceValue = (comp, opt) => asIsComps.has(comp) ? asIsValue(opt) : generateSmartKey(opt);

const CHOICE_COLORS = { green: 'success', yellow: 'warning', red: 'danger', blue: 'primary', teal: 'info', gray: 'secondary', black: 'dark', white: 'light' };
const COLOR_LABEL = /^<span class="btn btn-[a-z]+ btn-sm">([\s\S]*)<\/span>$/;
const plainLabel = (label) => { const m = String(label == null ? '' : label).match(COLOR_LABEL); return m ? m[1] : label; };

// "Good {green}" -> text "Good" (for the value) and a colored-button label
function parseChoice(type, opt, row) {
    const m = opt.match(/^(.*\S)\s*\{\s*(\w+)\s*\}$/);
    if (!m) return { text: opt, label: opt };
    const cls = CHOICE_COLORS[m[2].toLowerCase()];
    if (!cls) {
        compileWarnings.push({ row, text: `Unknown color {${m[2]}}: use green, yellow, red, blue, teal, gray, black or white` });
        return { text: opt, label: opt };
    }
    if (type !== 'radio' && type !== 'selectboxes') {
        compileWarnings.push({ row, text: `{${m[2]}}: colors only work on radio and selectboxes choices: ignored` });
        return { text: m[1], label: m[1] };
    }
    return { text: m[1], label: `<span class="btn btn-${cls} btn-sm">${m[1]}</span>` };
}

function generateSmartKey(label) {
    if (!label) return 'comp_' + Math.random().toString(36).substring(2,6);
    const words = label.replace(/[^a-zA-Z0-9 ]/g, '').split(' ').filter(w => w);
    let key = words.slice(0, 3).map((w, i) => i === 0 ? w.toLowerCase() : w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join('');
    if (!key) key = 'field';
    const hash = Math.random().toString(36).substring(2, 6);
    return `${key}_${hash}`;
}

function unrollRepeatGroup(groupDef) {
    let results = [];
    let max = groupDef.max || REPEAT_COPIES;
    let groupKey = groupDef.key;
    
    for (let i = 1; i <= max; i++) {
        let condObj = i > 1 ? { show: true, when: `addAnother_${groupKey}_${i-1}`, eq: 'true' } : null;
        
        let header = {
            type: 'htmlelement',
            tag: 'p',
            content: `${groupDef.label} (${i})`,
            key: generateSmartKey(`header_${groupKey}_${i}`),
            properties: { repeatHeader: 'true' },
            input: false,
            tableView: false
        };
        if (condObj) header.conditional = condObj;
        if (i === 1) repeatFirstKey.set(groupDef, header.key);
        results.push(header);

        const groupKeys = new Set(groupDef.components.map(c => c.key));
        groupDef.components.forEach(comp => {
            let clone = JSON.parse(JSON.stringify(comp));
            clone.key = `${clone.key}_${i}`;
            clone.clearOnHide = false;
            if (clone.conditional && groupKeys.has(clone.conditional.when)) {
                clone.conditional = { ...clone.conditional, when: `${clone.conditional.when}_${i}` };
            } else if (condObj) {
                clone.conditional = condObj;
            }
            if (clone.customConditional) {
                groupKeys.forEach(k => { clone.customConditional = clone.customConditional.split(JSON.stringify(k)).join(JSON.stringify(`${k}_${i}`)); });
            }
            results.push(clone);
        });

        if (i < max) {
            let addCheckbox = {
                label: `Add another ${groupDef.label}?`,
                key: `addAnother_${groupKey}_${i}`,
                type: 'checkbox',
                inputType: 'checkbox',
                input: true,
                tableView: false,
                clearOnHide: false
            };
            if (condObj) addCheckbox.conditional = condObj;
            results.push(addCheckbox);
            
            let hr = {
                type: 'htmlelement',
                tag: 'hr',
                content: '',
                key: generateSmartKey(`hr_${groupKey}_${i}`),
                input: false,
                tableView: false
            };
            if (condObj) hr.conditional = condObj;
            results.push(hr);
        }
    }
    return results;
}

function buildComponent(type, label, choicesStr, isRequired, asIs, row) {
    const isContainer = ['panel', 'fieldset', 'editgrid', 'datagrid', 'well', 'repeat'].includes(type);
    if (isContainer) {
        let comp = { type: type, label: label, key: generateSmartKey(label), input: type.includes('grid'), tableView: type.includes('grid'), components: [] };
        if (type === 'fieldset') comp.legend = label;
        if (type === 'panel') {
            comp.title = label;
            comp.theme = 'primary';
        }

        if (type === 'editgrid' && choicesStr) {
            const columns = parseGridColumns(choicesStr);
            const units = gridColumnUnits(columns);
            const widthByKey = {};
            comp.components = columns.map((col, i) => {
                const child = buildComponent(col.type, col.label, '', col.required);
                widthByKey[child.key] = units[i];
                return child;
            });
            comp.templates = gridTemplates(widthByKey);
        }

        if (type === 'repeat') {
            comp.max = parseInt(choicesStr) || REPEAT_COPIES;
            comp.input = false;
            comp.tableView = false;
        }
        
        return comp;
    }

    if (type === 'html') return { type: 'htmlelement', tag: choicesStr || 'p', content: label, key: generateSmartKey('html') };
    if (type === 'chart') return buildChart(label, choicesStr);
    if (type === 'content') return { type: 'content', html: label, key: generateSmartKey('content') };
    if (type === 'photo') return {
        type: 'content', label: 'PHOTO PLACEHOLDER' + (label ? ': ' + label : ''), key: generateSmartKey('photoPlaceholder'), input: false, tableView: false,
        html: '<div class="alert alert-warning"><i class="fa fa-camera"></i> <b>PHOTO PLACEHOLDER</b>' + (isRequired ? ' (required)' : '') +
            '<br>Replace this with your platform\'s photo component.</div>',
        properties: { photoPlaceholder: 'true', photoLabel: label || '', photoRequired: isRequired ? 'true' : 'false' }
    };
    
    if (type === 'table') {
        let rows = 3, cols = 3, autoRows = false;
        if (choicesStr && /x/i.test(choicesStr)) {
            const parts = choicesStr.toLowerCase().split('x');
            rows = parseInt(parts[0]) || 3;
            cols = parseInt(parts[1]) || 3;
        } else if (parseInt(choicesStr)) {
            cols = parseInt(choicesStr);
            rows = 1;
            autoRows = true;
        }
        const tableRows = Array(rows).fill(0).map(() => Array(cols).fill(0).map(() => ({ components: [] })));
        const table = { type: 'table', label: label, key: generateSmartKey(label), numRows: rows, numCols: cols, rows: tableRows, input: false, tableView: false };
        tableFill.set(table, { next: 0, autoRows, warned: false });
        return table;
    }

    if (type === 'print') {
        const mode = (choicesStr || '').trim().toLowerCase();
        if (mode && mode !== 'document') compileWarnings.push({ row, text: `Unknown print style "${choicesStr}": use [print] or [print: document]` });
        return buildCleanPdfButton(label || 'Export Clean PDF', mode === 'document' ? 'document' : '');
    }
    if (type === 'copy') return buildCopyBox(label || 'Copy this', choicesStr || '');
    if (type === 'diagnostics') return buildDiagnostics(label || 'Upload Diagnostics');
    if (type === 'selfcheck') {
        compileWarnings.push({ row, text: 'Remove [selfcheck] before going live' });
        return buildSelfCheck(label || 'Form Self-Check');
    }
    if (type === 'allfields') return buildAllFields(label || 'Entry Summary');

    if (type.startsWith('fs') && type.length > 2) {
        const key = usedLookupKeys.has(type) ? generateSmartKey(type) : type;
        usedLookupKeys.add(type);
        const lookupLabel = label || lookupLabels[type] || type.charAt(2).toUpperCase() + type.slice(3);
        const lookup = { label: lookupLabel, key: key, type: 'select', placeholder: 'Type to select...', input: true, tableView: true };
        if (type === 'fscompany') { lookup.multiple = true; delete lookup.placeholder; }
        if (isRequired) lookup.validate = { required: true };
        return lookup;
    }

    const base = { label: label, key: generateSmartKey(label), type: type, input: true, tableView: true };
    if (isRequired) base.validate = { required: true };
    if (!asIs && ['radio', 'select', 'selectboxes'].includes(type)) asIsComps.add(base);

    const formula = choicesStr && choicesStr.startsWith('=') ? choicesStr.slice(1).trim() : null;
    if (formula) {
        formulaOf.set(base, formula);
        choicesStr = '';
    }

    const toOption = (opt) => { const c = parseChoice(type, opt, row); return { label: c.label, value: choiceValue(base, c.text) }; };
    if (type === 'radio' || type === 'selectboxes') {
        let optionsArray = choicesStr ? choicesStr.split(',').map(s => s.trim()).filter(s => s).map(toOption) : [];
        base.values = optionsArray;
    } else if (type === 'select') {
        base.dataSrc = 'values';
        let optionsArray = choicesStr ? choicesStr.split(',').map(s => s.trim()).filter(s => s).map(toOption) : [];
        base.data = { values: optionsArray };
    } else if (type === 'textarea') {
        base.autoExpand = true;
    } else if (type === 'checkbox') {
        base.inputType = 'checkbox';
    } else if (type === 'datetime' || type === 'date' || type === 'time') {
        base.type = 'datetime';
        base.enableDate = (type === 'datetime' || type === 'date');
        base.enableTime = (type === 'datetime' || type === 'time');
        base.widget = {
            type: 'calendar',
            displayInTimezone: 'viewer',
            language: 'en',
            useLocaleSettings: false,
            allowInput: true,
            mode: 'single',
            enableTime: base.enableTime,
            noCalendar: !base.enableDate,
            format: type === 'date' ? 'yyyy-MM-dd' : (type === 'time' ? 'hh:mm a' : 'yyyy-MM-dd hh:mm a')
        };
    } else if (type === 'signature') {
        base.type = 'signature';
        base.penColor = "black";
        base.backgroundColor = "rgb(245,245,235)";
        base.minWidth = "0.5";
        base.maxWidth = "2.5";
    } else if (type === 'currency') {
        base.currency = 'USD';
        base.delimiter = true;
        base.decimalLimit = 2;
        base.requireDecimal = true;
    } else if (type === 'phonenumber') {
        base.type = 'phoneNumber';
        base.inputType = 'tel';
        base.inputMask = '(999) 999-9999';
    } else if (type === 'number' && choicesStr && choicesStr.includes('-')) {
        let parts = choicesStr.split('-');
        let min = parseInt(parts[0]);
        let max = parseInt(parts[1]);
        if (!isNaN(min) && !isNaN(max)) {
            base.validate = base.validate || {};
            base.validate.min = min;
            base.validate.max = max;
            base.validate.step = "1";
            base.validate.customMessage = "Please enter a number from " + min + " to " + max + ".";
            
            let maxDigits = max.toString().length;
            if (maxDigits <= 2) {
                base.customClass = "col-md-2";
            } else if (maxDigits <= 4) {
                base.customClass = "col-md-3";
            } else {
                base.customClass = "col-md-4";
            }
        }
    }

    return base;
}

function parseComponentDef(str) {
    const prefix = str.match(/^[!@]*/)[0];
    const required = prefix.includes('!');
    const asIs = prefix.includes('@');
    const bracketMatch = str.match(/\[(.*?)\]/);
    if (!bracketMatch) return null;
    
    let inside = bracketMatch[1];
    let type = inside, choices = '';
    
    if (inside.includes(':')) {
        const parts = inside.split(':');
        type = parts[0].trim().toLowerCase();
        choices = parts.slice(1).join(':').trim();
    } else {
        type = inside.trim().toLowerCase();
    }
    let label = str.substring(str.indexOf(']') + 1).trim();
    return { type, choices, required, asIs, label };
}

function addChoice(comp, optText, row) {
    if (!['radio', 'selectboxes', 'select'].includes(comp.type)) return;
    if (!optText) {
        compileWarnings.push({ row, text: 'Empty choice: skipped' });
        return;
    }
    const list = comp.type === 'select'
        ? ((comp.data = comp.data || { values: [] }).values = comp.data.values || [])
        : (comp.values = comp.values || []);
    const { text, label } = parseChoice(comp.type, optText, row);
    if (asIsComps.has(comp) && list.some(o => o.value === asIsValue(text))) {
        compileWarnings.push({ row, text: `Duplicate choice "${text}": two choices with the same value in one question` });
    }
    list.push({ label, value: choiceValue(comp, text) });
}

// "+ Notes", "!+ Explain if Fail", "!+ Explain if Fail, N/A": a text area under a question's choices
function parseTextAreaLine(line, row) {
    const m = line.match(/^(!?)\+(?!\+)\s*(.*)$/);
    if (!m) return null;
    const rest = m[2].trim();
    const cond = rest.match(/^(?:(.*?)\s+)?if\s+(.+)$/i);
    const label = (cond ? cond[1] || 'Explain' : rest).trim();
    const triggers = cond ? cond[2].split(',').map(t => t.replace(/\{\s*\w+\s*\}/g, '').trim()).filter(Boolean) : [];
    if (!label) return { row, error: 'Write a label after the +, e.g. + Notes' };
    return { row, required: m[1] === '!', label, triggers };
}

// Checks the "if" choices against the question; returns their saved values, or null after a warning
function textAreaTriggers(question, def, report) {
    if (!def.triggers.length) return [];
    if (!['radio', 'select'].includes(question.type)) {
        if (report) compileWarnings.push({ row: def.row, text: 'A text area with "if" only works under a radio or dropdown question' });
        return null;
    }
    const choices = choicesOf(question);
    const values = [];
    for (const t of def.triggers) {
        const hit = choices.find(o => String(plainLabel(o.label)).toLowerCase() === t.toLowerCase() || String(o.value) === t);
        if (!hit) {
            if (report) compileWarnings.push({ row: def.row, text: `"${t}" isn't one of this question's choices. Check the spelling after "if".` });
            return null;
        }
        values.push(hit.value);
    }
    return values;
}

function buildTextArea(question, def, values) {
    const slug = generateSmartKey(def.label).replace(/_[^_]*$/, '');
    const area = { label: def.label, key: question.key + '_' + slug, type: 'textarea', autoExpand: true, input: true, tableView: true, clearOnHide: false };
    if (def.required) area.validate = { required: true };
    if (values.length === 1) {
        area.conditional = { show: true, when: question.key, eq: values[0] };
    } else if (values.length > 1) {
        const k = JSON.stringify(question.key);
        area.customConditional = `// Shows when ${question.label || question.key} is ${def.triggers.join(' or ')}\n`
            + `var v = row && row[${k}] !== undefined ? row[${k}] : data[${k}];\n`
            + `show = ${JSON.stringify(values)}.indexOf(v) !== -1;`;
    }
    return area;
}

function textAreaHint(def, each) {
    const when = def.triggers.length ? `appears when ${def.triggers.join(' or ')} is picked` : 'is always shown';
    return `${each ? 'Each question gets a' : 'A'} text area "${def.label}" that ${when}. ${def.required ? 'It must be filled in.' : 'Filling it in is optional.'}`;
}

function findGridColumn(target, grids) {
    const find = (gridLabel, colLabel) => (grids || []).filter(g => (!gridLabel || g.label === gridLabel) && g.cols.has(colLabel));
    let col = target.toLowerCase(), matches = find(null, col);
    for (let i = target.indexOf('.'); matches.length === 0 && i !== -1; i = target.indexOf('.', i + 1)) {
        col = target.slice(i + 1).trim().toLowerCase();
        matches = find(target.slice(0, i).trim().toLowerCase(), col);
    }
    return { matches, col };
}

const childListsOf = (c) => [c.components || [],
    ...(c.columns || []).map(col => col.components || []),
    ...(Array.isArray(c.rows) ? c.rows : []).flatMap(r => (r || []).map(cell => (cell && cell.components) || []))];

const tableFill = new WeakMap();
function addToTable(table, comp, row) {
    const state = tableFill.get(table), cols = table.numCols;
    const r = Math.floor(state.next / cols), c = state.next % cols;
    if (r >= table.rows.length) {
        if (!state.autoRows && !state.warned) {
            compileWarnings.push({ row, text: `More fields than cells in this ${table.numRows}x${cols} table: extra rows added (use [table: ${cols}] to grow rows on purpose)` });
            state.warned = true;
        }
        table.rows.push(Array(cols).fill(0).map(() => ({ components: [] })));
        table.numRows = table.rows.length;
    }
    table.rows[r][c].components.push(comp);
    state.next++;
}

const choicesOf = (c) => (c && (c.type === 'select' ? (c.data && c.data.values) : c.values)) || [];

function translateFormula(formula, comp, scope, grids, mode) {
    const problems = [];
    const ref = (key) => `(Number(${mode}.${key}) || 0)`;
    const resolveLabel = (label) => {
        const keys = scope.get(label.toLowerCase()) || [];
        if (keys.length === 0) problems.push(`no field labeled "${label}"`);
        else if (keys.length > 1) problems.push(`"${label}" matches ${keys.length} fields; labels in a formula must be unique`);
        else if (keys[0] === comp.key) problems.push(`"${label}" is this field itself`);
        else return ref(keys[0]);
        return '0';
    };
    const resolveSum = (target) => {
        if (mode === 'row') { problems.push('SUM() totals a whole grid; use it in a field below the grid'); return '0'; }
        const { matches, col } = findGridColumn(target, grids);
        if (matches.length === 0) { problems.push(`SUM: no grid column "${target}"`); return '0'; }
        if (matches.length > 1) { problems.push(`SUM: "${target}" is a column in ${matches.length} grids; write SUM(Grid Name.${target})`); return '0'; }
        return `(data.${matches[0].key} || []).reduce((s, r) => s + (Number(r.${matches[0].cols.get(col)}) || 0), 0)`;
    };
    const parts = [];
    const re = /SUM\(\s*(?:"([^"]+)"|([^)]*?))\s*\)|"([^"]*)"|([+\-*/()])|([^+\-*/()"]+)/gi;
    let m;
    while ((m = re.exec(formula))) {
        if (m[1] !== undefined || m[2] !== undefined) parts.push(resolveSum((m[1] || m[2]).trim()));
        else if (m[3] !== undefined) parts.push(resolveLabel(m[3].trim()));
        else if (m[4]) parts.push(m[4]);
        else {
            const t = m[5].trim();
            if (!t) continue;
            parts.push(/^\d+(\.\d+)?$/.test(t) ? t : resolveLabel(t));
        }
    }
    if (problems.some(p => p.startsWith('no field')) && /[+\-*/()]/.test(formula)) {
        problems.push('labels containing + - * / ( ) need quotes, e.g. "Travel / Equipment"');
    }
    return { expr: parts.join(' ') || '0', problems };
}

function applyCalculation(comp, expr, problems, row, description) {
    const money = comp.type === 'currency';
    comp.calculateValue = money ? `value = Math.round((${expr}) * 100) / 100;` : `value = ${expr};`;
    comp.disabled = true;
    if (problems.length) compileWarnings.push({ row, text: 'Formula problem: ' + problems.join('; ') });
    else compileHints.push({ row, text: `Calculated: ${description} (${money ? 'rounded to cents, ' : ''}read-only, updates live)` });
}

function buildLabelIndex(rootComponents) {
    const keysByLabel = new Map(), outputKeys = new Set(), compByKey = new Map(), grids = [];
    const walk = (list) => list.forEach(c => {
        outputKeys.add(c.key);
        compByKey.set(c.key, c);
        if (c.input && c.label) {
            const label = c.label.trim().toLowerCase();
            keysByLabel.set(label, [...(keysByLabel.get(label) || []), c.key]);
        }
        if (c.type === 'editgrid' || c.type === 'datagrid') {
            (c.components || []).forEach(k => compByKey.set(k.key, k));
            grids.push({ label: (c.label || '').trim().toLowerCase(), key: c.key, comp: c,
                cols: new Map((c.components || []).map(k => [(k.label || '').trim().toLowerCase(), k.key])) });
        } else {
            childListsOf(c).forEach(walk);
        }
    });
    walk(rootComponents);
    return { keysByLabel, outputKeys, compByKey, grids };
}

const isLookup = (c) => !!c && c.type === 'select' && !c.dataSrc && String(c.key).startsWith('fs');
const lookupNameCalc = (lookupKey) => "var w = instance.root.getComponent('" + lookupKey + "'); var box = document.createElement('div'); " +
    "box.innerHTML = w && !w.isEmpty(w.dataValue) ? String(w.getView(w.dataValue) || '') : ''; value = box.textContent.trim();";
function ensureNameCopy(lookup, rootComponents, done) {
    const nameKey = lookup.key + '_name';
    if (done.has(nameKey)) return nameKey;
    done.add(nameKey);
    const twin = { label: lookup.label + ' (name)', key: nameKey, type: 'hidden', input: true, tableView: false,
        calculateValue: lookupNameCalc(lookup.key) };
    insertAfter(lookup, twin, rootComponents);
    return nameKey;
}

function reportField(label, ctx) {
    const keys = ctx.keysByLabel.get(label.toLowerCase()) || [];
    if (!keys.length) return { error: `no field labeled "${label}"` };
    const first = ctx.compByKey.get(keys[0]);
    const lookup = isLookup(first);
    const choices = lookup ? [] : choicesOf(first);
    return {
        t: first.label,
        kind: first.type === 'datetime' ? 'date' : 'value',
        keys: lookup ? keys.map(k => ensureNameCopy(ctx.compByKey.get(k), ctx.rootComponents, ctx.done)) : keys,
        map: Object.fromEntries(choices.map(o => [o.value, plainLabel(o.label)])),
        choices: choices.map(o => ({ l: plainLabel(o.label), v: o.value }))
    };
}
const splitLabels = (s) => (s.match(/("[^"]*"|[^,])+/g) || []).map(x => x.trim().replace(/^"|"$/g, '')).filter(Boolean);

function summaryText(sections, data) {
    var lines = [];
    sections.forEach(function (s) {
        var counts;
        if (s.choices.length) {
            counts = s.choices.map(function (c) {
                var n = 0;
                s.keys.forEach(function (k) {
                    var x = data[k];
                    if (Array.isArray(x) ? x.indexOf(c.v) !== -1 : (x && typeof x === 'object' ? x[c.v] === true : x === c.v)) n++;
                });
                return { l: c.l, n: n };
            });
        } else {
            var seen = {};
            s.keys.forEach(function (k) {
                var x = data[k];
                if (x === undefined || x === null || x === '') return;
                (Array.isArray(x) ? x : [x]).forEach(function (v) { v = String(v); seen[v] = (seen[v] || 0) + 1; });
            });
            counts = Object.keys(seen).map(function (l) { return { l: l, n: seen[l] }; });
        }
        counts = counts.filter(function (c) { return c.n > 0; }).sort(function (a, b) { return b.n - a.n || a.l.localeCompare(b.l); });
        var total = counts.reduce(function (t, c) { return t + c.n; }, 0);
        var width = counts.reduce(function (w, c) { return Math.max(w, c.l.length); }, 0) + 4;
        lines.push(s.t + ' (' + total + ' total)');
        if (!counts.length) lines.push('  Nothing recorded yet');
        counts.forEach(function (c) {
            var label = c.l + ' ';
            while (label.length < width) label += '.';
            lines.push(label + ' ' + c.n + ' (' + Math.round(c.n / total * 100) + '%)');
        });
        lines.push('');
    });
    return lines.join('\n').trim();
}

function reportText(mode, title, fields, records, data) {
    var show = function (f, k) {
        var x = k ? data[k] : '';
        if (x === undefined || x === null || x === '') return '';
        if (f.kind === 'date') return String(x).slice(0, 10);
        var one = function (v) { return f.map[v] !== undefined ? f.map[v] : String(v); };
        if (Array.isArray(x)) return x.map(one).join(', ');
        if (typeof x === 'object') return Object.keys(x).filter(function (v) { return x[v] === true; }).map(one).join(', ');
        return one(x);
    };
    var pad = function (s, w) { while (s.length < w) s += ' '; return s; };
    var rows = records.map(function (keys) { return keys.map(function (k, i) { return show(fields[i], k); }); })
        .filter(function (r) { return r.some(function (v) { return v; }); });
    var dateCol = -1;
    fields.forEach(function (f, i) { if (dateCol === -1 && f.kind === 'date') dateCol = i; });
    if (dateCol !== -1) rows.sort(function (a, b) { return (a[dateCol] || '9999').localeCompare(b[dateCol] || '9999'); });
    var first = mode === 'listby' ? 1 : 0;
    var widths = fields.map(function (f, i) { return rows.reduce(function (w, r) { return Math.max(w, r[i].length); }, 0); });
    var line = function (r) {
        return r.slice(first).map(function (v, i) { return i === r.length - first - 1 ? v : pad(v, widths[i + first]); }).join('  ');
    };
    var lines = [title.toUpperCase() + ' (' + rows.length + ' entr' + (rows.length === 1 ? 'y' : 'ies') + ')'];
    if (!rows.length) lines.push('  Nothing recorded yet');
    if (mode === 'log') {
        rows.forEach(function (r, n) { lines.push(pad((n + 1) + '.', 4) + line(r)); });
    } else {
        var groups = {};
        rows.forEach(function (r) { var g = r[0] || '(not entered)'; (groups[g] = groups[g] || []).push(r); });
        Object.keys(groups).sort(function (a, b) { return groups[b].length - groups[a].length || a.localeCompare(b); })
            .forEach(function (g) {
                lines.push(g + ' (' + groups[g].length + ')');
                groups[g].forEach(function (r) { lines.push('  - ' + line(r)); });
            });
    }
    return lines.join('\n');
}

function reportRecords(fields) {
    if (fields.every(f => f.keys.length <= 1)) return [fields.map(f => f.keys[0] || null)];
    const copyOf = (k) => (k.match(/_(\d+)(?:_name)?$/) || [])[1];
    const byCopy = new Map();
    fields.forEach((f, i) => {
        if (f.keys.length < 2) return;
        f.keys.forEach(k => {
            const n = copyOf(k);
            if (!n) return;
            if (!byCopy.has(n)) byCopy.set(n, fields.map(() => null));
            byCopy.get(n)[i] = k;
        });
    });
    return [...byCopy.keys()].sort((a, b) => a - b).map(n => byCopy.get(n));
}

function insertAfter(target, newComp, rootComponents) {
    const place = (list) => {
        const i = list.indexOf(target);
        if (i !== -1) { list.splice(i + 1, 0, newComp); return true; }
        return list.some(c => childListsOf(c).some(place));
    };
    place(rootComponents);
}

function finishReport(comp, code, problems, row, what) {
    comp.calculateValue = 'if (instance && instance.visible === false) { value = ""; } else { ' + code + ' }';
    comp.disabled = true;
    comp.customClass = ((comp.customClass || '') + ' text-monospace font-monospace').trim();
    if (problems.length) compileWarnings.push({ row, text: 'Report problem: ' + problems.join('; ') });
    else compileHints.push({ row, text: what + ' (saved in the entry, updates live)' });
}

function applySummary(comp, argsText, ctx, row) {
    const problems = [], sections = [];
    splitLabels(argsText).forEach(label => {
        const f = reportField(label, ctx);
        if (f.error) return problems.push(f.error);
        sections.push({ t: f.t.toUpperCase(), keys: f.keys, choices: f.choices });
    });
    if (!sections.length) problems.push('list fields to summarize: =SUMMARY(Field One, Field Two)');
    finishReport(comp, `value = (${summaryText.toString()})(${JSON.stringify(sections)}, data);`, problems, row,
        `Summary: counts of ${sections.map(s => s.t.toLowerCase()).join(', ')}`, ctx);
}

function applyListReport(comp, mode, argsText, ctx, row) {
    const problems = [];
    let labels = splitLabels(argsText);
    if (mode === 'listby') {
        const colon = argsText.indexOf(':');
        if (colon === -1) problems.push('write it as LIST BY(Group Field: Field, Field)');
        else labels = [argsText.slice(0, colon).trim().replace(/^"|"$/g, ''), ...splitLabels(argsText.slice(colon + 1))];
    }
    const fields = [];
    labels.forEach(l => { const f = reportField(l, ctx); if (f.error) problems.push(f.error); else fields.push(f); });
    if (fields.length < (mode === 'listby' ? 2 : 1)) problems.push('list the fields to show');
    const code = `value = (${reportText.toString()})(${JSON.stringify(mode)}, ${JSON.stringify(comp.label || '')}, ` +
        `${JSON.stringify(fields.map(f => ({ t: f.t, kind: f.kind, map: f.map })))}, ${JSON.stringify(reportRecords(fields))}, data);`;
    finishReport(comp, code, problems, row, mode === 'listby'
        ? `List: ${fields.slice(1).map(f => f.t).join(', ')} grouped by ${fields[0] ? fields[0].t : '?'}`
        : `Log: one line per entry with ${fields.map(f => f.t).join(', ')}, oldest first`, ctx);
}

function resolveFormulas(pending, rootComponents) {
    const { keysByLabel, outputKeys, compByKey, grids } = buildLabelIndex(rootComponents);
    const ctx = { keysByLabel, compByKey, rootComponents, done: new Set() };

    pending.forEach(({ comp, formula, row }) => {
        if (!outputKeys.has(comp.key)) {
            compileWarnings.push({ row, text: "Formulas inside a [repeat] or grid row aren't supported this way: ignored" });
            return;
        }
        if (/^(SUMMARY|LIST\s+BY|LOG)\(/i.test(formula)) pdfLeaveOut.add(comp.key);
        const summary = formula.match(/^SUMMARY\((.*)\)$/i);
        if (summary) return applySummary(comp, summary[1], ctx, row);
        const listBy = formula.match(/^LIST\s+BY\((.*)\)$/i);
        if (listBy) return applyListReport(comp, 'listby', listBy[1], ctx, row);
        const log = formula.match(/^LOG\((.*)\)$/i);
        if (log) return applyListReport(comp, 'log', log[1], ctx, row);
        const lone = (keysByLabel.get(formula.replace(/^"(.*)"$/, '$1').trim().toLowerCase()) || []).map(k => compByKey.get(k));
        if (lone.length === 1 && isLookup(lone[0])) {
            comp.calculateValue = lookupNameCalc(lone[0].key);
            comp.disabled = true;
            compileHints.push({ row, text: `Shows the name picked in ${lone[0].label} (read-only, updates live)` });
            return;
        }
        const { expr, problems } = translateFormula(formula, comp, keysByLabel, grids, 'data');
        applyCalculation(comp, expr, problems, row, `${comp.label} = ${formula}`);
    });
}

// [print: document] prints only the content, like a document: no boxes, stars, panel bars, header or page numbers
function cleanPdfRun(btn) {
    var root = btn.closest('.formio-form') || btn.closest('form') || document.body;
    var clone = root.cloneNode(true);
    var docMode = btn.getAttribute('data-mode') === 'document', firstValue = '';

    var src = root.querySelectorAll('input, textarea, select'), dst = clone.querySelectorAll('input, textarea, select');
    for (var i = 0; i < src.length && i < dst.length; i++) {
        var s = src[i], d = dst[i];
        if (s.type === 'checkbox' || s.type === 'radio') {
            if (s.checked) d.setAttribute('checked', 'checked'); else d.removeAttribute('checked');
        } else if (s.tagName === 'SELECT') {
            for (var j = 0; j < s.options.length; j++) if (s.options[j].selected && d.options[j]) d.options[j].setAttribute('selected', 'selected');
        } else if (s.tagName === 'TEXTAREA') {
            var box = document.createElement('div');
            box.className = docMode ? 'clean-doc-value' : 'form-control clean-pdf-text';
            box.textContent = s.value;
            d.parentNode.replaceChild(box, d);
        } else if (docMode && s.type !== 'hidden') {
            var val = document.createElement('div');
            val.className = 'clean-doc-value';
            if (s.getAttribute('style')) val.setAttribute('style', s.getAttribute('style'));
            val.textContent = s.value;
            d.parentNode.replaceChild(val, d);
            if (!firstValue && s.value.trim()) firstValue = s.value.trim();
        } else {
            d.setAttribute('value', s.value);
        }
    }

    var srcCanvas = root.querySelectorAll('canvas'), dstCanvas = clone.querySelectorAll('canvas');
    for (var k = 0; k < srcCanvas.length && k < dstCanvas.length; k++) {
        try {
            var img = document.createElement('img');
            img.src = srcCanvas[k].toDataURL('image/png');
            img.style.maxWidth = '100%';
            dstCanvas[k].parentNode.replaceChild(img, dstCanvas[k]);
        } catch (err) { }
    }

    clone.querySelectorAll('button, .no-print, .formio-errors, .invalid-feedback, .choices__button, .signature-pad-refresh').forEach(function (el) { el.remove(); });

    var heading = root.querySelector('.card-title, legend, h1, h2, h3');
    var title = ((docMode && firstValue) || (heading && heading.textContent) || document.title || 'Form').trim().replace(/\s+/g, ' ');
    var now = new Date();
    var stamp = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');
    var pdfName = (title + ' - ' + stamp).replace(/[\\/:*?"<>|]+/g, '-');
    var esc = function (t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
    var styles = Array.prototype.map.call(document.querySelectorAll('link[rel="stylesheet"], style'), function (n) { return n.outerHTML; }).join('');
    var css = 'body.clean-pdf { background: #fff; margin: 0; padding: 0; } ' +
        '.clean-pdf-header { display: flex; justify-content: space-between; align-items: baseline; border-bottom: 2px solid #333; padding-bottom: 6px; margin-bottom: 14px; font-size: 12px; } ' +
        '.clean-pdf-header strong { font-size: 16px; } ' +
        '.clean-pdf-text { height: auto; min-height: 38px; white-space: pre-wrap; } ' +
        '.form-group { break-inside: avoid; } ' +
        '* { -webkit-print-color-adjust: exact; print-color-adjust: exact; } ' +
        // Rich-text editor font sizes (their styles only load with the editor, which the print does not load)
        '.text-tiny { font-size: .7em; } .text-small { font-size: .85em; } .text-big { font-size: 1.4em; } .text-huge { font-size: 1.8em; } ' +
        (docMode
            ? '@page { size: portrait; margin: 0.75in 0.75in 0.25in; } ' +
              '.clean-doc * { orphans: 1; widows: 1; } ' +
              '.clean-doc .card { border: 0 !important; box-shadow: none !important; background: transparent !important; } ' +
              '.clean-doc .card-header { display: none !important; } .clean-doc .card-body { padding: 0 !important; } ' +
              '.clean-doc .form-control, .clean-doc .formio-editor-read-only-content { border: 0 !important; background: transparent !important; ' +
              'padding: 0 !important; box-shadow: none !important; height: auto !important; min-height: 0 !important; } ' +
              '.clean-doc .control-label--hidden { display: none !important; } .clean-doc .field-required::after { content: none !important; } ' +
              '.clean-doc .clean-doc-value { white-space: pre-wrap; padding: 0 !important; } ' +
              '.clean-doc .form-group, .clean-doc .card, .clean-doc .card-body { break-inside: auto !important; } '
            : '@page { margin: 0.5in; @bottom-right { content: "Page " counter(page) " of " counter(pages); font-size: 9pt; } } ');

    var frame = document.createElement('iframe');
    frame.style.cssText = 'position: fixed; right: 0; bottom: 0; width: 0; height: 0; border: 0; visibility: hidden;';
    document.body.appendChild(frame);
    var doc = frame.contentDocument;
    doc.open();
    doc.write('<!DOCTYPE html><html><head><meta charset="utf-8"><title>' + esc(pdfName) + '</title>' + styles +
        '<style>' + css + '</style></head><body class="clean-pdf' + (docMode ? ' clean-doc' : '') + '">' +
        (docMode ? '' : '<div class="clean-pdf-header"><strong>' + esc(title) + '</strong><span>Printed ' + esc(now.toLocaleString()) + '</span></div>') +
        '</body></html>');
    doc.close();
    doc.body.appendChild(doc.importNode(clone, true));

    var links = doc.querySelectorAll('link[rel="stylesheet"]'), waiting = links.length, done = false;
    var go = function () {
        if (done) return;
        done = true;
        var oldTitle = document.title;
        document.title = pdfName;
        frame.contentWindow.focus();
        frame.contentWindow.print();
        setTimeout(function () { document.title = oldTitle; }, 1000);
        setTimeout(function () { frame.remove(); }, 60000);
    };
    links.forEach(function (l) { l.addEventListener('load', function () { if (--waiting <= 0) go(); }); l.addEventListener('error', function () { if (--waiting <= 0) go(); }); });
    if (!waiting) setTimeout(go, 50);
    setTimeout(go, 3000);
}

function buildCleanPdfButton(text, mode) {
    const icon = '<svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" style="vertical-align:-2px;margin-right:6px;" aria-hidden="true">' +
        '<path d="M4 0h5.5L14 4.5V14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2zm5 1.5V5h3.5L9 1.5zM5 8h6v1H5V8zm0 2h6v1H5v-1zm0 2h4v1H5v-1z"/></svg>';
    const install = 'if (!window.__formioCleanPdf) {\n' +
        '  window.__formioCleanPdf = ' + cleanPdfRun.toString() + ';\n' +
        '  document.addEventListener("click", function (e) {\n' +
        '    var b = e.target.closest ? e.target.closest(".js-clean-pdf") : null;\n' +
        '    if (b) { e.preventDefault(); window.__formioCleanPdf(b); }\n' +
        '  });\n' +
        '}\nshow = true;';
    return {
        label: text, legend: '', key: generateSmartKey('cleanPdf'), type: 'fieldset',
        input: false, tableView: false, customClass: 'no-print',
        components: [
            { label: 'Clean PDF Installer', key: generateSmartKey('cleanPdfInstaller'), type: 'hidden',
                input: true, tableView: false, persistent: false, clearOnHide: false, customConditional: install },
            { label: text, key: generateSmartKey('cleanPdfButton'), type: 'htmlelement', tag: 'div', input: false, tableView: false,
                customConditional: 'show = !!(instance && instance.options && instance.options.readOnly);',
                content: '<div style="text-align:right;"><button type="button" class="btn btn-outline-primary btn-sm js-clean-pdf" ' +
                    (mode ? 'data-mode="' + mode + '" ' : '') +
                    'title="Creates a clean, print-ready PDF of this form (charts and signatures included). Choose Save as PDF in the print window.">' +
                    icon + escapeHtml(text) + '</button></div>' }
        ]
    };
}

// [copy] Title + <<< text >>>: a box with the text and a Copy button, shown on screen but never printed
function buildCopyBox(title, text) {
    const install = 'if (!window.__formioCopyBox) {\n' +
        '  window.__formioCopyBox = true;\n' +
        '  document.addEventListener("click", function (e) {\n' +
        '    var b = e.target.closest ? e.target.closest(".js-copy-box") : null;\n' +
        '    if (!b) return;\n' +
        '    e.preventDefault();\n' +
        '    var src = b.closest(".copy-box").querySelector(".copy-box-text"), text = src.innerText;\n' +
        '    var done = function () { b.textContent = "Copied!"; setTimeout(function () { b.textContent = "Copy"; }, 1500); };\n' +
        '    var fallback = function () { var r = document.createRange(); r.selectNodeContents(src); var s = getSelection(); s.removeAllRanges(); s.addRange(r); try { document.execCommand("copy"); done(); } catch (err) {} };\n' +
        '    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, fallback); else fallback();\n' +
        '  });\n' +
        '}\nshow = true;';
    return {
        label: title, legend: '', key: generateSmartKey('copyBox'), type: 'fieldset', input: false, tableView: false, customClass: 'no-print',
        components: [
            { label: 'Copy Box Installer', key: generateSmartKey('copyBoxInstaller'), type: 'hidden',
                input: true, tableView: false, persistent: false, clearOnHide: false, customConditional: install },
            { label: title, key: generateSmartKey('copyBoxView'), type: 'content', input: false, tableView: false,
                html: '<div class="copy-box card card-body bg-light"><div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:8px;">' +
                    '<b>' + escapeHtml(title) + '</b><button type="button" class="btn btn-primary btn-sm js-copy-box">Copy</button></div>' +
                    '<div class="copy-box-text" style="white-space:pre-wrap;font-size:0.9em;">' + escapeHtml(text) + '</div></div>' }
        ]
    };
}

// deep = true when the Confirm Photo Upload button runs it: adds a report of every place a photo could be
function diagRun(instance, keys, deep) {
    var root = instance && instance.root;
    if (!root || (instance.options && instance.options.readOnly)) return;
    var st = window.__formioDiagState || (window.__formioDiagState = { picked: [], batch: 0 });
    var dev = root.getComponent(keys.device), con = root.getComponent(keys.connection), pho = root.getComponent(keys.photos);
    if (!dev || !con || !pho) {
        if (!st.retry) st.retry = setTimeout(function () { st.retry = null; window.__formioDiag(instance, keys, deep); }, 500);
        return;
    }
    if (deep) st.deepOn = true;
    deep = deep || st.deepOn;
    var size = function (b) { return !b ? '0 KB' : b >= 1048576 ? (b / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(b / 1024)) + ' KB'; };
    var big = function (b) { return b >= 1073741824 ? (b / 1073741824).toFixed(1) + ' GB' : size(b); };

    if (!st.listening) {
        st.listening = true;
        var note = function (list) {
            var batch = ++st.batch, now = Date.now();
            if (list && list.length) st.lastPick = now;
            Array.prototype.forEach.call(list || [], function (f) {
                var rec = { name: f.name, size: f.size, t0: now, p0: window.performance ? performance.now() : 0, batch: batch };
                st.picked.push(rec);
                if (/^image\//.test(f.type) && window.URL && URL.createObjectURL) {
                    var img = new Image(), u = URL.createObjectURL(f);
                    img.onload = function () { rec.dims = img.naturalWidth + ' x ' + img.naturalHeight; URL.revokeObjectURL(u); };
                    img.onerror = function () { URL.revokeObjectURL(u); };
                    img.src = u;
                }
            });
            if (list && list.length) setTimeout(function () { window.__formioDiag(instance, keys); }, 2000);
        };
        document.addEventListener('change', function (e) { if (e.target && e.target.type === 'file') note(e.target.files); }, true);
        document.addEventListener('drop', function (e) { if (e.dataTransfer) note(e.dataTransfer.files); }, true);
    }

    if (!dev.dataValue && !st.gathering) {
        st.gathering = true;
        var n = navigator, ua = n.userAgent || '', uad = n.userAgentData;
        var high = uad && uad.getHighEntropyValues ? uad.getHighEntropyValues(['platformVersion', 'model', 'fullVersionList']).catch(function () { return null; }) : Promise.resolve(null);
        var store = n.storage && n.storage.estimate ? n.storage.estimate().catch(function () { return null; }) : Promise.resolve(null);
        Promise.all([high, store]).then(function (r) {
            var h = r[0] || {}, s = r[1], m, notShared = 'not shared by this browser';
            var browser = 'Unknown';
            var brand = (h.fullVersionList || []).filter(function (b) { return !/Not.?A.?Brand|Chromium/i.test(b.brand); })[0];
            if (brand) browser = brand.brand + ' ' + brand.version;
            else if ((m = ua.match(/Edg\w*\/([\d.]+)/))) browser = 'Edge ' + m[1];
            else if ((m = ua.match(/OPR\/([\d.]+)/))) browser = 'Opera ' + m[1];
            else if ((m = ua.match(/SamsungBrowser\/([\d.]+)/))) browser = 'Samsung Internet ' + m[1];
            else if ((m = ua.match(/(?:Firefox|FxiOS)\/([\d.]+)/))) browser = 'Firefox ' + m[1];
            else if ((m = ua.match(/(?:Chrome|CriOS)\/([\d.]+)/))) browser = 'Chrome ' + m[1];
            else if ((m = ua.match(/Version\/([\d.]+).*Safari/))) browser = 'Safari ' + m[1];
            var tablet = /iPad/.test(ua) || (/Macintosh/.test(ua) && n.maxTouchPoints > 1) || (/Android/.test(ua) && !/Mobile/.test(ua));
            var os = 'Unknown';
            if ((m = ua.match(/(?:iPhone|CPU) OS (\d+)_(\d+)/))) os = (tablet ? 'iPadOS ' : 'iOS ') + m[1] + '.' + m[2];
            else if (tablet && /Macintosh/.test(ua)) os = 'iPadOS';
            else if ((m = ua.match(/Android ([\d.]+)/))) os = 'Android ' + m[1];
            else if (/Windows/.test(ua)) os = h.platformVersion ? 'Windows ' + (parseInt(h.platformVersion, 10) >= 13 ? '11' : '10') : 'Windows 10 or 11';
            else if ((m = ua.match(/Mac OS X ([\d_]+)/))) os = 'macOS' + (h.platformVersion ? ' ' + h.platformVersion : '');
            else if (/CrOS/.test(ua)) os = 'ChromeOS';
            else if (/Linux/.test(ua)) os = 'Linux';
            var kind = tablet ? 'Tablet' : (uad ? uad.mobile : /Mobi|iPhone|Android/.test(ua)) ? 'Phone' : 'Desktop / laptop';
            var gpu = notShared;
            try {
                var gl = document.createElement('canvas').getContext('webgl');
                var ext = gl && gl.getExtension('WEBGL_debug_renderer_info');
                if (gl) gpu = gl.getParameter(ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER);
            } catch (err) {}
            var now = new Date(), zone = '';
            try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (err) {}
            dev.setValue([
                'Tested:      ' + now.toLocaleString() + (zone ? ' (' + zone + ')' : ''),
                'Browser:     ' + browser,
                'System:      ' + os,
                'Device:      ' + kind + (h.model ? ' (' + h.model + ')' : ''),
                'Screen:      ' + screen.width + ' x ' + screen.height + ', window ' + innerWidth + ' x ' + innerHeight + ', pixel ratio ' + (window.devicePixelRatio || 1),
                'Touch:       ' + (n.maxTouchPoints > 0 ? 'yes' : 'no'),
                'CPU cores:   ' + (n.hardwareConcurrency || notShared),
                'Memory:      ' + (n.deviceMemory ? 'about ' + n.deviceMemory + ' GB (rounded by the browser)' : notShared),
                'Graphics:    ' + gpu,
                'Language:    ' + (n.language || notShared),
                'Cookies:     ' + (n.cookieEnabled ? 'on' : 'off')
            ].join('\n'));
            var c = n.connection || n.mozConnection || n.webkitConnection;
            con.setValue([
                'Status:      ' + (n.onLine ? 'Online' : 'OFFLINE'),
                'Type:        ' + (c && c.effectiveType ? c.effectiveType + (c.type ? ' (' + c.type + ')' : '') : notShared),
                'Est. speed:  ' + (c && c.downlink ? c.downlink + ' Mbps (browser estimate, rounded)' : notShared),
                'Round trip:  ' + (c && c.rtt ? c.rtt + ' ms' : notShared),
                'Data saver:  ' + (c && 'saveData' in c ? (c.saveData ? 'ON' : 'off') : notShared),
                'Storage:     ' + (s && s.quota ? big(s.usage || 0) + ' used of ' + big(s.quota) + ' allowed' : notShared)
            ].join('\n'));
            st.gathering = false;
        });
    }

    if (!st.picked.length && !deep) return;
    // Photos are found two ways: Form.io's file shape (name + size), or any field whose value mentions a picked file's name
    var own = {};
    own[keys.device] = own[keys.connection] = own[keys.photos] = true;
    var plain = ['textfield', 'textarea', 'number', 'currency', 'email', 'phoneNumber', 'datetime', 'day', 'time', 'radio', 'select',
        'selectboxes', 'checkbox', 'signature', 'hidden', 'button', 'content', 'htmlelement', 'file'];
    var short = function (s) { return String(s).replace(/[?#].*$/, '').slice(0, 90); };
    var shape = function (v) {
        if (Array.isArray(v)) return 'list of ' + v.length + (v.length ? ', first: ' + shape(v[0]) : '');
        if (v && typeof v === 'object') return 'object with ' + Object.keys(v).slice(0, 12).join(', ');
        if (typeof v === 'string') return 'text "' + short(v) + '"';
        return typeof v + ' ' + String(v);
    };
    var list = [], byName = [], fields = [];
    root.everyComponent(function (c) {
        var v = c.dataValue, comp = c.component || {};
        if (own[comp.key] || v === undefined || v === null || v === '' || v === false) return;
        if (Array.isArray(v) && v.length && v.every(function (x) { return x && typeof x === 'object' && (x.name || x.originalName) && 'size' in x; })) {
            list = list.concat(v);
            if (deep) fields.push('  ' + (comp.label || comp.key) + ' [' + comp.type + ']: ' + v.length + ' file(s), found');
            return;
        }
        var s = '';
        try { s = typeof v === 'string' ? v : JSON.stringify(v); } catch (err) {}
        var hit = false;
        st.picked.forEach(function (p) {
            if (s && (s.indexOf(p.name) !== -1 || s.indexOf(encodeURIComponent(p.name)) !== -1)) {
                hit = true;
                if (!byName.some(function (b) { return b.name === p.name; })) byName.push({ name: p.name, size: p.size });
            }
        });
        if (deep && (hit || plain.indexOf(comp.type) === -1)) {
            fields.push('  ' + (comp.label || comp.key) + ' [' + comp.type + ']: ' + shape(v) + (hit ? '  <- holds a picked photo' : ''));
        }
    });
    byName.forEach(function (b) {
        if (!list.some(function (f) { return (f.originalName || f.name) === b.name; })) list.push(b);
    });
    var now = Date.now(), lines = [], total = 0, largest = null, batches = {}, pending = st.picked.slice();
    list.forEach(function (f, i) {
        var name = f.originalName || f.name || 'file';
        var rec = null;
        for (var j = 0; j < pending.length; j++) if (pending[j].name === name && (!f.size || pending[j].size === f.size)) { rec = pending.splice(j, 1)[0]; break; }
        var bytes = f.size || (rec && rec.size) || 0;
        total += bytes;
        if (!largest || bytes > largest.bytes) largest = { name: name, bytes: bytes };
        var took = '';
        if (rec) {
            if (!rec.t1) rec.t1 = now;
            var b = batches[rec.batch] || (batches[rec.batch] = { bytes: 0, t0: rec.t0, t1: rec.t1 });
            b.bytes += bytes; b.t1 = Math.max(b.t1, rec.t1);
            took = '  uploaded in ' + ((rec.t1 - rec.t0) / 1000).toFixed(1) + ' s';
        }
        lines.push((i + 1) + '. ' + name + '  ' + size(bytes) + (rec && rec.dims ? '  ' + rec.dims : '') + took);
    });
    var timedBytes = 0, timedMs = 0;
    Object.keys(batches).forEach(function (k) { timedBytes += batches[k].bytes; timedMs += batches[k].t1 - batches[k].t0; });
    var head = ['Photos:      ' + list.length + ', ' + size(total) + ' in all' + (largest ? ', largest ' + largest.name + ' (' + size(largest.bytes) + ')' : '')];
    if (timedMs > 0) head.push('Upload:      ' + size(timedBytes) + ' in ' + (timedMs / 1000).toFixed(1) + ' s = ' + (timedBytes * 8 / (timedMs / 1000) / 1e6).toFixed(1) + ' Mbps');
    if (pending.length) head.push('Not uploaded: ' + pending.map(function (p) { return p.name; }).join(', ') + ' (failed, removed, or still uploading)');
    // Keep looking for up to 2 minutes after a pick, in case the photo field finishes without telling the form
    if (pending.length && Date.now() - (st.lastPick || 0) < 120000 && !st.poll) {
        st.poll = setTimeout(function () { st.poll = null; window.__formioDiag(instance, keys); }, 2000);
    }
    var deepLines = [];
    if (deep) {
        deepLines.push('', 'Confirm Photo Upload, ' + new Date().toLocaleTimeString() + ':');
        deepLines.push('Picked:       ' + (st.picked.length ? st.picked.map(function (p) { return p.name + ' (' + size(p.size) + ')'; }).join(', ') : 'no photo picked yet'));
        deepLines.push('Photo fields:' + (fields.length ? '' : ' none found'));
        deepLines = deepLines.concat(fields);
        var t0 = st.picked.length ? Math.min.apply(null, st.picked.map(function (p) { return p.p0 || 0; })) : 0;
        var reqs = [];
        try { reqs = performance.getEntriesByType('resource').filter(function (e) { return e.startTime >= t0 && /xmlhttprequest|fetch/.test(e.initiatorType); }); } catch (err) {}
        var slow = reqs.reduce(function (a, e) { return !a || e.duration > a.duration ? e : a; }, null);
        var host = '';
        try { host = slow ? new URL(slow.name).host : ''; } catch (err) {}
        deepLines.push('Requests:     ' + reqs.length + ' since the first pick' + (slow ? ', longest ' + (slow.duration / 1000).toFixed(1) + ' s' + (host ? ' (' + host + ')' : '') : ''));
        var imgs = root.element ? Array.prototype.filter.call(root.element.querySelectorAll('img'), function (im) { return im.naturalWidth > 0; }) : [];
        var big = imgs.reduce(function (a, im) { return !a || im.naturalWidth * im.naturalHeight > a.naturalWidth * a.naturalHeight ? im : a; }, null);
        deepLines.push('Previews:     ' + imgs.length + ' image(s) shown on the form' + (big ? ', largest ' + big.naturalWidth + ' x ' + big.naturalHeight : ''));
    }
    var text = head.concat(lines.length ? [''].concat(lines) : [], deepLines).join('\n');
    if (pho.dataValue !== text) pho.setValue(text);
}

function buildDiagnostics(title) {
    const keys = { photos: generateSmartKey('diagPhotoResults'), device: generateSmartKey('diagDevice'), connection: generateSmartKey('diagConnection') };
    const install = 'if (!window.__formioDiag) window.__formioDiag = ' + diagRun.toString() + ';\n' +
        'window.__formioDiag(instance, ' + JSON.stringify(keys) + ');\nshow = true;';
    const report = (label, key, rows) => ({ label, key, type: 'textarea', input: true, tableView: false, disabled: true, autoExpand: true,
        rows, placeholder: 'Fills in by itself', customClass: 'text-monospace font-monospace' });
    return {
        title, label: title, legend: title, key: generateSmartKey(title), type: 'fieldset', input: false, tableView: false,
        components: [
            { label: 'Notice', key: generateSmartKey('diagNotice'), type: 'content', input: false, tableView: false,
                html: '<p>This section records your device, browser and connection details, plus the size and upload time of the photos you add, to help troubleshoot uploads. Nothing else is collected.</p>' },
            { label: 'Test Photos', key: generateSmartKey('diagPhotos'), type: 'file', input: true, tableView: false, multiple: true, image: true,
                description: 'Add a few typical photos, the way you normally would.' },
            { label: 'Confirm Photo Upload', key: generateSmartKey('diagConfirm'), type: 'button', action: 'custom', input: true, tableView: false,
                persistent: false, theme: 'primary', customClass: 'no-print',
                description: 'Press when your photos look uploaded. It checks every field and adds what it finds to Photo Upload Results.',
                custom: 'if (window.__formioDiag) window.__formioDiag(instance, ' + JSON.stringify(keys) + ', true);' },
            report('Photo Upload Results', keys.photos, 3),
            report('Device', keys.device, 11),
            report('Connection', keys.connection, 6),
            { label: 'Diagnostics Installer', key: generateSmartKey('diagInstaller'), type: 'hidden',
                input: true, tableView: false, persistent: false, clearOnHide: false, customConditional: install }
        ]
    };
}

// [selfcheck]: lists things in the live form that can blank an entry card or lose answers
function selfCheckRun(instance, reportKey) {
    var root = instance && instance.root;
    if (!root || (instance.options && instance.options.readOnly)) return; // viewing an entry: nothing to check
    var st = window.__formioSelfCheckState || (window.__formioSelfCheckState = {});
    clearTimeout(st.timer);
    st.timer = setTimeout(function () {
        var report = root.getComponent(reportKey);
        if (!report) return;
        var schema = ((root.form || root._form || {}).components) || [];
        var problems = [], notes = [], count = 0;
        var seen = {}, allKeys = {}, gridCols = {}, conditions = [], dataRefs = [];
        var whereOf = typeof WeakMap === 'function' ? new WeakMap() : null;
        var SCOPES = { editgrid: 1, datagrid: 1, container: 1, tree: 1, datamap: 1, form: 1 };
        var name = function (c) {
            var where = whereOf && whereOf.get(c);
            return (where ? where + ' > ' : '') + '"' + (c.label || c.legend || c.title || c.type || 'component') + '"' + (c.key ? ' [' + c.key + ']' : '');
        };
        var CODE_ARGS = 'data, row, instance, value, show, valid, component, util, utils, moment, _, input, form, submission, rowIndex, event';
        var DATA_REF = /\bdata\s*(?:\.\s*([A-Za-z_$][\w$]*)|\[\s*['"]([^'"]+)['"]\s*\])/g;
        var checkCode = function (c, what, code) {
            if (!code || typeof code !== 'string') return;
            try { new Function(CODE_ARGS, code); } catch (e) { problems.push(name(c) + ': ' + what + ' has a code error (' + e.message + '). Form.io may stop drawing the form or the entry card here.'); }
            var m;
            DATA_REF.lastIndex = 0;
            while ((m = DATA_REF.exec(code))) dataRefs.push({ c: c, what: what, key: m[1] || m[2] });
        };
        var ODD = /[\u2018\u2019\u201C\u201D\u2013\u2014\u00A0\u2026\u200B\u200C\u200D\uFEFF]/;

        var walk = function (list, scope, noPrint, where) {
            (list || []).forEach(function (c) {
                if (!c || typeof c !== 'object') return;
                if (/^selfcheck/i.test(c.key || '')) return; // this checker
                count++;
                if (whereOf) whereOf.set(c, where);
                if (c.label === undefined || c.label === null || c.label === '') {
                    problems.push((where ? where + ' > ' : '') + 'A ' + (c.type || 'component') + (c.key ? ' [' + c.key + ']' : '') + ' has no label. Some viewers crash on this and show a blank entry card.');
                }
                if (!c.key) { if (c.input) problems.push(name(c) + ' has no key, so its answer can\'t be saved.'); }
                else {
                    if (!/^[A-Za-z_][A-Za-z0-9_-]*$/.test(c.key)) problems.push(name(c) + ': the key has spaces, periods or symbols, which can misplace its answer.');
                    var id = scope + '|' + c.key;
                    if (seen[id]) problems.push(name(c) + ' has the same key as ' + seen[id] + '. Only one of them keeps its answer.');
                    else seen[id] = name(c);
                    allKeys[c.key] = true;
                }
                var cond = c.conditional || {};
                if (cond.when) conditions.push({ c: c, when: String(cond.when) });
                if ((cond.when || cond.json || c.customConditional) && c.input && c.clearOnHide !== false && c.type !== 'hidden') {
                    notes.push(name(c) + ' can be hidden by a condition, and its answer is erased when it is (clearOnHide).');
                }
                checkCode(c, 'Custom Conditional', c.customConditional);
                checkCode(c, 'Calculated Value', c.calculateValue);
                checkCode(c, 'Custom Default Value', c.customDefaultValue);
                checkCode(c, 'Custom Validation', c.validate && c.validate.custom);
                if (c.type === 'button' && c.action === 'custom') checkCode(c, 'Button action', c.custom);
                (c.logic || []).forEach(function (l, li) {
                    var label = 'Logic ' + (l && l.name ? '"' + l.name + '"' : (li + 1));
                    if (l && l.trigger && l.trigger.type === 'javascript') checkCode(c, label + ' trigger', l.trigger.javascript);
                    ((l && l.actions) || []).forEach(function (a) {
                        if (a && a.type === 'value') checkCode(c, label + ' value action', a.value);
                        if (a && a.type === 'customAction') checkCode(c, label + ' custom action', a.customAction);
                    });
                });
                if (c.input && c.persistent === false && c.type !== 'hidden' && c.type !== 'button') notes.push(name(c) + ' is set not to save its answer (persistent: false).');
                if ((c.type === 'radio' || c.type === 'selectboxes') && !(c.values || []).length) problems.push(name(c) + ' has no choices.');
                if (c.type === 'select' && c.dataSrc === 'values' && !((c.data && c.data.values) || []).length) problems.push(name(c) + ' is a dropdown with no choices.');
                var html = c.type === 'content' ? c.html : c.type === 'htmlelement' ? c.content : '';
                if (html && !noPrint && !/\{%|\{\{/.test(html)) {
                    var rich = String(html).match(/<\s*(?!\/?(?:b|br|p|strong|i|em|u)\b)\/?[a-z][a-z0-9]*/gi);
                    if (rich) notes.push(name(c) + ' uses richer HTML (' + rich.map(function (t) { return t.replace(/[<\/\s]/g, '').toLowerCase(); }).filter(function (t, i, a) { return a.indexOf(t) === i; }).slice(0, 4).join(', ') + '). Some PDF exports hang on it; <b> and <br> are safest.');
                }
                if (ODD.test(c.label || '')) notes.push(name(c) + ': the label has curly quotes, long dashes, special spaces or invisible characters, which Form.io can garble.');

                var inner = SCOPES[c.type] && c.key ? c.key : scope;
                var np = noPrint || /\bno-print\b/.test(c.customClass || ''); // e.g. [print]: never in a PDF
                var title = ['panel', 'fieldset', 'editgrid', 'datagrid', 'well'].indexOf(c.type) >= 0 ? (c.title || c.legend || c.label || '') : '';
                var here = title ? (where ? where + ' > ' : '') + title : where;
                if ((c.type === 'editgrid' || c.type === 'datagrid') && c.key) gridCols[c.key] = {};
                var kids = function (l, w) {
                    walk(l, inner, np, w);
                    if (gridCols[c.key]) (l || []).forEach(function (k) { if (k && k.key) gridCols[c.key][k.key] = true; });
                };
                if (c.type === 'tabs') (c.components || []).forEach(function (tab) { kids(tab && tab.components, tab && tab.label ? (here ? here + ' > ' : '') + tab.label : here); });
                else kids(c.components, here);
                (c.columns || []).forEach(function (col) { kids(col && col.components, here); });
                if (Array.isArray(c.rows)) c.rows.forEach(function (r) { (r || []).forEach(function (cell) { kids(cell && cell.components, here); }); });
            });
        };
        walk(schema, '', false, '');

        conditions.forEach(function (x) {
            var key = x.when.split('.').pop();
            if (!allKeys[key]) problems.push(name(x.c) + ' shows or hides based on [' + x.when + '], which isn\'t in this form, so it may never show.');
        });
        var refSeen = {};
        dataRefs.forEach(function (x) {
            var id = x.what + '|' + x.key + '|' + (x.c.key || '');
            if (allKeys[x.key] || refSeen[id]) return;
            refSeen[id] = true;
            problems.push(name(x.c) + ': ' + x.what + ' uses [' + x.key + '], which isn\'t in this form, so it may not work.');
        });

        // Answers saved under keys this form no longer has: they exist but never show on the entry card
        var data = root.data || (root.submission && root.submission.data) || {};
        Object.keys(data).forEach(function (k) {
            if (k === 'submit' || /^selfcheck/i.test(k)) return;
            if (!allKeys[k]) problems.push('This entry has an answer saved under [' + k + '], but no field in the form has that key. It won\'t show on the entry card (a field was renamed or re-keyed).');
            else if (gridCols[k] && Array.isArray(data[k])) {
                var lost = {};
                data[k].forEach(function (row) { Object.keys(row || {}).forEach(function (rk) { if (!gridCols[k][rk]) lost[rk] = true; }); });
                Object.keys(lost).forEach(function (rk) { problems.push('Rows of [' + k + '] have answers under [' + rk + '], which isn\'t a column of that grid any more. They won\'t show.'); });
            }
        });

        var lines = [];
        if (!problems.length && !notes.length) lines.push('No problems found (' + count + ' components checked).');
        else {
            lines.push(problems.length + ' problem' + (problems.length === 1 ? '' : 's') + ', ' + notes.length + ' note' + (notes.length === 1 ? '' : 's') + ' (' + count + ' components checked)');
            if (problems.length) { lines.push('', 'PROBLEMS: can blank the entry card or lose answers'); problems.forEach(function (p, i) { lines.push((i + 1) + '. ' + p); }); }
            if (notes.length) { lines.push('', 'NOTES: worth a look, often intended'); notes.forEach(function (n) { lines.push('- ' + n); }); }
        }
        var text = lines.join('\n');
        if (report.dataValue !== text) {
            report.setValue(text);
            if (window.console) console.info('[Form Self-Check]\n' + text);
        }
    }, 300);
}

function buildSelfCheck(title) {
    const reportKey = generateSmartKey('selfCheckReport');
    const install = 'if (!window.__formioSelfCheck) window.__formioSelfCheck = ' + selfCheckRun.toString() + ';\n' +
        'window.__formioSelfCheck(instance, ' + JSON.stringify(reportKey) + ');\nshow = true;';
    return {
        label: title, legend: title, key: generateSmartKey('selfCheck'), type: 'fieldset', input: false, tableView: false, customClass: 'no-print',
        components: [
            { label: 'Self-Check Report', key: reportKey, type: 'textarea', input: true, tableView: false, persistent: false, disabled: true,
                autoExpand: true, rows: 3, placeholder: 'Checking...', customClass: 'text-monospace font-monospace',
                description: 'Finds things that can blank an entry card or lose answers. Nothing here is saved. Remove before going live.' },
            { label: 'Self-Check Installer', key: generateSmartKey('selfCheckInstaller'), type: 'hidden',
                input: true, tableView: false, persistent: false, clearOnHide: false, customConditional: install }
        ]
    };
}

function allFieldsRun(instance, showBlanks) {
    var root = instance && instance.root;
    if (!root) return '';
    if (instance.options && instance.options.readOnly) return instance.dataValue || '';
    var esc = function (t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
    var text = function (html) { var d = document.createElement('div'); d.innerHTML = String(html == null ? '' : html); return (d.textContent || '').trim(); };
    var out = [], pending = [];
    var heading = function (level, title) {
        pending = pending.filter(function (p) { return p.level < level; });
        if (title) pending.push({ level: level, title: title });
    };
    var line = function (label, answer) {
        pending.forEach(function (p) { out.push('<br><b>' + esc(p.title) + '</b><br>'); });
        pending = [];
        out.push('<b>' + esc(label) + ':</b> ' + answer + '<br>');
    };
    var answerOf = function (c) {
        var comp = c.component, v = c.dataValue;
        var empty = v === undefined || v === null || v === '' || v === false || (Array.isArray(v) && !v.length) ||
            (typeof v === 'object' && !Array.isArray(v) && !Object.keys(v).some(function (k) { return v[k]; }));
        if (empty) return null;
        if (comp.type === 'signature') return 'Signed';
        if (comp.type === 'checkbox') return 'Checked';
        if (comp.type === 'file') {
            var images = v.every(function (f) { return /^image\//.test(f.type || '') || /\.(jpe?g|png|gif|heic|webp)$/i.test(f.originalName || f.name || ''); });
            return v.length + (images ? ' photo' : ' file') + (v.length === 1 ? '' : 's');
        }
        if (comp.type === 'editgrid' || comp.type === 'datagrid') {
            var cols = comp.components || [];
            return v.map(function (row, i) {
                return '<br>' + (i + 1) + '. ' + cols.filter(function (k) { return row[k.key] !== undefined && row[k.key] !== ''; })
                    .map(function (k) { return esc(k.label) + ': ' + esc(row[k.key]); }).join('; ');
            }).join('');
        }
        var shown = '';
        try { shown = text(c.getView(v)); } catch (e) { shown = typeof v === 'object' ? JSON.stringify(v) : String(v); }
        return esc(shown).replace(/\r?\n/g, '<br>');
    };
    var walk = function (list, level) {
        (list || []).forEach(function (c) {
            if (!c || !c.component || c === instance) return;
            var comp = c.component, type = comp.type;
            if (c.visible === false) return;
            var kids = (type === 'editgrid' || type === 'datagrid') ? null : c.components;
            if (Array.isArray(kids) && kids.length) {
                var title = type === 'fieldset' ? comp.legend : (type === 'panel' ? comp.title : '');
                heading(level, title);
                walk(kids, title ? level + 1 : level);
                heading(level, null);
                return;
            }
            if (type === 'htmlelement' && (/^h[1-6]$/.test(comp.tag || '') || (comp.properties && comp.properties.repeatHeader))) {
                heading(level, text(comp.content));
                return;
            }
            if (!comp.input || ['button', 'hidden', 'content', 'htmlelement'].indexOf(type) !== -1 || comp.persistent === false) return;
            if (/^addAnother_/.test(comp.key)) return;
            var answer = answerOf(c);
            if (answer === null && !showBlanks) return;
            line(text(comp.label) || comp.key, answer !== null ? answer : type === 'checkbox' ? 'Not checked' : '-');
        });
    };
    walk(root.pages && root.pages.length ? root.pages : root.components, 1);
    return out.join('');
}

const allFieldsHidden = new WeakMap();
const allFieldsCalc = (showBlanks) =>
    'if (!window.__formioAllFields) window.__formioAllFields = ' + allFieldsRun.toString() + ';\n' +
    'value = window.__formioAllFields(instance, ' + (showBlanks ? 'true' : 'false') + ');';

function buildAllFields(title) {
    const dataKey = generateSmartKey('allFields');
    const hidden = { label: title + ' (data)', key: dataKey, type: 'hidden', input: true, tableView: false, clearOnHide: false,
        calculateValue: allFieldsCalc(false) };
    const wrapper = {
        label: title, legend: '', key: generateSmartKey(title), type: 'fieldset', input: false, tableView: false,
        components: [
            hidden,
            { label: title, key: generateSmartKey('allFieldsView'), type: 'content', input: false, tableView: false, refreshOnChange: true,
                html: '<b>' + escapeHtml(title) + '</b><br>{{ data.' + dataKey + ' }}' }
        ]
    };
    allFieldsHidden.set(wrapper, hidden);
    return wrapper;
}

// Quiz: "-* Answer" marks the correct choice, "? text" explains it. After submit, the entry shows the score,
// each answer, the correct one and the explanation. The answer key lives in the calculated fields below.
function quizRun(data, K, mode) {
    var miss = 0, secs = [], rows = [];
    K.forEach(function (x, i) {
        var v = data[x.k], ok = v !== undefined && v !== null && v !== '' && String(v) === String(x.a);
        if (!ok) miss++;
        if (mode !== 'html') return;
        var s = secs[x.s] || (secs[x.s] = { right: 0, total: 0 });
        s.total++; if (ok) s.right++;
        rows.push({ s: x.s, html: '<div class="mb-3"><b>' + (i + 1) + '. ' + x.q + '</b> ' +
            (ok ? '<span class="badge badge-success bg-success">Correct</span>' : '<span class="badge badge-danger bg-danger">Missed</span>') +
            '<br>Your answer: ' + (x.l[v] !== undefined ? x.l[v] : '<i>(no answer)</i>') +
            (ok ? '' : '<br>Correct answer: <b>' + x.c + '</b>') +
            (x.e ? '<br><i>' + x.e + '</i>' : '') + '</div>' });
    });
    if (mode === 'missed') return miss;
    var pct = K.length ? Math.round((K.length - miss) / K.length * 100) : 0;
    if (mode === 'score') return pct;
    var out = ['<h4>Quiz Results</h4><p class="lead"><b>Score: ' + pct + '%</b> &nbsp; ' + miss + ' missed of ' + K.length + '</p>'];
    var names = K.names || [];
    if (names.length > 1) out.push('<p>' + names.map(function (n, j) { var s = secs[j] || { right: 0, total: 0 }; return n + ': ' + s.right + ' of ' + s.total; }).join('<br>') + '</p>');
    var last = -1;
    rows.forEach(function (r) {
        if (names.length > 1 && r.s !== last) { out.push('<hr><h5>' + names[r.s] + '</h5>'); last = r.s; }
        out.push(r.html);
    });
    return out.join('');
}

function buildQuizResults(items, sectionNames) {
    const K = items.map(it => {
        const choices = choicesOf(it.comp);
        const labelOf = (o) => escapeHtml(String(plainLabel(o.label)));
        const right = choices.find(o => o.value === it.answer);
        return { k: it.comp.key, a: it.answer, s: it.section, q: escapeHtml(it.comp.label || ''), c: right ? labelOf(right) : escapeHtml(String(it.answer)),
            e: escapeHtml(it.explain || ''), l: Object.fromEntries(choices.map(o => [o.value, labelOf(o)])) };
    });
    const answers = K.map(x => ({ k: x.k, a: x.a }));
    const calc = (list, mode, names) => 'var K = ' + JSON.stringify(list) + ';\n' + (names ? 'K.names = ' + JSON.stringify(names) + ';\n' : '') +
        'value = (' + quizRun.toString() + ')(data, K, ' + JSON.stringify(mode) + ');';
    const resultsKey = generateSmartKey('quizResults');
    return [
        { label: 'Quiz Score %', key: generateSmartKey('quizScore'), type: 'hidden', input: true, tableView: true, clearOnHide: false, calculateValue: calc(answers, 'score') },
        { label: 'Quiz Missed', key: generateSmartKey('quizMissed'), type: 'hidden', input: true, tableView: true, clearOnHide: false, calculateValue: calc(answers, 'missed') },
        { label: 'Quiz Results (data)', key: resultsKey, type: 'hidden', input: true, tableView: false, clearOnHide: false,
            calculateValue: calc(K, 'html', sectionNames.map(escapeHtml)) },
        { label: 'Quiz Results', key: generateSmartKey('quizResultsView'), type: 'content', input: false, tableView: false, refreshOnChange: true,
            customConditional: 'show = !!(instance && instance.options && instance.options.readOnly);',
            html: '<div>{{ data.' + resultsKey + ' }}</div>' }
    ];
}

const CHART_COLORS = ['primary', 'success', 'info', 'secondary', 'dark', 'warning', 'danger'];
const chartOf = new WeakMap();
const escapeHtml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function buildChart(title, itemsStr) {
    const chart = { type: 'htmlelement', tag: 'div', label: title || 'Chart', key: generateSmartKey(title || 'chart'),
        input: false, tableView: false, refreshOnChange: true, content: '' };
    chartOf.set(chart, itemsStr || '');
    return chart;
}

function chartHtml(title, setupJs) {
    return `{% ${setupJs}
var total = 0, max = 0;
items.forEach(function (i) { i.v = Number(i.v) || 0; if (i.v > 0) { total += i.v; if (i.v > max) max = i.v; } }); %}
<div style="font-weight:600;margin-bottom:8px;">${escapeHtml(title)}</div>
{% if (!items.length) { %}<div style="color:#6c757d;">Nothing to chart yet.</div>{% } %}
{% items.forEach(function (i) {
    var w = max > 0 && i.v > 0 ? i.v / max * 100 : 0;
    var pct = total > 0 && i.v > 0 ? Math.round(i.v / total * 100) : 0;
    var amt = i.m ? i.v.toLocaleString('en-US', { style: 'currency', currency: 'USD' }) : i.v.toLocaleString('en-US'); %}
<div style="display:flex;align-items:center;margin:4px 0;">
  <div style="width:30%;padding-right:8px;">{{ i.l }}</div>
  <div style="flex:1;background:#e9ecef;border-radius:4px;height:18px;overflow:hidden;"><div class="bg-{{ i.c }}" style="width:{{ w }}%;height:100%;"></div></div>
  <div style="width:30%;padding-left:8px;text-align:right;white-space:nowrap;">{{ amt }} ({{ pct }}%)</div>
</div>
{% }); %}`;
}

function resolveCountByChart(comp, target, grids, compByKey, row) {
    const { matches, col } = findGridColumn(target, grids);
    if (matches.length !== 1) {
        compileWarnings.push({ row, text: matches.length ? `Chart problem: "${target}" is a column in ${matches.length} grids; write COUNT BY(Grid Name.${target})`
            : `Chart problem: COUNT BY: no grid column "${target}"` });
        comp.content = chartHtml(comp.label, 'var items = [];');
        return;
    }
    const grid = matches[0], column = compByKey.get(grid.cols.get(col));
    const choices = choicesOf(column).map(o => ({ l: plainLabel(o.label), v: o.value }));
    if (!choices.length) {
        compileWarnings.push({ row, text: `Chart problem: COUNT BY needs a radio or select column with choices; "${column.label}" is a ${column.type}` });
        comp.content = chartHtml(comp.label, 'var items = [];');
        return;
    }
    comp.content = chartHtml(comp.label,
`var rows = data.${grid.key} || [], colors = ${JSON.stringify(CHART_COLORS)};
var items = ${JSON.stringify(choices)}.map(function (c) {
    return { l: c.l, v: rows.filter(function (r) { var x = r.${column.key}; return Array.isArray(x) ? x.indexOf(c.v) !== -1 : x === c.v; }).length };
}).filter(function (i) { return i.v > 0; }).sort(function (a, b) { return b.v - a.v; });
items.forEach(function (i, n) { i.m = false; i.c = colors[n % colors.length]; });`);
    compileHints.push({ row, text: `Chart: how many rows picked each ${column.label} (most frequent first, zero counts hidden, updates live)` });
}

function resolveCharts(pending, rootComponents) {
    const { keysByLabel, outputKeys, compByKey, grids } = buildLabelIndex(rootComponents);
    pending.forEach(({ comp, itemsStr, row }) => {
        if (!outputKeys.has(comp.key)) {
            compileWarnings.push({ row, text: "Charts inside a [repeat] or grid row aren't supported: ignored" });
            return;
        }
        const countBy = itemsStr.trim().match(/^COUNT\s+BY\(\s*"?([^")]*)"?\s*\)$/i);
        if (countBy) return resolveCountByChart(comp, countBy[1].trim(), grids, compByKey, row);
        const problems = [];
        const items = (itemsStr.match(/("[^"]*"|[^,])+/g) || []).map(s => s.trim()).filter(Boolean).map((text, i) => {
            const { expr, problems: p } = translateFormula(text, comp, keysByLabel, grids, 'data');
            problems.push(...p);
            const sum = text.match(/^SUM\(\s*"?([^")]*)"?\s*\)$/i);
            let label = sum ? sum[1].trim() : text.replace(/^"|"$/g, '');
            const keyMatch = expr.match(sum ? /\br\.(\w+)\)/ : /\bdata\.(\w+)\)/);
            const source = keyMatch && compByKey.get(keyMatch[1]);
            if (source && !['number', 'currency'].includes(source.type)) problems.push(`"${label}" is a ${source.type}, not a number or currency field`);
            if (source && source.label) label = sum ? `${source.label} (total)` : source.label;
            return { label, expr, money: !!source && source.type === 'currency', color: CHART_COLORS[i % CHART_COLORS.length] };
        });
        if (items.length === 0) problems.push('list the fields to chart: [chart: Field One, Field Two] Title');

        const itemsJs = items.map(it => `{ l: ${JSON.stringify(it.label)}, v: ${it.expr}, m: ${it.money}, c: "${it.color}" }`).join(',\n');
        comp.content = chartHtml(comp.label, `var items = [\n${itemsJs}\n];`);
        if (problems.length) compileWarnings.push({ row, text: 'Chart problem: ' + problems.join('; ') });
        else compileHints.push({ row, text: `Chart: ${items.map(it => it.label).join(', ')} (bars + % of total, updates live)` });
    });
}

function setShowWhen(comp, text, row, findKeys, getComp, scope) {
    const warn = (t) => compileWarnings.push({ row, text: 'Show when: ' + t });
    const m = text.match(/^\s*"?([^"=]+?)"?\s*=\s*"?(.*?)"?\s*$/);
    if (!m || !m[2]) return warn('write it as ~showWhen: Field Label = Value');
    const label = m[1].trim(), wanted = m[2].trim();
    const keys = findKeys(label);
    if (keys.length === 0) return warn(`no field labeled "${label}"${scope ? scope.replace(/^ \(in/, ' in') : ''}`);
    if (keys.length > 1) return warn(`"${label}" matches ${keys.length} fields; labels used in showWhen must be unique`);
    if (keys[0] === comp.key) return warn(`"${label}" is this field itself`);
    const source = getComp(keys[0]);
    const choices = choicesOf(source);
    let eq = wanted;
    if (choices.length) {
        const choice = choices.find(o => String(plainLabel(o.label)).toLowerCase() === wanted.toLowerCase() || String(o.value) === wanted);
        if (!choice) return warn(`"${wanted}" isn't one of ${source.label}'s choices`);
        eq = choice.value;
    }
    comp.conditional = { show: true, when: keys[0], eq };
    compileHints.push({ row, text: `Shows only when ${source.label} = ${wanted}${scope}` });
}

function showWhenInRepeat(comp, text, row, repeat) {
    const siblings = repeat.components;
    setShowWhen(comp, text, row,
        (label) => siblings.filter(c => c.input && (c.label || '').trim().toLowerCase() === label.toLowerCase()).map(c => c.key),
        (key) => siblings.find(c => c.key === key), ' (in the same copy)');
}

function resolveShowWhen(pending, rootComponents) {
    const { keysByLabel, compByKey, grids } = buildLabelIndex(rootComponents);
    pending.forEach(({ comp, text, row }) => {
        const grid = grids.find(g => (g.comp.components || []).includes(comp));
        setShowWhen(comp, text, row, (label) => {
            const inRow = grid && grid.cols.has(label.toLowerCase()) ? [grid.cols.get(label.toLowerCase())] : [];
            return inRow.length ? inRow : (keysByLabel.get(label.toLowerCase()) || []);
        }, (key) => compByKey.get(key), grid ? ' (in the same row)' : '');
    });
}

function normalizeChoiceDefaults(list) {
    (list || []).forEach(c => {
        const choices = choicesOf(c);
        if (choices.length && c.defaultValue !== undefined && c.defaultValue !== '') {
            const norm = (s) => String(s).replace(/[\s_]+/g, ' ').trim().toLowerCase();
            const toValue = (v) => { const hit = choices.find(o => norm(plainLabel(o.label)) === norm(v) || norm(o.value) === norm(v)); return hit ? hit.value : v; };
            if (c.defaultValue && typeof c.defaultValue === 'object' && !Array.isArray(c.defaultValue)) {
                c.defaultValue = Object.fromEntries(Object.entries(c.defaultValue).map(([k, on]) => [toValue(k), on]));
            } else if (Array.isArray(c.defaultValue)) {
                c.defaultValue = c.defaultValue.map(toValue);
            } else {
                c.defaultValue = toValue(c.defaultValue);
            }
        }
        childListsOf(c).forEach(normalizeChoiceDefaults);
    });
}

const DEFAULT_LABELS = { content: 'Content', htmlelement: 'HTML' };
function ensureLabels(list) {
    (list || []).forEach(c => {
        if (!c) return;
        if (c.label === undefined) c.label = DEFAULT_LABELS[c.type] || (c.type ? c.type.charAt(0).toUpperCase() + c.type.slice(1) : 'Component');
        ensureLabels(c.components);
        (c.columns || []).forEach(col => ensureLabels(col.components));
        (Array.isArray(c.rows) ? c.rows : []).forEach(r => (r || []).forEach(cell => ensureLabels(cell && cell.components)));
    });
}

function flagUnusedAsIs(def, row) {
    if (def && def.asIs && !['radio', 'select', 'selectboxes'].includes(def.type)) {
        compileWarnings.push({ row, text: '@ only applies to radio, select and checkbox-list choices: ignored here' });
    }
}

let compilingRow = 0;
function compileShorthand() {
    try {
        compileShorthandUnsafe();
    } catch (err) {
        console.error(err);
        const existing = shorthand.session.getAnnotations().filter(a => a.type !== 'error');
        shorthand.session.setAnnotations(existing.concat([{ row: compilingRow, column: 0, type: 'error',
            text: 'The compiler stopped at this line (' + err.message + '). The JSON shows the last version that compiled. Fix this line or tell Claude.' }]));
    }
}

function compileShorthandUnsafe() {
    const lines = shorthand.session.getDocument().getAllLines();
    const lineComps = [];
    usedLookupKeys = new Set();
    compileWarnings = [];
    compileHints = [];
    formTitle = '';
    pdfMode = false;
    pdfPage = 'letter';
    pdfLeaveOut = new Set();
    pdfRows = new Map();
    const pdfNotes = [];
    const pendingFormulas = [];
    const pendingCharts = [];
    const pendingShowWhen = [];
    let rootComponents = [];
    let containerStack = [];
    let inBulkMode = false;
    let bulkDef = null;
    const quizItems = [], quizOf = new Map();
    let lastFieldComponent = null;
    let settingsTarget = null;
    const settingEntries = [];
    settingTargetTypes = [];

    let currentRow = 0;
    const pushInto = (parent, comp, row) => {
        if (!parent) rootComponents.push(comp);
        else if (parent.type === 'table') addToTable(parent, comp, row);
        else parent.components.push(comp);
    };
    const pushComponent = (comp) => pushInto(containerStack[containerStack.length - 1], comp, currentRow);
    const areaKeys = new Map();
    const addTextArea = (question, def, report, parent, row) => {
        const values = textAreaTriggers(question, def, report);
        if (values === null) return;
        const area = buildTextArea(question, def, values);
        const used = areaKeys.get(question) || new Set();
        if (used.has(area.key)) {
            if (report) compileWarnings.push({ row: def.row, text: `This question already has a text area labeled "${def.label}": use a different label` });
            return;
        }
        used.add(area.key);
        areaKeys.set(question, used);
        if (parent === undefined) pushComponent(area); else pushInto(parent, area, row);
        if (report) compileHints.push({ row: def.row, text: textAreaHint(def, parent !== undefined) });
    };

    // A bulk block is built when it closes, so questions, choices and + lines can come in any order
    const finishBulk = (bd) => {
        if (!bd) return;
        if (!bd.questionLines.length) compileWarnings.push({ row: bd.row, text: 'This bulk block has no questions: put the first question after the type, e.g. +++ ![radio] Is the area clean?' });
        bd.questionLines.forEach(({ text, row }, n) => {
            const comp = buildComponent(bd.type, text, bd.choices, bd.required, bd.asIs, row);
            if (['radio', 'selectboxes'].includes(comp.type)) {
                comp.values = comp.values || [];
                bd.markdownChoices.forEach(opt => comp.values.push({ label: opt.label, value: choiceValue(comp, opt.text) }));
            } else if (comp.type === 'select') {
                comp.data = comp.data || { values: [] };
                comp.data.values = comp.data.values || [];
                bd.markdownChoices.forEach(opt => comp.data.values.push({ label: opt.label, value: choiceValue(comp, opt.text) }));
            }
            pushInto(bd.parent, comp, row);
            lineComps[row] = comp;
            bd.questions.push(comp);
            bd.textAreas.forEach(def => addTextArea(comp, def, n === 0, bd.parent, row));
        });
        bd.questions.forEach((q, n) => bd.settings.forEach(s => {
            applySetting(q, s.setting, s.row, n === 0);
            settingEntries.push({ comp: q, setting: s.setting, row: s.row });
        }));
    };
    const pages = [];
    pageRows = new Map();
    const popContainer = () => {
        const popped = containerStack.pop();
        if (popped.type === 'repeat') unrollRepeatGroup(popped).forEach(c => pushComponent(c));
    };

    for (let i = 0; i < lines.length; i++) {
        currentRow = i;
        compilingRow = i;
        let line = lines[i].trim();
        if (!line) {
            lastFieldComponent = null;
            settingsTarget = null;
            if (containerStack.length > 0 && !pages.includes(containerStack[containerStack.length - 1])) popContainer();
            continue;
        }

        const pdfLine = line.match(/^#!\s*pdf\b\s*(.*)$/i);
        if (pdfLine) {
            pdfMode = true;
            const option = pdfLine[1].trim().toLowerCase();
            if (option === 'long' || option === 'phone') pdfPage = option;
            else if (option) compileWarnings.push({ row: i, text: `Unknown PDF option "${pdfLine[1].trim()}": use #! pdf (Letter pages), #! pdf long (one long page) or #! pdf phone (one long phone-width page)` });
            const pageText = { letter: '', long: ', one long page (for tablets)', phone: ', one long phone-width page (tables stack row by row)' }[pdfPage];
            compileHints.push({ row: i, text: 'PDF mode' + pageText + ': the Preview shows the fillable PDF, and the margin flags what changes on paper' });
            continue;
        }

        if (/^#!\s*no\s*notes\s*$/i.test(line)) {
            compileWarnings.push({ row: i, text: 'Builder Notes were removed from the app, so this line does nothing: delete it' });
            continue;
        }

        if (/^#\s/.test(line)) {
            formTitle = line.slice(1).trim();
            continue;
        }

        if (line === '<<<' || line === '>>>') {
            if (!compileWarnings.some(w => w.row === i)) {
                compileWarnings.push({ row: i, text: '<<< and >>> wrap multi-line HTML: put <<< right under an empty [content] or [html: tag] line' });
            }
            lastFieldComponent = null;
            settingsTarget = null;
            continue;
        }

        if (/^[!@]*\[notes\]/i.test(line)) {
            compileWarnings.push({ row: i, text: 'Builder Notes were removed from the app, so this line does nothing: delete it' });
            lastFieldComponent = null;
            settingsTarget = null;
            continue;
        }

        const pageMatch = line.match(/^===\s*(?:Page\s*:)?\s*(.*)$/i);
        if (pageMatch) {
            if (inBulkMode) { finishBulk(bulkDef); inBulkMode = false; bulkDef = null; }
            while (containerStack.length > 0) popContainer();
            const title = pageMatch[1].trim() || 'Page ' + (pages.length + 1);
            const page = { title, label: title, key: generateSmartKey(title), type: 'panel', input: false, tableView: false, components: [] };
            pages.push(page);
            pageRows.set(i, page);
            rootComponents.push(page);
            containerStack.push(page);
            lineComps[i] = null;
            lastFieldComponent = null;
            settingsTarget = null;
            continue;
        }

        if (line.startsWith('+++')) {
            lastFieldComponent = null;
            if (inBulkMode) { finishBulk(bulkDef); inBulkMode = false; bulkDef = null; settingsTarget = null; }
            else if (!parseComponentDef(line.substring(3).trim())) {
                compileWarnings.push({ row: i, text: 'A Bulk block must start with a type, e.g. "+++ ![radio]". This "+++" has none and no block is open, so it was skipped. Check the line that should open this block.' });
            } else {
                inBulkMode = true;
                bulkDef = parseComponentDef(line.substring(3).trim());
                bulkDef.markdownChoices = [];
                bulkDef.settings = [];
                bulkDef.questions = [];
                settingsTarget = bulkDef;
                settingTargetTypes[i] = formioTypeOf(bulkDef.type);
                flagUnusedAsIs(bulkDef, i);
                bulkDef.row = i;
                bulkDef.parent = containerStack[containerStack.length - 1];
                bulkDef.textAreas = [];
                bulkDef.questionLines = bulkDef.label ? [{ text: bulkDef.label, row: i }] : [];
            }
            continue;
        }

        if (line.startsWith('~')) {
            const setting = parseSettingLine(line);
            if (!setting) {
                compileWarnings.push({ row: i, text: 'Setting format: ~name or ~name: value   (e.g. ~rows: 5)' });
            } else if (!settingsTarget) {
                compileWarnings.push({ row: i, text: 'A ~ setting must sit under the component it belongs to, with no blank line in between' });
            } else if (setting.path === 'showWhen') {
                const repeat = containerStack[containerStack.length - 1];
                if (settingsTarget === bulkDef) compileWarnings.push({ row: i, text: "~showWhen isn't supported under a +++ bulk block" });
                else if (repeat && repeat.type === 'repeat' && repeat.components.includes(settingsTarget)) showWhenInRepeat(settingsTarget, String(setting.value), i, repeat);
                else pendingShowWhen.push({ comp: settingsTarget, text: String(setting.value), row: i });
                lineComps[i] = settingsTarget;
            } else if (setting.path === 'htmlElement' && allFieldsHidden.has(settingsTarget)) {
                const view = settingsTarget.components[1];
                settingsTarget.components[1] = { label: view.label, key: generateSmartKey('allFieldsView'), type: 'htmlelement', tag: 'div',
                    input: false, tableView: false, refreshOnChange: true, content: view.html };
                compileHints.push({ row: i, text: 'Shown by an HTML Element instead of a Content component' });
                lineComps[i] = settingsTarget;
            } else if (setting.path === 'rows' && ['editgrid', 'datagrid'].includes(settingsTarget.type)) {
                const n = parseInt(setting.value, 10);
                if (!(n >= 1 && n <= 200)) compileWarnings.push({ row: i, text: '~rows: a number of rows from 1 to 200' });
                else { pdfRows.set(settingsTarget.key, n); compileHints.push({ row: i, text: `Fillable PDF: ${n} blank rows` }); }
                lineComps[i] = settingsTarget;
            } else if (setting.path === 'showBlanks') {
                const hidden = allFieldsHidden.get(settingsTarget);
                if (!hidden) compileWarnings.push({ row: i, text: '~showBlanks only applies to [allfields]' });
                else { hidden.calculateValue = allFieldsCalc(setting.value !== false); compileHints.push({ row: i, text: 'Unanswered fields are listed as "-" (unticked checkboxes as "Not checked")' }); }
                lineComps[i] = settingsTarget;
            } else if (settingsTarget === bulkDef) {
                bulkDef.settings.push({ setting, row: i });
            } else {
                applySetting(settingsTarget, setting, i, true);
                settingEntries.push({ comp: settingsTarget, setting, row: i });
                lineComps[i] = settingsTarget;
            }
            settingTargetTypes[i] = !settingsTarget ? null : settingsTarget === bulkDef ? formioTypeOf(bulkDef.type)
                : allFieldsHidden.has(settingsTarget) ? 'allfields' : settingsTarget.type;
            continue;
        }

        if (inBulkMode && bulkDef) {
            settingTargetTypes[i] = formioTypeOf(bulkDef.type);
            if (/^-\*/.test(line) || /^\?(\s|$)/.test(line)) {
                compileWarnings.push({ row: i, text: "Quiz answers (-*) and explanations (?) don't work in a +++ block: write each quiz question on its own" });
                continue;
            }
            if (line.startsWith('- ') || line === '-') {
                const opt = line.substring(2).trim();
                if (bulkDef.textAreas.length) compileWarnings.push({ row: i, text: 'Put the + line after the choices' });
                if (!opt) {
                    compileWarnings.push({ row: i, text: 'Empty choice: skipped' });
                } else {
                    const choice = parseChoice(formioTypeOf(bulkDef.type), opt, i);
                    if (!bulkDef.asIs && bulkDef.markdownChoices.some(c => c.text === choice.text)) {
                        compileWarnings.push({ row: i, text: `Duplicate choice "${choice.text}": two choices with the same value in one question` });
                    }
                    bulkDef.markdownChoices.push(choice);
                }
                continue;
            }

            const area = parseTextAreaLine(line, i);
            if (area) {
                if (area.error) compileWarnings.push({ row: i, text: area.error });
                else bulkDef.textAreas.push(area);
                continue;
            }

            bulkDef.questionLines.push({ text: line, row: i });
            continue;
        }

        if (line.startsWith('=')) {
            const grid = containerStack[containerStack.length - 1];
            if (grid && grid.type === 'editgrid') {
                lineComps[i] = grid;
                settingTargetTypes[i] = grid.type;
                addRowFormula(grid, line, i);
            } else {
                compileWarnings.push({ row: i, text: 'A "= Column: formula" line must come right after its [editgrid: ...] line' });
            }
            lastFieldComponent = null;
            continue;
        }

        if (line.match(/^[!@]*\[/)) {
            const def = parseComponentDef(line);
            // Multi-line blocks: an empty [content] or [html: tag] line (or a [copy] line), then <<<, the text, and >>>
            let blockEnd = -1;
            const isCopy = def && def.type === 'copy';
            if (def && ((['content', 'html'].includes(def.type) && !def.label) || isCopy) && i + 1 < lines.length && lines[i + 1].trim() === '<<<') {
                for (let j = i + 2; j < lines.length; j++) if (lines[j].trim() === '>>>') { blockEnd = j; break; }
                if (blockEnd === -1) {
                    compileWarnings.push({ row: i + 1, text: `This ${isCopy ? 'text' : 'HTML'} block has no closing >>> line: add >>> on its own line after it` });
                } else {
                    const text = lines.slice(i + 2, blockEnd).map(l => l.replace(/\r$/, '')).join('\n').trim();
                    if (isCopy) def.choices = text; else def.label = text;
                    if (!text) compileWarnings.push({ row: i + 1, text: `Empty block: put the ${isCopy ? 'text to copy' : 'HTML'} between <<< and >>>` });
                }
            } else if (isCopy && !def.choices) {
                compileWarnings.push({ row: i, text: 'Put the text to copy on the lines below, between a <<< line and a >>> line' });
            }
            if (def) {
                flagUnusedAsIs(def, i);
                const comp = buildComponent(def.type, def.label, def.choices, def.required, def.asIs, i);
                lineComps[i] = comp;
                settingsTarget = comp;
                settingTargetTypes[i] = allFieldsHidden.has(comp) ? 'allfields' : comp.type;
                if (def.type === 'editgrid' && def.choices && comp.components.length > 5 && !pdfMode) {
                    compileWarnings.push({ row: i, text: `${comp.components.length} columns: more than 5 can get cramped in the saved-rows table` });
                }
                const leftOut = { chart: 'Charts', allfields: '[allfields]', diagnostics: '[diagnostics]', selfcheck: '[selfcheck]', print: '[print]' }[def.type];
                if (leftOut) pdfNotes.push({ row: i, warn: true, text: `${leftOut} can't work in a PDF: left out` });
                else if (formulaOf.has(comp) && /^(SUMMARY|LIST\s+BY|LOG)\(/i.test(formulaOf.get(comp))) pdfNotes.push({ row: i, warn: true, text: "Reports can't work in a PDF: left out" });
                else if (formulaOf.has(comp)) pdfNotes.push({ row: i, text: 'In the PDF: a plain box (the formula only calculates in Form.io)' });
                else if (def.type.startsWith('fs') && def.type.length > 2) pdfNotes.push({ row: i, text: 'In the PDF: a plain text box (the list comes from the platform)' });
                else if (def.type === 'file') pdfNotes.push({ row: i, text: 'In the PDF: "(Attach files separately)"' });
                else if (def.type === 'photo') pdfNotes.push({ row: i, text: 'In the PDF: "(Attach photos separately)"' });
                else if (def.type === 'repeat') pdfNotes.push({ row: i, text: `In the PDF: ${comp.max} copies, no "Add another?" boxes` });
                else if (def.type === 'editgrid' || def.type === 'datagrid') pdfNotes.push({ row: i, text: 'In the PDF: a fillable table (~rows: N sets how many rows; 5 by default)' });
                if (formulaOf.has(comp)) pendingFormulas.push({ comp, formula: formulaOf.get(comp), row: i });
                if (chartOf.has(comp)) pendingCharts.push({ comp, itemsStr: chartOf.get(comp), row: i });
                if (['panel', 'fieldset', 'editgrid', 'datagrid', 'well', 'repeat', 'table'].includes(def.type)) {
                    if (def.type !== 'repeat') {
                        pushComponent(comp);
                    }
                    containerStack.push(comp);
                    lastFieldComponent = null;
                } else {
                    pushComponent(comp);
                    lastFieldComponent = comp;
                }
                if (blockEnd !== -1) {
                    for (let k = i + 1; k <= blockEnd; k++) { lineComps[k] = comp; settingTargetTypes[k] = comp.type; }
                    i = blockEnd;
                }
            }
        } else if (/^-\*/.test(line) || /^\?(\s|$)/.test(line)) {
            const q = lastFieldComponent;
            const isAnswer = line.startsWith('-*');
            const text = line.replace(/^(-\*|\?)/, '').trim();
            const quizHome = () => {
                if (quizOf.has(q)) return quizOf.get(q);
                const inside = containerStack.find(c => ['editgrid', 'datagrid', 'repeat'].includes(c.type));
                if (inside) { compileWarnings.push({ row: i, text: `Quiz questions can't be inside a ${inside.type === 'repeat' ? '[repeat]' : 'grid'}: put them in a panel or page` }); return null; }
                const it = { comp: q, answer: undefined, explain: '', row: i, page: pages.length ? pages[pages.length - 1] : null };
                quizOf.set(q, it);
                quizItems.push(it);
                return it;
            };
            if (!q || !['radio', 'select'].includes(q.type)) {
                compileWarnings.push({ row: i, text: isAnswer ? 'A -* answer goes under a radio or dropdown question, like a - choice' : 'A ? explanation goes right after a quiz question\'s choices' });
            } else if (isAnswer) {
                lineComps[i] = q;
                settingTargetTypes[i] = q.type;
                if (!text) compileWarnings.push({ row: i, text: 'Empty choice: skipped' });
                else {
                    addChoice(q, text, i);
                    const it = quizHome();
                    if (it && it.answer !== undefined) compileWarnings.push({ row: i, text: 'This question already has a correct answer (-*): mark only one' });
                    else if (it) { const list = choicesOf(q); it.answer = list[list.length - 1].value; compileHints.push({ row: i, text: 'Correct answer: the quiz results show it after submit' }); }
                }
            } else {
                lineComps[i] = q;
                settingTargetTypes[i] = q.type;
                if (!text) compileWarnings.push({ row: i, text: 'Write the explanation after the ?, e.g. ? Keys must be in double quotes' });
                else {
                    const it = quizHome();
                    if (it) { it.explain = it.explain ? it.explain + ' ' + text : text; compileHints.push({ row: i, text: 'Explanation: shown with this question in the quiz results after submit' }); }
                }
            }
        } else if ((line.startsWith('- ') || line === '-') && lastFieldComponent) {
            lineComps[i] = lastFieldComponent;
            settingTargetTypes[i] = lastFieldComponent.type;
            if (areaKeys.has(lastFieldComponent)) compileWarnings.push({ row: i, text: 'Put the + line after the choices' });
            addChoice(lastFieldComponent, line.substring(2).trim(), i);
        } else if (parseTextAreaLine(line, i)) {
            const area = parseTextAreaLine(line, i);
            if (area.error) compileWarnings.push({ row: i, text: area.error });
            else if (!lastFieldComponent) compileWarnings.push({ row: i, text: 'A + line adds a text area under a question: put it right after the question\'s choices' });
            else {
                lineComps[i] = lastFieldComponent;
                settingTargetTypes[i] = lastFieldComponent.type;
                addTextArea(lastFieldComponent, area, true);
            }
        } else {
            lastFieldComponent = null;
            settingsTarget = null;
        }
    }
    if (inBulkMode) finishBulk(bulkDef);
    if (pdfMode) pdfNotes.forEach(n => (n.warn ? compileWarnings : compileHints).push({ row: n.row, text: n.text }));

    while (containerStack.length > 0) popContainer();
    if (pages.length) {
        const loose = rootComponents.filter(c => !pages.includes(c));
        if (loose.length) pages[0].components.unshift(...loose);
        rootComponents = pages.slice();
    }
    const quiz = quizItems.filter(it => {
        if (it.answer === undefined) compileWarnings.push({ row: it.row, text: 'No correct answer marked for this quiz question: put * after the dash, e.g. -* Answer' });
        return it.answer !== undefined;
    });
    if (quiz.length) {
        const sectionPages = [...new Set(quiz.map(it => it.page))];
        quiz.forEach(it => { it.section = sectionPages.indexOf(it.page); });
        const results = buildQuizResults(quiz, sectionPages.map(p => (p && p.title) || 'Questions'));
        const only = rootComponents.length === 1 ? rootComponents[0] : null;
        if (pages.length) pages[pages.length - 1].components.push(...results);
        else if (only && ['panel', 'fieldset', 'well'].includes(only.type)) only.components.push(...results);
        else rootComponents.push(...results);
    }
    resolveFormulas(pendingFormulas, rootComponents);
    resolveCharts(pendingCharts, rootComponents);
    resolveShowWhen(pendingShowWhen, rootComponents);
    settingEntries.forEach(e => applySetting(e.comp, e.setting, e.row, false));
    // Rich-text editors ignore Form.io's placeholder; hand it to the editor itself
    settingEntries.forEach(({ comp }) => {
        if (comp.type === 'textarea' && ['ckeditor', 'quill'].includes(comp.editor) && comp.placeholder && !(comp.wysiwyg && comp.wysiwyg.placeholder)) {
            comp.wysiwyg = Object.assign({}, comp.wysiwyg, { placeholder: comp.placeholder });
        }
    });
    normalizeChoiceDefaults(rootComponents);
    ensureLabels(rootComponents);

    lastComponents = rootComponents;
    renderOutput();

    const outputKeys = new Set();
    const collectKeys = (list) => list.forEach(c => { outputKeys.add(c.key); childListsOf(c).forEach(collectKeys); });
    collectKeys(rootComponents);
    lineKeys = lineComps.map(c => !c ? null
        : outputKeys.has(c.key) ? c.key
        : outputKeys.has(c.key + '_1') ? c.key + '_1'
        : repeatFirstKey.get(c) || null);

    schedulePreview();
    checkBadChars();
    scheduleSync();
}

function renderOutput() {
    const list = lastComponents;
    let finalOutput = list;
    if (outputMode === 'component') {
        finalOutput = list.length === 1 ? list[0]
            : { title: 'Panel', label: 'Panel', key: generateSmartKey('Panel'), type: 'panel', theme: 'primary', input: false, tableView: false, components: list };
    }
    const scrollTop = editor.session.getScrollTop();
    settingJson = true;
    editor.setValue(JSON.stringify(finalOutput, null, 2), -1);
    settingJson = false;
    editor.session.setScrollTop(scrollTop);
}

let outputMode = 'components';
try { outputMode = localStorage.getItem('outputMode') === 'component' ? 'component' : 'components'; } catch (e) {}

const wrapperCheck = document.getElementById('chk-wrapper');
wrapperCheck.checked = outputMode === 'component';
wrapperCheck.addEventListener('change', () => {
    outputMode = wrapperCheck.checked ? 'component' : 'components';
    try { localStorage.setItem('outputMode', outputMode); } catch (e) {}
    renderOutput();
});

let compileQueued = false;
shorthand.session.on('change', () => {
    if (compileQueued) return;
    compileQueued = true;
    setTimeout(() => { compileQueued = false; compileShorthand(); showFile(); rememberSession(); }, 0);
});
document.getElementById('btn-copy').addEventListener('click', () => {
    const text = armedPage ? JSON.stringify(armedPage.components, null, 2) : editor.getValue();
    navigator.clipboard.writeText(text).then(() => {
        const btn = document.getElementById('btn-copy');
        const originalHTML = btn.innerHTML;
        btn.innerHTML = '<i class="fa-solid fa-check" style="color:var(--accent);"></i>';
        setTimeout(() => { btn.innerHTML = originalHTML; }, 2000);
    });
});

function formFileName() {
    const first = lastComponents[0] || {};
    return String(formTitle || first.title || first.legend || first.label || 'form').replace(/[\\/:*?"<>|]+/g, '-').trim().slice(0, 80) || 'form';
}

async function downloadFile(data, name, type) {
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)
        || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
    if (isMobile && navigator.canShare) {
        const file = new File([data], name, { type });
        if (navigator.canShare({ files: [file] })) {
            try { await navigator.share({ files: [file], title: name }); return; }
            catch (e) { if (e && e.name === 'AbortError') return; }
        }
    }
    const url = URL.createObjectURL(new Blob([data], { type }));
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
}

document.getElementById('btn-download').addEventListener('click', () => downloadFile(editor.getValue(), formFileName() + '.json', 'application/json'));

const fileLabel = document.getElementById('file-name');
const fileInput = document.getElementById('file-open');
const txtTypes = [{ description: 'Shorthand', accept: { 'text/plain': ['.txt'] } }];
let fileHandle = null, fileName = '', savedText = '';

function showFile() {
    const dirty = shorthand.getValue() !== savedText;
    fileLabel.textContent = (fileName || 'Untitled') + (dirty ? ' •' : '');
    fileLabel.title = dirty ? 'Unsaved changes (Ctrl+S to save)' : 'Saved';
}

function rememberSession() {
    try { localStorage.setItem('session', JSON.stringify({ text: shorthand.getValue(), fileName, savedText })); } catch (e) {}
}

function loadShorthand(text, name, handle) {
    fileHandle = handle || null;
    fileName = name || '';
    savedText = text;
    shorthand.setValue(text, -1);
    shorthand.focus();
}

const okToReplace = () => {
    const text = shorthand.getValue();
    return text === savedText || !text.trim() || confirm('Discard your unsaved changes?');
};

async function saveFile(saveAs) {
    const text = shorthand.getValue();
    const suggested = fileName || formFileName() + '.txt';
    try {
        if (!window.showSaveFilePicker) {
            await downloadFile(text, suggested, 'text/plain');
            fileName = suggested;
        } else {
            if (saveAs || !fileHandle) fileHandle = await window.showSaveFilePicker({ suggestedName: suggested, types: txtTypes });
            const out = await fileHandle.createWritable();
            await out.write(text);
            await out.close();
            fileName = fileHandle.name;
        }
        savedText = text;
        showFile();
        rememberSession();
    } catch (e) {
        if (e.name !== 'AbortError') alert('Could not save: ' + e.message);
    }
}

async function openFile() {
    if (!okToReplace()) return;
    if (!window.showOpenFilePicker) return fileInput.click();
    try {
        const [handle] = await window.showOpenFilePicker({ types: txtTypes });
        const file = await handle.getFile();
        loadShorthand(await file.text(), file.name, handle);
    } catch (e) {
        if (e.name !== 'AbortError') alert('Could not open: ' + e.message);
    }
}

fileInput.addEventListener('change', async () => {
    const file = fileInput.files[0];
    fileInput.value = '';
    if (file) loadShorthand(await file.text(), file.name);
});

document.getElementById('btn-open').addEventListener('click', openFile);
document.getElementById('btn-save').addEventListener('click', (e) => saveFile(e.shiftKey));
document.getElementById('btn-clear').addEventListener('click', () => { if (okToReplace()) loadShorthand(''); });

window.addEventListener('keydown', (e) => {
    if (!(e.ctrlKey || e.metaKey) || e.altKey) return;
    const k = e.key.toLowerCase();
    if (k !== 's' && !(k === 'o' && !e.shiftKey)) return;
    e.preventDefault();
    e.stopPropagation();
    if (k === 's') saveFile(e.shiftKey); else openFile();
}, true);

const snippetModal = document.getElementById('snippet-modal');
document.getElementById('btn-help').addEventListener('click', () => {
    snippetModal.classList.remove('hidden');
    setTimeout(() => snippetSearch.focus(), 50);
});

// Search box: filters snippet rows, templates and Defaults rows; plain words (dropdown, camera) find their component
const snippetSearch = document.getElementById('snippet-search');
function snippetHaystack(el) {
    const snippet = el.querySelector('[data-snippet]');
    const text = [el.textContent, snippet && snippet.getAttribute('data-snippet'), snippet && snippet.title].join(' ');
    const names = [...text.matchAll(/\[(\w+)/g)].map(m => m[1].toLowerCase());
    if (/(^|\\n|\n)-\*/.test(text)) names.push('quiz', 'truefalse');
    if (/(^|\\n|\n)!?\+ /.test(text)) names.push('radioexplain', 'radionotes');
    if (text.includes('+++')) names.push('bulk');
    if (text.includes('<<<')) names.push('contentblock');
    if (/\{(green|red|yellow|gray)\}/.test(text)) names.push('radiocolors', 'checklistcolors');
    const aliases = Object.keys(snippetAliases).filter(k => names.includes(k.toLowerCase())).map(k => snippetAliases[k]);
    return (text + ' ' + names.join(' ') + ' ' + aliases.join(' ')).toLowerCase();
}
function filterSnippets() {
    const words = snippetSearch.value.toLowerCase().split(/\s+/).filter(Boolean);
    const match = (el) => { el.dataset.hay = el.dataset.hay || snippetHaystack(el); return words.every(w => el.dataset.hay.includes(w)); };
    const found = { snippets: 0, help: 0 };
    [['snippets', '.snippet-category', '.snippet-row'], ['help', '.help-group', '.help-entry']].forEach(([pane, groupSel, itemSel]) => {
        snippetModal.querySelectorAll(groupSel).forEach(group => {
            let any = false;
            group.querySelectorAll(itemSel).forEach(item => { const ok = match(item); item.hidden = !ok; if (ok) { any = true; found[pane]++; } });
            group.hidden = !any;
        });
    });
    const shown = found.snippets + found.help;
    // Show the tab that has matches when the current one has none
    const active = snippetModal.querySelector('.modal-tab.active').dataset.pane;
    const other = active === 'snippets' ? 'help' : 'snippets';
    if (words.length && !found[active] && found[other]) {
        snippetModal.querySelector(`.modal-tab[data-pane="${other}"]`).click();
    }
    let empty = snippetModal.querySelector('.snippet-empty');
    if (!empty) {
        empty = document.createElement('p');
        empty.className = 'snippet-empty';
        snippetModal.querySelector('.modal-body').prepend(empty);
    }
    empty.textContent = shown ? '' : `Nothing matches "${snippetSearch.value.trim()}". Try a plainer word, like dropdown, photo or total.`;
    empty.hidden = !!shown;
}
snippetSearch.addEventListener('input', filterSnippets);
snippetSearch.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && snippetSearch.value) { e.preventDefault(); e.stopPropagation(); snippetSearch.value = ''; filterSnippets(); }
});
document.getElementById('btn-close-modal').addEventListener('click', () => snippetModal.classList.add('hidden'));

// Visual HTML editor: TinyMCE 6.8.6 (MIT). Loaded from the CDN only on first use; every file is pinned and integrity-checked.
// TinyMCE normally fetches its theme, icons and plugins itself (unchecked), so they are loaded here first and it finds them ready.
const TINY_BASE = 'https://cdn.jsdelivr.net/npm/tinymce@6.8.6/';
const TINY_FILES = [
    ['tinymce.min.js', 'sha384-zFzebFBjO2w19oyogAFilUklY4d79QgCG5KxflEIHzc03UVoZ7hTQ9MsM334s4yD'],
    ['themes/silver/theme.min.js', 'sha384-/IPoXlKgG2j9RPK5Wx2Px7lTtZ9oOzvsf7HdLG5lN/nLYwomQDWwph+YD1eGQJad'],
    ['models/dom/model.min.js', 'sha384-8CxFkydK81EHDbDNm3Ol89PQD2ops0m8xECqIA6+3BkL/2ZGHiCUdU9w1LYcSCgV'],
    ['icons/default/icons.min.js', 'sha384-2bUb6AbyCGNDI9dMI0U0Y4Ypw/qi8VbFId7HsM7LYpuBMJUa/swBW8oztoBfmMea'],
    ['plugins/lists/plugin.min.js', 'sha384-abOg/9MQfQVEuK7gDXe8MWrNOadP3X6+h0UsYBHQ6rwyfzy0JF8jK4Sl7N4Lt71F'],
    ['plugins/link/plugin.min.js', 'sha384-UaPXkCv5COxCEvFWVUG6FNt1qSiYUtXJQKAz6ukVDPha21R3lwgOXjs4L4QaEDAK'],
    ['plugins/image/plugin.min.js', 'sha384-MygxiJ+xZnEMJpyy/GxbAVFe9NmRSiyKOp7S2QEzc8WAZg+SjHXSkvQfQ5c48uxw'],
    ['plugins/table/plugin.min.js', 'sha384-8raEPRD4xBfSjgNnAFeekE3UWVINW17brfm+AxRzS/kOck5/hvZA7tDddBYXvTkr'],
    ['plugins/code/plugin.min.js', 'sha384-YMSyplok3vqGsic8b6BJoDavRrrYtpIHbucwvWEmvmqsQS/8eFjwrh4A1Sv3iiz5']
];
const TINY_SKIN = ['skins/ui/oxide/skin.min.css', 'sha384-VOe2H8P4tTRefXHRY4nK9a37b4IagU1k1YQDnH6q8xhRRsrXJw7ln1LM+QXHlfV7'];
const TINY_SKIN_CONTENT = ['skins/ui/oxide/content.min.css', 'sha384-/UNxhMt4lbVMUh4N0YJi1yc0i2S9LNSGceUWUpqQFafVPEbNdNvy2KsWM9dVsN/R'];
const HTML_LINE_HEIGHT = '1.15';
let tinyLoading = null, tinyEditor = null, htmlTarget = null;
const htmlModal = document.getElementById('html-modal');
const htmlStatus = document.getElementById('html-modal-status');

function loadTiny() {
    if (tinyLoading) return tinyLoading;
    const script = ([file, sri]) => new Promise((resolve, reject) => {
        const js = document.createElement('script');
        Object.assign(js, { src: TINY_BASE + file, integrity: sri, crossOrigin: 'anonymous' });
        js.onload = resolve;
        js.onerror = () => reject(new Error('Could not load ' + file));
        document.head.appendChild(js);
    });
    tinyLoading = (async () => {
        const css = document.createElement('link');
        Object.assign(css, { rel: 'stylesheet', href: TINY_BASE + TINY_SKIN[0], integrity: TINY_SKIN[1], crossOrigin: 'anonymous' });
        document.head.appendChild(css);
        for (const f of TINY_FILES) await script(f); // in order: the core first, then what registers with it
        const res = await fetch(TINY_BASE + TINY_SKIN_CONTENT[0], { integrity: TINY_SKIN_CONTENT[1] });
        return res.ok ? res.text() : '';
    })().catch(e => { tinyLoading = null; throw e; });
    return tinyLoading;
}

// Finds the [content] / [html: tag] block at the cursor: its head line, its HTML and the lines it spans
function findHtmlBlock() {
    const s = shorthand.session, row = shorthand.getCursorPosition().row, n = s.getLength();
    const HEAD = /^\s*[!@]*\[\s*(content|html(\s*:[^\]]*)?)\s*\]/i;
    let head = -1;
    if (HEAD.test(s.getLine(row))) head = row;
    else {
        for (let r = row; r >= 0; r--) {
            const t = s.getLine(r).trim();
            if (t === '>>>' && r < row) break;
            if (t === '<<<') { if (r > 0 && HEAD.test(s.getLine(r - 1))) head = r - 1; break; }
        }
    }
    if (head === -1) return { row, insert: true };
    const line = s.getLine(head), prefix = line.match(HEAD)[0].trim();
    let html = line.slice(line.match(HEAD)[0].length).trim(), end = head;
    if (!html && head + 1 < n && s.getLine(head + 1).trim() === '<<<') {
        for (let r = head + 2; r < n; r++) if (s.getLine(r).trim() === '>>>') { end = r; break; }
        if (end > head) html = s.getLines(head + 2, end - 1).join('\n');
    }
    if (end === head && row > head) return { row, insert: true }; // unclosed block: don't guess
    return { head, end, prefix, html };
}

// Strips scripts, event attributes and javascript: links so pasted HTML can't carry code into the form
function cleanHtml(html) {
    const doc = new DOMParser().parseFromString('<body>' + html + '</body>', 'text/html');
    doc.body.querySelectorAll('script, object, embed, base, meta, link').forEach(el => el.remove());
    doc.body.querySelectorAll('*').forEach(el => {
        [...el.attributes].forEach(a => {
            if (/^on/i.test(a.name) || (/^(href|src|action|formaction|xlink:href)$/i.test(a.name) && /^\s*(javascript|vbscript|data:text\/html)/i.test(a.value))) el.removeAttribute(a.name);
        });
    });
    return doc.body.innerHTML
        .replace(/(<\/(p|div|h[1-6]|ul|ol|li|table|thead|tbody|tr|blockquote)>|<br\s*\/?>)(?!\n)/gi, '$1\n')
        .split('\n').filter(l => l.trim() !== '>>>' && l.trim() !== '<<<').join('\n').trim();
}

// Blocks get line height 1.15 by default: Done wraps them in it, and opening one unwraps it again
const LH_OPEN = '<div style="line-height: ' + HTML_LINE_HEIGHT + '">', LH_CLOSE = '</div>';
function unwrapLineHeight(html) {
    const body = new DOMParser().parseFromString('<body>' + html + '</body>', 'text/html').body;
    const nodes = [...body.childNodes].filter(n => n.nodeType === 1 || n.textContent.trim());
    const w = nodes.length === 1 ? nodes[0] : null;
    return w && w.tagName === 'DIV' && w.attributes.length === 1 && w.style.length === 1 && ['1', HTML_LINE_HEIGHT].includes(w.style.lineHeight) ? w.innerHTML.trim() : html;
}

async function openHtmlEditor() {
    htmlTarget = findHtmlBlock();
    document.getElementById('html-modal-title').textContent = htmlTarget.insert ? 'New [content] block' : 'Editing ' + htmlTarget.prefix;
    htmlModal.classList.remove('hidden');
    if (!tinyEditor) {
        htmlStatus.textContent = 'Loading the editor...';
        try {
            const skinContent = await loadTiny();
            const [ed] = await tinymce.init({
                selector: '#html-editor-area', height: 420, skin: false, content_css: false,
                content_style: skinContent + ' body { font-family: -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif; font-size: 16px; color: #212529; background: #fff; line-height: ' + HTML_LINE_HEIGHT + '; margin: 12px; } h1, h2, h3, h4, h5, h6 { line-height: 1.2; }',
                menubar: false, statusbar: false, branding: false, promotion: false, toolbar_mode: 'wrap',
                plugins: 'lists link image table code',
                toolbar: 'bold italic underline removeformat | bullist numlist | blocks fontsize lineheight forecolor | align indent outdent | link image table hr | undo redo | code',
                block_formats: 'Paragraph=p; Heading 1=h1; Heading 2=h2; Heading 3=h3; Heading 4=h4',
                font_size_formats: '12px 14px 16px 18px 20px 24px 32px',
                line_height_formats: '0.8 0.9 1 1.15 1.25 1.5',
                convert_urls: false, paste_data_images: false, image_uploadtab: false
            });
            tinyEditor = ed;
            htmlStatus.textContent = '';
        } catch (e) {
            htmlStatus.textContent = "The editor couldn't load. Check the internet connection and try again.";
            return;
        }
    }
    tinyEditor.setContent(htmlTarget.insert ? '' : unwrapLineHeight(htmlTarget.html));
    tinyEditor.undoManager.clear();
    tinyEditor.focus();
}

function closeHtmlEditor() { htmlModal.classList.add('hidden'); shorthand.focus(); }

document.getElementById('btn-html-edit').addEventListener('click', openHtmlEditor);
document.getElementById('btn-html-cancel').addEventListener('click', closeHtmlEditor);
document.getElementById('btn-html-done').addEventListener('click', () => {
    if (!tinyEditor || !htmlTarget) return closeHtmlEditor();
    let html = cleanHtml(tinyEditor.getContent());
    if (html) html = LH_OPEN + '\n' + html + '\n' + LH_CLOSE;
    const s = shorthand.session;
    if (htmlTarget.insert) {
        const row = htmlTarget.row, line = s.getLine(row);
        const block = '[content]\n<<<\n' + html + '\n>>>';
        if (line.trim()) s.insert({ row, column: line.length }, '\n' + block);
        else s.replace(new Range(row, 0, row, line.length), block);
    } else {
        const endLen = s.getLine(htmlTarget.end).length;
        s.replace(new Range(htmlTarget.head, 0, htmlTarget.end, endLen), htmlTarget.prefix + '\n<<<\n' + html + '\n>>>');
    }
    closeHtmlEditor();
});

snippetModal.addEventListener('click', (e) => {
    if (e.target === snippetModal) {
        snippetModal.classList.add('hidden');
    }
});

snippetModal.querySelectorAll('.modal-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        snippetModal.querySelectorAll('.modal-tab').forEach(t => t.classList.toggle('active', t === tab));
        snippetModal.querySelectorAll('.modal-body [data-pane]').forEach(p => { p.hidden = p.dataset.pane !== tab.dataset.pane; });
    });
});

// Help tab: "How do I...?" answers in plain words, each with an example to insert.
// Numbers come from the compiler's own constants so the answers can't drift from what the app does.
(function buildHelp() {
    const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    const md = (s) => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>');
    const w = WIDTH_WEIGHTS;
    const colors = Object.keys(CHOICE_COLORS).join(', ');
    const groups = [
        ['Getting started', [
            ['How do I add a field?',
                'Type `[` on a new line and pick from the list, or use Insert on the Snippets tab. Each line becomes one field, and the JSON and Preview update as you type. You can also type plain words after `[`, like `[dropdown` or `[camera`.',
                '[textfield] Your Name'],
            ['How do I give the form a title?',
                'Put `#`, a space and the title on the first line. It titles the fillable PDF and names the files you save or download. It does not add a field to the form.',
                '# Daily Site Inspection'],
            ['How do I get my form into Form.io?',
                'Press Copy above the JSON. With Wrapper unchecked, paste it between the brackets of an empty "components": [ ] in the form\'s JSON. With Wrapper checked, you get one component to paste over a component\'s JSON in the builder. Changes only go one way, from here to Form.io, so keep your shorthand file and copy again after each change.'],
            ['How do I save my work?',
                'Ctrl+S saves the shorthand as a .txt file and Ctrl+O opens one. This browser also remembers what you were working on last.'],
            ['What do the marks in the left margin mean?',
                'A warning triangle means something on that line needs fixing; hover over it to read what. An ⓘ explains what the line does. If a red notice about quotes appears above the editor, click it to replace curly quotes and dashes pasted from Word or a PDF, which Form.io garbles.']
        ]],
        ['Questions and answers', [
            ['How do I make a question required?',
                'Put `!` in front of it. The form will not submit until it is answered.',
                '![textfield] Your Name'],
            ['How do I add a question with choices?',
                'Use `[radio]` for buttons where one answer is picked, `[select]` for a dropdown, or `[selectboxes]` for a list where several can be ticked. Put each choice on its own line starting with `- `. Short lists can go on one line instead, like `[radio: Yes, No]`.',
                '![radio] Shift\n- Day\n- Night'],
            ['How do I put the choices side by side?',
                'Add `~inline` under the question. Without it, choices stack one per line.',
                '![radio] Shift\n~inline\n- Day\n- Night'],
            ['How do I color the choices?',
                'Add a color in curly braces after a choice: ' + colors + '. Each choice shows as a colored button. Colors work on radio and checkbox-list choices.',
                '![radio] Overall Condition\n~inline\n- Good {green}\n- Needs Repair {yellow}\n- Out of Service {red}'],
            ['What gets saved when someone picks a choice?',
                'The choice text, exactly as written, for example "Day". If you put `@` in front of the question, it saves a generated code (like dayShift_k3x9) instead, which stays the same even if someone later rewords the choice in the builder.',
                '@[radio] Shift\n- Day\n- Night'],
            ['How do I add a text box under a question?',
                'Add a `+` line after the choices. `+ Notes` adds a box that is always shown and optional. A `!` in front makes it required. Adding `if` and a choice makes it appear only when that choice is picked; `if Fail, N/A` works for either.',
                '![radio] Is the first aid kit stocked?\n~inline\n- Pass {green}\n- Fail {red}\n- N/A {gray}\n!+ Explain if Fail'],
            ['How do I show a field only after a certain answer?',
                'Under that field, add `~showWhen:` followed by the question, `=` and the answer. The question must match another field\'s label exactly, and no other field may use that label. With `!`, the field is required only while it shows.',
                '![radio] Overall Condition\n- Good\n- Needs Repair\n![textarea] What needs repair?\n~showWhen: Overall Condition = Needs Repair'],
            ['How do I ask many questions with the same choices?',
                'Start a block with `+++` and the type, and put the first question after it. Put the other questions on the lines below, then the choices, and close the block with another `+++`. Settings (`~` lines) and text boxes (`+` lines) apply to every question in the block.',
                '+++ ![radio] Are guardrails in place?\nIs the area barricaded?\n~inline\n- Pass {green}\n- Fail {red}\n!+ Explain if Fail\n+++'],
            ['How do I make a quiz?',
                'Write each question as a radio or dropdown, and mark the correct choice with `-*` instead of `- `. Add a `?` line after the choices to explain the answer. After someone submits, their entry shows the score, each answer, the correct one and the explanation. With `===` pages, they also get a score for each page. Quiz questions cannot go in a `+++` block.',
                '![radio] Which is a valid JSON string?\n- \'hello\'\n-* "hello"\n- hello\n? JSON strings use double quotes.'],
            ['How do I ask for a number within a range?',
                'Put the range after `number:`. The form only accepts whole numbers in that range.',
                '![number: 1-5] Rate the training'],
            ['How do I ask for a date or time?',
                '`[date]` asks for a date, `[time]` for a time, and `[datetime]` for both.',
                '![date] Inspection Date'],
            ['Which other field types are there?',
                '`[textarea]` long answers, `[email]`, `[phoneNumber]`, `[currency]` money in dollars, `[checkbox]` a single tick box, and `[signature]`. Type `[` to see them all with descriptions.',
                '[textarea] Comments\n[email] Email\n[phoneNumber] Phone\n[currency] Amount\n![checkbox] I agree to the terms\n![signature] Signature'],
            ['How do I add a photo field?',
                '`[photo]` adds a yellow placeholder box. In the Form.io builder, replace the box with your platform\'s photo component. A `!` in front notes that the photo is required. In the fillable PDF it reads "Attach photos separately".',
                '![photo] Damage Photos']
        ]],
        ['Layout', [
            ['How do I group fields under a heading?',
                'Start with `[panel]` and a title, then list the fields. A blank line ends the panel. `[fieldset]` and `[well]` group fields the same way with a lighter look.',
                '[panel] Site Details\n![textfield] Site Name\n![date] Date\n'],
            ['How do I split the form into pages?',
                'Put `===` and a page name on its own line. Everything below it belongs to that page until the next `===`. In Form.io, choose the Wizard display to show one page per screen.',
                '=== Site Details\n![textfield] Site Name\n\n=== Sign Off\n![signature] Supervisor'],
            ['How do I put fields side by side?',
                '`[table: 2x2]` makes a table with 2 rows and 2 columns, and the fields below it fill the cells left to right. `[table: 2]` makes 2 columns and adds rows as needed. A blank line ends the table.',
                '[table: 2] Contact\n[textfield] First Name\n[textfield] Last Name\n[email] Email\n[phoneNumber] Phone\n'],
            ['How do I let people add rows, like a parts list?',
                `Put the columns after \`editgrid:\`, separated by commas. After a column name, \`$\` makes it money, \`#\` a number and \`?\` a tick box; \`!\` in front makes it required. Widths: \`(s)\` is small, \`(l)\` large and \`(xl)\` extra large (they share the row ${w.s}:${w.normal}:${w.l}:${w.xl} against a normal column). Add \`~openWhenEmpty\` to show the first row ready to fill.`,
                '[editgrid: !Part(xl), Qty#(s), Price$, Installed?(s)] Parts Used'],
            ['How do I repeat a group of fields a set number of times?',
                `Start with \`[repeat: 3]\` and a name, then list the fields. A blank line ends the group. The first copy always shows; each later copy appears when the person ticks "Add another". Without a number you get ${REPEAT_COPIES} copies.`,
                '[repeat: 3] Defect\n[textfield] Defect\n[textarea] Action Taken\n']
        ]],
        ['Math and charts', [
            ['How do I calculate a total?',
                'Put `=` and a formula after the type, using other fields\' labels. The result fills itself in, updates as people type, and cannot be edited. A label that contains + - * / ( ) must be in quotes inside the formula.',
                '[number] Hours\n[currency] Rate\n[currency: =Hours * Rate] Labor Total'],
            ['How do I total a column in a row list?',
                'Right under the `[editgrid]` line, add `= Column: formula` to calculate a column in every row. Then `SUM(Column)` adds that column across all the rows.',
                '[editgrid: Item(xl), Qty#(s), Price$, Line Total$] Items\n= Line Total: Qty * Price\n\n[currency: =SUM(Line Total)] Items Total'],
            ['How do I add a chart?',
                'List number or money fields by label after `chart:`. Each bar shows the amount and its share of the total, and redraws as people type.',
                '[currency] Labor\n[currency] Materials\n[chart: Labor, Materials] Cost Breakdown']
        ]],
        ['Text, HTML and instructions', [
            ['How do I add instructions or a heading?',
                '`[content]` followed by HTML adds text, such as instructions. `[html: h2]` followed by text adds a heading; use any HTML tag in place of h2.',
                '[html: h2] Before You Start\n[content] <p>Check the area is clear before starting.</p>'],
            ['How do I format text or HTML without another app?',
                'Click the `</>` button above the shorthand. On a `[content]` or `[html: tag]` line it opens that block in a visual editor; anywhere else it starts a new `[content]` block. Format the text and click Done. Line height is 1.15 by default; select text and use the line-height button to tighten (0.8, 0.9, 1) or loosen it. Enter starts a new paragraph, Shift+Enter a new line with no gap. To paste HTML from another editor, use the editor\'s own Source code button (the last one). You can also type the HTML yourself: `[content]`, then `<<<`, the HTML, and `>>>`.',
                '[content]\n<<<\n<p>Paste HTML here</p>\n>>>'],
            ['How do I give people text to copy, like an AI prompt?',
                'Put `[copy]` and a title on its own line, then `<<<`, the text, and `>>>`. The form shows the text in a box with a Copy button. The box never appears on the printed copy.',
                '[copy] AI Prompt\n<<<\nWrite a 5-minute safety talk on [TOPIC].\n>>>']
        ]],
        ['PDF, printing and summaries', [
            ['How do I make a fillable PDF?',
                `Put \`#! pdf\` under the title. The Preview then shows the PDF, and the PDF button above the JSON downloads it. \`#! pdf long\` makes one long page for tablets, and \`#! pdf phone\` one long page sized for phones. Row lists get ${PDF_GRID_ROWS} blank rows; \`~rows: 10\` under one changes that.`,
                '# Daily Site Inspection\n#! pdf'],
            ['How do I let people print a clean copy?',
                'Put `[print]` on the first line. Submitted entries then show a button that makes a clean, print-ready PDF of the form. Use `[print: document]` to print only the content, like a document: no boxes, gray backgrounds, required marks, header or page numbers, on a portrait page.',
                '[print]'],
            ['How do I show a summary of the answers?',
                '`[allfields]` adds a formatted summary of every answered field, saved with the entry. Add `~showBlanks` under it to list unanswered fields too.',
                '[allfields] Entry Summary'],
            ['How do I find out why photo uploads fail?',
                '`[diagnostics]` adds a test section: a photo upload plus device, connection and upload-speed reports that fill themselves in. After uploading, press Confirm Photo Upload to add a full check to the results.',
                '[diagnostics] Upload Diagnostics'],
            ['How do I check a form for problems before it goes live?',
                '`[selfcheck]` adds a report that checks the form while it runs: duplicate or bad keys, code errors, conditions and code that use fields not in the form, empty choice lists, and saved answers that no longer match a field. Each problem says where it is. It never prints. Remove it before going live.',
                '[selfcheck]']
        ]],
        ['Other Form.io settings', [
            ['How do I change a setting that has no shorthand?',
                'On a new line under the field, type `~` to see every Form.io setting for that field, each with an explanation. Pick one and fill in the value. The ⓘ in the margin explains what each `~` line does.',
                '[textfield] Employee ID\n~placeholder: "e.g. 10442"\n~description: "Found on your badge"']
        ]]
    ];
    document.getElementById('help-pane').innerHTML = groups.map(([title, entries]) =>
        '<div class="help-group"><h3>' + esc(title) + '</h3>' + entries.map(([q, a, ex]) =>
            '<div class="help-entry"><div class="help-q">' + esc(q) + '</div><p class="help-a">' + md(a) + '</p>' +
            (ex ? '<div class="help-ex"><code>' + esc(ex).replace(/\n/g, '<br>') + '</code>' +
                '<button class="btn-insert" data-snippet="' + esc(ex.endsWith('\n') ? ex : ex + '\n') + '">Insert</button></div>' : '') +
            '</div>').join('') + '</div>').join('');
})();

document.querySelectorAll('.btn-insert').forEach(btn => {
    btn.addEventListener('click', (e) => {
        let snippet = e.target.getAttribute('data-snippet');
        if (snippet) snippet = snippet.replace(/\\n/g, '\n');
        if (shorthand.getCursorPosition().column > 0) snippet = '\n' + snippet;
        shorthand.insert(snippet);
        shorthand.focus();
        
        const originalText = e.target.innerText;
        e.target.innerText = "Added!";
        setTimeout(() => e.target.innerText = originalText, 1000);
    });
});

const templateList = document.createElement('div');
templateList.className = 'snippet-category';
templateList.innerHTML = '<h3>📋 Start from a Template</h3>';
templates.forEach(t => {
    const row = document.createElement('div');
    row.className = 'snippet-row';
    const name = document.createElement('code');
    name.textContent = t.name;
    const btn = document.createElement('button');
    btn.className = 'btn-insert';
    btn.textContent = 'Open';
    btn.title = 'Replace the shorthand with this template';
    btn.addEventListener('click', () => {
        if (!okToReplace()) return;
        snippetModal.classList.add('hidden');
        loadShorthand(t.shorthand);
    });
    row.append(name, btn);
    templateList.append(row);
});
document.querySelector('.snippet-columns').prepend(templateList);

const quickSnippets = [
    { name: 'panel', desc: 'Panel Container', syntax: '[panel] ${1:Panel}' },
    { name: 'fieldset', desc: 'Field Set Container', syntax: '[fieldset] ${1:Field Set}' },
    { name: 'repeat', desc: 'Super Group Repeater', syntax: '[repeat: ${2:3}] ${1:Repeat Group}' },
    { name: 'editgrid', desc: 'Edit Grid', syntax: '[editgrid] ${1:Edit Grid}' },
    { name: 'editgridcols', desc: 'Edit Grid with $ / # columns + row total', syntax: '[editgrid: ${2:Item(xl), Qty#(s), Price$, Line Total$}] ${1:Items}\n= ${3:Line Total: Qty * Price}' },
    { name: 'pdftable', desc: 'Fillable PDF table: rows, ? tick boxes, $ total', syntax: '[editgrid: ${2:Date, !Task(xl), Hours#(s), Done?(s), Cost$}] ${1:Daily Log}\n~rows: ${3:10}' },
    { name: 'datagrid', desc: 'Data Grid', syntax: '[datagrid] ${1:Data Grid}' },
    { name: 'well', desc: 'Well Container', syntax: '[well] ${1:Well}' },
    { name: 'table', desc: 'Table Layout', syntax: '[table: ${2:2x2}] ${1:Table}' },
    { name: 'sidebyside', desc: 'Two fields side by side (no table)', syntax: '[${1:textfield}] ${2:Left Field}\n~customClass: "d-inline-block w-50 align-top pr-2"\n[${3:textfield}] ${4:Right Field}\n~customClass: "d-inline-block w-50 align-top"' },
    { name: 'textfield', desc: 'Text Field', syntax: '[textfield] ${1:Text Field}' },
    { name: 'textarea', desc: 'Text Area', syntax: '[textarea] ${1:Text Area}' },
    { name: 'number', desc: 'Number Input', syntax: '[number] ${1:Number}' },
    { name: 'numberrange', desc: 'Number (Min/Max)', syntax: '[number: ${2:1-5}] ${1:Number}' },
    { name: 'currency', desc: 'US Dollars ($)', syntax: '[currency] ${1:Amount}' },
    { name: 'total', desc: 'Calculated $ Total', syntax: '[currency: =${2:Hours * Rate}] ${1:Total}' },
    { name: 'chart', desc: 'Live bar chart of fields', syntax: '[chart: ${2:Field One, Field Two}] ${1:Chart Title}' },
    { name: 'phoneNumber', desc: 'Phone Number', syntax: '[phoneNumber] ${1:Phone Number}' },
    { name: 'datetime', desc: 'Date & Time', syntax: '[datetime] ${1:Date Time}' },
    { name: 'date', desc: 'Date Only', syntax: '[date] ${1:Date}' },
    { name: 'email', desc: 'Email Input', syntax: '[email] ${1:Email}' },
    { name: 'radio', desc: 'Radio Buttons', syntax: '[radio] ${1:Question}\n- ${2:Choice 1}\n- ${3:Choice 2}' },
    { name: 'radiocolors', desc: 'Radio with colored button choices', syntax: '[radio] ${1:Question}\n~inline\n- ${2:Good} {green}\n- ${3:Needs Repair} {yellow}\n- ${4:Out of Service} {red}' },
    { name: 'checklistcolors', desc: 'Checklist: colored Pass / Fail / N/A on each question', syntax: '+++ ![radio] ${1:Question 1}\n${2:Question 2}\n~inline\n- Pass {green}\n- Fail {red}\n- N/A {gray}\n+++' },
    { name: 'radioexplain', desc: 'Question with a text area that appears when Fail is picked', syntax: '![radio] ${1:Question}\n~inline\n- Pass {green}\n- Fail {red}\n- N/A {gray}\n!+ ${2:Explain} if ${3:Fail}' },
    { name: 'radionotes', desc: 'Question with a text area that is always shown', syntax: '![radio] ${1:Question}\n- ${2:Yes}\n- ${3:No}\n+ ${4:Notes}' },
    { name: 'checklistexplain', desc: 'Checklist: each question gets a text area when Fail is picked', syntax: '+++ ![radio] ${1:Question 1}\n${2:Question 2}\n~inline\n- Pass {green}\n- Fail {red}\n- N/A {gray}\n!+ ${3:Explain} if ${4:Fail}\n+++' },
    { name: 'quiz', desc: 'Quiz question: -* marks the correct answer, ? explains it', syntax: '![radio] ${1:Question}\n- ${2:Wrong answer}\n-* ${3:Correct answer}\n- ${4:Wrong answer}\n- ${5:Wrong answer}\n? ${6:Why the correct answer is right}' },
    { name: 'truefalse', desc: 'True/false quiz question', syntax: '![radio] ${1:Statement}\n~inline\n-* True\n- False\n? ${2:Why it is true}' },
    { name: 'select', desc: 'Select Dropdown', syntax: '[select] ${1:Question}\n- ${2:Choice 1}\n- ${3:Choice 2}' },
    { name: 'selectboxes', desc: 'Checkboxes (Multi)', syntax: '[selectboxes] ${1:Question}\n- ${2:Choice 1}\n- ${3:Choice 2}' },
    { name: 'fsworkers', desc: 'Worker select', syntax: '[fsworkers] ${1:Worker}' },
    { name: 'fsproject', desc: 'Project select', syntax: '[fsproject] ${1:Project}' },
    { name: 'fsequipment', desc: 'Equipment select', syntax: '[fsequipment] ${1:Equipment}' },
    { name: 'fscompany', desc: 'Company select', syntax: '[fscompany] ${1:Company}' },
    { name: 'fsdivision', desc: 'Division select', syntax: '[fsdivision] ${1:Division}' },
    { name: 'photo', desc: 'Photo placeholder (swap in your platform\'s photo component)', syntax: '[photo]' },
    { name: 'checkbox', desc: 'Single Checkbox', syntax: '[checkbox] ${1:Checkbox}' },
    { name: 'signature', desc: 'Signature Pad', syntax: '[signature] ${1:Signature}' },
    { name: 'html', desc: 'HTML Element', syntax: '[html: ${2:h2}] ${1:Heading}' },
    { name: 'content', desc: 'HTML Content', syntax: '[content] ${1:<p>Content</p>}' },
    { name: 'contentblock', desc: 'HTML Content, multi-line (paste HTML between <<< and >>>)', syntax: '[content]\n<<<\n${1:<p>Paste HTML here</p>}\n>>>' },
    { name: 'htmlblock', desc: 'HTML Element, multi-line (paste HTML between <<< and >>>)', syntax: '[html: ${1:div}]\n<<<\n${2:<p>Paste HTML here</p>}\n>>>' },
    { name: 'copy', desc: 'Text with a Copy button, like an AI prompt (on screen, never printed)', syntax: '[copy] ${1:AI Prompt}\n<<<\n${2:Text people should copy}\n>>>' },
    { name: 'print', desc: 'Export Clean PDF button', syntax: '[print] ${1:Export Clean PDF}' },
    { name: 'printdocument', desc: 'Clean PDF of the content only, like a document (portrait)', syntax: '[print: document]' },
    { name: 'diagnostics', desc: 'Device, connection & photo upload test', syntax: '[diagnostics] ${1:Upload Diagnostics}' },
    { name: 'selfcheck', desc: 'Checks the form for problems while it runs (remove before going live)', syntax: '[selfcheck]' },
    { name: 'allfields', desc: 'Summary of every answered field (prints formatted)', syntax: '[allfields] ${1:Entry Summary}' },
    { name: 'bulk', desc: 'Bulk Mode Wrapper', syntax: '+++ ![radio] ${1:Question 1}\n${2:Question 2}\n- ${3:Choice 1}\n- ${4:Choice 2}\n+++' }
];

// Plain words people type after [ to find a component (shown and searched in the [ list)
const snippetAliases = {
    panel: 'section, group',
    repeat: 'copies',
    editgrid: 'rows, list',
    table: 'columns, layout',
    sidebyside: 'columns, half',
    textfield: 'text, short answer, name',
    textarea: 'paragraph, long text, comments',
    number: 'count, quantity',
    numberrange: 'min max, rating',
    currency: 'money, dollars, price, cost',
    total: 'sum, calculate, formula',
    chart: 'graph',
    phoneNumber: 'phone, mobile, cell',
    datetime: 'time',
    date: 'day',
    email: 'mail',
    radio: 'pick one, options',
    radiocolors: 'colors, buttons, status',
    checklistcolors: 'pass fail, inspection',
    quiz: 'test, exam, answer key, multiple choice',
    truefalse: 'true false, t/f',
    radioexplain: 'explain, follow up, if fail, comment box',
    radionotes: 'notes box, comments box',
    checklistexplain: 'checklist explain, inspection explain',
    select: 'dropdown, pick list, menu',
    selectboxes: 'checkboxes, pick many',
    checkbox: 'tick, agree, yes no',
    signature: 'sign, sign off',
    photo: 'camera, picture, image, upload',
    html: 'heading, title',
    content: 'instructions, text block',
    contentblock: 'paste html, tinymce, multi-line',
    htmlblock: 'html block',
    copy: 'ai prompt, prompt, copy text, clipboard',
    print: 'pdf, export',
    allfields: 'summary, review',
    selfcheck: 'check, lint, problems, test form',
    bulk: 'checklist, questions'
};

const stripPlaceholders = (syntax) => syntax.replace(/\$\{\d+:([^}]*)\}/g, '$1');

shorthand.completers = [{
    id: 'shorthandTags',
    identifierRegexps: [/[\[~\w.]/],
    triggerCharacters: ['['],
    getCompletions(ed, session, pos, prefix, callback) {
        if (!prefix.startsWith('[')) return callback(null, []);
        const main = quickSnippets.map((s, i) => ({
            caption: '[' + s.name,
            snippet: s.syntax,
            meta: s.desc,
            docText: stripPlaceholders(s.syntax),
            score: 1000 - i
        }));
        // Each plain word is its own entry so typing it is an exact match; they sort below the real names
        const aliases = quickSnippets.flatMap((s, i) => (snippetAliases[s.name] || '').split(',').map(a => a.trim()).filter(Boolean).map(a => ({
            caption: '[' + a,
            snippet: s.syntax,
            meta: '→ [' + s.name + '] ' + s.desc,
            docText: stripPlaceholders(s.syntax),
            score: 100 - i
        })));
        callback(null, main.concat(aliases));
    }
}, {
    // "+" under a question's choices: text area lines; after "if": that question's choices
    id: 'textAreaLines',
    identifierRegexps: [/[+!\w\/]/],
    triggerCharacters: ['+'],
    getCompletions(ed, session, pos, prefix, callback) {
        const before = session.getLine(pos.row).slice(0, pos.column);
        let r = pos.row - 1;
        while (r >= 0 && /^\s*(!?\+(?!\+)|~)/.test(session.getLine(r))) r--;
        if (r < 0 || !/^\s*-\s/.test(session.getLine(r))) return callback(null, []);
        if (/^\s*!?\+(?!\+)\s.*\bif\s/i.test(before)) {
            const choices = [];
            for (; r >= 0 && /^\s*(-\s|~)/.test(session.getLine(r)); r--) {
                const m = session.getLine(r).match(/^\s*-\s+(.*?)\s*(\{\s*\w+\s*\})?\s*$/);
                if (m && m[1]) choices.unshift(m[1]);
            }
            return callback(null, choices.map((c, i) => ({ caption: c, value: c, meta: 'choice', score: 100 - i })));
        }
        if (!/^\s*!?\+$/.test(before)) return callback(null, []);
        callback(null, [
            ['!+ Explain if Fail', '!+ ${1:Explain} if ${2:Fail}', 'Adds a text area that appears when Fail is picked. It must be filled in.'],
            ['!+ Explain if Fail, N/A', '!+ ${1:Explain} if ${2:Fail, N/A}', 'Adds a text area that appears when Fail or N/A is picked. It must be filled in.'],
            ['+ Notes', '+ ${1:Notes}', 'Adds a text area that is always shown. Filling it in is optional.'],
            ['!+ Notes', '!+ ${1:Notes}', 'Adds a text area that is always shown. It must be filled in.']
        ].map(([caption, snippet, docText], i) => ({ caption, snippet, docText, meta: 'text area', score: 1000 - i })));
    }
}];
initSettings();

function continueList(ed) {
    if (!ed.selection.isEmpty()) return false;
    const pos = ed.getCursorPosition();
    const line = ed.session.getLine(pos.row);
    if (pos.column !== line.length) return false;
    if (line.trim() === '-' || line.trim() === '-*') {
        ed.session.replace(new Range(pos.row, 0, pos.row, line.length), '');
        return true;
    }
    if (!/^\s*-\*? /.test(line)) return false;
    ed.insert('\n- ');
    return true;
}

function goToNextLine(ed) {
    const row = ed.getCursorPosition().row;
    if (row + 1 < ed.session.getLength() && ed.session.getLine(row + 1).trim() === '') {
        ed.selection.moveTo(row + 1, 0);
    } else {
        ed.navigateLineEnd();
        ed.insert('\n');
    }
}

shorthand.commands.removeCommand('indent');
shorthand.commands.removeCommand('outdent');
shorthand.commands.addCommand({ name: 'nextLine', bindKey: { win: 'Tab', mac: 'Tab' }, exec: goToNextLine });

shorthand.commands.addCommand({
    name: 'smartEnter',
    bindKey: { win: 'Return', mac: 'Return' },
    exec(ed) {
        const m = ed.tabstopManager;
        if (m) {
            if (m.index < m.tabstops.length - 1) { m.tabNext(1); return; }
            m.detach();
            ed.navigateLineEnd();
        }
        if (!continueList(ed)) ed.insert('\n');
    }
});

let tabFromLastStop = false;
shorthand.commands.on('exec', (e) => {
    const m = shorthand.tabstopManager;
    tabFromLastStop = e.command.name === 'Tab' && !!m && m.index === m.tabstops.length - 1;
});
shorthand.commands.on('afterExec', (e) => {
    if (e.command.name === 'Tab' && tabFromLastStop) {
        tabFromLastStop = false;
        goToNextLine(shorthand);
    }
});

const BAD_CHARS = {
    '‘': ["'", 'curly single quote'], '’': ["'", 'curly apostrophe'], '‚': ["'", 'low single quote'], '‛': ["'", 'reversed single quote'],
    '“': ['"', 'curly double quote'], '”': ['"', 'curly double quote'], '„': ['"', 'low double quote'], '‟': ['"', 'reversed double quote'],
    '′': ["'", 'prime'], '″': ['"', 'double prime'],
    '–': ['-', 'en dash'], '—': ['-', 'em dash'], '―': ['-', 'horizontal bar'], '−': ['-', 'minus sign'],
    '‐': ['-', 'Unicode hyphen'], '‑': ['-', 'non-breaking hyphen'],
    '…': ['...', 'ellipsis'], '•': ['-', 'bullet'],
    ' ': [' ', 'non-breaking space'], ' ': [' ', 'en space'], ' ': [' ', 'em space'], ' ': [' ', 'figure space'],
    ' ': [' ', 'thin space'], ' ': [' ', 'hair space'], ' ': [' ', 'narrow non-breaking space'],
    '​': ['', 'zero-width space'], '‌': ['', 'zero-width non-joiner'], '‍': ['', 'zero-width joiner'],
    '﻿': ['', 'invisible byte-order mark'], '­': ['', 'soft hyphen']
};
const BAD_CHAR_RE = new RegExp('[' + Object.keys(BAD_CHARS).join('') + ']', 'g');
const fixCharsBtn = document.getElementById('btn-fix-chars');
let badCharMarkers = [];

function checkBadChars() {
    const session = shorthand.session;
    badCharMarkers.forEach(id => session.removeMarker(id));
    badCharMarkers = [];
    const annotations = [];
    let count = 0;
    session.getDocument().getAllLines().forEach((line, row) => {
        const names = new Set();
        line.replace(BAD_CHAR_RE, (ch, col) => {
            count++;
            names.add(BAD_CHARS[ch][1]);
            badCharMarkers.push(session.addMarker(new Range(row, col, row, col + 1), 'bad-char', 'text', true));
            return ch;
        });
        if (names.size) annotations.push({ row, column: 0, type: 'warning', text: 'Form.io may garble: ' + [...names].join(', ') });
    });
    compileWarnings.forEach(w => annotations.push({ row: w.row, column: 0, type: 'warning', text: w.text }));
    compileHints.forEach(h => annotations.push({ row: h.row, column: 0, type: 'info', text: h.text }));
    session.setAnnotations(annotations);
    fixCharsBtn.hidden = count === 0;
    fixCharsBtn.textContent = `⚠ ${count} special character${count === 1 ? '' : 's'} · Fix`;
}

fixCharsBtn.addEventListener('click', () => {
    const pos = shorthand.getCursorPosition();
    shorthand.setValue(shorthand.getValue().replace(BAD_CHAR_RE, ch => BAD_CHARS[ch][0]), -1);
    shorthand.moveCursorToPosition(pos);
    shorthand.focus();
});

let lineKeys = [];
let syncTimer = null;
let jsonSyncTimer = null;
let jsonSyncMarker = null;
let lastSyncKey = null;
let movingShorthand = false;
let settingJson = false;

function scheduleSync() {
    if (movingShorthand) return;
    clearTimeout(syncTimer);
    syncTimer = setTimeout(syncToCursor, 120);
}

function syncToCursor() {
    let row = shorthand.getCursorPosition().row;
    armPage(pageRows.get(row));
    if (armedPage) {
        lastSyncKey = armedPage.key;
        highlightJson(null);
        if (previewFrame && previewReady && layout.previewOpen) previewFrame.contentWindow.postMessage({ type: 'focus', key: armedPage.key, center: true }, '*');
        return;
    }
    while (row >= 0 && !lineKeys[row]) row--;
    syncAll(row >= 0 ? lineKeys[row] : null, 'shorthand');
}

function rowForKey(key) {
    if (!key) return -1;
    let row = lineKeys.indexOf(key);
    const base = key.replace(/_\d+$/, '');
    if (row === -1) row = lineKeys.indexOf(base + '_1');
    if (row === -1) row = lineKeys.indexOf(base);
    return row;
}

function syncAll(key, source) {
    const changed = key !== lastSyncKey;
    lastSyncKey = key;
    highlightJson(key, changed && source !== 'json');
    if (source !== 'shorthand' && changed) {
        const row = rowForKey(key);
        if (row !== -1) {
            movingShorthand = true;
            shorthand.selection.moveTo(row, 0);
            shorthand.scrollToLine(row, true, true, () => {});
            setTimeout(() => { movingShorthand = false; }, 0);
        }
    }
    if (previewFrame && previewReady && layout.previewOpen) {
        previewFrame.contentWindow.postMessage({ type: 'focus', key, center: changed && source !== 'preview' }, '*');
    }
}

function jsonKeyAtRow(row) {
    const lines = editor.session.getDocument().getAllLines();
    let limit = lines[row] ? lines[row].search(/\S/) + 1 : 0;
    for (let r = row; r >= 0; r--) {
        const line = lines[r], indent = line.search(/\S/);
        if (indent < 0 || indent >= limit || !/\{$/.test(line.trim())) continue;
        limit = indent;
        if (line.trim() !== '{') continue;
        const keyStart = ' '.repeat(indent + 2) + '"key": ', close = ' '.repeat(indent) + '}';
        for (let s = r + 1; s < lines.length && !lines[s].startsWith(close); s++) {
            if (lines[s].startsWith(keyStart)) return JSON.parse(lines[s].slice(keyStart.length).replace(/,$/, ''));
        }
    }
    return null;
}

editor.selection.on('changeCursor', () => {
    if (settingJson) return;
    clearTimeout(jsonSyncTimer);
    jsonSyncTimer = setTimeout(() => {
        const key = jsonKeyAtRow(editor.getCursorPosition().row);
        if (key) syncAll(key, 'json');
    }, 150);
});

window.addEventListener('message', (e) => {
    if (!previewFrame || e.source !== previewFrame.contentWindow || !e.data || e.data.type !== 'preview-click') return;
    const key = (e.data.keys || []).find(k => rowForKey(k) !== -1);
    if (key) syncAll(key, 'preview');
});

function jumpAll(toEnd) {
    movingShorthand = true;
    if (toEnd) shorthand.navigateFileEnd(); else shorthand.navigateFileStart();
    shorthand.scrollToLine(toEnd ? shorthand.session.getLength() : 0, false, true, () => {});
    setTimeout(() => { movingShorthand = false; }, 0);
    editor.scrollToLine(toEnd ? editor.session.getLength() : 0, false, true, () => {});
    if (previewFrame && previewReady && layout.previewOpen) previewFrame.contentWindow.postMessage({ type: 'scrollTo', end: toEnd }, '*');
}
document.getElementById('btn-jump-top').addEventListener('click', () => jumpAll(false));
document.getElementById('btn-jump-bottom').addEventListener('click', () => jumpAll(true));

function highlightJson(key, center) {
    const session = editor.session;
    if (jsonSyncMarker !== null) { session.removeMarker(jsonSyncMarker); jsonSyncMarker = null; }
    if (!key) return;
    const lines = session.getDocument().getAllLines();
    const keyLine = '"key": ' + JSON.stringify(key);
    const keyRow = lines.findIndex(l => l.trim().replace(/,$/, '') === keyLine);
    if (keyRow === -1) return;
    const indent = ' '.repeat(lines[keyRow].search(/\S/) - 2);
    let start = keyRow, end = keyRow;
    while (start > 0 && lines[start] !== indent + '{') start--;
    while (end < lines.length - 1 && lines[end] !== indent + '}' && lines[end] !== indent + '},') end++;
    jsonSyncMarker = session.addMarker(new Range(start, 0, end, Infinity), 'sync-line', 'fullLine');
    if (center) editor.scrollToLine(start, true, true, () => {});
}

shorthand.selection.on('changeCursor', scheduleSync);

let pageRows = new Map();
let armedPage = null;
let pageMarker = null;
const copyBtn = document.getElementById('btn-copy');

function armPage(page) {
    const session = editor.session;
    if (pageMarker !== null) { session.removeMarker(pageMarker); pageMarker = null; }
    armedPage = null;
    copyBtn.classList.remove('page-armed');
    copyBtn.title = 'Copy Schema';
    if (!page) return;
    const lines = session.getDocument().getAllLines();
    const keyRow = lines.findIndex(l => l.trim().replace(/,$/, '') === '"key": ' + JSON.stringify(page.key));
    if (keyRow === -1) return;
    const indent = ' '.repeat(lines[keyRow].search(/\S/));
    let start = keyRow;
    while (start > 0 && lines[start] !== indent.slice(2) + '{') start--;
    while (start < lines.length && !lines[start].startsWith(indent + '"components": [')) start++;
    let end = start;
    if (!/\[\],?$/.test(lines[start])) while (end < lines.length - 1 && lines[end] !== indent + ']' && lines[end] !== indent + '],') end++;
    if (start >= lines.length) return;
    armedPage = page;
    pageMarker = session.addMarker(new Range(start, lines[start].indexOf('['), end, lines[end].lastIndexOf(']') + 1), 'page-copy', 'text');
    copyBtn.classList.add('page-armed');
    copyBtn.title = 'Copy page "' + page.title + '" [ ]';
    editor.scrollToLine(Math.max(0, start - 1), false, true, () => {});
}

let restored = null;
try { restored = JSON.parse(localStorage.getItem('session')); } catch (e) {}
if (!restored || typeof restored.text !== 'string') restored = { text: `[panel] Employee Onboarding
![textfield] First Name
![textfield] Last Name
[radio] Gender
- Male
- Female
- N/A

[editgrid] Work History
![textfield] Company Name
![datetime] Start Date

[table: 2x2] Example Table

+++ ![radio]
- Yes
- No
Have you worked here before?
Are you over 18?
Do you need a visa sponsorship?
+++
` };
fileName = restored.fileName || '';
savedText = typeof restored.savedText === 'string' ? restored.savedText : restored.text;
shorthand.setValue(restored.text, -1);
compileShorthand();
showFile();


