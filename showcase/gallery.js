const $ = (s) => document.querySelector(s);
const dialog = $("dialog"),
  grid = $("#grid"),
  query = $("input");
const path = "../presentation/";
function el(tag, text) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  return node;
}
function button(text, action) {
  const b = el("button", text);
  b.onclick = action;
  return b;
}
function link(text, url) {
  const a = el("a", text);
  a.href = url;
  a.target = "_blank";
  a.rel = "noopener";
  return a;
}
function media(row, n, thumb) {
  const img = row.images?.[n];
  const node = el(img ? "img" : "iframe");
  if (thumb) {
    node.loading = "lazy";
    node.tabIndex = -1;
    node.inert = true;
  }
  if (img) {
    node.alt = row.name;
    node.src = path + img;
  } else {
    const u = new URL(path + row.deck, location.href);
    if (thumb) u.searchParams.set("preview", "1");
    node.title = row.name;
    node.src = u;
    node.allow = "fullscreen";
  }
  return node;
}
function openPreview(row) {
  const controls = $("dialog nav");
  let n = 0;
  function draw() {
    $("dialog strong").textContent = row.name + "   /   " + row.style;
    $("#viewer").replaceChildren(media(row, n, false));
    controls.replaceChildren();
    if (row.images)
      row.images.forEach((_, i) => {
        const b = button("0" + (i + 1), () => {
          n = i;
          draw();
        });
        b.setAttribute("aria-pressed", i === n);
        controls.append(b);
      });
    if (row.deck) controls.append(link("打开演示 ↗", path + row.deck));
    if (row.design_md)
      controls.append(link("设计参考 ↗", path + row.design_md));
    if (window.brands?.[row.id])
      controls.append(link("品牌 Showcase ↗", window.brands[row.id][0]));
    controls.append(el("small", row.license + " · " + row.status));
  }
  draw();
  dialog.showModal();
}
$("#close").onclick = () => dialog.close();
dialog.onclose = () => $("#viewer").replaceChildren();
function card(row) {
  const article = el("article"),
    cover = el("figure");
  cover.append(media(row, 0, true));
  cover.tabIndex = 0;
  cover.role = "button";
  cover.setAttribute("aria-label", "预览 " + row.name);
  cover.onclick = () => openPreview(row);
  cover.onkeydown = (e) => {
    if (["Enter", " "].includes(e.key)) {
      e.preventDefault();
      openPreview(row);
    }
  };
  const line = el("section");
  const copy = button("复制 ID", async () => {
    try {
      await navigator.clipboard.writeText(row.id);
      copy.textContent = "已复制";
      setTimeout(() => (copy.textContent = "复制 ID"), 1400);
    } catch {
      prompt("复制 ID", row.id);
    }
  });
  copy.title = row.id;
  line.append(el("strong", row.name), copy);
  const info = el("small");
  info.append(
    link(
      row.origin,
      row.href.startsWith("https:") ? row.href : path + row.href,
    ),
    "　/　" + row.use,
  );
  article.append(cover, line, info);
  if (window.brands?.[row.id])
    article.append(
      el("br"),
      link(
        "品牌 Showcase · " + window.brands[row.id][1],
        window.brands[row.id][0],
      ),
    );
  return article;
}
let filter = "";
const group = (r) =>
  ["Brand", "Provider"].includes(r.group) ? "设计系统" : r.group;
function render() {
  const rows = catalog.filter(
    (r) =>
      (!filter ||
        filter === group(r) ||
        (filter === "HTML PPT" && group(r) !== "设计系统")) &&
      [r.id, r.name, r.use, r.style, r.origin]
        .join(" ")
        .toLowerCase()
        .includes(query.value.trim().toLowerCase()),
  );
  grid.replaceChildren(...rows.map(card));
  $("#count").textContent = rows.length + " / " + catalog.length;
  if (!rows.length) grid.textContent = "没有匹配项，请换个关键词。";
  document
    .querySelectorAll("main nav button")
    .forEach((b) => b.setAttribute("aria-pressed", b.value === filter));
}
for (const value of new Set([
  "",
  "设计系统",
  "HTML PPT",
  ...catalog.map(group),
])) {
  const b = button(value || "全部", () => {
    filter = value;
    render();
  });
  b.value = value;
  query.before(b);
}
query.oninput = render;
render();
