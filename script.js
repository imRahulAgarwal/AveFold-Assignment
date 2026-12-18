"use strict";

const EMAIL = "imagarwal05@gmail.com";
const THEME_STORAGE_KEY = "rahul-profile-theme";

const themeToggle = document.querySelector(".theme-toggle");
const toast = document.querySelector(".toast");
let toastTimer;

function getCurrentTheme() {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // The selected theme remains active for this page session.
  }
}

function updateThemeButton(theme) {
  const nextTheme = theme === "dark" ? "light" : "dark";
  themeToggle.setAttribute("aria-label", `Switch to ${nextTheme} mode`);
  themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
}

function setTheme(theme, persist = true) {
  document.documentElement.dataset.theme = theme;
  updateThemeButton(theme);
  if (persist) saveTheme(theme);
}

function toggleTheme() {
  setTheme(getCurrentTheme() === "dark" ? "light" : "dark");
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.hidden = false;
  toastTimer = window.setTimeout(() => {
    toast.hidden = true;
  }, 2000);
}

function copyWithFallback(text) {
  const textArea = document.createElement("textarea");
  textArea.value = text;
  textArea.setAttribute("readonly", "");
  textArea.style.position = "fixed";
  textArea.style.opacity = "0";
  document.body.append(textArea);
  textArea.select();
  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch {
    copied = false;
  }
  textArea.remove();
  return copied;
}

async function copyEmail() {
  try {
    if (!navigator.clipboard || typeof navigator.clipboard.writeText !== "function") {
      throw new Error("Clipboard API unavailable");
    }
    await navigator.clipboard.writeText(EMAIL);
    showToast("Email copied");
    return;
  } catch {
    if (copyWithFallback(EMAIL)) {
      showToast("Email copied");
      return;
    }
  }
  showToast(`Couldn't copy. Email: ${EMAIL}`);
}

function buildVCard() {
  return [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "N:Agarwal;Rahul;;;",
    "FN:Rahul Agarwal",
    "TITLE:Full Stack Engineer",
    `EMAIL;TYPE=INTERNET:${EMAIL}`,
    "URL:https://rahulcoder.in",
    "END:VCARD",
    ""
  ].join("\r\n");
}

function saveContact() {
  const contact = new Blob([buildVCard()], { type: "text/vcard;charset=utf-8" });
  const downloadUrl = URL.createObjectURL(contact);
  const downloadLink = document.createElement("a");
  downloadLink.href = downloadUrl;
  downloadLink.download = "rahul-agarwal.vcf";
  downloadLink.hidden = true;
  document.body.append(downloadLink);
  downloadLink.click();
  downloadLink.remove();
  window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
}

function initializeProfileCard() {
  const initialTheme = getCurrentTheme();
  updateThemeButton(initialTheme);
  themeToggle.addEventListener("click", toggleTheme);
  document.querySelector('[data-action="copy-email"]').addEventListener("click", copyEmail);
  document.querySelector('[data-action="save-contact"]').addEventListener("click", saveContact);
}

initializeProfileCard();
