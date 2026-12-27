"use strict";

const KEY = "tasks-v1";
const $ = (id) => document.getElementById(id);

// ---------- Storage ----------
function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}
function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(tasks));
  } catch {
    toast("This browser is not letting the page save tasks.");
  }
}

let tasks = load();
let view = "open";
let editing = null;
let toastTimer;

// ---------- Dates (kept as YYYY-MM-DD in local time) ----------
function dayKey(offset = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, "0")).join("-");
}
function dueText(due) {
  if (due === dayKey()) return "Today";
  if (due === dayKey(1)) return "Tomorrow";
  if (due === dayKey(-1)) return "Yesterday";
  return new Date(due + "T00:00").toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short" });
}

// ---------- Motion ----------
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const ease = "cubic-bezier(.2, .75, .2, 1)";

// Rows glide from where they were, and new rows open into place.
function places() {
  return new Map([...document.querySelectorAll("li[data-id], h2")].map((n) => [n.dataset.id || n.textContent, n.getBoundingClientRect().top]));
}
function glide(before) {
  if (calm) return;
  document.querySelectorAll("li[data-id], h2").forEach((n) => {
    const old = before.get(n.dataset.id || n.textContent);
    const top = n.getBoundingClientRect().top;
    if (old === undefined) {
      n.animate([{ opacity: 0, transform: "translateX(-26px)" }, { opacity: 1, transform: "none" }], { duration: 480, easing: ease });
    } else if (Math.abs(old - top) > 1) {
      n.animate([{ transform: `translateY(${old - top}px)` }, { transform: "none" }], { duration: 480, easing: ease });
    }
  });
}

// ---------- Drawing ----------
function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

function row(task) {
  if (editing === task.id) return editRow(task);
  const box = el("input", { type: "checkbox", checked: task.done });
  box.setAttribute("aria-label", "Finished: " + task.title);
  box.onchange = () => {
    task.done = box.checked;
    save();
    const item = box.closest("li");
    item.classList.toggle("done", task.done);
    setTimeout(draw, calm ? 0 : 480); // time for the line to cross the task
  };
  const name = el("div", { className: "name" }, el("span", { textContent: task.title }));
  if (task.due) name.append(el("small", { textContent: dueText(task.due) }));
  const edit = el("button", { type: "button", textContent: "Edit" });
  edit.setAttribute("aria-label", "Edit " + task.title);
  edit.onclick = () => {
    editing = task.id;
    draw();
    document.querySelector(".edit input").focus();
  };
  const del = el("button", { type: "button", textContent: "Delete" });
  del.setAttribute("aria-label", "Delete " + task.title);
  del.onclick = () => remove(task);
  const item = el("li", { className: task.done ? "done" : "" }, box, name, edit, del);
  item.dataset.id = task.id;
  return item;
}

function editRow(task) {
  const title = el("input", { value: task.title, maxLength: 140, required: true });
  title.setAttribute("aria-label", "Task");
  const due = el("input", { type: "date", value: task.due || "" });
  due.setAttribute("aria-label", "Due date");
  const cancel = el("button", { type: "button", textContent: "Cancel" });
  const close = () => {
    editing = null;
    draw();
  };
  cancel.onclick = close;
  const form = el("form", { className: "edit" }, title, due, el("button", { className: "main", textContent: "Save" }), cancel);
  form.onsubmit = (event) => {
    event.preventDefault();
    if (!title.value.trim()) return title.focus();
    task.title = title.value.trim();
    task.due = due.value;
    editing = null;
    commit();
  };
  form.onkeydown = (event) => event.key === "Escape" && close();
  return el("li", {}, form);
}

function draw() {
  const before = places();
  const today = dayKey();
  const words = $("find").value.trim().toLowerCase();
  const shown = tasks
    .filter((t) => (view === "all" || t.done === (view === "done")) && t.title.toLowerCase().includes(words))
    .sort((a, b) => (a.due || "9999").localeCompare(b.due || "9999") || a.id - b.id);
  const groups = [
    ["Overdue", shown.filter((t) => !t.done && t.due && t.due < today), "late"],
    ["Today", shown.filter((t) => !t.done && t.due === today)],
    ["Coming up", shown.filter((t) => !t.done && t.due > today)],
    ["No date", shown.filter((t) => !t.done && !t.due)],
    ["Finished", shown.filter((t) => t.done)],
  ];
  $("lists").replaceChildren(
    ...groups.filter(([, list]) => list.length).flatMap(([name, list, cls]) => [
      el("h2", { textContent: name, className: cls || "" }),
      el("ul", {}, ...list.map(row)),
    ])
  );
  const left = tasks.filter((t) => !t.done).length;
  $("count").textContent = left ? left + (left === 1 ? " task left" : " tasks left") : "Nothing left to do";
  $("empty").hidden = shown.length > 0;
  $("empty").textContent = words ? "No tasks match your search." : view === "done" ? "Finished tasks will show here." : "No tasks yet. Add your first one above.";
  $("bar").style.transform = `scaleX(${tasks.length ? (tasks.length - left) / tasks.length : 0})`;
  glide(before);
}

function commit() {
  save();
  draw();
}

// ---------- Actions ----------
function remove(task) {
  const at = tasks.indexOf(task);
  tasks.splice(at, 1);
  commit();
  toast("Task deleted.", () => {
    tasks.splice(at, 0, task);
    commit();
  });
}

function toast(text, undo) {
  const box = $("toast");
  box.firstElementChild.textContent = text;
  box.lastElementChild.hidden = !undo;
  box.lastElementChild.onclick = () => {
    box.hidden = true;
    undo();
  };
  box.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (box.hidden = true), 6000);
}

$("add").onsubmit = (event) => {
  event.preventDefault();
  const title = $("title").value.trim();
  if (!title) return $("title").focus();
  tasks.push({ id: Date.now(), title, due: $("due").value, done: false });
  event.target.reset();
  $("title").focus();
  if (view === "done") setView("open");
  commit();
};

function setView(next) {
  view = next;
  document.querySelectorAll("[data-view]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.view === view));
  draw();
}
document.querySelectorAll("[data-view]").forEach((b) => (b.onclick = () => setView(b.dataset.view)));
$("find").oninput = draw;

// Keep two open tabs in step.
addEventListener("storage", (event) => {
  if (event.key === KEY) {
    tasks = load();
    draw();
  }
});

$("today").textContent = new Date().toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" });
draw();
