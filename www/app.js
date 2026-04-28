"use strict";

// =================== DATA & DEFAULTS ===================

const DEFAULT_FAMILY = [
  {id:"mum",  name:"Mum",  emoji:"👩", color:"indigo", role:"parent", points:0},
  {id:"dad",  name:"Dad",  emoji:"👨", color:"blue",   role:"parent", points:0},
  {id:"emma", name:"Emma", emoji:"👧", color:"pink",   role:"child",  points:85},
  {id:"jack", name:"Jack", emoji:"👦", color:"amber",  role:"child",  points:45},
];

const today = new Date();
const addDays = (d, n) => {
  const r = new Date(d); r.setDate(r.getDate() + n); return r.toISOString().split("T")[0];
};

const DEFAULT_CHORES = [
  {id:"c1",title:"Wash the dishes",       emoji:"🫧",assignedTo:"emma",points:10,dueDate:addDays(today,0),recurring:"daily", completed:false,completedAt:null,endDate:""},
  {id:"c2",title:"Take out the bins",     emoji:"🗑️",assignedTo:"jack",points:15,dueDate:addDays(today,0),recurring:"weekly",completed:false,completedAt:null,endDate:""},
  {id:"c3",title:"Vacuum the living room",emoji:"🧹",assignedTo:"emma",points:20,dueDate:addDays(today,0),recurring:"weekly",completed:true, completedAt:new Date().toISOString(),endDate:""},
  {id:"c4",title:"Feed the cat",          emoji:"🐾",assignedTo:"jack",points:5, dueDate:addDays(today,0),recurring:"daily", completed:false,completedAt:null,endDate:""},
  {id:"c5",title:"Tidy bedroom",          emoji:"🛏️",assignedTo:"emma",points:15,dueDate:addDays(today,1),recurring:"weekly",completed:false,completedAt:null,endDate:""},
  {id:"c6",title:"Set the dinner table",  emoji:"🍽️",assignedTo:"jack",points:10,dueDate:addDays(today,1),recurring:"daily", completed:false,completedAt:null,endDate:""},
  {id:"c7",title:"Clean the bathroom",    emoji:"🧽",assignedTo:"mum", points:20,dueDate:addDays(today,2),recurring:"weekly",completed:false,completedAt:null,endDate:""},
  {id:"c8",title:"Mow the lawn",          emoji:"🌿",assignedTo:"dad", points:25,dueDate:addDays(today,3),recurring:"weekly",completed:false,completedAt:null,endDate:""},
];

const DEFAULT_EVENTS = [
  {id:"e1",title:"Emma's Football Match",   type:"sports",  date:addDays(today,1), time:"10:00",location:"City Sports Park",   participants:["mum","emma"]},
  {id:"e2",title:"Jack Swimming Practice",  type:"practice",date:addDays(today,2), time:"15:30",location:"Aquatic Centre",      participants:["dad","jack"]},
  {id:"e3",title:"School Parent Evening",   type:"school",  date:addDays(today,4), time:"18:00",location:"St. Mary's School",   participants:["mum","dad"]},
  {id:"e4",title:"Emma's Birthday Party",   type:"birthday",date:addDays(today,7), time:"14:00",location:"Home",               participants:["mum","dad","emma","jack"]},
  {id:"e5",title:"Jack's Football Training",type:"sports",  date:addDays(today,9), time:"09:00",location:"Local Park",         participants:["dad","jack"]},
  {id:"e6",title:"Doctor Checkup",          type:"medical", date:addDays(today,12),time:"11:00",location:"City Medical Centre", participants:["mum","emma"]},
];

const DEFAULT_GROCERY = [
  {id:"g1", name:"Apples",            qty:"6",       category:"produce",  addedBy:"mum", checked:false},
  {id:"g2", name:"Bananas",           qty:"1 bunch", category:"produce",  addedBy:"mum", checked:true},
  {id:"g3", name:"Chicken breasts",   qty:"500g",    category:"meat",     addedBy:"dad", checked:false},
  {id:"g4", name:"Milk",              qty:"2L",      category:"dairy",    addedBy:"mum", checked:false},
  {id:"g5", name:"Cheddar cheese",    qty:"200g",    category:"dairy",    addedBy:"mum", checked:true},
  {id:"g6", name:"Pasta",             qty:"500g",    category:"pantry",   addedBy:"dad", checked:false},
  {id:"g7", name:"Tomato sauce",      qty:"2 cans",  category:"pantry",   addedBy:"mum", checked:false},
  {id:"g8", name:"Chocolate biscuits",qty:"1 pack",  category:"snacks",   addedBy:"emma",checked:false},
  {id:"g9", name:"Orange juice",      qty:"2L",      category:"snacks",   addedBy:"jack",checked:true},
  {id:"g10",name:"Washing powder",    qty:"1 box",   category:"household",addedBy:"mum", checked:false},
  {id:"g11",name:"Bread",             qty:"1 loaf",  category:"pantry",   addedBy:"dad", checked:true},
  {id:"g12",name:"Eggs",              qty:"12",      category:"dairy",    addedBy:"mum", checked:false},
];

const DEFAULT_REWARDS = [
  {id:"r1",emoji:"🍕",title:"Pizza Night Choice",      cost:50,  image:""},
  {id:"r2",emoji:"🎮",title:"Extra Screen Time (1hr)", cost:30,  image:""},
  {id:"r3",emoji:"🎬",title:"Movie Night Pick",        cost:75,  image:""},
  {id:"r4",emoji:"🍦",title:"Ice Cream Trip",          cost:40,  image:""},
  {id:"r5",emoji:"💰",title:"Pocket Money",            cost:100, image:""},
  {id:"r6",emoji:"🎯",title:"Friend Sleepover",        cost:150, image:""},
  {id:"r7",emoji:"🧸",title:"New Toy or Game",         cost:200, image:""},
  {id:"r8",emoji:"🏖️",title:"Day Trip Choice",         cost:250, image:""},
];

// =================== CHORES ICON ===================
// Overlapped broom+bucket — same visual width as a single emoji
const CHORES_ICON = '<span class="chores-icon"><i class="ci-broom">🧹</i><i class="ci-bucket">🪣</i></span>';

// =================== THEMES ===================
const THEMES = [
  { id:'default', label:'Default', bg:'#F8FAFC', card:'#FFFFFF', primary:'#6366F1', primaryLight:'#EEF2FF', text:'#1E293B', textMuted:'#64748B', border:'#E2E8F0' },
  { id:'ocean',   label:'Ocean',   bg:'#EFF6FF', card:'#FFFFFF', primary:'#2563EB', primaryLight:'#DBEAFE', text:'#1E293B', textMuted:'#64748B', border:'#BFDBFE' },
  { id:'forest',  label:'Forest',  bg:'#F0FDF4', card:'#FFFFFF', primary:'#16A34A', primaryLight:'#DCFCE7', text:'#1E293B', textMuted:'#64748B', border:'#A7F3D0' },
  { id:'sunset',  label:'Sunset',  bg:'#FFF7ED', card:'#FFFFFF', primary:'#EA580C', primaryLight:'#FFEDD5', text:'#1E293B', textMuted:'#64748B', border:'#FED7AA' },
  { id:'rose',    label:'Rose',    bg:'#FFF1F2', card:'#FFFFFF', primary:'#E11D48', primaryLight:'#FFE4E6', text:'#1E293B', textMuted:'#64748B', border:'#FECDD3' },
  { id:'purple',  label:'Purple',  bg:'#FAF5FF', card:'#FFFFFF', primary:'#9333EA', primaryLight:'#F3E8FF', text:'#1E293B', textMuted:'#64748B', border:'#E9D5FF' },
  { id:'slate',   label:'Slate',   bg:'#F1F5F9', card:'#FFFFFF', primary:'#475569', primaryLight:'#E2E8F0', text:'#1E293B', textMuted:'#64748B', border:'#CBD5E1' },
  { id:'dark',    label:'Dark',    bg:'#0F172A', card:'#1E293B', primary:'#818CF8', primaryLight:'#312E81', text:'#F1F5F9', textMuted:'#94A3B8', border:'#334155' },
];

function applyTheme(themeId) {
  const t = THEMES.find(x => x.id === themeId) || THEMES[0];
  const r = document.documentElement.style;
  r.setProperty('--bg',            t.bg);
  r.setProperty('--card',          t.card);
  r.setProperty('--primary',       t.primary);
  r.setProperty('--primary-light', t.primaryLight);
  r.setProperty('--text',          t.text);
  r.setProperty('--text-muted',    t.textMuted);
  r.setProperty('--border',        t.border);
  // Clear wallpaper when choosing a colour theme
  const bgImg = S.get('hh_bg_image', '');
  if (!bgImg) document.body.style.background = t.bg;
  S.set('hh_theme', themeId);
}

function applyBgImage(dataUrl) {
  if (dataUrl) {
    document.body.style.background = `url(${dataUrl}) center/cover fixed`;
  } else {
    const t = THEMES.find(x => x.id === S.get('hh_theme','default')) || THEMES[0];
    document.body.style.background = t.bg;
  }
  S.set('hh_bg_image', dataUrl);
}

function initTheme() {
  const saved   = S.get('hh_theme', 'default');
  applyTheme(saved);
  const bgImg   = S.get('hh_bg_image', '');
  if (bgImg) applyBgImage(bgImg);
}

// =================== CONSTANTS (must be defined before use) ===================
const EMOJI_PRESETS = ["👩","👨","👧","👦","👶","👵","👴","🧒","👱","🧑","👩‍🦱","👨‍🦱","👩‍🦰","👨‍🦰","👩‍🦳","👨‍🦳","🧔","👸","🤴","🦸","🦹","🧙","🧚","🐶","🐱","🐻","🦊","🐼","🦁","🐯","🐮","🐸","🐧","🦋","🌟","⭐","🔥","💎","🚀","🎸","🎨"];
const COLOR_OPTIONS = [
  {value:"indigo",  label:"Indigo",    dot:"#6366F1", bg:"#EEF2FF", border:"#C7D2FE", text:"#4338CA"},
  {value:"blue",    label:"Blue",      dot:"#3B82F6", bg:"#DBEAFE", border:"#BFDBFE", text:"#1D4ED8"},
  {value:"sky",     label:"Sky",       dot:"#0EA5E9", bg:"#E0F2FE", border:"#BAE6FD", text:"#0369A1"},
  {value:"cyan",    label:"Cyan",      dot:"#06B6D4", bg:"#CFFAFE", border:"#A5F3FC", text:"#0E7490"},
  {value:"teal",    label:"Teal",      dot:"#14B8A6", bg:"#CCFBF1", border:"#99F6E4", text:"#0F766E"},
  {value:"green",   label:"Green",     dot:"#10B981", bg:"#D1FAE5", border:"#A7F3D0", text:"#065F46"},
  {value:"lime",    label:"Lime",      dot:"#84CC16", bg:"#ECFCCB", border:"#D9F99D", text:"#3F6212"},
  {value:"yellow",  label:"Yellow",    dot:"#EAB308", bg:"#FEF9C3", border:"#FEF08A", text:"#713F12"},
  {value:"amber",   label:"Amber",     dot:"#F59E0B", bg:"#FEF3C7", border:"#FDE68A", text:"#92400E"},
  {value:"orange",  label:"Orange",    dot:"#F97316", bg:"#FFEDD5", border:"#FED7AA", text:"#9A3412"},
  {value:"red",     label:"Red",       dot:"#EF4444", bg:"#FEE2E2", border:"#FECACA", text:"#991B1B"},
  {value:"rose",    label:"Rose",      dot:"#F43F5E", bg:"#FFE4E6", border:"#FECDD3", text:"#9F1239"},
  {value:"pink",    label:"Pink",      dot:"#EC4899", bg:"#FCE7F3", border:"#FBCFE8", text:"#9D174D"},
  {value:"fuchsia", label:"Fuchsia",   dot:"#D946EF", bg:"#FDF4FF", border:"#F5D0FE", text:"#86198F"},
  {value:"purple",  label:"Purple",    dot:"#8B5CF6", bg:"#EDE9FE", border:"#DDD6FE", text:"#5B21B6"},
  {value:"violet",  label:"Violet",    dot:"#7C3AED", bg:"#EDE9FE", border:"#C4B5FD", text:"#4C1D95"},
  {value:"slate",   label:"Slate",     dot:"#64748B", bg:"#F1F5F9", border:"#CBD5E1", text:"#1E293B"},
  {value:"zinc",    label:"Zinc",      dot:"#71717A", bg:"#F4F4F5", border:"#D4D4D8", text:"#18181B"},
  {value:"brown",   label:"Brown",     dot:"#92400E", bg:"#FEF3C7", border:"#FDE68A", text:"#78350F"},
  {value:"coral",   label:"Coral",     dot:"#FB7185", bg:"#FFF1F2", border:"#FECDD3", text:"#BE123C"},
];

// Build MEMBER_COLORS lookup from COLOR_OPTIONS
const MEMBER_COLORS = {};
COLOR_OPTIONS.forEach(c => {
  MEMBER_COLORS[c.value] = { bg: c.bg, border: c.border, text: c.text, dot: c.dot };
});

// =================== STORAGE ===================
const S = {
  get:(k,def) => { try { return JSON.parse(localStorage.getItem(k)) ?? def; } catch(e) { return def; } },
  set:(k,v) => localStorage.setItem(k, JSON.stringify(v)),
};

// =================== STATE ===================
let state = {
  family:             S.get("hh_family",            DEFAULT_FAMILY),
  chores:             S.get("hh_chores",             DEFAULT_CHORES),
  events:             S.get("hh_events",             DEFAULT_EVENTS),
  grocery:            S.get("hh_grocery",            DEFAULT_GROCERY),
  rewards:            S.get("hh_rewards",            DEFAULT_REWARDS),
  redemptions:        S.get("hh_redemptions",        []),
  pendingRedemptions: S.get("hh_pending_redemptions",[]),
  currentUserId:      S.get("hh_current_user",       null),
};

function save() {
  S.set("hh_family",             state.family);
  S.set("hh_chores",             state.chores);
  S.set("hh_events",             state.events);
  S.set("hh_grocery",            state.grocery);
  S.set("hh_rewards",            state.rewards);
  S.set("hh_redemptions",        state.redemptions);
  S.set("hh_pending_redemptions",state.pendingRedemptions);
  S.set("hh_current_user",       state.currentUserId);
}

function currentUser() { return state.family.find(f => f.id === state.currentUserId); }
function isParent()    { const u = currentUser(); return !!(u && u.role === "parent"); }
function uid()         { return Date.now().toString(36) + Math.random().toString(36).slice(2); }

// ── Migrate old chore emojis to new ones ──
const CHORE_EMOJI_MIGRATION = {
  "🍽️": "🫧",  // Wash dishes: old plate → bubbles
  "🐱": "🐾",  // Feed the cat: old cat face → paw prints
  "🥄": "🍽️",  // Set dinner table: old spoon → plate
  "🚿": "🧽",  // Clean bathroom: old shower → sponge
};
(function migrateChoreEmojis() {
  let changed = false;
  state.chores.forEach(c => {
    if (CHORE_EMOJI_MIGRATION[c.emoji]) {
      c.emoji = CHORE_EMOJI_MIGRATION[c.emoji];
      changed = true;
    }
  });
  if (changed) save();
})();

// Render a member's avatar — photo (circular img) or emoji
function memberAvatar(m, size=40, fontSize=22) {
  if (m && m.photo) {
    return `<img src="${m.photo}" style="width:${size}px;height:${size}px;border-radius:50%;object-fit:cover;border:2px solid var(--border);flex-shrink:0">`;
  }
  return `<span style="font-size:${fontSize}px;flex-shrink:0">${m ? m.emoji : '👤'}</span>`;
}

// =================== WEEK PILL POPOVER ===================
let _popoverTimer = null;
let _activePopover = null;

