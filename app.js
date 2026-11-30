// [code, name, nativeName, population, region, subRegion, capital, tld, currencies, languages, borders]
const RAW = [
  ["de","Germany","Deutschland",83240525,"Europe","Western Europe","Berlin",".de","Euro","German",["Austria","Belgium","Czechia","Denmark","France","Luxembourg","Netherlands","Poland","Switzerland"]],
  ["us","United States","United States",331893745,"Americas","North America","Washington, D.C.",".us","United States dollar","English",["Canada","Mexico"]],
  ["br","Brazil","Brasil",212559409,"Americas","South America","Brasília",".br","Brazilian real","Portuguese",["Argentina","Bolivia","Colombia","French Guiana","Guyana","Paraguay","Peru","Suriname","Uruguay","Venezuela"]],
  ["is","Iceland","Ísland",366425,"Europe","Northern Europe","Reykjavík",".is","Icelandic króna","Icelandic",[]],
  ["af","Afghanistan","افغانستان",40218234,"Asia","Southern Asia","Kabul",".af","Afghan afghani","Pashto, Uzbek, Turkmen",["China","Iran","Pakistan","Tajikistan","Turkmenistan","Uzbekistan"]],
  ["dz","Algeria","الجزائر",44700000,"Africa","Northern Africa","Algiers",".dz","Algerian dinar","Arabic",["Libya","Mali","Mauritania","Morocco","Niger","Tunisia","Western Sahara"]],
  ["se","Sweden","Sverige",10353442,"Europe","Northern Europe","Stockholm",".se","Swedish krona","Swedish",["Finland","Norway"]],
  ["al","Albania","Shqipëria",2837743,"Europe","Southern Europe","Tirana",".al","Albanian lek","Albanian",["Greece","Kosovo","Montenegro","North Macedonia"]],
  ["uz","Uzbekistan","Oʻzbekiston",34232050,"Asia","Central Asia","Tashkent",".uz","Uzbekistani soʻm","Uzbek, Russian",["Afghanistan","Kazakhstan","Kyrgyzstan","Tajikistan","Turkmenistan"]],
  ["be","Belgium","België",11555997,"Europe","Western Europe","Brussels",".be","Euro","Dutch, French, German",["France","Germany","Luxembourg","Netherlands"]],
  ["ng","Nigeria","Nigeria",206139587,"Africa","Western Africa","Abuja",".ng","Nigerian naira","English",["Benin","Cameroon","Chad","Niger"]],
  ["jp","Japan","日本",125836021,"Asia","Eastern Asia","Tokyo",".jp","Japanese yen","Japanese",[]],
  ["fr","France","France",67391582,"Europe","Western Europe","Paris",".fr","Euro","French",["Andorra","Belgium","Germany","Italy","Luxembourg","Monaco","Spain","Switzerland"]],
  ["gb","United Kingdom","United Kingdom",67215293,"Europe","Northern Europe","London",".uk","British pound","English",["Ireland"]],
  ["it","Italy","Italia",59554023,"Europe","Southern Europe","Rome",".it","Euro","Italian",["Austria","France","San Marino","Slovenia","Switzerland","Vatican City"]],
  ["es","Spain","España",47351567,"Europe","Southern Europe","Madrid",".es","Euro","Spanish",["Andorra","France","Gibraltar","Portugal","Morocco"]],
  ["pt","Portugal","Portugal",10305564,"Europe","Southern Europe","Lisbon",".pt","Euro","Portuguese",["Spain"]],
  ["nl","Netherlands","Nederland",17441139,"Europe","Western Europe","Amsterdam",".nl","Euro","Dutch",["Belgium","Germany"]],
  ["ch","Switzerland","Schweiz",8654622,"Europe","Western Europe","Bern",".ch","Swiss franc","German, French, Italian, Romansh",["Austria","France","Germany","Italy","Liechtenstein"]],
  ["no","Norway","Norge",5379475,"Europe","Northern Europe","Oslo",".no","Norwegian krone","Norwegian",["Finland","Sweden","Russia"]],
  ["pl","Poland","Polska",37950802,"Europe","Central Europe","Warsaw",".pl","Polish złoty","Polish",["Belarus","Czechia","Germany","Lithuania","Russia","Slovakia","Ukraine"]],
  ["tr","Turkey","Türkiye",84339067,"Asia","Western Asia","Ankara",".tr","Turkish lira","Turkish",["Armenia","Azerbaijan","Bulgaria","Georgia","Greece","Iran","Iraq","Syria"]],
  ["kz","Kazakhstan","Қазақстан",18754440,"Asia","Central Asia","Astana",".kz","Kazakhstani tenge","Kazakh, Russian",["China","Kyrgyzstan","Russia","Turkmenistan","Uzbekistan"]],
  ["kg","Kyrgyzstan","Кыргызстан",6591600,"Asia","Central Asia","Bishkek",".kg","Kyrgyzstani som","Kyrgyz, Russian",["China","Kazakhstan","Tajikistan","Uzbekistan"]],
  ["tj","Tajikistan","Тоҷикистон",9537645,"Asia","Central Asia","Dushanbe",".tj","Tajikistani somoni","Tajik, Russian",["Afghanistan","China","Kyrgyzstan","Uzbekistan"]],
  ["tm","Turkmenistan","Türkmenistan",6031187,"Asia","Central Asia","Ashgabat",".tm","Turkmenistan manat","Turkmen, Russian",["Afghanistan","Iran","Kazakhstan","Uzbekistan"]],
  ["cn","China","中国",1402112000,"Asia","Eastern Asia","Beijing",".cn","Chinese yuan","Chinese",["Afghanistan","Bhutan","India","Kazakhstan","North Korea","Kyrgyzstan","Laos","Mongolia","Myanmar","Nepal","Pakistan","Russia","Tajikistan","Vietnam"]],
  ["in","India","भारत",1380004385,"Asia","Southern Asia","New Delhi",".in","Indian rupee","Hindi, English",["Afghanistan","Bangladesh","Bhutan","China","Myanmar","Nepal","Pakistan"]],
  ["kr","South Korea","대한민국",51780579,"Asia","Eastern Asia","Seoul",".kr","South Korean won","Korean",["North Korea"]],
  ["sa","Saudi Arabia","العربية السعودية",34813867,"Asia","Western Asia","Riyadh",".sa","Saudi riyal","Arabic",["Iraq","Jordan","Kuwait","Oman","Qatar","United Arab Emirates","Yemen"]],
  ["ae","United Arab Emirates","الإمارات العربية المتحدة",9890400,"Asia","Western Asia","Abu Dhabi",".ae","UAE dirham","Arabic",["Oman","Saudi Arabia"]],
  ["ca","Canada","Canada",38005238,"Americas","North America","Ottawa",".ca","Canadian dollar","English, French",["United States"]],
  ["mx","Mexico","México",128932753,"Americas","North America","Mexico City",".mx","Mexican peso","Spanish",["Belize","Guatemala","United States"]],
  ["ar","Argentina","Argentina",45376763,"Americas","South America","Buenos Aires",".ar","Argentine peso","Spanish, Guaraní",["Bolivia","Brazil","Chile","Paraguay","Uruguay"]],
  ["eg","Egypt","مصر",102334403,"Africa","Northern Africa","Cairo",".eg","Egyptian pound","Arabic",["Gaza Strip","Israel","Libya","Sudan"]],
  ["za","South Africa","South Africa",59308690,"Africa","Southern Africa","Pretoria",".za","South African rand","Afrikaans, English, Zulu, Xhosa",["Botswana","Eswatini","Lesotho","Mozambique","Namibia","Zimbabwe"]],
  ["ma","Morocco","المغرب",36910558,"Africa","Northern Africa","Rabat",".ma","Moroccan dirham","Arabic, Berber",["Algeria","Spain","Western Sahara"]],
  ["ke","Kenya","Kenya",53771300,"Africa","Eastern Africa","Nairobi",".ke","Kenyan shilling","English, Swahili",["Ethiopia","Somalia","South Sudan","Tanzania","Uganda"]],
  ["au","Australia","Australia",25687041,"Oceania","Australia and New Zealand","Canberra",".au","Australian dollar","English",[]],
  ["nz","New Zealand","New Zealand",5084300,"Oceania","Australia and New Zealand","Wellington",".nz","New Zealand dollar","English, Māori, NZ Sign Language",[]],
];

