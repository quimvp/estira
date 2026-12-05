"use strict";

const groups = { child: "6–12 años", teen: "13–17 años", adult: "18–64 años", older: "65+ años" };
const categories = {
  Cardio: "#e5ecc0",
  "Tren inferior": "#f0e2c7",
  "Tren superior": "#d9e8d8",
  "Zona media": "#f0ddd1",
  Movilidad: "#e3e3f0"
};

// Each pose defines the head, torso, arms and legs, in drawing order.
const poses = {
  jack: [[100,36],[100,56,100,100],[93,60,74,47,83,25],[107,60,125,47,117,25],[93,100,83,126,69,146],[107,100,118,126,132,146]],
  knees: [[101,35],[96,53,92,97],[98,58,112,72,124,54],[90,59,76,80,68,72],[92,97,118,95,118,122],[90,97,85,122,82,147]],
  rope: [[100,36],[100,55,100,98],[94,58,81,76,66,72],[106,58,119,76,134,72],[95,99,94,121,94,143],[105,99,106,121,107,143]],
  march: [[97,35],[94,53,94,96],[95,60,112,76,121,68],[91,60,82,79,79,91],[94,96,116,100,108,124],[92,96,89,123,88,147]],
  box: [[108,36],[102,55,94,97],[103,58,125,58,145,58],[98,61,107,77,120,58],[94,97,109,119,115,146],[91,97,77,120,68,146]],
  lunge: [[100,40],[98,58,94,101],[98,61,112,82,96,92],[93,60,82,82,93,91],[93,101,125,104,126,144],[91,101,77,137,53,135]],
  squat: [[117,60],[108,76,86,111],[108,78,129,86,148,82],[104,81,125,92,145,89],[86,111,113,113,106,147],[83,111,103,116,98,147]],
  sideLunge: [[110,50],[106,69,99,106],[105,72,116,89,103,92],[101,73,92,90,103,92],[99,106,129,110,135,145],[97,106,73,126,45,144]],
  sit: [[80,50],[78,70,78,106],[80,74,99,90,113,91],[77,74,93,94,106,94],[79,105,114,106,114,147],[77,106,104,108,105,147]],
  push: [[143,93],[125,101,89,108],[124,103,125,120,144,141],[120,104,115,126,131,142],[89,108,63,118,40,130],[89,108,63,121,43,134]],
  kneePush: [[140,96],[123,103,89,113],[123,104,126,124,139,145],[119,105,114,127,125,145],[89,113,68,143,45,133],[87,114,61,143,43,135]],
  dip: [[108,58],[103,77,96,113],[105,83,119,105,132,95],[100,84,108,111,129,98],[96,113,74,114,52,143],[95,114,76,120,61,146]],
  incline: [[131,73],[114,83,88,110],[114,85,127,106,144,111],[109,87,119,107,143,115],[88,110,68,129,48,145],[89,110,70,130,54,145]],
  wallPush: [[108,47],[101,67,92,105],[102,69,119,82,144,82],[99,70,117,89,144,88],[92,105,86,126,79,146],[92,105,90,126,84,146]],
  crunch: [[71,102],[79,113,103,136],[80,113,102,105,123,112],[78,117,100,111,119,116],[103,136,124,113,144,146],[102,136,117,118,138,146]],
  sidePlank: [[138,78],[121,94,89,109],[121,94,126,117,140,145],[119,95,110,70,108,45],[89,109,67,126,43,142],[89,109,69,129,50,145]],
  plank: [[140,100],[122,108,88,110],[122,109,123,143,145,144],[118,108,118,140,138,141],[88,110,65,123,41,134],[88,110,65,126,44,138]],
  superman: [[138,115],[120,126,87,135],[122,127,142,123,163,113],[120,127,143,132,158,124],[87,135,66,127,43,119],[88,136,66,132,41,126]],
  kneePlank: [[138,100],[121,106,88,111],[123,110,124,143,145,144],[118,108,118,142,137,143],[88,111,67,142,46,132],[88,112,65,144,47,136]],
  step: [[102,41],[100,59,94,94],[99,62,112,76,122,65],[97,63,87,82,75,78],[94,94,120,92,122,113],[93,94,77,121,59,146]],
  rotate: [[134,78],[118,92,86,110],[118,94,127,118,137,146],[116,94,102,67,94,44],[86,110,63,128,44,144],[87,110,66,131,49,146]],
  reach: [[104,54],[99,73,86,105],[98,74,77,54,67,32],[101,74,119,57,112,35],[86,106,109,127,134,146],[86,106,65,125,43,144]]
};

