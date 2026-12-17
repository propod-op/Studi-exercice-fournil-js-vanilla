/*const boulangerieName = "Le Fournil de Paris";
const title = document.getElementsByTagName("title")[0];
title.innerText = boulangerieName;
*/

/*
const mainTag = document.getElementsByTagName("main")[0];

const menuAccueil = document.getElementsByClassName("nav-link accueil")[0];
menuAccueil.addEventListener("click", async (event) => {
  event.preventDefault(); // empêche le navigateur de charger la page
  console.log("Clicked !");
  const response = await fetch("/pages/accueil.html");
  const html = await response.text();
  mainTag.innerHTML = html;
});

const menuLacarte = document.getElementsByClassName("nav-link la-carte")[0];

menuLacarte.addEventListener("click", async (event) => {
  event.preventDefault(); // empêche le navigateur de charger la page
  console.log("Clicked !");
  const response = await fetch("/pages/la-carte.html");
  const html = await response.text();

  mainTag.innerHTML = html;
});

const menuContact = document.getElementsByClassName("nav-link contact")[0];
menuContact.addEventListener("click", async (event) => {
  event.preventDefault(); // empêche le navigateur de charger la page
  console.log("Clicked !");
  const response = await fetch("/pages/contact.html");
  const html = await response.text();

  mainTag.innerHTML = html;
});
*/

//comment refactoriser ces 3 functions en 1 seule ?
const mainTag = document.getElementsByTagName("main")[0];

async function charger(pageHtml) {
  const response = await fetch(pageHtml);
  mainTag.innerHTML = await response.text();
  if (pageHtml.includes("carte")) {
    showHideTarifs();
  }
}

function eventaMenu(classname, pageHtml) {
  const nav = document.getElementsByClassName(classname)[0];
  nav.addEventListener("click", (event) => {
    event.preventDefault();
    charger(pageHtml);
  });
}

function showHideTarifs() {
  const btnShowHideTarifs = document.getElementById("btn-tarifs");
  btnShowHideTarifs.addEventListener("click", (event) => {
    console.log("clicked tarifs !");
    const galerie = document.getElementsByClassName("galerie tarifs")[0];
    galerie.classList.toggle("closed");
  });
}

eventaMenu("nav-link accueil", "/pages/accueil.html");
eventaMenu("nav-link carte", "/pages/carte.html");
eventaMenu("nav-link contact", "/pages/contact.html");

window.addEventListener("load", async () => {
  await charger("/pages/accueil.html");
});