const COUNTRIES = RAW.map(([code, name, nativeName, population, region, subRegion, capital, tld, currencies, languages, borders]) => ({
  code, name, nativeName, population, region, subRegion, capital, tld, currencies, languages, borders,
}));

const $ = (id) => document.getElementById(id);
const fmt = (n) => n.toLocaleString("en-US");

/* ---------- Bayroqlar ----------
   1) internetdan (flagcdn) yuklanadi
   2) ochilmasa, flags.js dagi zaxira rasm ko'rsatiladi */
const FLAG_SOURCES = [
  (code) => `https://flagcdn.com/w320/${code}.png`,
  (code) => `https://cdn.jsdelivr.net/gh/lipis/flag-icons@7.2.3/flags/4x3/${code}.svg`,
  (code) => `data:image/png;base64,${(typeof FLAGS_OFFLINE !== "undefined" && FLAGS_OFFLINE[code]) || ""}`,
];

const flagUrl = (c) => FLAG_SOURCES[0](c.code);

function flagFallback(img) {
  const next = Number(img.dataset.i || 0) + 1;
  if (next < FLAG_SOURCES.length) {
    img.dataset.i = next;
    if (next === FLAG_SOURCES.length - 1) img.classList.add("offline");
    img.src = FLAG_SOURCES[next](img.dataset.code);
  } else {
    img.onerror = null;
  }
}

