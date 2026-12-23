"use strict";

const $ = document;

const formTabElems = $.querySelectorAll(".form__tab");
const formTabModifier = $.querySelector(".form__tab--modifier");
const formsWrapper = $.querySelectorAll(".form__wrapper");
const shortenerBtn = $.getElementById("shortenerBtn");
const openLinkBtn = $.getElementById("openLinkBtn");
const shortnerContent = $.querySelector(".form__wrapper--shortener");
const linkContent = $.querySelector(".form__wrapper--link");
const formTabs = $.querySelectorAll(".form__tab");

formTabs.forEach((tab) => {
  formTabModifier.style.width = `${tab.offsetWidth}px`;
});

shortenerBtn.addEventListener("click", () => {
  formTabModifier.className = "form__tab--modifier right-0";

  openLinkBtn.className = "form__tab";
  shortenerBtn.className = "form__tab form__tab--active";

  shortnerContent.classList.remove("hidden");
  linkContent.classList.add("hidden");
});

openLinkBtn.addEventListener("click", () => {
  formTabModifier.className = "form__tab--modifier left-0";

  const tabActive = $.querySelector(".form__tab--active");

  shortenerBtn.className = "form__tab";
  openLinkBtn.className = "form__tab form__tab--active";

  linkContent.classList.remove("hidden");
  shortnerContent.classList.add("hidden");
});

const forms = $.querySelectorAll(".forms");

forms.forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
  });
});

const createShortenerLinkBtn = $.getElementById("createShortenerLinkBtn");
const shortenerInput = $.getElementById("shortenerInput");
const shortenerError = $.getElementById("shortenerError");
const copyShortLinkBtn = $.getElementById("copyShortLinkBtn");

async function createShortLink(event) {
  event.preventDefault();
  const baseUrl = "http://localhost:4000";

  const link = shortenerInput.value;
  const urlRegex = /^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\/[^\s]*)?$/i;

  if (!link.length) {
    shortenerError.textContent = "فیلد لینک را پر کنید";
    shortenerError.classList.remove("hidden");
  } else if (!urlRegex.test(link)) {
    shortenerError.textContent = "لینک نامعتبر است";
    shortenerError.classList.remove("hidden");
  } else {
    const response = await fetch(`${baseUrl}/api/links`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        originLink: link,
      }),
    });

    const data = await response.json();

    if (!shortenerError.classList.contains("hidden")) {
      shortenerError.classList.add("hidden");
    }

    const linkTemplate = $.getElementById("shortenerLinkTemplate");
    const shortLinkElem = $.getElementById("shortLink");

    linkTemplate.classList.remove("link--invisible");
    linkTemplate.classList.add("link--active");

    shortLinkElem.textContent = data.shortLink;

    const openShortLink = $.getElementById("openShortLink");

    openShortLink.setAttribute("href", shortLinkElem.textContent);
  }
}

async function copyText(event, text) {
  try {
    event.preventDefault();

    await window.navigator.clipboard.writeText(text);
    const toast = $.querySelector(".toast");
    const toastContent = $.getElementById("toastContent");

    toastContent.textContent = "لینک کوتاه کپی شد";
    toast.classList.add("toast--active");

    setTimeout(() => {
      toast.classList.remove("toast--active");
    }, 1500);
  } catch (err) {
    toastContent.textContent = err;
    toast.classList.add("toast--active");

    setTimeout(() => {
      toast.classList.remove("toast--active");
    }, 1500);
  }
}

createShortenerLinkBtn.addEventListener("click", createShortLink);
copyShortLinkBtn.addEventListener("click", (event) => {
  const shortLink = $.getElementById("shortLink").textContent;

  copyText(event, shortLink);
});

const linkBtn = $.getElementById("linkBtn");
const linkInput = $.getElementById("linkInput");
const linkError = $.getElementById("linkErrorBtn");
const copyLinkBtn = $.getElementById("copyLinkBtn");

async function showOriginLink(event) {
  event.preventDefault();

  const link = linkInput.value;

  if (!link) {
    linkError.textContent = "فیلد لینک فیلد را پر کنید";
    linkError.classList.remove("hidden");
  } else {
    const linkTemplate = $.getElementById("linkTemplate");
    const linkElem = $.getElementById("link");
    const openLink = $.getElementById("openLink");
    const baseUrl = "http://localhost:4000";
    const shortLink = link.split("/")[3];

    const response = await fetch(`${baseUrl}/api/links/link`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        shortLink,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      const toast = $.querySelector(".toast");
      const toastContent = $.getElementById("toastContent");

      toastContent.textContent = data.message;
      toast.classList.add("toast--active");

      setTimeout(() => {
        toast.classList.remove("toast--active");
      }, 1500);

      return;
    }

    linkTemplate.classList.remove("link--invisible");
    linkTemplate.classList.add("link--active");

    const ssl = data.link.originLink.startsWith("https://") ? "" : "https://";

    const fullLink = ssl + data.link.originLink;

    linkElem.textContent = fullLink;

    openLink.href = fullLink;
  }
}

linkBtn.addEventListener("click", showOriginLink);
copyLinkBtn.addEventListener("click", (event) => {
  const link = $.getElementById("link").textContent;

  copyText(event, link);
});