const examples = [
  ["Saltos de tijera","Cardio","jack"], ["Sentadilla en pared","Tren inferior","sit","wall"],
  ["Flexiones","Tren superior","push"], ["Abdominal corto","Zona media","crunch"],
  ["Subida a un escalón","Tren inferior","step","step"], ["Sentadilla","Tren inferior","squat"],
  ["Fondos de tríceps","Tren superior","dip","chair"], ["Plancha frontal","Zona media","plank"],
  ["Rodillas altas","Cardio","knees"], ["Zancada","Tren inferior","lunge"],
  ["Flexión con rotación","Tren superior","rotate"], ["Plancha lateral","Zona media","sidePlank"],
  ["Salto a la comba","Cardio","rope"], ["Marcha en el sitio","Cardio","march"],
  ["Boxeo de pie","Cardio","box"], ["Zancada con apoyo","Tren inferior","lunge","frontChair"],
  ["Sentadilla con silla","Tren inferior","squat","rearChair"], ["Zancada lateral","Tren inferior","sideLunge"],
  ["Flexiones con rodillas","Tren superior","kneePush"], ["Flexiones inclinadas con apoyo","Tren superior","incline","frontChair"],
  ["Flexiones en pared","Tren superior","wallPush","wall"], ["Superman","Zona media","superman"],
  ["Plancha con rodillas","Zona media","kneePlank"]
].map(([name, category, pose, prop], index) => ({ id: "example-" + index, name, category, pose, prop, plans: {} }));

// Starter selections for the catalog. Each card can override these groups.
const defaultPoses = {
  child: new Set(["jack", "knees", "rope", "march", "box", "squat", "lunge", "wallPush", "kneePlank"]),
  older: new Set(["march", "squat", "wallPush", "incline", "sit", "lunge"])
};
const defaultGroups = new Map(examples.map(({ id, pose, prop }) => [
  id,
  Object.keys(groups).filter((age) => {
    if (age === "adult") return true;
    if (age === "teen") return !["dip", "rotate"].includes(pose);
    if (age === "older" && pose === "lunge") return prop === "frontChair";
    return defaultPoses[age].has(pose);
  })
]));

const storageKey = "estira-exercises-v1";
const editor = document.querySelector("#editor");
const form = document.querySelector("#form");
const cards = document.querySelector("#cards");
const filterBar = document.querySelector("#filters");
const group = document.querySelector("#group");
const showAll = document.querySelector("#show-all");
const status = document.querySelector("#status");
const settings = document.querySelector("#settings");
const imageInput = form.elements.imageUrl;
const metrics = { sets: "Series", reps: "Reps. por serie", seconds: "Tiempo por serie" };
let list = examples;
let filter = "Todos";
let current;
let previousFocus;
let statusTimeout;

try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (Array.isArray(saved)) list = saved;
} catch {
  status.textContent = "No se pudieron leer los cambios guardados.";
}

function create(tag, label, parent) {
  const element = document.createElement(tag);
  if (label !== undefined) element.textContent = label;
  if (parent) parent.append(element);
  return element;
}

function announce(message) {
  clearTimeout(statusTimeout);
  status.textContent = message;
  statusTimeout = setTimeout(() => { status.textContent = ""; }, 4800);
}