function _showPopover(e, id, type) {
  // Clear any pending popover
  clearTimeout(_popoverTimer);
  _closePopover();

  const pill = e.currentTarget;
  const rect = pill.getBoundingClientRect();

  let item, name, emoji, points, assignedTo, completed, dueDate, time;
  if (type === 'chore') {
    item = state.chores.find(c => c.id === id);
    if (!item) return;
    const m = state.family.find(f => f.id === item.assignedTo);
    name = item.title; emoji = item.emoji; points = item.points;
    assignedTo = m ? m.emoji + ' ' + m.name : '';
    completed = item.completed; dueDate = item.dueDate; time = item.time || '';
  } else {
    item = state.events.find(ev => ev.id === id);
    if (!item) return;
    name = item.title; emoji = TYPE_EMOJI[item.type] || '📅'; points = null;
    assignedTo = ''; completed = false; dueDate = item.date; time = item.time || '';
  }

  const pop = document.createElement('div');
  pop.id = 'week-popover';
  pop.style.cssText = `
    position:fixed;z-index:8000;
    background:#fff;border:1px solid var(--border);border-radius:14px;
    box-shadow:0 8px 32px rgba(0,0,0,0.18);
    padding:14px;width:220px;
    animation:fadeIn .15s ease;
    pointer-events:all;
  `;

  // Position: prefer below pill, flip if near bottom
  const spaceBelow = window.innerHeight - rect.bottom;
  const top = spaceBelow > 180 ? rect.bottom + 6 : rect.top - 175;
  let left = rect.left;
  if (left + 220 > window.innerWidth - 12) left = window.innerWidth - 232;
  pop.style.top  = top + 'px';
  pop.style.left = left + 'px';

  const canComplete = type === 'chore' && !completed && (isParent() || (currentUser() && item.assignedTo === currentUser().id));
  const canEdit     = isParent();

  pop.innerHTML = `
    <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px">
      <span style="font-size:22px">${emoji}</span>
      <div style="flex:1;min-width:0">
        <div style="font-weight:600;font-size:13px;line-height:1.3;word-break:break-word">${name}</div>
        ${assignedTo ? `<div style="font-size:11px;color:var(--text-muted)">${assignedTo}</div>` : ''}
      </div>
      <button onclick="_closePopover()" style="background:none;border:none;color:var(--text-muted);cursor:pointer;font-size:18px;line-height:1;padding:0;flex-shrink:0">×</button>
    </div>
    <div style="font-size:11px;color:var(--text-muted);margin-bottom:12px;display:flex;gap:10px;flex-wrap:wrap">
      ${dueDate ? `<span>📅 ${formatDate(dueDate)}</span>` : ''}
      ${time    ? `<span>🕐 ${time}</span>` : ''}
      ${points  ? `<span>⭐ ${points} pts</span>` : ''}
      ${completed ? `<span style="color:var(--success);font-weight:600">✅ Done</span>` : ''}
    </div>
    <div style="display:flex;flex-direction:column;gap:7px">
      ${canComplete ? `
        <button onclick="_popComplete('${id}')" style="background:var(--success);color:#fff;border:none;border-radius:8px;padding:9px 12px;font-size:13px;font-weight:600;cursor:pointer;font-family:inherit;text-align:left;display:flex;align-items:center;gap:8px">
          ✅ Mark as Done
        </button>` : ''}
      ${completed && type==='chore' ? `
        <button onclick="_popUncomplete('${id}')" style="background:#F1F5F9;color:var(--text);border:1px solid var(--border);border-radius:8px;padding:9px 12px;font-size:13px;font-weight:600;cursor:pointer;font-family:inherit;text-align:left;display:flex;align-items:center;gap:8px">
          ↩️ Mark Incomplete
        </button>` : ''}
      ${canEdit ? `
        <button onclick="_popEdit('${id}','${type}')" style="background:var(--primary-light);color:var(--primary);border:1px solid #C7D2FE;border-radius:8px;padding:9px 12px;font-size:13px;font-weight:600;cursor:pointer;font-family:inherit;text-align:left;display:flex;align-items:center;gap:8px">
          ✏️ Edit ${type === 'chore' ? 'Chore' : 'Event'}
        </button>
        <button onclick="_popDelete('${id}','${type}')" style="background:#FEF2F2;color:var(--danger);border:1px solid #FECACA;border-radius:8px;padding:9px 12px;font-size:13px;font-weight:600;cursor:pointer;font-family:inherit;text-align:left;display:flex;align-items:center;gap:8px">
          🗑️ Delete
        </button>` : ''}
    </div>
  `;

  document.body.appendChild(pop);
  _activePopover = pop;

  // Close on outside click
  setTimeout(() => {
    document.addEventListener('click', _popoverOutsideClick, { once:true, capture:true });
  }, 50);
}

function _popoverOutsideClick(e) {
  if (_activePopover && !_activePopover.contains(e.target)) _closePopover();
  else if (_activePopover) document.addEventListener('click', _popoverOutsideClick, { once:true, capture:true });
}

function _closePopover() {
  if (_activePopover) { _activePopover.remove(); _activePopover = null; }
  document.removeEventListener('click', _popoverOutsideClick, true);
}

function _popComplete(id) {
  _closePopover();
  completeChore(id);
}

function _popUncomplete(id) {
  _closePopover();
  const c = state.chores.find(c => c.id === id);
  if (c) { c.completed = false; c.completedAt = null; }
  save(); showToast('Chore marked incomplete'); renderDashboard();
}

function _popEdit(id, type) {
  _closePopover();
  if (type === 'chore') {
    const c = state.chores.find(c => c.id === id);
    if (!c) return;
    const memOpts = state.family.map(m => `<option value="${m.id}" ${m.id===c.assignedTo?'selected':''}>${m.emoji} ${m.name}</option>`).join('');
    openModal(
      `<div class="modal-header"><h3>Edit Chore</h3><button class="modal-close" onclick="closeModal()">×</button></div>
      <div class="form-group"><label>Title</label><input type="text" id="ec-title" value="${c.title.replace(/"/g,'&quot;')}"></div>
      <div class="form-row">
        <div class="form-group"><label>Emoji</label><input type="text" id="ec-emoji" value="${c.emoji}" style="width:70px"></div>
        <div class="form-group"><label>Points</label>
          <select id="ec-points">${[5,10,15,20,25].map(p=>`<option value="${p}" ${c.points==p?'selected':''}>${p}</option>`).join('')}</select>
        </div>
      </div>
      <div class="form-group"><label>Assigned To</label><select id="ec-assign">${memOpts}</select></div>
      <div class="form-row">
        <div class="form-group"><label>Due Date</label><input type="date" id="ec-date" value="${c.dueDate}"></div>
        <div class="form-group"><label>Time</label><input type="time" id="ec-time" value="${c.time||''}"></div>
      </div>
      <div class="form-group"><label>Recurring</label>
        <select id="ec-recurring">
          <option value="none" ${c.recurring==='none'?'selected':''}>None</option>
          <option value="daily" ${c.recurring==='daily'?'selected':''}>Daily</option>
          <option value="weekly" ${c.recurring==='weekly'?'selected':''}>Weekly</option>
        </select>
      </div>
      <div class="form-actions">
        <button class="btn-secondary" onclick="closeModal()">Cancel</button>
        <button class="btn-primary" onclick="_saveEditChore('${id}')">Save Changes</button>
      </div>`
    );
  } else {
    const ev = state.events.find(e => e.id === id);
    if (!ev) return;
    const memOpts = state.family.map(m => `<option value="${m.id}" ${ev.participants.includes(m.id)?'selected':''}>${m.emoji} ${m.name}</option>`).join('');
    openModal(
      `<div class="modal-header"><h3>Edit Event</h3><button class="modal-close" onclick="closeModal()">×</button></div>
      <div class="form-group"><label>Title</label><input type="text" id="ee-title" value="${ev.title.replace(/"/g,'&quot;')}"></div>
      <div class="form-row">
        <div class="form-group"><label>Date</label><input type="date" id="ee-date" value="${ev.date}"></div>
        <div class="form-group"><label>Time</label><input type="time" id="ee-time" value="${ev.time||''}"></div>
      </div>
      <div class="form-group"><label>Location</label><input type="text" id="ee-location" value="${(ev.location||'').replace(/"/g,'&quot;')}"></div>
      <div class="form-group"><label>Type</label>
        <select id="ee-type">
          ${['sports','practice','school','birthday','medical','other'].map(t=>`<option value="${t}" ${ev.type===t?'selected':''}>${TYPE_EMOJI[t]} ${t.charAt(0).toUpperCase()+t.slice(1)}</option>`).join('')}
        </select>
      </div>
      <div class="form-group"><label>Participants</label>
        <select id="ee-participants" multiple style="height:90px">${memOpts}</select>
        <div style="font-size:11px;color:var(--text-muted);margin-top:4px">Hold Ctrl/Cmd to select multiple</div>
      </div>
      <div class="form-actions">
        <button class="btn-secondary" onclick="closeModal()">Cancel</button>
        <button class="btn-primary" onclick="_saveEditEvent('${id}')">Save Changes</button>
      </div>`
    );
  }
}

function _saveEditChore(id) {
  const c = state.chores.find(c => c.id === id);
  if (!c) return;
  const title = document.getElementById('ec-title').value.trim();
  if (!title) { showToast('Please enter a title'); return; }
  c.title     = title;
  c.emoji     = document.getElementById('ec-emoji').value.trim() || c.emoji;
  c.points    = parseInt(document.getElementById('ec-points').value) || c.points;
  c.assignedTo= document.getElementById('ec-assign').value;
  c.dueDate   = document.getElementById('ec-date').value;
  c.time      = document.getElementById('ec-time').value;
  c.recurring = document.getElementById('ec-recurring').value;
  save(); closeModal(); showToast('Chore updated!'); render(currentView); renderDashboard();
}

function _saveEditEvent(id) {
  const ev = state.events.find(e => e.id === id);
  if (!ev) return;
  const title = document.getElementById('ee-title').value.trim();
  if (!title) { showToast('Please enter a title'); return; }
  ev.title    = title;
  ev.date     = document.getElementById('ee-date').value;
  ev.time     = document.getElementById('ee-time').value;
  ev.location = document.getElementById('ee-location').value.trim();
  ev.type     = document.getElementById('ee-type').value;
  const sel   = document.getElementById('ee-participants');
  ev.participants = Array.from(sel.selectedOptions).map(o => o.value);
  save(); closeModal(); showToast('Event updated!'); render(currentView); renderDashboard();
}

function _popDelete(id, type) {
  _closePopover();
  if (type === 'chore') {
    if (!confirm('Delete this chore?')) return;
    state.chores = state.chores.filter(c => c.id !== id);
    showToast('Chore deleted');
  } else {
    if (!confirm('Delete this event?')) return;
    state.events = state.events.filter(e => e.id !== id);
    showToast('Event deleted');
  }
  save(); renderDashboard();
}

// =================== DRAG & DROP (Desktop + Touch) ===================
let _dragItem  = null;
let _touchClone = null;
let _lastHighlighted = null;

const SLOT_TIMES = { morning:'08:00', afternoon:'13:00', evening:'18:00' };

// ── Desktop DnD ──────────────────────────────────────────
function _pillDragStart(e, id, type) {
  _dragItem = { id, type };
  e.dataTransfer.effectAllowed = 'move';
  e.dataTransfer.setData('text/plain', id);
  setTimeout(() => { if (e.target) e.target.style.opacity = '0.35'; }, 0);
}

function _pillDragEnd(e) {
  if (e.target) e.target.style.opacity = '';
  _clearCellHighlights();
}

function _cellDragOver(e, el) {
  e.preventDefault();
  e.dataTransfer.dropEffect = 'move';
  _highlightCell(el);
}

function _cellDragLeave(el) {
  _unhighlightCell(el);
}

function _cellDrop(e, date, slot) {
  e.preventDefault();
  _unhighlightCell(e.currentTarget);
  _applyDrop(date, slot);
}

// ── Touch DnD ────────────────────────────────────────────
let _touchHoldTimer = null;
let _touchMoved = false;

function _pillTouchStart(e, id, type) {
  _touchMoved = false;
  // Short tap → popover; long press (300ms) → drag
  _touchHoldTimer = setTimeout(() => {
    _touchHoldTimer = null;
    _startTouchDrag(e, id, type);
  }, 300);

  // Store initial touch for move detection
  const touch = e.touches[0];
  e.currentTarget._touchStartX = touch.clientX;
  e.currentTarget._touchStartY = touch.clientY;
  e.currentTarget._touchId = id;
  e.currentTarget._touchType = type;
}

function _startTouchDrag(e, id, type) {
  _dragItem = { id, type };
  const touch = e.touches ? e.touches[0] : e.changedTouches[0];
  const src = e.currentTarget || e.target;

  // Create floating ghost clone
  const rect = src.getBoundingClientRect();
  _touchClone = src.cloneNode(true);
  Object.assign(_touchClone.style, {
    position:      'fixed',
    left:          rect.left + 'px',
    top:           rect.top  + 'px',
    width:         rect.width + 'px',
    opacity:       '0.85',
    pointerEvents: 'none',
    zIndex:        '9999',
    boxShadow:     '0 8px 24px rgba(99,102,241,.35)',
    transform:     'scale(1.06)',
    transition:    'transform .1s',
    borderRadius:  '8px',
  });
  document.body.appendChild(_touchClone);
  src.style.opacity = '0.3';

  // Store offsets so clone follows finger accurately
  _touchClone._offX = touch.clientX - rect.left;
  _touchClone._offY = touch.clientY - rect.top;
  _touchClone._src  = src;
}

function _pillTouchMove(e) {
  // Cancel hold timer on significant movement
  const t0 = e.touches[0];
  const src = e.currentTarget;
  if (src._touchStartX !== undefined) {
    const dx = Math.abs(t0.clientX - src._touchStartX);
    const dy = Math.abs(t0.clientY - src._touchStartY);
    if (dx > 8 || dy > 8) {
      _touchMoved = true;
      clearTimeout(_touchHoldTimer);
      _touchHoldTimer = null;
      if (!_touchClone && _dragItem) _startTouchDrag(e, _dragItem.id, _dragItem.type);
    }
  }
  if (!_touchClone) return;
  e.preventDefault(); // prevent page scroll while dragging
  const t1 = e.touches[0];
  _touchClone.style.left = (t1.clientX - _touchClone._offX) + 'px';
  _touchClone.style.top  = (t1.clientY - _touchClone._offY) + 'px';

  // Highlight whichever cell is under the finger
  _touchClone.style.display = 'none';
  const target = document.elementFromPoint(t1.clientX, t1.clientY);
  _touchClone.style.display = '';
  const cell = target ? target.closest('.week-cell') : null;
  if (cell !== _lastHighlighted) {
    if (_lastHighlighted) _unhighlightCell(_lastHighlighted);
    if (cell) _highlightCell(cell);
    _lastHighlighted = cell;
  }
}

function _pillTouchEnd(e) {
  clearTimeout(_touchHoldTimer);
  _touchHoldTimer = null;

  // Short tap (no drag initiated) → show popover
  if (!_touchClone && !_touchMoved && _dragItem) {
    const id   = e.currentTarget._touchId   || _dragItem.id;
    const type = e.currentTarget._touchType || _dragItem.type;
    _dragItem = null;
    _showPopover(e, id, type);
    return;
  }
  if (!_touchClone) return;
  const touch = e.changedTouches[0];

  // Find drop target
  _touchClone.style.display = 'none';
  const target = document.elementFromPoint(touch.clientX, touch.clientY);
  _touchClone.style.display = '';
  const cell = target ? target.closest('.week-cell') : null;

  // Clean up ghost
  if (_touchClone._src) _touchClone._src.style.opacity = '';
  _touchClone.remove();
  _touchClone = null;
  if (_lastHighlighted) { _unhighlightCell(_lastHighlighted); _lastHighlighted = null; }

  if (cell && cell.dataset.date && cell.dataset.slot) {
    _applyDrop(cell.dataset.date, cell.dataset.slot);
  } else {
    _dragItem = null;
  }
}

// ── Shared helpers ────────────────────────────────────────
function _highlightCell(el) {
  el.style.borderStyle  = 'dashed';
  el.style.borderColor  = '#6366F1';
  el.style.background   = '#EEF2FF';
}

function _unhighlightCell(el) {
  el.style.borderStyle  = 'solid';
  el.style.borderColor  = el.dataset.istoday === '1' ? '#C7D2FE' : '';
  el.style.background   = el.dataset.istoday === '1' ? '#F5F3FF' : '#F8FAFC';
}

function _clearCellHighlights() {
  document.querySelectorAll('.week-cell').forEach(c => _unhighlightCell(c));
}

function _applyDrop(date, slot) {
  if (!_dragItem) return;
  const newTime = SLOT_TIMES[slot];
  if (_dragItem.type === 'chore') {
    const item = state.chores.find(c => c.id === _dragItem.id);
    if (item) { item.dueDate = date; item.time = newTime; }
    showToast('✅ Chore moved to ' + slot);
  } else {
    const item = state.events.find(ev => ev.id === _dragItem.id);
    if (item) { item.date = date; item.time = newTime; }
    showToast('📅 Event moved to ' + slot);
  }
  _dragItem = null;
  save();
  render(currentView);
  if (currentView !== 'dashboard') renderDashboard();
}

// =================== HELPERS ===================
function formatDate(ds) {
  if (!ds) return "";
  const ts = new Date().toISOString().split("T")[0];
  const tm = addDays(new Date(), 1);
  if (ds === ts) return "Today";
  if (ds === tm) return "Tomorrow";
  return new Date(ds + "T00:00:00").toLocaleDateString("en-GB", {weekday:"short",day:"numeric",month:"short"});
}
const TYPE_EMOJI = {sports:"⚽",practice:"🏃",birthday:"🎂",medical:"🏥",school:"🎓",other:"📅"};

// =================== NAVIGATION ===================
let currentView = "dashboard";
let scheduleView = "week";

