"use strict";
const S = window.SHOP, $ = (s, r = document) => r.querySelector(s), page = $("#page"), cartBox = $("#cart");
const money = (n) => "₹" + n.toLocaleString("en-IN");
const find = (id) => S.products.find((p) => p.id === id);
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
const pic = (name, alt = "") => `<img src="img/${name}.jpg" alt="${esc(alt)}" loading="lazy">`;

const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const ease = "cubic-bezier(.2,.75,.2,1)";
const unfurl = [{ clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0 0)" }];

let bag = [];
try { bag = (JSON.parse(localStorage.getItem("saree-bag")) || []).filter((l) => find(l.id)); } catch {}
const state = { fabric: "All", sort: "new", q: "" };

function saveBag() {
  try { localStorage.setItem("saree-bag", JSON.stringify(bag)); } catch {}
  $("#n").textContent = bag.reduce((t, l) => t + l.qty, 0);
}
function totals() {
  const items = bag.reduce((t, l) => t + find(l.id).price * l.qty, 0);
  const delivery = !items || items >= S.freeFrom ? 0 : S.delivery;
  return { items, delivery, all: items + delivery };
}
const sumHtml = () => { const t = totals(); return `<div class="sum"><span>Sarees</span><span>${money(t.items)}</span><span>Delivery</span><span>${t.delivery ? money(t.delivery) : "Free"}</span><b>Total</b><b>${money(t.all)}</b></div>`; };

// ---------- Motion ----------
// Everything is visible without these. They only add movement.
function move(node, frames, options) {
  return node && !calm ? node.animate(frames, { duration: 700, easing: ease, fill: "backwards", ...options }) : null;
}
function morph(change) {
  if (calm || !document.startViewTransition) { change(); return Promise.resolve(); }
  const t = document.startViewTransition(change);
  t.ready.catch(() => {});
  return t.finished.catch(() => {});
}
const seen = new IntersectionObserver((entries) => {
  entries.filter((e) => e.isIntersecting).forEach((e, i) => {
    seen.unobserve(e.target);
    move(e.target.firstElementChild, unfurl, { duration: 900, delay: i * 90 });
    move(e.target.querySelector("img"), [{ scale: 1.18 }, { scale: 1 }], { duration: 1300, delay: i * 90 });
  });
});
function flyToBag(from, done) {
  const a = from.getBoundingClientRect(), b = $("#bag").getBoundingClientRect(), ghost = from.cloneNode(true);
  if (calm) return done();
  ghost.className = "ghost";
  Object.assign(ghost.style, { left: a.left + "px", top: a.top + "px", width: a.width + "px", height: a.height + "px" });
  document.body.append(ghost);
  const x = b.left + b.width / 2 - a.left - a.width / 2, y = b.top + b.height / 2 - a.top - a.height / 2;
  ghost.animate([{ transform: "none", borderRadius: "4px" }, { transform: `translate(${x * 0.55}px, ${y * 0.75 - 40}px) scale(.35) rotate(-5deg)`, offset: 0.55 }, { transform: `translate(${x}px, ${y}px) scale(.04)`, borderRadius: "50%", opacity: 0.6 }], { duration: 750, easing: "cubic-bezier(.45,0,.4,1)" }).onfinish = () => {
    ghost.remove();
    move($("#bag"), [{ scale: 1 }, { scale: 1.16 }, { scale: 1 }], { duration: 350 });
    done();
  };
}

// ---------- Shop ----------
function shop() {
  page.innerHTML = `<div class="intro"><h1>Sarees by the fabric you love to wear</h1><p>Pick silk, cotton or georgette, then choose your colour and blouse size.</p></div>
    <div class="fabrics">${Object.entries(S.fabrics).map(([f, i]) => `<a href="#/fabric/${f}">${pic(i)}<span>${f}</span></a>`).join("")}</div>
    <div class="filters" id="list"><div class="row" role="group" aria-label="Fabric">${["All", ...Object.keys(S.fabrics)].map((f) => `<button type="button" class="chip" data-f="${f}">${f}</button>`).join("")}</div>
    <label class="sr" for="sort">Sort by</label><select id="sort"><option value="new">Newest first</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></div>
    <div class="grid" aria-live="polite"></div>`;
  $("#sort").value = state.sort;
  $("#sort").onchange = (e) => { state.sort = e.target.value; shuffle(); };
  page.querySelectorAll("[data-f]").forEach((b) => (b.onclick = () => { state.fabric = b.dataset.f; shuffle(); }));
  list(true);
  page.querySelectorAll(".fabrics a").forEach((a, i) => {
    move(a, unfurl, { duration: 1100, delay: 120 + i * 150 });
    move($("img", a), [{ scale: 1.3 }, { scale: 1 }], { duration: 1700, delay: 120 + i * 150 });
    move($("span", a), [{ opacity: 0, translate: "0 24px" }, { opacity: 1, translate: "0 0" }], { delay: 700 + i * 150 });
  });
}
// Cards glide to their new places when the filter or order changes.
function shuffle() {
  const name = (on) => page.querySelectorAll(".card").forEach((c) => (c.style.viewTransitionName = on ? "card-" + c.dataset.id : ""));
  name(true);
  morph(() => { list(); name(true); }).then(() => name(false));
}
function list(reveal) {
  page.querySelectorAll("[data-f]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.f === state.fabric));
  const q = state.q.toLowerCase();
  const out = S.products.filter((p) => (state.fabric === "All" || p.fabric === state.fabric) && [p.name, p.fabric, p.about, ...p.colours.map((c) => c.name)].join(" ").toLowerCase().includes(q));
  if (state.sort !== "new") out.sort((a, b) => (state.sort === "low" ? a.price - b.price : b.price - a.price));
  $(".grid").innerHTML = out.map((p) => `<a class="card" data-id="${p.id}" href="#/saree/${p.id}"><div class="pic">${pic(p.colours[0].img[0], p.name)}</div><h2>${p.name}</h2><p>${p.fabric}${p.colours.length > 1 ? ", " + p.colours.length + " colours" : ""}</p><strong>${money(p.price)}</strong></a>`).join("") || `<p class="none">No sarees match. Try another fabric or a shorter search.</p>`;
  if (reveal) page.querySelectorAll(".card").forEach((c) => seen.observe(c));
}

// ---------- One saree ----------
function saree(p) {
  let c = p.colours[0], shot = 0, size = S.blouse[0], qty = 1;
  const draw = () => {
    page.innerHTML = `<a class="back" href="#/fabric/${p.fabric}">Back to ${p.fabric.toLowerCase()} sarees</a><div class="product"><div><div class="big">${pic(c.img[shot], p.name + ", " + c.name)}</div>
      ${c.img.length > 1 ? `<div class="thumbs">${c.img.map((i, n) => `<button type="button" data-shot="${n}" aria-pressed="${n === shot}" aria-label="Photo ${n + 1}">${pic(i)}</button>`).join("")}</div>` : ""}</div>
      <div><h1>${p.name}</h1><p class="price">${money(p.price)}</p><p>${p.about}</p>
      <div class="opt"><b>Colour</b><div class="row">${p.colours.map((x, n) => `<button type="button" class="chip" data-col="${n}" aria-pressed="${x === c}"><i class="dot" style="background:${x.hex}"></i>${x.name}</button>`).join("")}</div></div>
      <div class="opt"><b>Stitched blouse size</b><div class="row">${S.blouse.map((x) => `<button type="button" class="chip" data-size="${x}" aria-pressed="${x === size}">${x}</button>`).join("")}</div></div>
      <div class="opt buy row"><div class="qty"><button type="button" data-q="-1" aria-label="One less">−</button><span aria-live="polite">${qty}</span><button type="button" data-q="1" aria-label="One more">+</button></div><button type="button" class="go">Add to bag</button></div></div></div>`;
    const on = (sel, fn) => page.querySelectorAll(sel).forEach((b) => (b.onclick = () => {
      const old = $(".big img", page), key = Object.entries(b.dataset)[0];
      fn(b.dataset); draw();
      const now = $(".big img", page);
      if (old.getAttribute("src") !== now.getAttribute("src") && !calm) { old.className = "under"; now.before(old); now.style.opacity = 0; now.decode().catch(() => {}).then(() => { now.style.opacity = ""; move(now, unfurl, { duration: 800 }).onfinish = () => old.remove(); }); }
      const again = $(`[data-${key[0]}="${key[1]}"]`, page); if (again) again.focus({ preventScroll: true }); }));
    on("[data-shot]", (d) => (shot = +d.shot));
    on("[data-col]", (d) => { c = p.colours[d.col]; shot = 0; });
    on("[data-size]", (d) => (size = d.size));
    on("[data-q]", (d) => (qty = Math.min(9, Math.max(1, qty + +d.q))));
    $(".go", page).onclick = () => {
      const same = bag.find((l) => l.id === p.id && l.colour === c.name && l.size === size);
      if (same) same.qty = Math.min(9, same.qty + qty); else bag.push({ id: p.id, colour: c.name, img: c.img[0], size, qty });
      saveBag(); flyToBag($(".big", page), openBag);
    };
  };
  draw();
  [...$(".product", page).lastElementChild.children].forEach((n, i) => move(n, [{ opacity: 0, translate: "0 18px" }, { opacity: 1, translate: "0 0" }], { duration: 600, delay: 120 + i * 60 }));
}

// ---------- Bag ----------
function drawBag() {
  cartBox.innerHTML = `<div class="head"><h2>Your bag</h2><button type="button" class="link" data-close>Close</button></div>` + (bag.length ? bag.map((l, i) => { const p = find(l.id); return `<div class="line">${pic(l.img)}<div><strong>${p.name}</strong><small>${esc(l.colour)}. ${l.size === S.blouse[0] ? l.size : "Blouse " + esc(l.size)}</small><div class="row"><div class="qty"><button type="button" data-i="${i}" data-d="-1" aria-label="One less">−</button><span>${l.qty}</span><button type="button" data-i="${i}" data-d="1" aria-label="One more">+</button></div><span>${money(p.price * l.qty)}</span></div></div></div>`; }).join("") + sumHtml() + `<button type="button" class="go" data-pay style="width:100%">Go to checkout</button>` : `<p class="none">Your bag is empty.</p>`);
  $("[data-close]", cartBox).onclick = () => cartBox.close();
  cartBox.querySelectorAll("[data-d]").forEach((b) => (b.onclick = () => { const l = bag[b.dataset.i]; l.qty = Math.min(9, l.qty + +b.dataset.d); if (l.qty < 1) bag.splice(b.dataset.i, 1); saveBag(); drawBag(); }));
  const pay = $("[data-pay]", cartBox); if (pay) pay.onclick = () => { cartBox.close(); location.hash = "#/checkout"; };
}
function openBag() { drawBag(); if (!cartBox.open) cartBox.showModal(); }
cartBox.onclick = (e) => { if (e.target === cartBox && e.clientX < cartBox.getBoundingClientRect().left) cartBox.close(); };
cartBox.onclose = () => { const sum = $(".check .sum"); if (!sum) return; if (!bag.length) return checkout(); sum.outerHTML = sumHtml(); $("aside strong").textContent = bag.reduce((t, l) => t + l.qty, 0) + " in your bag"; };
$("#bag").onclick = openBag;

// ---------- Checkout ----------
function checkout() {
  if (!bag.length) { page.innerHTML = `<p class="none">Your bag is empty. <a href="#/"><u>See all sarees</u></a></p>`; return; }
  page.innerHTML = `<div class="check"><form novalidate><h1>Checkout</h1>
    <label>Full name<input name="name" autocomplete="name"></label><label>Phone number<input name="phone" type="tel" autocomplete="tel"></label>
    <label>Delivery address<textarea name="address" autocomplete="street-address"></textarea></label><label>PIN code<input name="pin" inputmode="numeric" maxlength="6" autocomplete="postal-code"></label>
    <fieldset><legend>Payment</legend>${["Cash on delivery", "UPI", "Card"].map((x, i) => `<label class="pay"><input type="radio" name="pay" value="${x}" ${i ? "" : "checked"}>${x}</label>`).join("")}</fieldset>
    <p class="err" role="alert"></p><button class="go">Place sample order</button></form><aside><strong>${bag.reduce((t, l) => t + l.qty, 0)} in your bag</strong>${sumHtml()}<button type="button" class="link">Change bag</button></aside></div>`;
  $("aside .link", page).onclick = openBag;
  $("form", page).onsubmit = (e) => {
    e.preventDefault();
    const f = e.target.elements, bad = (el, t) => { $(".err", page).textContent = t; el.focus(); };
    if (!f.name.value.trim()) return bad(f.name, "Please add your name.");
    if (!/^\+?[\d\s-]{10,15}$/.test(f.phone.value.trim())) return bad(f.phone, "Please add a phone number with at least 10 digits.");
    if (f.address.value.trim().length < 8) return bad(f.address, "Please add your full delivery address.");
    if (!/^\d{6}$/.test(f.pin.value)) return bad(f.pin, "The PIN code should be 6 digits.");
    const total = totals().all, how = f.pay.value, who = f.name.value.trim();
    bag = []; saveBag();
    page.innerHTML = `<div style="padding-top:48px"><h1>Thank you, ${esc(who)}</h1><p>This is a sample, so nothing was ordered or paid. In your real store, the customer would see an order number here, and you would get the order.</p><p>Total: <strong>${money(total)}</strong>, ${esc(how)}</p><p><a href="#/"><u>Back to the store</u></a></p></div>`;
    scrollTo(0, 0);
  };
}

// ---------- Pages ----------
function route() {
  const [, kind, id] = (location.hash || "#/").split("/"), p = kind === "saree" && find(id);
  if (p) saree(p);
  else if (kind === "checkout") checkout();
  else { if (kind === "fabric" && S.fabrics[id]) state.fabric = id; else if (!kind) state.fabric = "All"; shop(); }
  if (kind === "fabric") $("#list").scrollIntoView(); else scrollTo(0, 0);
}
$("#q").oninput = (e) => { state.q = e.target.value.trim(); if (!$(".grid")) { history.replaceState(null, "", "#/"); state.fabric = "All"; shop(); } else list(); if (state.q) $("#list").scrollIntoView(); };
// The photo you tap grows into the product photo, and shrinks back when you return.
let open = "";
addEventListener("hashchange", () => {
  const next = (location.hash.match(/^#\/saree\/(.+)/) || [])[1] || "";
  const tag = (id) => { const c = id && $(`.card[data-id="${CSS.escape(id)}"] .pic`); if (c) c.style.viewTransitionName = "saree"; return c; };
  tag(next);
  let back;
  morph(() => { route(); back = tag(open); }).then(() => { if (back) back.style.viewTransitionName = ""; });
  open = next;
});
$(".logo").textContent = S.name;
open = (location.hash.match(/^#\/saree\/(.+)/) || [])[1] || "";
saveBag(); route();
