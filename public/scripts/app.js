"use strict";

const $ = document;

const formTabElems = $.querySelectorAll(".form__tab");
const formTabModifier = $.querySelector(".form__tab--modifier");
const formsWrapper = $.querySelectorAll(".form__wrapper");
const shortenerBtn = $.getElementById("shortenerBtn");
const openLinkBtn = $.getElementById("openLinkBtn");
const shortnerContent = $.querySelector(".form__wrapper--shortener");
const linkContent = $.querySelector(".form__wrapper--link");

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

createShortenerLinkBtn.addEventListener("click", createShortLink);

async function copyShortLink(event) {
  try {
    event.preventDefault();
    const shortLink = $.getElementById("shortLink").textContent;

    await window.navigator.clipboard.writeText(shortLink);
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

copyShortLinkBtn.addEventListener("click", copyShortLink);
