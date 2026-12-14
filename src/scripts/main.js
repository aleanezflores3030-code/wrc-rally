/* =========================================
   WRC RALLY - APLICACIÓN PRINCIPAL
========================================= */

// IMPORTACIONES

import {
    news,
    drivers,
    teams,
    calendar,
    standings
} from "./data/rally-data.js";

import {
    initHeader
} from "../components/header.js";


/* =========================================
   FUNCIÓN PARA CREAR ELEMENTOS
========================================= */

function createElement(tag, className, text) {

    const element = document.createElement(tag);

    if (className) {
        element.className = className;
    }

    if (text !== undefined) {
        element.textContent = text;
    }

    return element;
}


/* =========================================
   NOTICIAS
========================================= */

function renderNews() {

    const container = document.querySelector("#news-grid");

    if (!container) return;

    news.forEach(item => {

        const card = createElement("article", "news-card");

        const image = createElement("div", "news-image");

        image.style.backgroundImage = `url("${item.image}")`;

        image.appendChild(
            createElement("span", "news-tag", item.tag)
        );

        const body = createElement("div", "news-body");

        body.appendChild(
            createElement("div", "news-meta", item.date)
        );

        body.appendChild(
            createElement("h3", "", item.title)
        );

        body.appendChild(
            createElement("p", "", item.description)
        );

        const link = createElement(
            "a",
            "read-more",
            "LEER MÁS ↗"
        );

        link.href = "#calendario";

        body.appendChild(link);

        card.append(image, body);

        container.appendChild(card);

    });

}


/* =========================================
   PILOTOS
========================================= */

function renderDrivers() {

    const container = document.querySelector("#drivers-grid");

    if (!container) return;

    drivers.forEach(driver => {

        const card = createElement("article", "person-card");

        card.append(
            createElement("span", "person-number", driver.number),
            createElement("div", "person-silhouette"),
            createElement("span", "person-country", driver.country),
            createElement("h3", "", driver.name),
            createElement("span", "person-team", driver.team)
        );

        container.appendChild(card);

    });

}


/* =========================================
   EQUIPOS
========================================= */

function renderTeams() {

    const container = document.querySelector("#teams-grid");

    if (!container) return;

    container.innerHTML = "";

    teams.forEach(team => {

        const card = createElement("article", "team-card");

        card.style.borderTop = `3px solid ${team.color}`;

        const symbol = createElement(
            "span",
            "team-symbol",
            team.symbol
        );

        const name = createElement(
            "h3",
            "",
            team.name
        );

        const type = createElement(
            "p",
            "",
            team.type
        );

        const car = createElement(
            "p",
            "team-car",
            team.car
        );

        card.append(symbol, name, type, car);

        container.appendChild(card);

    });

}



/* =========================================
   CALENDARIO
========================================= */

function renderCalendar() {

    const container = document.querySelector("#calendar-list");

    if (!container) return;

    calendar.forEach(event => {

        const row = createElement("article", "event-row");

        row.append(
            createElement("span", "event-round", event.round),
            createElement("span", "event-name", event.name),
            createElement("span", "event-location", event.location),
            createElement("span", "event-date", event.date),
            createElement("span", "event-status", event.status)
        );

        container.appendChild(row);

    });

}


/* =========================================
   CLASIFICACIÓN
========================================= */

function renderStandings() {

    const container = document.querySelector("#standings-list");

    if (!container) return;

    standings.forEach(driver => {

        const row = createElement("div", "standing-row");

        const position = createElement(
            "span",
            "standing-position",
            driver.position
        );

        const name = createElement(
            "div",
            "standing-name",
            driver.name
        );

        const team = createElement(
            "span",
            "standing-team",
            driver.team
        );

        name.appendChild(team);

        const points = createElement(
            "span",
            "standing-points",
            driver.points
        );

        row.append(position, name, points);

        container.appendChild(row);

    });

}


/* =========================================
   INICIALIZACIÓN
========================================= */

function initializeApp() {

    initHeader();

    renderNews();

    renderDrivers();

    renderTeams();

    renderCalendar();

    renderStandings();

    console.log("WRC Rally iniciado correctamente.");

}

initializeApp();