/* ---------- Ro'yxat ---------- */
function renderList() {
  const q = $("search").value.trim().toLowerCase();
  const region = $("region").value;
  const items = COUNTRIES.filter(
    (c) => c.name.toLowerCase().includes(q) && (!region || c.region === region)
  );

  $("grid").innerHTML = items.length
    ? items.map((c) => `
      <article class="card box">
        <img src="${flagUrl(c)}" alt="Flag of ${c.name}" loading="lazy" data-code="${c.code}" onerror="flagFallback(this)" />
        <div class="card__body">
          <h2><a href="#/${c.code}">${c.name}</a></h2>
          <p><strong>Population:</strong> ${fmt(c.population)}</p>
          <p><strong>Region:</strong> ${c.region}</p>
          <p><strong>Capital:</strong> ${c.capital}</p>
        </div>
      </article>`).join("")
    : `<p class="empty">No countries found.</p>`;
}

/* ---------- Batafsil sahifa ---------- */
function renderDetail(code) {
  const c = COUNTRIES.find((x) => x.code === code);
  if (!c) { location.hash = "#/"; return; }

  const borders = c.borders.length
    ? c.borders.map((n) => {
        const b = COUNTRIES.find((x) => x.name === n);
        return b
          ? `<a class="border-btn box" href="#/${b.code}">${n}</a>`
          : `<span class="border-btn box">${n}</span>`;
      }).join("")
    : `<span class="muted">None</span>`;

  $("detailView").innerHTML = `
    <a class="back-btn box" href="#/">← Back</a>
    <div class="detail">
      <img class="detail__flag" src="${flagUrl(c)}" alt="Flag of ${c.name}" data-code="${c.code}" onerror="flagFallback(this)" />
      <div class="detail__info">
        <h1>${c.name}</h1>
        <div class="detail__cols">
          <div>
            <p><strong>Native Name:</strong> ${c.nativeName}</p>
            <p><strong>Population:</strong> ${fmt(c.population)}</p>
            <p><strong>Region:</strong> ${c.region}</p>
            <p><strong>Sub Region:</strong> ${c.subRegion}</p>
            <p><strong>Capital:</strong> ${c.capital}</p>
          </div>
          <div>
            <p><strong>Top Level Domain:</strong> ${c.tld}</p>
            <p><strong>Currencies:</strong> ${c.currencies}</p>
            <p><strong>Languages:</strong> ${c.languages}</p>
          </div>
        </div>
        <div class="borders"><strong>Border Countries:</strong> ${borders}</div>
      </div>
    </div>`;
}

/* ---------- Sahifalar orasida o'tish (hash router) ---------- */
function route() {
  const code = location.hash.replace("#/", "");
  const isDetail = code.length > 0;
  $("listView").hidden = isDetail;
  $("detailView").hidden = !isDetail;
  if (isDetail) renderDetail(code);
  else renderList();
  window.scrollTo(0, 0);
}

/* ---------- Mavzu (Dark / Light) ---------- */
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  $("themeText").textContent = theme === "dark" ? "Light Mode" : "Dark Mode";
  try { localStorage.setItem("theme", theme); } catch (e) {}
}

$("themeBtn").addEventListener("click", () => {
  const cur = document.documentElement.getAttribute("data-theme");
  applyTheme(cur === "dark" ? "light" : "dark");
});

$("search").addEventListener("input", renderList);
$("region").addEventListener("change", renderList);
window.addEventListener("hashchange", route);

let saved = "light";
try { saved = localStorage.getItem("theme") || "light"; } catch (e) {}
applyTheme(saved);
route();