function showView(view) {
  currentView = view;
  document.querySelectorAll("[data-view]").forEach(el => {
    el.style.display = el.dataset.view === view ? "block" : "none";
  });
  document.querySelectorAll(".nav-tab").forEach(tab => {
    tab.classList.toggle("active", tab.dataset.nav === view);
  });
  // Settings tab visible to all logged-in users (theme picker for everyone)
  document.querySelectorAll("[data-nav=settings]").forEach(tab => {
    tab.style.display = state.currentUserId ? "" : "none";
  });
  render(view);
}

function render(view) {
  switch(view) {
    case "switcher":  renderUserSwitcher(); break;
    case "dashboard": renderDashboard();    break;
    case "chores":    renderChores();       break;
    case "schedule":  renderSchedule();     break;
    case "grocery":   renderGrocery();      break;
    case "rewards":   renderRewards();      break;
    case "settings":
      // Bust subscription detail cache on each settings visit so card is fresh
      if (typeof HHSubscriptions !== 'undefined' && HHSubscriptions._clearDetailCache) {
        HHSubscriptions._clearDetailCache();
      }
      renderSettings();
      break;
  }
}

// =================== MODAL ===================
function openModal(html) {
  document.getElementById("modal-container").innerHTML = html;
  document.getElementById("modal-overlay").style.display = "flex";
}
function closeModal(e) {
  if (e && e.type === "click" && e.target !== document.getElementById("modal-overlay")) return;
  document.getElementById("modal-overlay").style.display = "none";
}

// =================== TOAST ===================
let toastTimer;
function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.style.display = "block";
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.style.display = "none"; }, 3000);
}

// =================== CONFETTI ===================
function launchConfetti() {
  const canvas = document.getElementById("confetti-canvas");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth; canvas.height = window.innerHeight;
  const colors = ["#6366F1","#10B981","#F59E0B","#EF4444","#8B5CF6","#EC4899","#06B6D4"];
  const pieces = Array.from({length:120}, () => ({
    x:Math.random()*canvas.width, y:-10, r:Math.random()*8+4,
    color:colors[Math.floor(Math.random()*colors.length)],
    vx:(Math.random()-.5)*6, vy:Math.random()*4+2,
    rot:Math.random()*360, rotSpeed:(Math.random()-.5)*8, alpha:1,
  }));
  let raf;
  (function draw() {
    ctx.clearRect(0,0,canvas.width,canvas.height);
    let alive = false;
    pieces.forEach(p => {
      p.x+=p.vx; p.y+=p.vy; p.vy+=0.1; p.rot+=p.rotSpeed;
      p.alpha = Math.max(0, p.alpha-0.012);
      if (p.alpha>0) alive=true;
      ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(p.rot*Math.PI/180);
      ctx.globalAlpha=p.alpha; ctx.fillStyle=p.color;
      ctx.fillRect(-p.r/2,-p.r/2,p.r,p.r*.5); ctx.restore();
    });
    if (alive) raf=requestAnimationFrame(draw);
    else ctx.clearRect(0,0,canvas.width,canvas.height);
  })();
}

function floatPoints(pts) {
  const el = document.createElement("div");
  el.className = "float-points";
  el.textContent = "+" + pts + " pts";
  el.style.left = (window.innerWidth/2-40)+"px";
  el.style.top  = (window.innerHeight/2)+"px";
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 1100);
}

// =================== USER SWITCHER ===================
function showUserSwitcher() { showView("switcher"); }

function renderUserSwitcher() {
  let h = "<div style='padding:24px'><h2 style='margin-bottom:8px'>Who are you? 👋</h2>";
  h += "<p style='color:var(--text-muted);margin-bottom:24px'>Tap your name to continue</p>";
  h += "<div style='display:grid;grid-template-columns:repeat(2,1fr);gap:12px'>";
  state.family.forEach(m => {
    const mc = MEMBER_COLORS[m.color] || MEMBER_COLORS.indigo;
    h += `<div class='card user-card' onclick='selectUser("${m.id}")' style='border:2px solid ${mc.border}'>`;
    h += `<div style="display:flex;justify-content:center;margin-bottom:8px">${renderMemberAvatar(m, 72)}</div>`;
    h += "<div style='font-weight:600;font-size:16px'>" + m.name + "</div>";
    h += "<span class='badge badge-" + m.role + "'>" + (m.role==="parent" ? "👑 Parent" : "⭐ Child") + "</span>";
    if (m.role==="child") h += `<div style='margin-top:8px;font-size:22px;font-weight:700;color:${mc.dot}'>${m.points} pts</div>`;
    h += "</div>";
  });
  h += "</div></div>";
  document.querySelector("[data-view=switcher]").innerHTML = h;
}

function selectUser(id) {
  state.currentUserId = id; save(); updateTopBar(); showView("dashboard");
}

// =================== TOP BAR ===================
function updateTopBar() {
  const u = currentUser();
  const pill = document.getElementById("user-pill");
  if (u) {
    const src = u.avatarUrl || u.photo;
    const avatar = src
      ? `<img src="${src}" style="width:22px;height:22px;border-radius:50%;object-fit:cover;vertical-align:middle;margin-right:5px">`
      : `<span style="margin-right:4px">${u.emoji}</span>`;
    pill.innerHTML = avatar + u.name;
    pill.className = "user-pill color-"+u.color;
  } else {
    pill.innerHTML = "👤 Select User";
    pill.className = "user-pill";
  }
}

// =================== DASHBOARD ===================

let dashView = "today"; // "today" | "week"

function getWeekDates() {
  // Returns array of 7 date strings Mon→Sun for the current week
  const now = new Date();
  const day = now.getDay(); // 0=Sun
  const monday = new Date(now);
  monday.setDate(now.getDate() - ((day + 6) % 7));
  return Array.from({length:7}, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return d.toISOString().split("T")[0];
  });
}

const TIME_SLOTS = [
  { key:"morning",   label:"Morning",   icon:"🌅", range:"Before 12pm",  test: t => !t || t < "12:00" },
  { key:"afternoon", label:"Afternoon", icon:"☀️",  range:"12pm – 5pm",   test: t => t >= "12:00" && t < "17:00" },
  { key:"evening",   label:"Evening",   icon:"🌙", range:"After 5pm",    test: t => t >= "17:00" },
];

function getSlot(time) {
  if (!time) return "morning"; // chores without time → morning
  if (time < "12:00") return "morning";
  if (time < "17:00") return "afternoon";
  return "evening";
}

function renderWeekView() {
  const ts = new Date().toISOString().split("T")[0];
  const weekDates = getWeekDates();
  const dayNames = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];

  // Legend
  let h = "<div style='margin-bottom:16px'>";
  h += "<div style='display:flex;gap:10px;margin-bottom:14px;flex-wrap:wrap;align-items:center'>";
  state.family.forEach(m => {
    const mc = MEMBER_COLORS[m.color] || MEMBER_COLORS.indigo;
    h += `<div style='display:flex;align-items:center;gap:5px;font-size:12px;font-weight:600;color:${mc.text};background:${mc.bg};border:1px solid ${mc.border};padding:3px 10px;border-radius:20px'>`;
    h += `<span style='width:8px;height:8px;border-radius:50%;background:${mc.dot};display:inline-block'></span>${renderMemberAvatar(m,18)} ${m.name}</div>`;
  });
  h += "</div>";

  // Scrollable grid
  h += "<div style='overflow-x:auto;-webkit-overflow-scrolling:touch;'>";
  // Layout: Y-axis labels (80px) + 7 day columns
  h += "<div style='min-width:720px'>";

  // ── Header row: empty corner + day names ──
  // Must use same gap as data rows so columns align perfectly
  h += "<div style='display:grid;grid-template-columns:72px repeat(7,1fr);gap:4px;margin-bottom:4px'>";
  h += "<div></div>"; // corner spacer
  weekDates.forEach((date, i) => {
    const isToday = date === ts;
    const d = new Date(date + "T00:00:00");
    h += `<div style='text-align:center;padding:6px 2px;border-radius:10px;background:${isToday?"var(--primary)":"transparent"};color:${isToday?"#fff":"var(--text-muted)"}'>`;
    h += `<div style='font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;overflow:hidden'>${dayNames[i]}</div>`;
    h += `<div style='font-size:16px;font-weight:700;color:${isToday?"#fff":"var(--text)"}'>${d.getDate()}</div>`;
    h += `<div style='font-size:9px;opacity:.7'>${d.toLocaleDateString("en-GB",{month:"short"})}</div>`;
    h += `</div>`;
  });
  h += "</div>";

  // ── Time slot rows ──
  TIME_SLOTS.forEach(slot => {
    // Row: Y-label + 7 day cells — gap must match header row
    h += "<div style='display:grid;grid-template-columns:72px repeat(7,1fr);gap:4px;margin-bottom:4px'>";

    // Y-axis label
    h += `<div style='display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding-top:10px;gap:2px'>`;
    h += `<span style='font-size:16px'>${slot.icon}</span>`;
    h += `<span style='font-size:10px;font-weight:700;color:var(--text-muted);text-transform:uppercase;letter-spacing:.5px;text-align:center;line-height:1.2'>${slot.label}</span>`;
    h += `<span style='font-size:9px;color:var(--text-muted);opacity:.7;text-align:center'>${slot.range}</span>`;
    h += `</div>`;

    // Day cells for this slot
    weekDates.forEach(date => {
      const isToday = date === ts;
      const slotChores = state.chores.filter(c => c.dueDate === date && getSlot(c.time||"") === slot.key);
      const slotEvents = state.events.filter(e => e.date === date && getSlot(e.time) === slot.key);

      // Cell — droppable (desktop + touch)
      h += `<div class="week-cell"
        data-istoday="${isToday?'1':'0'}"
        data-date="${date}"
        data-slot="${slot.key}"
        style='background:${isToday?"#F5F3FF":"#F8FAFC"};border:1px solid ${isToday?"#C7D2FE":"var(--border)"};border-radius:10px;padding:8px;min-height:80px;overflow:hidden;min-width:0;transition:background .15s,border-color .15s'
        ondragover="_cellDragOver(event,this)"
        ondragleave="_cellDragLeave(this)"
        ondrop="_cellDrop(event,'${date}','${slot.key}')">`;

      slotChores.forEach(c => {
        const m = state.family.find(f => f.id === c.assignedTo);
        const mc = m ? (MEMBER_COLORS[m.color] || MEMBER_COLORS.indigo) : MEMBER_COLORS.indigo;
        h += `<div draggable="true"
          ondragstart="_pillDragStart(event,'${c.id}','chore')"
          ondragend="_pillDragEnd(event)"
          ontouchstart="_pillTouchStart(event,'${c.id}','chore')"
          ontouchmove="_pillTouchMove(event)"
          ontouchend="_pillTouchEnd(event)"
          onclick="_showPopover(event,'${c.id}','chore')"
          style='background:${mc.bg};border:1px solid ${mc.border};border-radius:6px;padding:4px 6px;margin-bottom:3px;font-size:11px;font-weight:500;color:${mc.text};display:flex;align-items:center;gap:3px;cursor:pointer;touch-action:none;user-select:none;overflow:hidden;min-width:0;${c.completed?"opacity:0.45;text-decoration:line-through":""}'>`;
        h += `<span style='opacity:.4;font-size:10px;cursor:grab;flex-shrink:0'>⠿</span><span style='flex-shrink:0'>${c.emoji}</span><span style='overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1;min-width:0'>${c.title}</span></div>`;
      });

      slotEvents.forEach(ev => {
        h += `<div draggable="true"
          ondragstart="_pillDragStart(event,'${ev.id}','event')"
          ondragend="_pillDragEnd(event)"
          ontouchstart="_pillTouchStart(event,'${ev.id}','event')"
          ontouchmove="_pillTouchMove(event)"
          ontouchend="_pillTouchEnd(event)"
          onclick="_showPopover(event,'${ev.id}','event')"
          style='background:#F1F5F9;border:1px solid #CBD5E1;border-radius:6px;padding:4px 6px;margin-bottom:3px;font-size:11px;font-weight:500;color:#475569;display:flex;align-items:center;gap:3px;cursor:pointer;touch-action:none;user-select:none;overflow:hidden;min-width:0'>`;
        h += `<span style='opacity:.4;font-size:10px;cursor:grab;flex-shrink:0'>⠿</span><span style='flex-shrink:0'>${TYPE_EMOJI[ev.type]||"📅"}</span><span style='overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1;min-width:0'>${ev.title}</span>`;
        if (ev.time) h += `<span style='font-size:10px;opacity:.7;flex-shrink:0;margin-left:2px'>${ev.time}</span>`;
        h += `</div>`;
      });

      if (!slotChores.length && !slotEvents.length) {
        h += `<div style='height:60px;display:flex;align-items:center;justify-content:center;font-size:11px;color:#CBD5E1;user-select:none'>drop here</div>`;
      }

      h += `</div>`;
    });

    h += "</div>"; // row
  });

  h += "</div></div></div>"; // min-width, scroll, wrapper
  return h;
}

function renderDashboard() {
  const u = currentUser();
  if (!u) { showView("switcher"); return; }
  const ts    = new Date().toISOString().split("T")[0];
  const hour  = new Date().getHours();
  const greet = hour<12?"Good morning":hour<17?"Good afternoon":"Good evening";
  const todayChores = state.chores.filter(c=>c.dueDate===ts);
  const doneToday   = todayChores.filter(c=>c.completed).length;
  const groceryLeft = state.grocery.filter(g=>!g.checked).length;
  const kids        = state.family.filter(f=>f.role==="child");
  const upEvts      = state.events.filter(e=>e.date>=ts).sort((a,b)=>a.date.localeCompare(b.date)).slice(0,3);

  let h = "<div style='padding:20px'>";
  h += "<h1 style='font-size:22px;margin-bottom:4px;display:flex;align-items:center;gap:8px'>" + greet + ", " + u.name + "! " + renderMemberAvatar(u, 28) + "</h1>";
  h += "<p style='color:var(--text-muted);margin-bottom:16px'>" + new Date().toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"}) + "</p>";

  // Toggle: Today / Week
  h += "<div style='display:flex;gap:8px;margin-bottom:20px'>";
  h += `<button onclick='setDashView("today")' class='${dashView==="today"?"btn-primary":"btn-secondary"}' style='padding:7px 18px;font-size:13px'>Today</button>`;
  h += `<button onclick='setDashView("week")' class='${dashView==="week"?"btn-primary":"btn-secondary"}' style='padding:7px 18px;font-size:13px'>This Week</button>`;
  h += "</div>";

  if (dashView === "week") {
    h += renderWeekView();
  } else {
    // TODAY VIEW
    h += "<div style='display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:16px'>";
    h += "<div class='card' onclick='showView(\"chores\")' style='cursor:pointer'>";
    h += "<div style='font-size:24px;margin-bottom:4px'>" + CHORES_ICON + "</div>";
    h += "<div style='font-size:13px;color:var(--text-muted)'>Today&#39;s Chores</div>";
    h += "<div style='font-size:22px;font-weight:700;color:var(--primary)'>" + doneToday + "/" + todayChores.length + "</div>";
    const rem = todayChores.length-doneToday;
    h += "<div style='font-size:12px;color:var(--success)'>" + (doneToday===todayChores.length&&todayChores.length>0?"🎉 All done!":rem+" remaining") + "</div></div>";
    h += "<div class='card' onclick='showView(\"grocery\")' style='cursor:pointer'>";
    h += "<div style='font-size:24px;margin-bottom:4px'>🛒</div>";
    h += "<div style='font-size:13px;color:var(--text-muted)'>Grocery List</div>";
    h += "<div style='font-size:22px;font-weight:700;color:var(--primary)'>" + groceryLeft + "</div>";
    h += "<div style='font-size:12px;color:var(--text-muted)'>items to get</div></div></div>";

    if (u.role==="child") {
      h += "<div class='card' style='margin-bottom:16px;text-align:center;cursor:pointer' onclick='showView(\"rewards\")'>";
      h += "<div style='font-size:13px;color:var(--text-muted);margin-bottom:4px'>Your Points 🏆</div>";
      h += "<div class='points-display'>" + u.points + "</div>";
      h += "<div style='font-size:13px;color:var(--text-muted);margin-top:4px'>Keep earning to unlock rewards!</div></div>";
    } else {
      h += "<div class='card' style='margin-bottom:16px'><div style='font-size:14px;font-weight:600;margin-bottom:12px'>👪 Kids' Points</div>";
      kids.forEach(k => {
        const mc = MEMBER_COLORS[k.color] || MEMBER_COLORS.indigo;
        h += `<div style='display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--border)'>`;
        h += `<div style='display:flex;align-items:center;gap:8px'><span style='width:10px;height:10px;border-radius:50%;background:${mc.dot};display:inline-block'></span>${renderMemberAvatar(k,20)} ${k.name}</div>`;
        h += `<div style='font-weight:700;color:${mc.dot}'>${k.points} pts</div></div>`;
      });
      h += "</div>";
    }

    if (upEvts.length) {
      h += "<div class='card' style='margin-bottom:16px'><div style='font-size:14px;font-weight:600;margin-bottom:12px'>📅 Upcoming</div>";
      upEvts.forEach(ev => {
        h += "<div style='display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--border)'>";
        h += "<span style='font-size:20px'>" + (TYPE_EMOJI[ev.type]||"📅") + "</span>";
        h += "<div><div style='font-weight:500;font-size:14px'>" + ev.title + "</div>";
        h += "<div style='font-size:12px;color:var(--text-muted)'>" + formatDate(ev.date) + (ev.time?" · "+ev.time:"") + "</div></div></div>";
      });
      h += "</div>";
    }
  }

  if (isParent()) {
    h += "<div style='margin-top:8px'><div style='font-size:14px;font-weight:600;margin-bottom:10px'>Quick Add</div>";
    h += "<div style='display:flex;gap:10px;flex-wrap:wrap'>";
    h += "<button class='btn-primary' onclick='openAddChore()'>+ Chore</button>";
    h += "<button class='btn-secondary' onclick='openAddEvent()'>+ Event</button>";
    h += "<button class='btn-secondary' onclick='openAddGrocery()'>+ Grocery</button></div></div>";
  }
  h += "</div>";
  document.querySelector("[data-view=dashboard]").innerHTML = h;
}