function draw(canvas, poseName, prop, hero = false) {
  const context = canvas.getContext("2d");
  const [head, torso, arm1, arm2, leg1, leg2] = poses[poseName] || poses.reach;
  const scale = canvas.height / 165;
  context.setTransform(scale, 0, 0, scale, (canvas.width - 200 * scale) / 2, 0);
  context.lineCap = "round";
  context.lineJoin = "round";

  function path(points, color, width) {
    context.beginPath();
    context.moveTo(points[0], points[1]);
    for (let index = 2; index < points.length; index += 2) {
      context.lineTo(points[index], points[index + 1]);
    }
    context.lineWidth = width;
    context.strokeStyle = color;
    context.stroke();
  }

  context.beginPath();
  context.ellipse(99, 150, 67, 5, 0, 0, Math.PI * 2);
  context.fillStyle = hero ? "#102e257a" : "#274b3521";
  context.fill();

  const support = "#769082";
  if (prop === "wall") {
    const x = poseName === "sit" ? 65 : 150;
    path([x, 43, x, 146], support, 3);
  }
  if (["chair", "step", "frontChair", "rearChair"].includes(prop)) {
    const x = { chair: 129, step: 116, frontChair: 141, rearChair: 59 }[prop];
    const y = { chair: 101, step: 115, frontChair: poseName === "incline" ? 114 : 129, rearChair: 120 }[prop];
    path([x, 146, x, y, x + 23, y, x + 23, 146], support, 4);
    if (prop !== "step") path([x + 23, y, x + 25, y - 25], support, 4);
  }
  if (poseName === "rope") {
    context.beginPath();
    context.moveTo(66, 72);
    context.bezierCurveTo(45, 154, 153, 167, 134, 72);
    context.strokeStyle = "#637f63";
    context.lineWidth = 2;
    context.stroke();
  }

  const skin = hero ? "#efb995" : "#ad6652";
  const shirt = hero ? "#e5eea1" : "#397259";
  const trousers = hero ? "#87ac92" : "#29483e";
  path(leg2, hero ? "#648b76" : "#62816e", 9);
  path(arm2, hero ? "#c88870" : "#995b4c", 6);
  path(leg1, trousers, 10);
  path(torso, shirt, 24);
  path(arm1, skin, 7);
  for (const leg of [leg1, leg2]) {
    const [, , , , x, y] = leg;
    const direction = leg[4] < leg[2] ? -1 : 1;
    path([x, y, x + 8 * direction, y + 1], hero ? "#f2f1d9" : "#213b32", 5);
  }
  context.beginPath();
  context.arc(...head, 9.5, 0, Math.PI * 2);
  context.fillStyle = skin;
  context.fill();
  context.beginPath();
  context.arc(head[0] - 1, head[1] - 2, 9, Math.PI, 2 * Math.PI);
  context.fillStyle = "#26352d";
  context.fill();
}

function exerciseGroups(exercise) {
  return exercise.ageGroups ?? defaultGroups.get(exercise.id) ?? Object.keys(groups);
}

function httpsImageUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password ? url.href : "";
  } catch {
    return "";
  }
}

function renderArt(art, exercise) {
  const preview = create("canvas", undefined, art);
  preview.width = 520;
  preview.height = 310;
  preview.setAttribute("aria-hidden", "true");
  draw(preview, exercise.pose, exercise.prop);

  const imageUrl = httpsImageUrl(exercise.imageUrl);
  if (!imageUrl) return;

  const link = create("a", undefined, art);
  link.className = "card-image";
  link.href = imageUrl;
  link.target = "_blank";
  link.tabIndex = -1;
  link.rel = "noopener noreferrer";
  link.setAttribute("aria-label", "Abrir imagen original de " + exercise.name + " (nueva pestaña)");

  const image = create("img", undefined, link);
  image.alt = "";
  image.loading = "lazy";
  image.referrerPolicy = "no-referrer";
  image.addEventListener("load", () => {
    link.classList.add("loaded");
    link.removeAttribute("tabindex");
    preview.remove();
  }, { once: true });
  image.addEventListener("error", () => {
    link.remove();
    create("span", "Imagen no disponible", art).className = "image-error";
  }, { once: true });
  image.src = imageUrl;
}

function render() {
  cards.replaceChildren();
  const shown = list.filter((exercise) =>
    (filter === "Todos" || exercise.category === filter) &&
    (showAll.checked || exerciseGroups(exercise).includes(group.value))
  );
  document.querySelector("#count").textContent = shown.length + (shown.length === 1 ? " ejercicio" : " ejercicios");
  for (const button of filterBar.children) {
    button.setAttribute("aria-pressed", String(button.textContent === filter));
  }
  if (!shown.length) {
    const message = showAll.checked
      ? "Todavía no hay ejercicios en esta categoría."
      : "No hay ejercicios para esta selección. Marca «Mostrar todas las tarjetas» para editar las disponibles en esta categoría.";
    create("p", message, cards).className = "empty";
  }

  for (const exercise of shown) {
    const card = create("article", undefined, cards);
    card.className = "card";
    const art = create("div", undefined, card);
    art.className = "card-art";
    art.style.setProperty("--tile", categories[exercise.category]);
    renderArt(art, exercise);
    create("span", exercise.category, art).className = "badge";
    const content = create("div", undefined, card);
    content.className = "card-content";
    const title = create("div", undefined, content);
    title.className = "card-title";
    create("h3", exercise.name, title);
    const edit = create("button", "Editar", title);
    edit.type = "button";
    edit.className = "edit";
    edit.dataset.exercise = exercise.id;
    edit.setAttribute("aria-label", "Editar " + exercise.name);
    edit.addEventListener("click", () => openEditor(exercise));
    const details = create("dl", undefined, content);
    const plan = exercise.plans[group.value] || {};
    for (const [key, label] of Object.entries(metrics)) {
      const pair = create("div", undefined, details);
      create("dt", label, pair);
      const value = plan[key];
      create("dd", value == null ? "—" : (key === "seconds" ? value + " s" : value), pair);
    }
  }
}

