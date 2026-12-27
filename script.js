"use strict";
const form = document.querySelector("#subscribe");
const email = document.querySelector("#email");
const status = document.querySelector("#status");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!email.reportValidity()) return;
  status.textContent = "Ujian borang berjaya. Tiada e-mel dihantar atau disimpan.";
  form.reset();
});
form.querySelector("button").disabled = false;