function setDashView(v) {
  dashView = v;
  renderDashboard();
}

// =================== CHORES ===================
function renderChores() {
  const u   = currentUser();
  const ts  = new Date().toISOString().split("T")[0];
  let chores = state.chores;
  if (!isParent() && u) chores = chores.filter(c=>c.assignedTo===u.id);
  const dueToday  = chores.filter(c=>!c.completed&&c.dueDate<=ts);
  const upcoming  = chores.filter(c=>!c.completed&&c.dueDate>ts);
  const completed = chores.filter(c=>c.completed);

  function choreRow(c) {
    const m = state.family.find(f=>f.id===c.assignedTo);
    const canDone = !c.completed && (isParent()||(u&&c.assignedTo===u.id));
    let h = "<div class='card chore-card" + (c.completed?" completed-chore":"") + "'>";
    h += "<span style='font-size:24px'>" + c.emoji + "</span>";
    h += "<div style='flex:1'><div class='chore-title'>" + c.title + "</div>";
    h += "<div style='font-size:12px;color:var(--text-muted);display:flex;align-items:center;gap:4px'>" + (m ? renderMemberAvatar(m, 16) + ' ' + m.name : '') + " · " + formatDate(c.dueDate) + "</div></div>";
    h += "<span class='badge badge-points'>+" + c.points + "pts</span>";
    if (canDone) h += "<button class='btn-primary' style='padding:8px 14px;font-size:13px' onclick='completeChore(\"" + c.id + "\")'>Done ✓</button>";
    if (isParent()) h += "<button onclick='deleteChore(\"" + c.id + "\")' style='background:none;border:none;color:var(--text-muted);cursor:pointer;font-size:18px;padding:4px'>🗑️</button>";
    h += "</div>";
    return h;
  }

  let h = "<div style='padding:20px'>";
  h += "<div style='display:flex;justify-content:space-between;align-items:center;margin-bottom:20px'>";
  h += "<h2>Chores " + CHORES_ICON + "</h2>";
  if (isParent()) h += "<button class='btn-primary' onclick='openAddChore()'>+ Add</button>";
  h += "</div>";
  if (dueToday.length) h += "<div style='margin-bottom:20px'><h3 style='font-size:14px;color:var(--danger);margin-bottom:10px'>🔴 Due Today (" + dueToday.length + ")</h3>" + dueToday.map(choreRow).join("") + "</div>";
  if (upcoming.length) h += "<div style='margin-bottom:20px'><h3 style='font-size:14px;color:var(--warning);margin-bottom:10px'>🟡 Upcoming (" + upcoming.length + ")</h3>" + upcoming.map(choreRow).join("") + "</div>";
  if (completed.length) h += "<div><h3 style='font-size:14px;color:var(--success);margin-bottom:10px'>✅ Completed (" + completed.length + ")</h3>" + completed.map(choreRow).join("") + "</div>";
  if (!chores.length) {
    h += "<div class='empty-state'><div class='empty-icon'>" + CHORES_ICON + "</div><div>No chores yet!</div>";
    if (isParent()) h += "<button class='btn-primary' style='margin-top:12px' onclick='openAddChore()'>Add First Chore</button>";
    h += "</div>";
  }
  h += "</div>";
  document.querySelector("[data-view=chores]").innerHTML = h;
}

function completeChore(id) {
  const c = state.chores.find(c=>c.id===id);
  if (!c||c.completed) return;
  c.completed=true; c.completedAt=new Date().toISOString();
  const m = state.family.find(f=>f.id===c.assignedTo);
  if (m&&m.role==="child") { m.points+=c.points; floatPoints(c.points); launchConfetti(); }
  save(); showToast(c.emoji+" "+c.title+" done! +"+c.points+" pts"); render(currentView); updateTopBar();
}

function deleteChore(id) {
  if (!confirm("Delete this chore?")) return;
  state.chores = state.chores.filter(c=>c.id!==id); save(); render(currentView);
}

function _memberPickerHTML(selectedId, inputId) {
  return `<div style='display:flex;flex-wrap:wrap;gap:8px;margin-top:4px'>` +
    state.family.map(m => {
      const mc = MEMBER_COLORS[m.color] || MEMBER_COLORS.indigo;
      const isSel = m.id === selectedId;
      const avatarHTML = (m.avatarUrl || m.photo)
        ? `<img src="${m.avatarUrl || m.photo}" style="width:32px;height:32px;border-radius:50%;object-fit:cover;border:2px solid ${isSel ? mc.dot : 'transparent'}">`
        : `<div style="width:32px;height:32px;border-radius:50%;background:${mc.bg};border:2px solid ${isSel ? mc.dot : mc.border};display:flex;align-items:center;justify-content:center;font-size:18px">${m.emoji}</div>`;
      return `<div onclick="pickMember('${m.id}','${inputId}')" id="mpick-${inputId}-${m.id}"
        style="display:flex;flex-direction:column;align-items:center;gap:3px;cursor:pointer;padding:6px 8px;border-radius:10px;border:2px solid ${isSel ? mc.dot : 'transparent'};background:${isSel ? mc.bg : 'transparent'};transition:all .15s">
        ${avatarHTML}
        <span style="font-size:10px;font-weight:${isSel ? '700' : '500'};color:${isSel ? mc.dot : 'var(--text-muted)'}">${m.name}</span>
      </div>`;
    }).join('') +
  `</div><input type="hidden" id="${inputId}" value="${selectedId || (state.family[0] ? state.family[0].id : '')}">`;
}

function pickMember(memberId, inputId) {
  document.getElementById(inputId).value = memberId;
  const m = state.family.find(f => f.id === memberId);
  const mc = m ? (MEMBER_COLORS[m.color] || MEMBER_COLORS.indigo) : MEMBER_COLORS.indigo;
  state.family.forEach(fm => {
    const el = document.getElementById(`mpick-${inputId}-${fm.id}`);
    if (!el) return;
    const fmc = MEMBER_COLORS[fm.color] || MEMBER_COLORS.indigo;
    const isSel = fm.id === memberId;
    el.style.border = `2px solid ${isSel ? fmc.dot : 'transparent'}`;
    el.style.background = isSel ? fmc.bg : 'transparent';
    // Update avatar border inside
    const img = el.querySelector('img');
    const div = el.querySelector('div');
    if (img) img.style.borderColor = isSel ? fmc.dot : 'transparent';
    if (div) div.style.borderColor = isSel ? fmc.dot : fmc.border;
    const span = el.querySelector('span');
    if (span) { span.style.fontWeight = isSel ? '700' : '500'; span.style.color = isSel ? fmc.dot : 'var(--text-muted)'; }
  });
}

function openAddChore() {
  const defaultAssign = state.family[0] ? state.family[0].id : '';
  openModal(
    "<div class='modal-header'><h3>Add Chore</h3><button class='modal-close' onclick='closeModal()'>×</button></div>"+
    "<div class='form-group'><label>Chore Name</label><input type='text' id='chore-title' placeholder='e.g. Wash the dishes'></div>"+
    "<div class='form-row'>"+
    "<div class='form-group'><label>Emoji</label><input type='text' id='chore-emoji' value='🧹🪣'></div>"+
    "<div class='form-group'><label>Points</label><input type='number' id='chore-points' value='10' min='1'></div>"+
    "</div>"+
    "<div class='form-group'><label>Assign To</label>" + _memberPickerHTML(defaultAssign, 'chore-assign') + "</div>"+
    "<div class='form-row'>"+
    "<div class='form-group'><label>Start Date</label><input type='date' id='chore-date' value='"+new Date().toISOString().split("T")[0]+"'></div>"+
    "<div class='form-group'><label>Recurring</label><select id='chore-recurring' onchange=\"choreRecurringChanged()\"><option value='none'>None</option><option value='daily'>Daily</option><option value='weekly'>Weekly</option></select></div>"+
    "</div>"+
    "<div id='chore-recurring-opts' style='display:none'>"+
    "<div id='chore-dow-wrap' style='display:none'><div class='form-group'><label>Day of Week</label><div style='display:flex;flex-wrap:wrap;gap:6px;margin-top:4px' id='chore-dow-btns'>"+
    ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((d,i)=>`<button type='button' onclick='toggleDow(${i})' id='dow-${i}' style='padding:5px 10px;border-radius:20px;font-size:12px;font-weight:600;cursor:pointer;font-family:inherit;border:1px solid var(--border);background:#fff;color:var(--text)'>${d}</button>`).join('')+
    "</div></div></div>"+
    "<div id='chore-interval-wrap' style='display:none'><div class='form-group'><label>Repeat every</label><div style='display:flex;align-items:center;gap:8px'><input type='number' id='chore-interval' value='1' min='1' max='52' style='width:70px'><span style='font-size:14px;color:var(--text-muted)' id='chore-interval-unit'>week(s)</span></div></div></div>"+
    "<div class='form-group'><label>End Date (optional)</label><input type='date' id='chore-end-date'></div>"+
    "</div>"+
    "<div class='form-actions'><button class='btn-secondary' onclick='closeModal()'>Cancel</button><button class='btn-primary' onclick='saveChore()'>Add Chore</button></div>"
  );
}

let _selectedDows = []; // 0=Mon … 6=Sun

function choreRecurringChanged() {
  const val = document.getElementById('chore-recurring').value;
  const optsWrap    = document.getElementById('chore-recurring-opts');
  const dowWrap     = document.getElementById('chore-dow-wrap');
  const intervalWrap= document.getElementById('chore-interval-wrap');
  const unitLabel   = document.getElementById('chore-interval-unit');
  optsWrap.style.display     = val === 'none' ? 'none' : 'block';
  dowWrap.style.display      = val === 'weekly' ? 'block' : 'none';
  intervalWrap.style.display = val !== 'none' ? 'block' : 'none';
  if (unitLabel) unitLabel.textContent = val === 'daily' ? 'day(s)' : 'week(s)';
}

function toggleDow(i) {
  const btn = document.getElementById('dow-'+i);
  if (!btn) return;
  if (_selectedDows.includes(i)) {
    _selectedDows = _selectedDows.filter(d => d !== i);
    btn.style.background = '#fff'; btn.style.color = 'var(--text)'; btn.style.borderColor = 'var(--border)';
  } else {
    _selectedDows.push(i);
    btn.style.background = 'var(--primary)'; btn.style.color = '#fff'; btn.style.borderColor = 'var(--primary)';
  }
}

function _generateRecurringDates(startDate, recurring, endDate, interval, daysOfWeek) {
  // Returns array of date strings for all occurrences
  const dates = [];
  const start = new Date(startDate + 'T00:00:00');
  const end   = endDate ? new Date(endDate + 'T00:00:00') : null;
  const MAX   = 365; // safety cap

  if (recurring === 'none' || !end) {
    return [startDate];
  }

  const stepDays = (recurring === 'daily') ? (interval || 1) : (interval || 1) * 7;
  let cur = new Date(start);

  while (cur <= end && dates.length < MAX) {
    const ds = cur.toISOString().split('T')[0];
    if (recurring === 'weekly' && daysOfWeek && daysOfWeek.length > 0) {
      // 0=Mon … 6=Sun; JS getDay: 0=Sun,1=Mon…6=Sat
      const jsDay = cur.getDay();
      const ourDay = jsDay === 0 ? 6 : jsDay - 1;
      if (daysOfWeek.includes(ourDay)) dates.push(ds);
      cur.setDate(cur.getDate() + 1);
    } else {
      dates.push(ds);
      cur.setDate(cur.getDate() + stepDays);
    }
  }
  return dates;
}

function saveChore() {
  const title = document.getElementById("chore-title").value.trim();
  if (!title) { showToast("Please enter a chore name"); return; }
  const recurring  = document.getElementById("chore-recurring").value;
  const intervalEl = document.getElementById("chore-interval");
  const endDateEl  = document.getElementById("chore-end-date");
  const startDate  = document.getElementById("chore-date").value;
  const endDate    = endDateEl ? endDateEl.value : "";
  const interval   = intervalEl ? (parseInt(intervalEl.value) || 1) : 1;
  const emoji      = document.getElementById("chore-emoji").value.trim() || "🧹🪣";
  const points     = parseInt(document.getElementById("chore-points").value) || 10;
  const assignedTo = document.getElementById("chore-assign").value;

  if (recurring !== 'none' && !endDate) {
    showToast("Please set an End Date for recurring chores"); return;
  }

  const dates = _generateRecurringDates(startDate, recurring, endDate, interval, _selectedDows);
  dates.forEach(d => {
    state.chores.push({
      id: uid(), title, emoji, points, assignedTo,
      dueDate:    d,
      recurring:  recurring,
      endDate:    endDate,
      completed:  false,
      completedAt: null,
    });
  });

  _selectedDows = [];
  save(); closeModal();
  showToast(dates.length > 1 ? `✅ ${dates.length} chores added!` : "Chore added!");
  render(currentView);
}

// =================== SCHEDULE ===================
function renderSchedule() {
  const ts  = new Date().toISOString().split("T")[0];
  const now = new Date();

  let h = "<div style='padding:20px'>";
  h += "<div style='display:flex;justify-content:space-between;align-items:center;margin-bottom:16px'>";
  h += "<h2>Schedule 📅</h2>";
  if (isParent()) h += "<button class='btn-primary' onclick='openAddEvent()'>+ Event</button>";
  h += "</div>";

  // Month / Week toggle
  h += "<div style='display:flex;gap:8px;margin-bottom:20px'>";
  h += `<button onclick='setScheduleView("month")' class='${scheduleView==="month"?"btn-primary":"btn-secondary"}' style='padding:7px 18px;font-size:13px'>📅 Month</button>`;
  h += `<button onclick='setScheduleView("week")' class='${scheduleView==="week"?"btn-primary":"btn-secondary"}' style='padding:7px 18px;font-size:13px'>📆 Week</button>`;
  h += "</div>";

  if (scheduleView === "week") {
    h += renderWeekView();
  } else {
    // ── Month view ──
    const yr = now.getFullYear(), mo = now.getMonth();
    const firstDay  = new Date(yr,mo,1).getDay();
    const daysInMo  = new Date(yr,mo+1,0).getDate();
    const evtDates  = new Set(state.events.map(e=>e.date));
    const choreDates= new Set(state.chores.filter(c=>!c.completed).map(c=>c.dueDate));
    const dayNames  = ["Su","Mo","Tu","We","Th","Fr","Sa"];

    let cal = dayNames.map(d=>"<div style='text-align:center;font-size:11px;font-weight:600;color:var(--text-muted);padding:4px'>"+d+"</div>").join("");
    for (let i=0;i<firstDay;i++) cal+="<div></div>";
    for (let d=1;d<=daysInMo;d++) {
      const ds = yr+"-"+String(mo+1).padStart(2,"0")+"-"+String(d).padStart(2,"0");
      const isTd=ds===ts, hasEv=(evtDates.has(ds)||choreDates.has(ds))&&!isTd;
      cal += "<div class='cal-day"+(isTd?" today":"")+(hasEv?" has-event":"")+"'>"+d+"</div>";
    }

    h += "<div class='card' style='margin-bottom:20px'>";
    h += "<div style='font-weight:600;text-align:center;margin-bottom:12px'>"+now.toLocaleDateString("en-GB",{month:"long",year:"numeric"})+"</div>";
    h += "<div class='calendar-grid'>"+cal+"</div></div>";

    // Combined upcoming events + chores
    const upcomingEvents  = state.events.filter(e=>e.date>=ts).sort((a,b)=>a.date.localeCompare(b.date));
    const upcomingChores  = state.chores.filter(c=>!c.completed&&c.dueDate>=ts).sort((a,b)=>a.dueDate.localeCompare(b.dueDate));

    if (!upcomingEvents.length && !upcomingChores.length) {
      h += "<div class='empty-state'><div class='empty-icon'>📅</div><div>Nothing coming up!</div>";
      if (isParent()) h += "<button class='btn-primary' style='margin-top:12px' onclick='openAddEvent()'>Add Event</button>";
      h += "</div>";
    } else {
      if (upcomingEvents.length) {
        h += "<h3 style='font-size:14px;font-weight:600;margin-bottom:12px'>📅 Upcoming Events</h3>";
        upcomingEvents.forEach(ev => {
          const pax = ev.participants.map(pid => { const m=state.family.find(f=>f.id===pid); return m?m.emoji:""; }).join("");
          h += "<div class='card' style='margin-bottom:10px;display:flex;gap:12px;align-items:flex-start'>";
          h += "<span style='font-size:28px;flex-shrink:0'>"+(TYPE_EMOJI[ev.type]||"📅")+"</span>";
          h += "<div style='flex:1'><div style='font-weight:600;font-size:15px'>"+ev.title+"</div>";
          h += "<div style='font-size:12px;color:var(--text-muted);margin-top:2px'>"+formatDate(ev.date)+(ev.time?" · "+ev.time:"")+"</div>";
          if (ev.location) h += "<div style='font-size:12px;color:var(--text-muted)'>📍 "+ev.location+"</div>";
          h += "<div style='font-size:16px;margin-top:4px'>"+pax+"</div></div>";
          if (isParent()) h += "<button onclick='deleteEvent(\""+ev.id+"\")' style='background:none;border:none;color:var(--text-muted);cursor:pointer;font-size:16px;padding:4px'>🗑️</button>";
          h += "</div>";
        });
      }
      if (upcomingChores.length) {
        h += "<h3 style='font-size:14px;font-weight:600;margin:16px 0 12px'>" + CHORES_ICON + " Upcoming Chores</h3>";
        upcomingChores.slice(0, 8).forEach(c => {
          const m = state.family.find(f=>f.id===c.assignedTo);
          h += "<div class='card' style='margin-bottom:8px;display:flex;gap:12px;align-items:center'>";
          h += "<span style='font-size:24px;flex-shrink:0'>"+c.emoji+"</span>";
          h += "<div style='flex:1'><div style='font-weight:600;font-size:14px'>"+c.title+"</div>";
          h += "<div style='font-size:12px;color:var(--text-muted);display:flex;align-items:center;gap:4px'>"+(m ? renderMemberAvatar(m, 16)+' '+m.name : '')+" · "+formatDate(c.dueDate)+"</div></div>";
          h += "<span class='badge badge-points'>+"+c.points+" pts</span>";
          h += "</div>";
        });
      }
    }
  }

  h += "</div>";
  document.querySelector("[data-view=schedule]").innerHTML = h;
}