function openEditor(exercise) {
  previousFocus = document.activeElement;
  current = exercise;
  document.querySelector("#editor-heading").textContent = exercise ? "Editar ejercicio" : "Añadir ejercicio";
  form.elements.name.value = exercise?.name || "";
  form.elements.name.setCustomValidity("");
  imageInput.value = exercise?.imageUrl || "";
  imageInput.setCustomValidity("");
  form.elements.category.value = exercise?.category || (filter === "Todos" ? "Movilidad" : filter);
  settings.replaceChildren();
  const selectedGroups = exercise ? exerciseGroups(exercise) : [group.value];

  for (const [id, label] of Object.entries(groups)) {
    const row = create("tr", undefined, settings);
    create("th", label, row).scope = "row";
    const visible = create("input", undefined, create("td", undefined, row));
    visible.type = "checkbox";
    visible.name = "ageGroups";
    visible.value = id;
    visible.checked = selectedGroups.includes(id);
    visible.setAttribute("aria-label", "Mostrar tarjeta para " + label);
    for (const [key, metricLabel] of Object.entries(metrics)) {
      const input = create("input", undefined, create("td", undefined, row));
      input.type = "number";
      input.name = id + "-" + key;
      input.min = "1";
      input.step = "1";
      input.value = exercise?.plans[id]?.[key] ?? "";
      input.setAttribute("aria-label", metricLabel + ", " + label);
    }
  }
  editor.showModal();
  form.elements.name.focus();
}

for (const category of ["Todos", ...Object.keys(categories)]) {
  const button = create("button", category, filterBar);
  button.type = "button";
  button.addEventListener("click", () => { filter = category; render(); });
}

group.addEventListener("change", render);
showAll.addEventListener("change", render);
document.querySelector("#add").addEventListener("click", () => openEditor());
for (const id of ["close", "cancel"]) {
  document.getElementById(id).addEventListener("click", () => editor.close());
}
editor.addEventListener("close", () => {
  const replacement = [...cards.querySelectorAll(".edit")].find((button) => button.dataset.exercise === previousFocus?.dataset.exercise);
  (replacement || (previousFocus?.isConnected ? previousFocus : document.querySelector("#add"))).focus();
});
form.elements.name.addEventListener("input", () => form.elements.name.setCustomValidity(""));
imageInput.addEventListener("input", () => imageInput.setCustomValidity(""));
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = form.elements.name.value.trim();
  if (!name) {
    form.elements.name.setCustomValidity("Introduce un nombre para el ejercicio.");
    form.elements.name.reportValidity();
    return;
  }
  const imageValue = imageInput.value.trim();
  const imageUrl = httpsImageUrl(imageValue);
  if (imageValue && !imageUrl) {
    imageInput.setCustomValidity("Introduce una URL directa que empiece por https://.");
    imageInput.reportValidity();
    return;
  }
  const plans = {};
  for (const id of Object.keys(groups)) {
    plans[id] = {};
    for (const key of Object.keys(metrics)) {
      const input = form.elements[id + "-" + key];
      if (input.value !== "") plans[id][key] = input.valueAsNumber;
    }
  }
  const exercise = {
    ...(current || { id: crypto.randomUUID(), pose: "reach" }),
    name,
    category: form.elements.category.value,
    imageUrl,
    plans,
    ageGroups: new FormData(form).getAll("ageGroups")
  };
  const next = current ? list.map((item) => item.id === current.id ? exercise : item) : [exercise, ...list];
  let persisted = true;
  try {
    localStorage.setItem(storageKey, JSON.stringify(next));
  } catch {
    persisted = false;
  }
  list = next;
  if (filter !== "Todos" && filter !== exercise.category) filter = exercise.category;
  render();
  editor.close();
  announce(persisted ? "Cambios guardados." : "Cambios aplicados solo durante esta sesión.");
});

draw(document.querySelector("#hero-pose"), "reach", undefined, true);
render();
