const app = document.createElement("div");
app.style.width = "380px";
app.style.fontFamily = "Arial, sans-serif";
app.style.margin = "40px auto";
app.style.padding = "20px";
app.style.border = "1px solid #ddd";
app.style.borderRadius = "10px";
app.style.boxShadow = "0 4px 10px rgba(0,0,0,0.08)";
app.style.background = "#fafafa";

const title = document.createElement("h1");
title.textContent = "Country Search";
title.style.textAlign = "center";
title.style.marginBottom = "25px";
title.style.fontSize = "24px";
title.style.fontWeight = "600";
title.style.color = "#222";
title.style.letterSpacing = "0.5px";

app.appendChild(title);

const inputRow = document.createElement("div");
inputRow.style.display = "flex";
inputRow.style.alignItems = "center";
inputRow.style.gap = "10px";

const input = document.createElement("input");
input.placeholder = "Search country...";
input.style.padding = "10px 12px";
input.style.flex = "1";
input.style.border = "1px solid #ccc";
input.style.borderRadius = "6px";
input.style.fontSize = "14px";
input.style.outline = "none";
input.style.transition = "0.2s";

input.onfocus = () => {
  input.style.borderColor = "#0078ff";
  input.style.boxShadow = "0 0 4px rgba(0,120,255,0.4)";
};
input.onblur = () => {
  input.style.borderColor = "#ccc";
  input.style.boxShadow = "none";
};

const button = document.createElement("button");
button.textContent = "Search";
button.style.padding = "10px 16px";
button.style.border = "none";
button.style.borderRadius = "6px";
button.style.background = "#0078ff";
button.style.color = "white";
button.style.fontSize = "14px";
button.style.cursor = "pointer";
button.style.transition = "0.2s";
button.onclick = searchCountry;

button.onmouseenter = () => button.style.background = "#005fcc";
button.onmouseleave = () => button.style.background = "#0078ff";

inputRow.appendChild(input);
inputRow.appendChild(button);
app.appendChild(inputRow);

const result = document.createElement("div");

app.appendChild(result);

const details = document.createElement("div");
details.textContent = "Search a country and the details will be shown here.";
details.style.marginTop = "15px";
details.style.padding = "10px";
details.style.border = "1px solid #ccc";

app.appendChild(details);
document.body.appendChild(app);

function showDetails(country) {
  if (!country) {
    details.textContent = "Country not found. Please check the spelling.";
    return;
  }

  details.innerHTML = "";

  const currencies = country.currencies
    ? Object.values(country.currencies).map(c => c.name).join(", ")
    : "N/A";

  const languages = country.languages
    ? Object.values(country.languages).join(", ")
    : "N/A";

  const topRow = document.createElement("div");
  topRow.style.display = "flex";
  topRow.style.alignItems = "center";
  topRow.style.gap = "15px";

  const flag = document.createElement("img");
  flag.src = country.flags.png;
  flag.style.width = "80px";
  flag.style.height = "50px";
  flag.style.objectFit = "cover";
  flag.style.border = "1px solid #ccc";
  flag.style.borderRadius = "4px";

  const basicInfo = document.createElement("div");

  const nameElement = document.createElementement("div");
  const nameStrong = document.createElement("strong");
  nameStrong.textContent = country.name.common;
  nameEl.appendChild(nameStrong);

  const capitalEl = document.createElement("div");
  capitalEl.textContent = "Capital: " + (country.capital ? country.capital[0] : "N/A");

  const regionEl = document.createElement("div");
  regionEl.textContent = "Region: " + country.region;

  basicInfo.appendChild(nameEl);
  basicInfo.appendChild(capitalEl);
  basicInfo.appendChild(regionEl);

  topRow.appendChild(flag);
  topRow.appendChild(basicInfo);
  details.appendChild(topRow);

  const expandBtn = document.createElement("button");
  expandBtn.style.marginTop = "10px";
  expandBtn.style.padding = "6px 10px";
  expandBtn.style.border = "none";
  expandBtn.style.background = "#eee";
  expandBtn.style.borderRadius = "6px";
  expandBtn.style.cursor = "pointer";
  expandBtn.style.fontSize = "14px";
  expandBtn.style.display = "flex";
  expandBtn.style.alignItems = "center";
  expandBtn.style.gap = "6px";

  const arrow = document.createElement("span");
  arrow.textContent = "▼";

  const btnText = document.createElement("span");
  btnText.textContent = "More details";

  expandBtn.appendChild(arrow);
  expandBtn.appendChild(btnText);
  details.appendChild(expandBtn);

  const extraDetails = document.createElement("div");
  extraDetails.style.display = "none";
  extraDetails.style.marginTop = "10px";
  extraDetails.style.padding = "10px";
  extraDetails.style.borderTop = "1px solid #ccc";

  const currency = document.createElement("div");

  currency.innerHTML = `<strong>Currencies:</strong> ${currencies}`;

  const language = document.createElement("div");
  language.innerHTML = `<strong>Languages:</strong> ${languages}`;

  const population = document.createElement("div");
  population.innerHTML = `<strong>Population:</strong> ${country.population.toLocaleString()}`;

  const timeZone = document.createElement("div");
  timeZone.innerHTML = `<strong>Timezones:</strong> ${country.timezones.join(", ")}`;

  extraDetails.appendChild(currency);
  extraDetails.appendChild(language);
  extraDetails.appendChild(population);
  extraDetails.appendChild(timeZone);
  details.appendChild(extraDetails);

  expandBtn.onclick = () => {
    const isHidden = extraDetails.style.display === "none";
    extraDetails.style.display = isHidden ? "block" : "none";
    arrow.textContent = isHidden ? "▲" : "▼";
    btnText.textContent = isHidden ? "Hide details" : "More details";
  };
}

async function searchCountry() {
  const name = input.value.trim();

  result.innerHTML = ""; // clear previous results

  try {
    const res = await fetch(`https://restcountries.com/v3.1/name/${name}`);

    if (!res.ok) {
      showDetails(null);
      return;
    }

    const data = await res.json();

    const matches = data.filter(c =>
      c.name.common.toLowerCase().startsWith(name.toLowerCase())
    );

    if (matches.length === 0) {
      showDetails(null);
      return;
    }

    matches.forEach(addSelectorCountry);

    if (name === "") {
    details.textContent = " Select the country searched.";
    return;
  }
  
  details.textContent = " Select the country searched."; // reset details

  } catch {
    showDetails(null);
  }
}

function addSelectorCountry(country){
 const item = document.createElement("div");
    item.textContent = country.name.common;
    item.style.padding = "8px";
    item.style.border = "1px solid #ddd";
    item.style.marginTop = "5px";
    item.style.cursor = "pointer";

    item.onmouseenter = () => item.style.background = "#f0f0f0";
    item.onmouseleave = () => item.style.background = "white";

    item.onclick = () => showDetails(country);

    result.appendChild(item);
}