function setScheduleView(v) {
  scheduleView = v;
  renderSchedule();
}

// Multi-select avatar picker for events (participants)
let _evParticipants = [];

function _multiMemberPickerHTML(selectedIds, inputId) {
  _evParticipants = selectedIds.length ? [...selectedIds] : state.family.map(m => m.id);
  return `<div style='display:flex;flex-wrap:wrap;gap:8px;margin-top:4px'>` +
    state.family.map(m => {
      const mc = MEMBER_COLORS[m.color] || MEMBER_COLORS.indigo;
      const isSel = _evParticipants.includes(m.id);
      const avatarHTML = (m.avatarUrl || m.photo)
        ? `<img src="${m.avatarUrl || m.photo}" style="width:32px;height:32px;border-radius:50%;object-fit:cover;border:2px solid ${isSel ? mc.dot : 'transparent'}">`
        : `<div style="width:32px;height:32px;border-radius:50%;background:${mc.bg};border:2px solid ${isSel ? mc.dot : mc.border};display:flex;align-items:center;justify-content:center;font-size:18px">${m.emoji}</div>`;
      return `<div onclick="toggleEvParticipant('${m.id}')" id="evpick-${m.id}"
        style="display:flex;flex-direction:column;align-items:center;gap:3px;cursor:pointer;padding:6px 8px;border-radius:10px;border:2px solid ${isSel ? mc.dot : 'transparent'};background:${isSel ? mc.bg : 'transparent'};transition:all .15s;position:relative">
        ${avatarHTML}
        ${isSel ? `<span style="position:absolute;top:2px;right:2px;font-size:10px;background:${mc.dot};color:#fff;border-radius:50%;width:14px;height:14px;display:flex;align-items:center;justify-content:center">✓</span>` : ''}
        <span style="font-size:10px;font-weight:${isSel ? '700' : '500'};color:${isSel ? mc.dot : 'var(--text-muted)'}">${m.name}</span>
      </div>`;
    }).join('') +
  `</div>`;
}

function toggleEvParticipant(memberId) {
  const idx = _evParticipants.indexOf(memberId);
  if (idx > -1) {
    if (_evParticipants.length === 1) return; // keep at least 1
    _evParticipants.splice(idx, 1);
  } else {
    _evParticipants.push(memberId);
  }
  // Re-render just the picker area
  const container = document.getElementById('ev-participants-container');
  if (container) container.innerHTML = _multiMemberPickerHTML(_evParticipants, 'ev-participants');
}

function openAddEvent() {
  openModal(
    "<div class='modal-header'><h3>Add Event</h3><button class='modal-close' onclick='closeModal()'>×</button></div>"+
    "<div class='form-group'><label>Event Title</label><input type='text' id='ev-title' placeholder='e.g. Football Practice'></div>"+
    "<div class='form-row'>"+
    "<div class='form-group'><label>Date</label><input type='date' id='ev-date' value='"+new Date().toISOString().split("T")[0]+"'></div>"+
    "<div class='form-group'><label>Time</label><input type='time' id='ev-time' value='09:00'></div>"+
    "</div>"+
    "<div class='form-group'><label>Location</label><input type='text' id='ev-location' placeholder='e.g. Sports Park'></div>"+
    "<div class='form-row'>"+
    "<div class='form-group'><label>Type</label><select id='ev-type'><option value='sports'>Sports</option><option value='practice'>Practice</option><option value='school'>School</option><option value='birthday'>Birthday</option><option value='medical'>Medical</option><option value='other'>Other</option></select></div>"+
    "<div class='form-group'><label>Recurring</label><select id='ev-recurring' onchange=\"document.getElementById('ev-end-wrap').style.display=this.value!=='none'?'block':'none'\"><option value='none'>None</option><option value='daily'>Daily</option><option value='weekly'>Weekly</option></select></div>"+
    "</div>"+
    "<div id='ev-end-wrap' style='display:none'><div class='form-group'><label>End Date (required for recurring)</label><input type='date' id='ev-end-date'></div></div>"+
    "<div class='form-group'><label>Participants</label><div id='ev-participants-container'>" + _multiMemberPickerHTML([], 'ev-participants') + "</div></div>"+
    "<div class='form-actions'><button class='btn-secondary' onclick='closeModal()'>Cancel</button><button class='btn-primary' onclick='saveEvent()'>Add Event</button></div>"
  );
}

function saveEvent() {
  const title = document.getElementById("ev-title").value.trim();
  if (!title) { showToast("Please enter an event title"); return; }
  const recurring  = document.getElementById("ev-recurring") ? document.getElementById("ev-recurring").value : "none";
  const endDateEl  = document.getElementById("ev-end-date");
  const endDate    = endDateEl ? endDateEl.value : "";
  const startDate  = document.getElementById("ev-date").value;
  const type       = document.getElementById("ev-type").value;
  const time       = document.getElementById("ev-time").value;
  const location   = document.getElementById("ev-location").value.trim();
  const participants = _evParticipants.length ? [..._evParticipants] : state.family.map(m => m.id);

  if (recurring !== 'none' && !endDate) {
    showToast("Please set an End Date for recurring events"); return;
  }

  const dates = _generateRecurringDates(startDate, recurring, endDate, 1, []);
  dates.forEach(d => {
    state.events.push({
      id: uid(), title, type, time, location, participants,
      date:      d,
      recurring: recurring,
      endDate:   endDate,
    });
  });

  save(); closeModal();
  showToast(dates.length > 1 ? `📅 ${dates.length} events added!` : "Event added!");
  render(currentView);
}

function deleteEvent(id) {
  if (!confirm("Delete this event?")) return;
  state.events = state.events.filter(e=>e.id!==id); save(); render(currentView);
}

// =================== GROCERY ===================
function renderGrocery() {
  const u = currentUser();
  const categories = [...new Set(state.grocery.map(g=>g.category))];
  const unchecked  = state.grocery.filter(g=>!g.checked).length;

  let h = "<div style='padding:20px'>";
  h += "<div style='display:flex;justify-content:space-between;align-items:center;margin-bottom:20px'>";
  h += "<h2>Grocery 🛒</h2>";
  h += "<button class='btn-primary' onclick='openAddGrocery()'>+ Add</button>";
  h += "</div>";

  if (unchecked > 0) {
    h += "<div style='font-size:13px;color:var(--text-muted);margin-bottom:16px'>" + unchecked + " item" + (unchecked!==1?"s":"") + " remaining</div>";
  } else if (state.grocery.length > 0) {
    h += "<div style='font-size:13px;color:var(--success);margin-bottom:16px'>🎉 All items collected!</div>";
  }

  const catLabels = {produce:"🍎 Produce",meat:"🍖 Meat",dairy:"🧀 Dairy",pantry:"🥫 Pantry",snacks:"🍪 Snacks",household:"🧴 Household",other:"📦 Other"};

  categories.forEach(cat => {
    const items = state.grocery.filter(g=>g.category===cat);
    h += "<div class='card' style='margin-bottom:12px'>";
    h += "<div style='font-size:14px;font-weight:600;margin-bottom:8px;padding-bottom:8px;border-bottom:1px solid var(--border)'>"+  (catLabels[cat]||cat) + "</div>";
    items.forEach(item => {
      const adder = state.family.find(f=>f.id===item.addedBy);
      h += "<div class='grocery-item" + (item.checked?" checked":"") + "'>";
      h += "<div class='grocery-checkbox" + (item.checked?" checked-box":"") + "' onclick='toggleGrocery(\"" + item.id + "\")'>" + (item.checked?"✓":"") + "</div>";
      h += "<div style='flex:1'>";
      h += "<span class='item-name' style='font-weight:500'>" + item.name + "</span>";
      h += "<span style='color:var(--text-muted);font-size:13px;margin-left:8px'>" + item.qty + "</span>";
      if (adder) h += "<div style='font-size:11px;color:var(--text-muted);margin-top:2px'>Added by " + adder.emoji + " " + adder.name + "</div>";
      h += "</div>";
      if (isParent()) h += "<button onclick='deleteGrocery(\"" + item.id + "\")' style='background:none;border:none;color:var(--text-muted);cursor:pointer;font-size:16px;padding:4px'>🗑️</button>";
      h += "</div>";
    });
    h += "</div>";
  });

  if (!state.grocery.length) {
    h += "<div class='empty-state'><div class='empty-icon'>🛒</div><div>Grocery list is empty</div>";
    h += "<button class='btn-primary' style='margin-top:12px' onclick='openAddGrocery()'>Add Item</button></div>";
  }
  h += "</div>";
  document.querySelector("[data-view=grocery]").innerHTML = h;
}

function toggleGrocery(id) {
  const item = state.grocery.find(g=>g.id===id);
  if (!item) return;
  item.checked = !item.checked;
  save(); render(currentView);
}

function deleteGrocery(id) {
  if (!confirm("Remove this item?")) return;
  state.grocery = state.grocery.filter(g=>g.id!==id); save(); render(currentView);
}

function openAddGrocery() {
  const u = currentUser();
  openModal(
    "<div class='modal-header'><h3>Add Grocery Item</h3><button class='modal-close' onclick='closeModal()'>×</button></div>"+
    "<div class='form-group'><label>Item Name</label><input type='text' id='gro-name' placeholder='e.g. Apples'></div>"+
    "<div class='form-row'>"+
    "<div class='form-group'><label>Quantity</label><input type='text' id='gro-qty' placeholder='e.g. 6 or 500g'></div>"+
    "<div class='form-group'><label>Category</label><select id='gro-cat'><option value='produce'>Produce</option><option value='meat'>Meat</option><option value='dairy'>Dairy</option><option value='pantry'>Pantry</option><option value='snacks'>Snacks</option><option value='household'>Household</option><option value='other'>Other</option></select></div>"+
    "</div>"+
    "<div class='form-actions'><button class='btn-secondary' onclick='closeModal()'>Cancel</button><button class='btn-primary' onclick='saveGrocery()'>Add Item</button></div>"
  );
}

function saveGrocery() {
  const name = document.getElementById("gro-name").value.trim();
  if (!name) { showToast("Please enter an item name"); return; }
  const u = currentUser();
  state.grocery.push({
    id: uid(), name,
    qty:      document.getElementById("gro-qty").value.trim()||"1",
    category: document.getElementById("gro-cat").value,
    addedBy:  u ? u.id : "mum",
    checked:  false,
  });
  save(); closeModal(); showToast("Item added!"); render(currentView);
}

// =================== REWARDS ===================
function rewardIcon(r, size=60) {
  if (r.image) return `<img src="${r.image}" style="width:${size}px;height:${size}px;border-radius:50%;object-fit:cover;display:block;margin:0 auto 8px;border:2px solid var(--border)">`;
  return `<span class="reward-emoji" style="font-size:${Math.round(size*0.65)}px">${r.emoji}</span>`;
}

function renderRewards() {
  const u = currentUser();
  if (!u) { showView('switcher'); return; }

  let h = '<div style="padding:20px">';
  h += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px">';
  h += '<h2>Rewards 🏆</h2>';
  if (isParent()) h += '<button class="btn-primary" onclick="openAddReward()">+ Add</button>';
  h += '</div>';

  // ── Child: balance ──
  if (u.role === 'child') {
    h += '<div class="card" style="margin-bottom:20px;text-align:center">';
    h += '<div style="font-size:14px;color:var(--text-muted);margin-bottom:4px">Your Balance</div>';
    h += '<div class="points-display">' + u.points + '</div>';
    h += '<div style="font-size:13px;color:var(--text-muted);margin-top:4px">points</div>';
    h += '</div>';
  } else {
    h += '<div class="card" style="margin-bottom:20px">';
    h += '<div style="font-size:14px;font-weight:600;margin-bottom:12px">📊 Kids\' Balances</div>';
    state.family.filter(f => f.role === 'child').forEach(k => {
      h += '<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--border)">';
      h += '<div style="display:flex;align-items:center;gap:6px">' + renderMemberAvatar(k, 22) + ' ' + k.name + '</div>';
      h += '<div style="font-weight:700;color:var(--primary)">' + k.points + ' pts</div></div>';
    });
    h += '</div>';
  }

  // ── Reward cards ──
  h += '<div class="reward-grid">';
  state.rewards.forEach(r => {
    const canAfford = u.role === 'child' && u.points >= r.cost;
    const locked    = u.role === 'child' && u.points < r.cost;
    h += '<div class="card reward-card" style="' + (locked ? 'opacity:0.6;' : '') + '">';
    h += rewardIcon(r, 60);
    h += '<div style="font-weight:600;font-size:14px;margin-bottom:6px">' + r.title + '</div>';
    h += '<div class="badge badge-points" style="margin-bottom:10px">' + r.cost + ' pts</div>';
    if (u.role === 'child') {
      if (canAfford) {
        h += '<button class="btn-primary" style="width:100%;font-size:13px" onclick="confirmChildRedeem(\'' + r.id + '\')">Redeem 🎉</button>';
      } else {
        h += '<div style="font-size:12px;color:var(--text-muted)">Need ' + (r.cost - u.points) + ' more pts</div>';
      }
    } else {
      // Parent view: redeem for a child + delete
      h += '<button class="btn-primary" style="width:100%;font-size:13px;margin-bottom:6px" onclick="parentRedeemForChild(\'' + r.id + '\')">Redeem for child</button>';
      h += '<button onclick="deleteReward(\'' + r.id + '\')" style="background:none;border:none;color:var(--text-muted);cursor:pointer;font-size:13px">🗑 Remove</button>';
    }
    h += '</div>';
  });
  h += '</div>';

  // ── History ──
  if (state.redemptions.length > 0) {
    const myRed = isParent() ? state.redemptions : state.redemptions.filter(red => red.userId === u.id);
    if (myRed.length > 0) {
      h += '<div style="margin-top:20px"><h3 style="font-size:14px;margin-bottom:12px">📖 History</h3><div class="card">';
      myRed.slice().reverse().slice(0, 5).forEach(red => {
        const rw  = state.rewards.find(r => r.id === red.rewardId) || { emoji:'🏆', title: red.rewardTitle||'Reward', image:'' };
        const kid = state.family.find(f => f.id === red.userId);
        h += '<div style="display:flex;gap:10px;align-items:center;padding:8px 0;border-bottom:1px solid var(--border)">';
        if (rw.image) h += `<img src="${rw.image}" style="width:32px;height:32px;border-radius:50%;object-fit:cover;flex-shrink:0">`;
        else h += '<span style="font-size:20px">' + rw.emoji + '</span>';
        h += '<div style="flex:1"><div style="font-size:14px;font-weight:500">' + rw.title + '</div>';
        h += '<div style="font-size:12px;color:var(--text-muted);display:flex;align-items:center;gap:4px">' + (kid ? renderMemberAvatar(kid, 16) + ' ' + kid.name : '') + ' · ' + new Date(red.redeemedAt).toLocaleDateString('en-GB') + '</div></div>';
        h += '<span class="badge badge-points">-' + red.cost + ' pts</span></div>';
      });
      h += '</div></div>';
    }
  }
  h += '</div>';
  document.querySelector('[data-view=rewards]').innerHTML = h;
}

