"use strict";

const $ = document;

const formTabElems = $.querySelectorAll(".form__tab");

formTabElems.forEach((formTab) => {
  formTab.addEventListener("click", changeTab);
});
