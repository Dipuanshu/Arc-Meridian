"use client";

import { useEffect, useState } from "react";
import { Globe } from "./icons";

// Full language list (Google Translate codes), alphabetical by name.
// Default is English. Selecting any language translates the whole page.
const LANGS = [
  ["en", "English"],
  ["af", "Afrikaans"], ["sq", "Albanian"], ["am", "Amharic"], ["ar", "Arabic"],
  ["hy", "Armenian"], ["az", "Azerbaijani"], ["eu", "Basque"], ["be", "Belarusian"],
  ["bn", "Bengali"], ["bs", "Bosnian"], ["bg", "Bulgarian"], ["ca", "Catalan"],
  ["ceb", "Cebuano"], ["ny", "Chichewa"], ["zh-CN", "Chinese (Simplified)"],
  ["zh-TW", "Chinese (Traditional)"], ["co", "Corsican"], ["hr", "Croatian"],
  ["cs", "Czech"], ["da", "Danish"], ["nl", "Dutch"], ["eo", "Esperanto"],
  ["et", "Estonian"], ["tl", "Filipino"], ["fi", "Finnish"], ["fr", "French"],
  ["fy", "Frisian"], ["gl", "Galician"], ["ka", "Georgian"], ["de", "German"],
  ["el", "Greek"], ["gu", "Gujarati"], ["ht", "Haitian Creole"], ["ha", "Hausa"],
  ["haw", "Hawaiian"], ["iw", "Hebrew"], ["hi", "Hindi"], ["hmn", "Hmong"],
  ["hu", "Hungarian"], ["is", "Icelandic"], ["ig", "Igbo"], ["id", "Indonesian"],
  ["ga", "Irish"], ["it", "Italian"], ["ja", "Japanese"], ["jw", "Javanese"],
  ["kn", "Kannada"], ["kk", "Kazakh"], ["km", "Khmer"], ["rw", "Kinyarwanda"],
  ["ko", "Korean"], ["ku", "Kurdish (Kurmanji)"], ["ky", "Kyrgyz"], ["lo", "Lao"],
  ["la", "Latin"], ["lv", "Latvian"], ["lt", "Lithuanian"], ["lb", "Luxembourgish"],
  ["mk", "Macedonian"], ["mg", "Malagasy"], ["ms", "Malay"], ["ml", "Malayalam"],
  ["mt", "Maltese"], ["mi", "Maori"], ["mr", "Marathi"], ["mn", "Mongolian"],
  ["my", "Myanmar (Burmese)"], ["ne", "Nepali"], ["no", "Norwegian"], ["or", "Odia"],
  ["ps", "Pashto"], ["fa", "Persian"], ["pl", "Polish"], ["pt", "Portuguese"],
  ["pa", "Punjabi"], ["ro", "Romanian"], ["ru", "Russian"], ["sm", "Samoan"],
  ["gd", "Scots Gaelic"], ["sr", "Serbian"], ["st", "Sesotho"], ["sn", "Shona"],
  ["sd", "Sindhi"], ["si", "Sinhala"], ["sk", "Slovak"], ["sl", "Slovenian"],
  ["so", "Somali"], ["es", "Spanish"], ["su", "Sundanese"], ["sw", "Swahili"],
  ["sv", "Swedish"], ["tg", "Tajik"], ["ta", "Tamil"], ["tt", "Tatar"],
  ["te", "Telugu"], ["th", "Thai"], ["tr", "Turkish"], ["tk", "Turkmen"],
  ["uk", "Ukrainian"], ["ur", "Urdu"], ["ug", "Uyghur"], ["uz", "Uzbek"],
  ["vi", "Vietnamese"], ["cy", "Welsh"], ["xh", "Xhosa"], ["yi", "Yiddish"],
  ["yo", "Yoruba"], ["zu", "Zulu"],
];

function setGoogTransCookie(code) {
  // Google Translate reads this cookie to persist the chosen language.
  const value = code === "en" ? "/en/en" : `/en/${code}`;
  const host = window.location.hostname;
  document.cookie = `googtrans=${value};path=/`;
  // Also set on the root domain so it persists after deploy.
  if (host && host.indexOf(".") > -1) {
    document.cookie = `googtrans=${value};path=/;domain=.${host}`;
  }
}

export default function LanguageSwitcher() {
  const [lang, setLang] = useState("en");

  useEffect(() => {
    if (!window.__gtInit) {
      window.googleTranslateElementInit = function () {
        /* global google */
        new window.google.translate.TranslateElement(
          {
            pageLanguage: "en",
            autoDisplay: false,
            layout:
              window.google.translate.TranslateElement.InlineLayout.SIMPLE,
          },
          "google_translate_element"
        );
      };
      if (!document.getElementById("gt-script")) {
        const s = document.createElement("script");
        s.id = "gt-script";
        s.src =
          "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
        document.body.appendChild(s);
      }
      window.__gtInit = true;
    }
    const m = document.cookie.match(/googtrans=\/en\/([\w-]+)/);
    if (m && m[1]) setLang(m[1]);

    // Google injects a translate banner/bar that we don't want. Hide it (and
    // undo the body offset it adds) whenever it appears.
    const clean = () => {
      document
        .querySelectorAll(
          ".goog-te-banner-frame, .VIpgJd-ZVi9od-ORHb-OEVmcd, .VIpgJd-yAWNEb-hvhgNd, #goog-gt-tt"
        )
        .forEach((el) => {
          el.style.display = "none";
        });
      if (document.body.style.top && document.body.style.top !== "0px") {
        document.body.style.top = "0px";
      }
    };
    clean();
    const obs = new MutationObserver(clean);
    obs.observe(document.body, {
      childList: true,
      attributes: true,
      attributeFilter: ["style", "class"],
    });
    return () => obs.disconnect();
  }, []);

  const applyTranslate = (code) => {
    setGoogTransCookie(code);
    const trySet = (n = 0) => {
      const combo = document.querySelector(".goog-te-combo");
      if (combo) {
        combo.value = code;
        combo.dispatchEvent(new Event("change"));
      } else if (n < 80) {
        // Wait for the Google Translate combo to initialise, then translate
        // in place (no page reload).
        setTimeout(() => trySet(n + 1), 150);
      } else {
        window.location.reload();
      }
    };
    trySet();
  };

  const onChange = (e) => {
    const code = e.target.value;
    setLang(code);
    applyTranslate(code);
  };

  const currentName = (LANGS.find(([c]) => c === lang) || ["en", "English"])[1];

  return (
    <div className="lang notranslate" translate="no">
      <Globe className="lang__ico" />
      <span className="lang__label">{currentName}</span>
      <svg className="lang__caret" viewBox="0 0 24 24" aria-hidden="true">
        <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {/* Invisible native select overlaid on top — keeps the label + caret tight
          while still giving a real dropdown of every language. */}
      <select
        className="lang__select"
        value={lang}
        onChange={onChange}
        aria-label="Select language"
      >
        {LANGS.map(([code, name]) => (
          <option key={code} value={code}>
            {name}
          </option>
        ))}
      </select>
      <span id="google_translate_element" aria-hidden="true" />
    </div>
  );
}