// Child taps Redeem → confirmation modal
function confirmChildRedeem(id) {
  const u = currentUser();
  if (!u || u.role !== 'child') return;
  const r = state.rewards.find(rw => rw.id === id);
  if (!r) return;
  if (u.points < r.cost) { showToast('Not enough points!'); return; }

  const imgHTML = r.image
    ? `<img src="${r.image}" style="width:72px;height:72px;border-radius:50%;object-fit:cover;border:3px solid var(--border)">`
    : `<div style="font-size:56px;line-height:1">${r.emoji}</div>`;

  openModal(`
    <div class="modal-header"><h3>Redeem Reward? 🎉</h3><button class="modal-close" onclick="closeModal()">×</button></div>
    <div style="text-align:center;padding:16px 0">
      <div style="display:inline-flex;align-items:center;justify-content:center;width:80px;height:80px;border-radius:50%;background:var(--primary-light);margin-bottom:12px;overflow:hidden">
        ${imgHTML}
      </div>
      <div style="font-size:18px;font-weight:700;margin-bottom:8px">${r.title}</div>
      <div style="font-size:14px;color:var(--text-muted);margin-bottom:4px">Costs <strong>${r.cost} pts</strong></div>
      <div style="font-size:13px;color:var(--text-muted)">Balance: <strong>${u.points} pts</strong> → <strong style="color:var(--danger)">${u.points - r.cost} pts</strong></div>
    </div>
    <div class="form-actions" style="justify-content:center;gap:12px">
      <button class="btn-secondary" onclick="closeModal()">Cancel</button>
      <button class="btn-primary" onclick="executeRedeem('${id}','${u.id}')">✅ Yes, Redeem!</button>
    </div>
  `);
}

// Parent taps "Redeem for child" → picks which child
function parentRedeemForChild(id) {
  const r = state.rewards.find(rw => rw.id === id);
  if (!r) return;
  const kids = state.family.filter(f => f.role === 'child');
  if (!kids.length) { showToast('No children in the family!'); return; }

  const imgHTML = r.image
    ? `<img src="${r.image}" style="width:56px;height:56px;border-radius:50%;object-fit:cover;border:2px solid var(--border)">`
    : `<div style="font-size:44px;line-height:1">${r.emoji}</div>`;

  const kidButtons = kids.map(k => `
    <button onclick="executeRedeem('${id}','${k.id}')"
      style="display:flex;align-items:center;gap:12px;width:100%;padding:12px 14px;border:1px solid var(--border);border-radius:10px;background:var(--card);cursor:pointer;font-family:inherit;margin-bottom:8px;transition:background .15s"
      onmouseover="this.style.background='var(--primary-light)'" onmouseout="this.style.background='var(--card)'">
      ${renderMemberAvatar(k, 36)}
      <div style="text-align:left;flex:1">
        <div style="font-weight:600;font-size:15px">${k.name}</div>
        <div style="font-size:12px;color:var(--text-muted)">${k.points} pts available</div>
      </div>
      ${k.points >= r.cost
        ? `<span style="font-size:12px;color:var(--success);font-weight:600">✓ Can afford</span>`
        : `<span style="font-size:12px;color:var(--danger);font-weight:600">Need ${r.cost - k.points} more</span>`}
    </button>
  `).join('');

  openModal(`
    <div class="modal-header"><h3>Redeem for...</h3><button class="modal-close" onclick="closeModal()">×</button></div>
    <div style="text-align:center;margin-bottom:16px">
      <div style="display:inline-flex;align-items:center;justify-content:center;width:64px;height:64px;border-radius:50%;background:var(--primary-light);overflow:hidden;margin-bottom:8px">
        ${imgHTML}
      </div>
      <div style="font-weight:700;font-size:16px">${r.title}</div>
      <div style="font-size:13px;color:var(--text-muted)">${r.cost} pts</div>
    </div>
    <div>${kidButtons}</div>
    <div class="form-actions"><button class="btn-secondary" onclick="closeModal()">Cancel</button></div>
  `);
}

// Shared execution — deducts points and logs to history
function executeRedeem(rewardId, userId) {
  const r   = state.rewards.find(rw => rw.id === rewardId);
  const kid = state.family.find(f => f.id === userId);
  if (!r || !kid) return;
  if (kid.points < r.cost) { showToast(kid.name + ' doesn\'t have enough points!'); closeModal(); return; }
  kid.points -= r.cost;
  state.redemptions.push({ id: uid(), userId: kid.id, rewardId: r.id, rewardTitle: r.title, cost: r.cost, redeemedAt: new Date().toISOString() });
  save(); closeModal();
  showToast(r.emoji + ' ' + r.title + ' redeemed for ' + kid.name + '! 🎉');
  launchConfetti(); floatPoints(-r.cost);
  render(currentView); updateTopBar();
}

// Legacy alias
function redeemReward(id) { confirmChildRedeem(id); }

function openAddReward() {
  openModal(`
    <div class="modal-header"><h3>Add Reward</h3><button class="modal-close" onclick="closeModal()">×</button></div>
    <div style="text-align:center;margin-bottom:16px">
      <div id="rew-img-preview"
        ondragover="event.preventDefault();this.style.borderColor='var(--primary)'"
        ondragleave="this.style.borderColor='var(--border)'"
        ondrop="handleRewardDrop(event)"
        style="width:80px;height:80px;border-radius:50%;background:var(--primary-light);border:2px dashed var(--border);display:flex;align-items:center;justify-content:center;margin:0 auto 10px;font-size:40px;cursor:pointer;overflow:hidden;transition:border-color .2s">
        🏆
      </div>
      <div style="display:flex;gap:8px;justify-content:center">
        <label style="background:#F1F5F9;color:var(--text);border:1px solid var(--border);border-radius:20px;padding:7px 14px;font-size:13px;font-weight:500;cursor:pointer;display:inline-flex;align-items:center;gap:5px">
          📷 Upload Image
          <input type="file" id="rew-img-upload" accept="image/*" style="display:none" onchange="handleRewardImageUpload(this)">
        </label>
        <button onclick="clearRewardImage()" style="background:#F1F5F9;color:var(--text-muted);border:1px solid var(--border);border-radius:20px;padding:7px 12px;font-size:13px;cursor:pointer;font-family:inherit">Clear</button>
      </div>
    </div>
    <input type="hidden" id="rew-photo" value="">
    <div class="form-group"><label>Reward Title</label><input type="text" id="rew-title" placeholder="e.g. Extra Screen Time"></div>
    <div class="form-row">
      <div class="form-group"><label>Emoji (fallback)</label><input type="text" id="rew-emoji" value="🏆"></div>
      <div class="form-group"><label>Cost (pts)</label><input type="number" id="rew-cost" value="50" min="1"></div>
    </div>
    <div class="form-actions"><button class="btn-secondary" onclick="closeModal()">Cancel</button><button class="btn-primary" onclick="saveReward()">Add Reward</button></div>
  `);
}

