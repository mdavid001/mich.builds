/* Michelle David. Change your phone number on the PHONE line. */
{
  const PHONE = "2348060849835";
  const $ = id => document.getElementById(id);
  const wa = text => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;

  document.querySelectorAll(".js-wa").forEach(a => { a.href = wa("Hi Michelle, I saw your website."); });
  $("year").textContent = new Date().getFullYear();

  /* The salon booking example */
  const demo = $("demo");
  demo.addEventListener("submit", e => e.preventDefault());
  demo.addEventListener("input", () => {
    $("gets").textContent = `${demo.elements.style.value}, Saturday at ${demo.elements.time.value}`;
  });

  /* The form writes a WhatsApp message as you type. Nothing is sent from the page. */
  const form = $("brief");
  const write = () => {
    const f = new FormData(form);
    const who = f.get("who").trim(), what = f.get("what").trim().replace(/[.\s]+$/, "");
    const text = `Hi Michelle${who ? `, I’m ${who}` : ""}. I need ${f.get("kind")}.${what ? ` ${what}.` : ""}`;
    $("preview").textContent = text;
    $("send").href = wa(text);
    try { sessionStorage.setItem("brief", JSON.stringify(Object.fromEntries(f))); } catch {}
  };
  try {
    const old = JSON.parse(sessionStorage.getItem("brief") || "{}");
    for (const k of ["who", "what", "kind"]) if (old[k]) form.elements[k].value = old[k];
  } catch {}
  form.addEventListener("input", write);
  form.addEventListener("submit", e => { e.preventDefault(); $("send").click(); });
  document.querySelectorAll(".js-pick").forEach(a => a.addEventListener("click", () => {
    form.elements.kind.value = a.dataset.kind;
    write();
  }));
  write();

  /* Pages: a link to #sante shows the element with that id and hides the rest.
     Anything else, such as #work, is a place on the home page. */
  const home = $("top"), views = [...document.querySelectorAll(".view")], homeTitle = document.title;
  const go = first => {
    const id = location.hash.slice(1);
    if (id === "main") return;
    const view = views.find(v => v.id === id);
    const wasHome = !home.hidden;
    home.hidden = !!view;
    views.forEach(v => { v.hidden = v !== view; });
    document.title = view ? `${view.querySelector("h1").textContent}, Michelle David` : homeTitle;
    const work = document.querySelector('nav a[href="#work"]');
    if (view && id !== "cv") work.setAttribute("aria-current", "true"); else work.removeAttribute("aria-current");
    if (view) {
      scrollTo({ top: 0, behavior: "instant" });
      if (first !== true) view.querySelector("h1").focus({ preventScroll: true });
    } else if (id && id !== "top") {
      $(id)?.scrollIntoView({ behavior: wasHome ? "auto" : "instant" });
    } else if (first !== true) scrollTo({ top: 0, behavior: wasHome ? "auto" : "instant" });
  };
  addEventListener("hashchange", go);
  go(true);
}