function handleRewardImageUpload(input) {
  const file = input.files[0];
  if (!file) return;
  if (file.size > 3 * 1024 * 1024) { showToast('Image must be under 3MB'); return; }
  const reader = new FileReader();
  reader.onload = (e) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const max = 200;
      const ratio = Math.min(max / img.width, max / img.height);
      canvas.width  = Math.round(img.width  * ratio);
      canvas.height = Math.round(img.height * ratio);
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
      document.getElementById('rew-photo').value = dataUrl;
      const preview = document.getElementById('rew-img-preview');
      preview.innerHTML = `<img src="${dataUrl}" style="width:80px;height:80px;object-fit:cover">`;
      preview.style.padding = '0';
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

function handleRewardDrop(e) {
  e.preventDefault();
  const file = e.dataTransfer.files[0];
  if (!file || !file.type.startsWith('image/')) { showToast('Please drop an image file'); return; }
  const fakeInput = { files: [file] };
  handleRewardImageUpload(fakeInput);
}

function clearRewardImage() {
  document.getElementById('rew-photo').value = '';
  const preview = document.getElementById('rew-img-preview');
  const emoji = document.getElementById('rew-emoji').value || '🏆';
  preview.innerHTML = emoji;
  preview.style.padding = '';
}

function saveReward() {
  const title = document.getElementById('rew-title').value.trim();
  if (!title) { showToast('Please enter a reward title'); return; }
  state.rewards.push({
    id:    uid(),
    title,
    emoji: document.getElementById('rew-emoji').value.trim() || '🏆',
    cost:  parseInt(document.getElementById('rew-cost').value) || 50,
    image: document.getElementById('rew-photo').value || '',
  });
  save(); closeModal(); showToast('Reward added!'); render(currentView);
}

function deleteReward(id) {
  if (!confirm('Remove this reward?')) return;
  state.rewards = state.rewards.filter(r => r.id !== id); save(); render(currentView);
}

// =================== SETTINGS ===================

/**
 * _renderSubscriptionCard()
 * Fetches subscription details asynchronously and renders the appropriate
 * state card (trial / monthly / annual / free) into #sub-card.
 */
async function _renderSubscriptionCard() {
  const cardEl   = document.getElementById('sub-card');
  const restoreEl = document.getElementById('sub-restore-row');
  if (!cardEl) return;

  let details;
  try {
    if (typeof HHSubscriptions !== 'undefined' && HHSubscriptions.getSubscriptionDetails) {
      details = await HHSubscriptions.getSubscriptionDetails();
    } else {
      // Fallback if HHSubscriptions not loaded
      details = { status: 'free', daysRemaining: null, renewalDate: null, trialEndDate: null, trialTotalDays: 7, trialDaysUsed: null };
    }
  } catch (e) {
    details = { status: 'free', daysRemaining: null, renewalDate: null, trialEndDate: null, trialTotalDays: 7, trialDaysUsed: null };
  }

  const { status, daysRemaining, renewalDate, trialEndDate, trialTotalDays, trialDaysUsed } = details;

  let html = '';

  if (status === 'trial') {
    // ── State A: Free Trial ──
    const used     = trialDaysUsed !== null ? trialDaysUsed : 0;
    const total    = trialTotalDays || 7;
    const pct      = Math.min(100, Math.round((used / total) * 100));
    const daysLeft = daysRemaining !== null ? daysRemaining : 0;

    html += `<div class="sub-card sub-card--trial">`;
    html += `  <div class="sub-badge sub-badge--trial">🎉 Free Trial</div>`;
    html += `  <div class="sub-headline">${daysLeft} day${daysLeft !== 1 ? 's' : ''} remaining</div>`;
    html += `  <div class="sub-subline">Trial ends ${trialEndDate || 'soon'}</div>`;
    html += `  <div class="sub-progress-wrap">`;
    html += `    <div class="sub-progress-bar"><div class="sub-progress-fill" style="width:${pct}%"></div></div>`;
    html += `    <div class="sub-progress-labels"><span>${used} days used</span><span>${total} day trial</span></div>`;
    html += `  </div>`;
    html += `  <button class="sub-cta-btn sub-cta-btn--upgrade" onclick="showPaywall()">⬆️ Upgrade Now</button>`;
    html += `  <div class="sub-legal">`;
    html += `    <a href="#" class="sub-legal-link" onclick="return false">Terms of Service</a>`;
    html += `    <span class="sub-legal-dot">·</span>`;
    html += `    <a href="#" class="sub-legal-link" onclick="return false">Privacy Policy</a>`;
    html += `  </div>`;
    html += `</div>`;

  } else if (status === 'monthly') {
    // ── State B: Active Monthly ──
    html += `<div class="sub-card sub-card--pro">`;
    html += `  <div class="sub-badge sub-badge--pro">⭐ Pro — Monthly</div>`;
    html += `  <div class="sub-headline">Renews on ${renewalDate || '—'}</div>`;
    html += `  <div class="sub-price">$2.99<span class="sub-price-period">/month</span></div>`;
    html += `  <button class="sub-cta-btn sub-cta-btn--manage" onclick="handleManageSubscription()">Manage Subscription</button>`;
    html += `  <div class="sub-legal">`;
    html += `    <a href="#" class="sub-legal-link" onclick="return false">Terms of Service</a>`;
    html += `    <span class="sub-legal-dot">·</span>`;
    html += `    <a href="#" class="sub-legal-link" onclick="return false">Privacy Policy</a>`;
    html += `  </div>`;
    html += `</div>`;

  } else if (status === 'annual') {
    // ── State C: Active Annual ──
    html += `<div class="sub-card sub-card--pro">`;
    html += `  <div class="sub-badge sub-badge--pro">⭐ Pro — Annual</div>`;
    html += `  <div class="sub-headline">Renews on ${renewalDate || '—'}</div>`;
    html += `  <div class="sub-price">$24.99<span class="sub-price-period">/year</span></div>`;
    html += `  <div class="sub-savings">💚 You save $10.89 vs monthly</div>`;
    html += `  <button class="sub-cta-btn sub-cta-btn--manage" onclick="handleManageSubscription()">Manage Subscription</button>`;
    html += `  <div class="sub-legal">`;
    html += `    <a href="#" class="sub-legal-link" onclick="return false">Terms of Service</a>`;
    html += `    <span class="sub-legal-dot">·</span>`;
    html += `    <a href="#" class="sub-legal-link" onclick="return false">Privacy Policy</a>`;
    html += `  </div>`;
    html += `</div>`;

  } else {
    // ── State D: Free / Expired ──
    html += `<div class="sub-card sub-card--free">`;
    html += `  <div class="sub-badge sub-badge--free">🔒 Free Plan</div>`;
    html += `  <div class="sub-headline">Upgrade to unlock all features</div>`;
    html += `  <ul class="sub-features">`;
    html += `    <li>✅ Unlimited family members</li>`;
    html += `    <li>✅ Chores &amp; rewards tracking</li>`;
    html += `    <li>✅ Calendar &amp; grocery lists</li>`;
    html += `    <li>✅ Custom themes &amp; avatars</li>`;
    html += `  </ul>`;
    html += `  <button class="sub-cta-btn sub-cta-btn--upgrade" onclick="showPaywall()">🎉 Start Free Trial</button>`;
    html += `  <div class="sub-legal">`;
    html += `    <a href="#" class="sub-legal-link" onclick="return false">Terms of Service</a>`;
    html += `    <span class="sub-legal-dot">·</span>`;
    html += `    <a href="#" class="sub-legal-link" onclick="return false">Privacy Policy</a>`;
    html += `  </div>`;
    html += `</div>`;
  }

  // Replace card content
  cardEl.outerHTML = html;

  // Show restore button
  if (restoreEl) restoreEl.style.display = 'block';
}

/**
 * handleManageSubscription()
 * Opens the native subscription management screen via RevenueCat.
 */
async function handleManageSubscription() {
  if (typeof HHSubscriptions !== 'undefined' && HHSubscriptions.openManageSubscriptions) {
    await HHSubscriptions.openManageSubscriptions();
  } else {
    showToast('Opening subscription management…');
  }
}

/**
 * handleRestorePurchases()
 * Restores previous purchases and refreshes the subscription card.
 */
async function handleRestorePurchases() {
  showToast('Restoring purchases…');
  try {
    if (typeof HHSubscriptions !== 'undefined' && HHSubscriptions.restorePurchases) {
      HHSubscriptions._clearCache();
      if (HHSubscriptions._clearDetailCache) HHSubscriptions._clearDetailCache();
      const result = await HHSubscriptions.restorePurchases();
      if (result.active) {
        showToast('✅ Purchases restored!');
      } else {
        showToast('No previous purchases found.');
      }
    }
  } catch (e) {
    showToast('Restore failed. Please try again.');
  }
  // Re-render the subscription card with fresh data
  const subSection = document.getElementById('sub-section');
  if (subSection) {
    const h3 = subSection.querySelector('h3');
    const restoreRow = document.getElementById('sub-restore-row');
    // Insert loading card back
    const loadingDiv = document.createElement('div');
    loadingDiv.className = 'sub-card sub-card--loading';
    loadingDiv.id = 'sub-card';
    loadingDiv.innerHTML = '<div class="sub-loading-spinner"></div><span style="font-size:13px;color:#a0a0c0;margin-top:8px">Loading subscription…</span>';
    // Find current card (any sub-card) and replace
    const existingCard = subSection.querySelector('.sub-card');
    if (existingCard) existingCard.replaceWith(loadingDiv);
    if (restoreRow) restoreRow.style.display = 'none';
    await _renderSubscriptionCard();
  }
}

function renderSettings() {
  const u = currentUser();
  if (!u) { showView('switcher'); return; }

  let h = '<div style="padding:20px">';
  h += '<h2 style="margin-bottom:20px">⚙️ Settings</h2>';

  // ── Subscription Management (ALL users) — async card ──
  h += '<div class="settings-section" id="sub-section">';
  h += '<h3 style="font-size:16px;font-weight:600;margin-bottom:12px">💎 Subscription</h3>';
  h += '<div class="sub-card sub-card--loading" id="sub-card">';
  h += '<div class="sub-loading-spinner"></div>';
  h += '<span style="font-size:13px;color:#a0a0c0;margin-top:8px">Loading subscription…</span>';
  h += '</div>';
  h += '<div id="sub-restore-row" style="display:none;margin-top:10px;text-align:center">';
  h += '<button class="sub-restore-btn" onclick="handleRestorePurchases()">🔄 Restore Purchases</button>';
  h += '</div>';
  h += '</div>';

  // Schedule async render of subscription card
  setTimeout(() => _renderSubscriptionCard(), 0);

  // ── Theme Picker (ALL users) ──
  const savedTheme = S.get('hh_theme', 'default');
  const savedBg    = S.get('hh_bg_image', '');
  h += '<div class="settings-section">';
  h += '<h3 style="font-size:16px;font-weight:600;margin-bottom:12px">🎨 App Theme</h3>';
  h += '<div class="card">';
  h += '<div style="display:flex;flex-wrap:wrap;gap:14px;margin-bottom:16px">';
  THEMES.forEach(t => {
    const isSel = savedTheme === t.id && !savedBg;
    h += `<div onclick="applyTheme('${t.id}');applyBgImage('');renderSettings()" style="display:flex;flex-direction:column;align-items:center;gap:6px;cursor:pointer">`;
    h += `<div style="width:44px;height:44px;border-radius:50%;background:${t.bg};border:4px solid ${isSel ? t.primary : '#E2E8F0'};box-shadow:${isSel?'0 0 0 2px '+t.primary:'none'};display:flex;align-items:center;justify-content:center;transition:all .2s">`;
    h += `<div style="width:18px;height:18px;border-radius:50%;background:${t.primary}"></div>`;
    h += `</div>`;
    h += `<div style="font-size:11px;font-weight:${isSel?'700':'500'};color:${isSel?'var(--primary)':'var(--text-muted)'}">${t.label}${isSel?' ✓':''}</div>`;
    h += `</div>`;
  });
  h += '</div>';
  // Background image
  h += '<div style="border-top:1px solid var(--border);padding-top:14px">';
  h += '<div style="font-size:13px;font-weight:600;margin-bottom:8px">🖼️ Background Wallpaper</div>';
  if (savedBg) {
    h += `<div style="display:flex;align-items:center;gap:10px;margin-bottom:8px">`;
    h += `<img src="${savedBg}" style="width:48px;height:48px;border-radius:8px;object-fit:cover;border:2px solid var(--primary)">`;
    h += `<span style="font-size:13px;color:var(--text-muted)">Custom wallpaper active ✓</span>`;
    h += `<button onclick="applyBgImage('');renderSettings()" style="background:#FEF2F2;color:var(--danger);border:1px solid #FECACA;border-radius:20px;padding:5px 12px;font-size:12px;cursor:pointer;font-family:inherit">Remove</button>`;
    h += `</div>`;
  }
  h += `<div style="display:flex;gap:8px;flex-wrap:wrap">`;
  h += `<label style="background:var(--primary);color:#fff;border:none;border-radius:20px;padding:8px 16px;font-size:13px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:6px">`;
  h += `📷 Upload Wallpaper<input type="file" accept="image/*" style="display:none" onchange="handleWallpaperUpload(this)">`;
  h += `</label>`;
  h += `</div>`;
  h += '</div>';
  h += '</div></div>';

  // ── Family Members (parents only) ──
  if (isParent()) {
    h += '<div class="settings-section" style="margin-top:24px">';
    h += '<h3 style="font-size:16px;font-weight:600;margin-bottom:12px">👨‍👩‍👧‍👦 Family Members</h3>';
    h += '<div class="card" style="padding:0;overflow:hidden">';

    state.family.forEach((m, idx) => {
      const mc = MEMBER_COLORS[m.color] || MEMBER_COLORS.indigo;
      const isLast = idx === state.family.length - 1;
      h += `<div style="display:flex;align-items:center;gap:12px;padding:14px 16px;${isLast?"":" border-bottom:1px solid var(--border)"}">`;
      h += renderMemberAvatar(m, 48);
      h += `<div style="flex:1;min-width:0">`;
      h += `<div style="font-weight:600;font-size:14px">${m.name}</div>`;
      h += `<div style="display:flex;align-items:center;gap:5px;margin-top:3px;flex-wrap:wrap">`;
      h += `<span class="badge badge-${m.role}">${m.role === 'parent' ? '👑 Parent' : '⭐ Child'}</span>`;
      if (m.role === 'child') h += `<span style="font-size:12px;font-weight:600;color:${mc.dot}">${m.points} pts</span>`;
      h += `</div></div>`;
      h += `<div style="display:flex;gap:6px;flex-shrink:0">`;
      h += `<button onclick="openAvatarBuilder('${m.id}')" style="background:linear-gradient(135deg,#6366F1,#8B5CF6);color:#fff;border:none;border-radius:8px;padding:7px 12px;font-size:13px;font-weight:600;cursor:pointer;font-family:inherit">🎨</button>`;
      h += `<button onclick="openEditMember('${m.id}')" style="background:var(--primary);color:#fff;border:none;border-radius:8px;padding:7px 12px;font-size:13px;font-weight:600;cursor:pointer;font-family:inherit">✏️</button>`;
      if (state.family.length > 1) {
        h += `<button onclick="deleteMember('${m.id}')" style="background:#FEF2F2;color:var(--danger);border:1px solid #FECACA;border-radius:8px;padding:7px 10px;font-size:13px;cursor:pointer;font-family:inherit">🗑️</button>`;
      }
      h += `</div></div>`;
    });

    h += '</div>';
    h += '<button class="btn-primary" style="margin-top:12px" onclick="openAddMember()">+ Add Member</button>';
    h += '</div>';

    h += '<div class="settings-section" style="margin-top:24px">';
    h += '<h3 style="font-size:16px;font-weight:600;margin-bottom:12px">🗂 Data</h3>';
    h += '<div class="card">';
    h += '<div style="margin-bottom:16px;padding-bottom:16px;border-bottom:1px solid var(--border)">';
    h += '<div style="font-weight:500;margin-bottom:4px">Clear Completed Chores</div>';
    h += '<div style="font-size:13px;color:var(--text-muted);margin-bottom:8px">Remove all ticked-off chores from the list</div>';
    h += '<button class="btn-secondary" onclick="clearCompleted()">Clear Completed</button>';
    h += '</div>';
    h += '<div>';
    h += '<div style="font-weight:500;margin-bottom:4px">Reset to Demo Data</div>';
    h += '<div style="font-size:13px;color:var(--text-muted);margin-bottom:8px">Reload all default chores, events and grocery items</div>';
    h += '<button style="background:#FEF2F2;color:var(--danger);border:1px solid #FECACA;border-radius:24px;padding:9px 18px;font-size:14px;font-weight:600;cursor:pointer;font-family:inherit" onclick="resetData()">Reset to Defaults</button>';
    h += '</div></div></div>';
  }

  h += '</div>';
  document.querySelector('[data-view=settings]').innerHTML = h;
}

// =================== AVATAR BUILDER ===================
// Uses DiceBear "lorelei" style — illustrated, expressive, 3D-ish
// https://www.dicebear.com/styles/lorelei

// All values verified against DiceBear lorelei v9 schema
const AVATAR_OPTS = {
  hairColor: { label:"Hair Colour", isColor:true, opts:[
    {v:"0e0e0e",l:"Black"},      {v:"3b1f0e",l:"Dark Brown"}, {v:"6b3a2a",l:"Brown"},
    {v:"a0522d",l:"Auburn"},     {v:"c8a951",l:"Blonde"},      {v:"e8d5a3",l:"Light Blonde"},
    {v:"f5a623",l:"Ginger"},     {v:"a0a0a0",l:"Grey"},        {v:"e8e8e8",l:"White"},
    {v:"6a0dad",l:"Purple"},     {v:"1a6fd4",l:"Blue"},        {v:"00868a",l:"Teal"},
    {v:"d63384",l:"Pink"},       {v:"198754",l:"Green"},       {v:"e63946",l:"Red"},
  ]},
  skinColor: { label:"Skin Tone", isColor:true, opts:[
    {v:"fde8d8",l:"Porcelain"},  {v:"f2d3b1",l:"Fair"},        {v:"e8b88a",l:"Light"},
    {v:"d4956a",l:"Medium"},     {v:"c07b46",l:"Tan"},         {v:"a0622d",l:"Brown"},
    {v:"7d4620",l:"Dark Brown"}, {v:"5c3010",l:"Deep"},        {v:"3b1a08",l:"Ebony"},
  ]},
  hair: { label:"Hair Style", opts:[
    {v:"variant01",l:"Style 1"},  {v:"variant02",l:"Style 2"},  {v:"variant03",l:"Style 3"},
    {v:"variant04",l:"Style 4"},  {v:"variant05",l:"Style 5"},  {v:"variant06",l:"Style 6"},
    {v:"variant07",l:"Style 7"},  {v:"variant08",l:"Style 8"},  {v:"variant09",l:"Style 9"},
    {v:"variant10",l:"Style 10"}, {v:"variant11",l:"Style 11"}, {v:"variant12",l:"Style 12"},
    {v:"variant13",l:"Style 13"}, {v:"variant14",l:"Style 14"}, {v:"variant15",l:"Style 15"},
    {v:"variant16",l:"Style 16"}, {v:"variant17",l:"Style 17"}, {v:"variant18",l:"Style 18"},
    {v:"variant19",l:"Style 19"}, {v:"variant20",l:"Style 20"}, {v:"variant24",l:"Style 24"},
    {v:"variant28",l:"Style 28"}, {v:"variant32",l:"Style 32"}, {v:"variant36",l:"Style 36"},
    {v:"variant40",l:"Style 40"}, {v:"variant44",l:"Style 44"}, {v:"variant48",l:"Bald"},
  ]},
  eyes: { label:"Eyes", opts:[
    {v:"variant01",l:"Style 1"},  {v:"variant02",l:"Style 2"},  {v:"variant03",l:"Style 3"},
    {v:"variant04",l:"Style 4"},  {v:"variant05",l:"Style 5"},  {v:"variant06",l:"Style 6"},
    {v:"variant07",l:"Style 7"},  {v:"variant08",l:"Style 8"},  {v:"variant09",l:"Style 9"},
    {v:"variant10",l:"Style 10"}, {v:"variant11",l:"Style 11"}, {v:"variant12",l:"Style 12"},
    {v:"variant13",l:"Style 13"}, {v:"variant14",l:"Style 14"}, {v:"variant15",l:"Style 15"},
    {v:"variant16",l:"Style 16"}, {v:"variant17",l:"Style 17"}, {v:"variant18",l:"Style 18"},
    {v:"variant19",l:"Style 19"}, {v:"variant20",l:"Style 20"}, {v:"variant21",l:"Style 21"},
    {v:"variant22",l:"Style 22"}, {v:"variant23",l:"Style 23"}, {v:"variant24",l:"Style 24"},
  ]},
  eyebrows: { label:"Eyebrows", opts:[
    {v:"variant01",l:"Style 1"},  {v:"variant02",l:"Style 2"},  {v:"variant03",l:"Style 3"},
    {v:"variant04",l:"Style 4"},  {v:"variant05",l:"Style 5"},  {v:"variant06",l:"Style 6"},
    {v:"variant07",l:"Style 7"},  {v:"variant08",l:"Style 8"},  {v:"variant09",l:"Style 9"},
    {v:"variant10",l:"Style 10"}, {v:"variant11",l:"Style 11"}, {v:"variant12",l:"Style 12"},
    {v:"variant13",l:"Style 13"},
  ]},
  nose: { label:"Nose", opts:[
    {v:"variant01",l:"Style 1"}, {v:"variant02",l:"Style 2"}, {v:"variant03",l:"Style 3"},
    {v:"variant04",l:"Style 4"}, {v:"variant05",l:"Style 5"}, {v:"variant06",l:"Style 6"},
  ]},
  mouth: { label:"Mouth", opts:[
    {v:"happy01",l:"Big Smile"},  {v:"happy02",l:"Smile"},    {v:"happy03",l:"Grin"},
    {v:"happy04",l:"Smirk"},      {v:"happy05",l:"Teeth"},    {v:"happy06",l:"Open"},
    {v:"happy07",l:"Cheeky"},     {v:"happy08",l:"Beaming"},  {v:"happy09",l:"Closed"},
    {v:"happy10",l:"Soft"},       {v:"happy11",l:"Wide"},     {v:"happy12",l:"Dimple"},
    {v:"sad01",l:"Frown"},        {v:"sad02",l:"Pout"},       {v:"sad03",l:"Grimace"},
    {v:"sad04",l:"Neutral"},      {v:"sad05",l:"Sad"},        {v:"sad06",l:"Upset"},
  ]},
  beard: { label:"Facial Hair", opts:[
    {v:"",l:"None"},  {v:"variant01",l:"Short Beard"},  {v:"variant02",l:"Full Beard"},
  ]},
  glasses: { label:"Glasses", opts:[
    {v:"",l:"None"},        {v:"variant01",l:"Round"},   {v:"variant02",l:"Square"},
    {v:"variant03",l:"Cat Eye"}, {v:"variant04",l:"Rimless"}, {v:"variant05",l:"Bold"},
  ]},
};

let _avatarState = {};

function buildAvatarUrl(opts) {
  const base = 'https://api.dicebear.com/9.x/lorelei/svg';
  const params = new URLSearchParams();
  params.set('seed',      opts.seed || 'custom');
  params.set('flip',      'false');
  params.set('size',      '200');
  if (opts.hairColor) params.set('hairColor',  opts.hairColor);
  if (opts.skinColor) params.set('skinColor',  opts.skinColor);
  if (opts.hair)      params.set('hair',       opts.hair);
  if (opts.eyes)      params.set('eyes',       opts.eyes);
  if (opts.eyebrows)  params.set('eyebrows',   opts.eyebrows);
  if (opts.nose)      params.set('nose',       opts.nose);
  if (opts.mouth)     params.set('mouth',      opts.mouth);
  // Beard: must set beardProbability=100 AND beard value to guarantee it shows
  if (opts.beard && opts.beard !== '') {
    params.set('beard',            opts.beard);
    params.set('beardProbability', '100');
  } else {
    params.set('beardProbability', '0');
  }
  // Glasses
  if (opts.glasses && opts.glasses !== '') {
    params.set('glasses',            opts.glasses);
    params.set('glassesProbability', '100');
  } else {
    params.set('glassesProbability', '0');
  }
  return `${base}?${params}`;
}

function openAvatarBuilder(memberId) {
  const m = memberId ? state.family.find(f => f.id === memberId) : null;
  _avatarState = m && m.avatarOpts ? { ...m.avatarOpts } : {
    seed:      memberId || uid(),
    hairColor: '3b1f0e', skinColor: 'f2d3b1',
    hair:      'variant01', eyes:     'variant01',
    eyebrows:  'variant01', nose:     'variant01',
    mouth:     'happy01',   beard:    '', glasses: '',
  };

  function sectionHTML(key) {
    const sec = AVATAR_OPTS[key];
    return `
      <div style="margin-bottom:14px">
        <div style="font-size:12px;font-weight:600;color:var(--text-muted);text-transform:uppercase;letter-spacing:.5px;margin-bottom:6px">${sec.label}</div>
        <div style="display:flex;flex-wrap:wrap;gap:5px">
          ${sec.opts.map(o => {
            const isSel = (_avatarState[key] === o.v) || (o.v === '' && !_avatarState[key]);
            const isColor = AVATAR_OPTS[key].isColor === true;
            if (isColor) {
              return `<div onclick="avatarPick('${key}','${o.v}')" id="av-${key}-${o.v}"
                title="${o.l}"
                style="width:26px;height:26px;border-radius:50%;background:#${o.v};cursor:pointer;
                border:3px solid ${isSel?'#1E293B':'transparent'};
                box-shadow:${isSel?'0 0 0 2px #fff inset':'0 1px 3px rgba(0,0,0,.2)'};
                transition:transform .1s"
                onmouseenter="this.style.transform='scale(1.25)'"
                onmouseleave="this.style.transform='scale(1)'"></div>`;
            }
            return `<button onclick="avatarPick('${key}','${o.v}')" id="av-${key}-${o.v}"
              style="padding:4px 9px;border-radius:20px;font-size:11px;font-weight:500;cursor:pointer;
              font-family:inherit;border:1px solid ${isSel?'var(--primary)':'var(--border)'};
              background:${isSel?'var(--primary-light)':'#fff'};color:${isSel?'var(--primary)':'var(--text)'};
              transition:all .12s">${o.l}</button>`;
          }).join('')}
        </div>
      </div>`;
  }

  const url = buildAvatarUrl(_avatarState);
  const html = `
    <div class="modal-header">
      <h3>🎨 Avatar Creator</h3>
      <button class="modal-close" onclick="closeModal()">×</button>
    </div>
    <div style="text-align:center;margin-bottom:16px">
      <div style="display:inline-block;width:100px;height:100px;border-radius:50%;background:linear-gradient(135deg,#EEF2FF,#FCE7F3);border:3px solid var(--border);overflow:hidden;margin-bottom:8px">
        <img id="avatar-builder-preview" src="${url}" width="100" height="100" style="object-fit:cover">
      </div>
      <div style="font-size:12px;color:var(--text-muted)">Updates live as you customise</div>
    </div>
    <div style="max-height:340px;overflow-y:auto;padding-right:4px">
      ${Object.keys(AVATAR_OPTS).map(sectionHTML).join('')}
    </div>
    <div class="form-actions">
      <button class="btn-secondary" onclick="closeModal()">Cancel</button>
      <button class="btn-primary" onclick="applyAvatar('${memberId||''}')">Use This Avatar</button>
    </div>
  `;
  openModal(html);
}

function avatarPick(key, value) {
  _avatarState[key] = value;
  // Refresh preview
  const url = buildAvatarUrl(_avatarState);
  const preview = document.getElementById('avatar-builder-preview');
  if (preview) preview.src = url;
  // Update button/swatch styles for this section
  const sec = AVATAR_OPTS[key];
  const isColor = AVATAR_OPTS[key] && AVATAR_OPTS[key].isColor === true;
  sec.opts.forEach(o => {
    const el = document.getElementById(`av-${key}-${o.v}`);
    if (!el) return;
    const isSel = _avatarState[key] === o.v || (o.v === '' && !_avatarState[key]);
    if (isColor) {
      el.style.border     = isSel ? '3px solid #1E293B' : '3px solid transparent';
      el.style.boxShadow  = isSel ? '0 0 0 2px #fff inset' : '0 1px 3px rgba(0,0,0,.2)';
    } else {
      el.style.border      = `1px solid ${isSel?'var(--primary)':'var(--border)'}`;
      el.style.background  = isSel ? 'var(--primary-light)' : '#fff';
      el.style.color       = isSel ? 'var(--primary)' : 'var(--text)';
    }
  });
}

function applyAvatar(memberId) {
  const url = buildAvatarUrl(_avatarState);
  // Store as SVG URL + options on the member
  if (memberId) {
    const m = state.family.find(f => f.id === memberId);
    if (m) {
      m.avatarUrl  = url;
      m.avatarOpts = { ..._avatarState };
      m.photo      = ''; // clear any uploaded photo
    }
    save();
    closeModal();
    showToast('Avatar updated! ✨');
    ['switcher','dashboard','chores','schedule','grocery','rewards','settings'].forEach(v => render(v));
    updateTopBar();
  } else {
    // Being called from Add Member flow — store in temp
    const photoInput = document.getElementById('mem-photo');
    if (photoInput) photoInput.value = url;
    const preview = document.getElementById('avatar-preview');
    if (preview) preview.innerHTML = `<img src="${url}" style="width:72px;height:72px;border-radius:50%;object-fit:cover;border:3px solid var(--primary)">`;
    closeModal();
  }
}

// Render avatar — SVG url > uploaded photo > emoji fallback
function renderMemberAvatar(m, size=40) {
  const src = m && (m.avatarUrl || m.photo);
  if (src) {
    return `<img src="${src}" style="width:${size}px;height:${size}px;border-radius:50%;object-fit:cover;flex-shrink:0">`;
  }
  const fontSize = Math.round(size * 0.55);
  const mc = MEMBER_COLORS[m ? m.color : 'indigo'] || MEMBER_COLORS.indigo;
  return `<div style="width:${size}px;height:${size}px;border-radius:50%;background:${mc.bg};border:2px solid ${mc.border};display:flex;align-items:center;justify-content:center;font-size:${fontSize}px;flex-shrink:0">${m ? m.emoji : '👤'}</div>`;
}

function memberFormHTML(title, m) {
  const emojiGrid = EMOJI_PRESETS.map(e =>
    `<span onclick="selectEmoji('${e}',this)" style="font-size:22px;cursor:pointer;padding:4px;border-radius:6px;transition:background .1s" class="emoji-opt" title="${e}">${e}</span>`
  ).join('');
  const currentColor = m ? m.color : 'indigo';
  const colorSwatches = COLOR_OPTIONS.map(c =>
    `<div onclick="selectColor('${c.value}')" id="swatch-${c.value}" title="${c.label}"
      style="width:28px;height:28px;border-radius:50%;background:${c.dot};cursor:pointer;
      border:3px solid ${c.value===currentColor?'#1E293B':'transparent'};
      box-shadow:${c.value===currentColor?'0 0 0 2px #fff inset':'none'};
      transition:transform .1s,border-color .1s;flex-shrink:0"
      onmouseenter="this.style.transform='scale(1.2)'"
      onmouseleave="this.style.transform='scale(1)'"></div>`
  ).join('');
  const currentEmoji  = m ? m.emoji  : '🧒';
  const currentPhoto  = m ? (m.photo || '') : '';
  const currentName   = m ? m.name   : '';
  const currentRole   = m ? m.role   : 'child';

  const currentAvatarUrl = m ? (m.avatarUrl || m.photo || '') : '';
  const avatarPreviewHTML = currentAvatarUrl
    ? `<img src="${currentAvatarUrl}" style="width:80px;height:80px;border-radius:50%;object-fit:cover;border:3px solid var(--border)">`
    : `<div style="font-size:56px;line-height:1">${currentEmoji}</div>`;

  return `
    <div class="modal-header"><h3>${title}</h3><button class="modal-close" onclick="closeModal()">×</button></div>

    <div style="text-align:center;margin-bottom:16px">
      <div id="avatar-preview" style="display:inline-flex;align-items:center;justify-content:center;width:80px;height:80px;border-radius:50%;background:#F8FAFC;border:2px solid var(--border);margin-bottom:12px;overflow:hidden">
        ${avatarPreviewHTML}
      </div>
      <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">
        <button onclick="openAvatarBuilder('${m ? m.id : ''}')" style="background:linear-gradient(135deg,#6366F1,#8B5CF6);color:#fff;border:none;border-radius:20px;padding:8px 16px;font-size:13px;font-weight:600;cursor:pointer;font-family:inherit;display:inline-flex;align-items:center;gap:6px">
          🎨 Avatar Creator
        </button>
        <label style="background:#F1F5F9;color:var(--text);border:1px solid var(--border);border-radius:20px;padding:8px 14px;font-size:13px;font-weight:500;cursor:pointer;display:inline-flex;align-items:center;gap:6px">
          📷 Upload Photo
          <input type="file" id="photo-upload" accept="image/*" style="display:none" onchange="handlePhotoUpload(this)">
        </label>
        <button onclick="clearPhoto()" style="background:#F1F5F9;color:var(--text-muted);border:1px solid var(--border);border-radius:20px;padding:8px 12px;font-size:13px;cursor:pointer;font-family:inherit">😊 Emoji</button>
      </div>
    </div>

    <input type="hidden" id="mem-photo" value="${currentAvatarUrl}">
    <input type="hidden" id="mem-emoji" value="${currentEmoji}">

    <div style="display:flex;flex-wrap:wrap;gap:4px;max-height:90px;overflow-y:auto;margin-bottom:16px;padding:8px;background:#F8FAFC;border-radius:10px;border:1px solid var(--border)" id="emoji-grid-section">
      ${emojiGrid}
    </div>

    <div class="form-group"><label>Name</label><input type="text" id="mem-name" value="${currentName}" placeholder="e.g. Emma"></div>
    <div class="form-group"><label>Role</label>
      <select id="mem-role">
        <option value="child"  ${currentRole==='child' ?'selected':''}>⭐ Child</option>
        <option value="parent" ${currentRole==='parent'?'selected':''}>👑 Parent</option>
      </select>
    </div>
    <div class="form-group">
      <label>Colour</label>
      <input type="hidden" id="mem-color" value="${currentColor}">
      <div style="display:flex;flex-wrap:wrap;gap:8px;padding:12px;background:#F8FAFC;border:1px solid var(--border);border-radius:10px">
        ${colorSwatches}
      </div>
      <div style="font-size:11px;color:var(--text-muted);margin-top:6px">Selected: <span id="color-label" style="font-weight:600;text-transform:capitalize">${currentColor}</span></div>
    </div>
  `;
}

function handlePhotoUpload(input) {
  const file = input.files[0];
  if (!file) return;
  if (file.size > 2 * 1024 * 1024) { showToast('Photo must be under 2MB'); return; }
  const reader = new FileReader();
  reader.onload = (e) => {
    // Resize to max 200px via canvas before storing
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const max = 200;
      const ratio = Math.min(max / img.width, max / img.height);
      canvas.width  = Math.round(img.width  * ratio);
      canvas.height = Math.round(img.height * ratio);
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.82);
      document.getElementById('mem-photo').value = dataUrl;
      // Update preview
      const preview = document.getElementById('avatar-preview');
      preview.innerHTML = `<img src="${dataUrl}" style="width:72px;height:72px;border-radius:50%;object-fit:cover;border:3px solid var(--primary)">`;
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

function clearPhoto() {
  document.getElementById('mem-photo').value = '';
  const emoji = document.getElementById('mem-emoji').value || '🧒';
  document.getElementById('avatar-preview').innerHTML = `<div id="avatar-emoji-preview" style="font-size:56px;line-height:1">${emoji}</div>`;
}

function selectColor(value) {
  document.getElementById('mem-color').value = value;
  const lbl = document.getElementById('color-label');
  if (lbl) lbl.textContent = value;
  // Update swatch borders
  COLOR_OPTIONS.forEach(c => {
    const sw = document.getElementById('swatch-' + c.value);
    if (!sw) return;
    sw.style.border      = c.value === value ? '3px solid #1E293B' : '3px solid transparent';
    sw.style.boxShadow   = c.value === value ? '0 0 0 2px #fff inset' : 'none';
  });
}

function selectEmoji(e, el) {
  document.getElementById('mem-emoji').value = e;
  // Only update preview if no photo is set
  if (!document.getElementById('mem-photo').value) {
    document.getElementById('avatar-preview').innerHTML = `<div style="font-size:56px;line-height:1">${e}</div>`;
  }
  document.querySelectorAll('.emoji-opt').forEach(opt => opt.style.background = '');
  if (el) el.style.background = '#EEF2FF';
}

function openAddMember() {
  openModal(
    memberFormHTML('Add Family Member', null) +
    '<div class="form-actions"><button class="btn-secondary" onclick="closeModal()">Cancel</button><button class="btn-primary" onclick="saveMember(null)">Add Member</button></div>'
  );
}

function openEditMember(id) {
  const m = state.family.find(f => f.id === id);
  if (!m) return;
  openModal(
    memberFormHTML('Edit ' + m.name, m) +
    `<div class="form-actions"><button class="btn-secondary" onclick="closeModal()">Cancel</button><button class="btn-primary" onclick="saveMember('${id}')">Save Changes</button></div>`
  );
}

function saveMember(editId) {
  const name  = document.getElementById('mem-name').value.trim();
  if (!name) { showToast('Please enter a name'); return; }
  const emoji    = document.getElementById('mem-emoji').value || '🧒';
  const photoVal = document.getElementById('mem-photo').value || '';
  const color    = document.getElementById('mem-color').value;
  const role     = document.getElementById('mem-role').value;

  if (editId) {
    const m = state.family.find(f => f.id === editId);
    if (m) {
      m.name  = name; m.emoji = emoji; m.color = color; m.role = role;
      // photoVal could be uploaded photo or avatarUrl set via builder
      if (photoVal && photoVal.startsWith('https://api.dicebear')) {
        m.avatarUrl = photoVal; m.photo = '';
      } else {
        m.photo = photoVal;
        if (!photoVal) m.avatarUrl = ''; // cleared
      }
    }
    showToast('Profile updated!');
  } else {
    const newM = { id:uid(), name, emoji, color, role, points:0, photo:'', avatarUrl:'' };
    if (photoVal && photoVal.startsWith('https://api.dicebear')) newM.avatarUrl = photoVal;
    else newM.photo = photoVal;
    state.family.push(newM);
    showToast(name + ' added to the family!');
  }
  save(); closeModal();
  // Re-render all views so emoji/name changes propagate everywhere immediately
  ['switcher','dashboard','chores','schedule','grocery','rewards','settings'].forEach(v => render(v));
  updateTopBar();
}

function deleteMember(id) {
  const m = state.family.find(f => f.id === id);
  if (!m) return;
  if (!confirm(`Remove ${m.name} from the family? Their chores will remain.`)) return;
  state.family = state.family.filter(f => f.id !== id);
  if (state.currentUserId === id) { state.currentUserId = null; }
  save(); render(currentView); updateTopBar();
}

function handleWallpaperUpload(input) {
  const file = input.files[0];
  if (!file) return;
  if (file.size > 5 * 1024 * 1024) { showToast('Image must be under 5MB'); return; }
  const reader = new FileReader();
  reader.onload = (e) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const maxW = 1920, maxH = 1080;
      const ratio = Math.min(maxW / img.width, maxH / img.height, 1);
      canvas.width  = Math.round(img.width  * ratio);
      canvas.height = Math.round(img.height * ratio);
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.80);
      applyBgImage(dataUrl);
      renderSettings();
      showToast('🖼️ Wallpaper set!');
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

function resetData() {
  if (!confirm('Reset all data to defaults? This cannot be undone.')) return;
  state.family      = JSON.parse(JSON.stringify(DEFAULT_FAMILY));
  state.chores      = JSON.parse(JSON.stringify(DEFAULT_CHORES));
  state.events      = JSON.parse(JSON.stringify(DEFAULT_EVENTS));
  state.grocery     = JSON.parse(JSON.stringify(DEFAULT_GROCERY));
  state.rewards     = JSON.parse(JSON.stringify(DEFAULT_REWARDS));
  state.redemptions        = [];
  state.pendingRedemptions = [];
  save(); showToast('Data reset!'); render(currentView); updateTopBar();
}

function clearCompleted() {
  state.chores = state.chores.filter(c => !c.completed);
  save(); showToast('Completed chores cleared!'); render(currentView);
}

// =================== SUBSCRIPTION GATE ===================

/**
 * showPaywall()
 * Navigates to the paywall. Can be called from settings or any other trigger.
 */
function showPaywall() {
  window.location.href = 'paywall.html';
}

/**
 * Hides the app loading screen after subscription check completes.
 */
function _hideLoadingScreen() {
  const el = document.getElementById('app-loading');
  if (el) {
    el.style.opacity = '0';
    setTimeout(() => { el.style.display = 'none'; }, 300);
  }
}

/**
 * Checks subscription status and gates app access.
 * - Active subscription → show main app
 * - No subscription, paywall not already skipped this session → redirect to paywall
 * - User skipped paywall this session → allow access (grace)
 */
async function _checkSubscriptionGate() {
  // If HHSubscriptions is not loaded (shouldn't happen, but safety net)
  if (typeof HHSubscriptions === 'undefined') {
    console.warn('[App] HHSubscriptions not loaded — skipping paywall gate');
    _hideLoadingScreen();
    return;
  }

  try {
    await HHSubscriptions.init();
    const { active } = await HHSubscriptions.checkSubscriptionStatus();

    if (active) {
      // ✅ Subscribed — show the app
      _hideLoadingScreen();
      return;
    }

    // Check if user deliberately skipped paywall this session
    const skippedThisSession = sessionStorage.getItem('hh_paywall_skipped') === '1';
    if (skippedThisSession) {
      _hideLoadingScreen();
      return;
    }

    // 🔒 No active subscription → redirect to paywall
    window.location.href = 'paywall.html';

  } catch (err) {
    // On any error (network, plugin failure), gracefully show the app
    // rather than blocking the user with a stuck loading screen.
    console.error('[App] Subscription gate error — allowing access:', err);
    _hideLoadingScreen();
  }
}

// =================== INIT ===================
document.addEventListener('DOMContentLoaded', async () => {
  initTheme();
  updateTopBar();

  // Run subscription check first (shows loading screen during check)
  await _checkSubscriptionGate();

  // Load the correct view once gate passes
  if (state.currentUserId) {
    showView('dashboard');
  } else {
    showView('switcher');
  }
});

// Close modal when clicking overlay
document.getElementById('modal-overlay').addEventListener('click', function(e) {
  if (e.target === this) this.style.display = 'none';
});
