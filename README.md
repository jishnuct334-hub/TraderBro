# traderBro — Live Web & Mobile App Package

## എന്തൊക്കെ ഈ ഫോൾഡറിൽ ഉണ്ട്? (Included Files)
- `index.html` — Complete traderBro Web App (AI Chart Analyzer, Live TradingView Charts, Auto Market News, F&O Risk Calculator, Saveable Trade Journal, 100+ Learn Topics)
- `manifest.json` & `sw.js` — PWA (Progressive Web App) files so Android/iPhone users can install it as an app
- `icon-192.png` & `icon-512.png` — High-resolution traderBro App Icons
- `api/chat.js` & `vercel.json` — Serverless backend for **Vercel** (keeps your `GEMINI_API_KEY` hidden & secure)
- `netlify/functions/chat.js` & `netlify.toml` — Serverless backend for **Netlify**
- `privacy.html` — SEBI Disclaimer & Privacy Policy page (required for Google Play Store)

---

## 2 മിനിറ്റിൽ സൗജന്യമായി Live ആക്കുന്ന വിധം (How to Deploy Free on Vercel)

1. [GitHub.com](https://github.com)-ൽ ഒരു സൗജന്യ അക്കൗണ്ട് ഉണ്ടാക്കി ഈ ഫോൾഡറിലെ എല്ലാ ഫയലുകളും ഒരു പുതിയ Repository-യിലേക്ക് Upload ചെയ്യുക.
2. [Vercel.com](https://vercel.com)-ൽ ലോഗിൻ ചെയ്ത് **Add New Project** → നിങ്ങളുടെ GitHub Repository തിരഞ്ഞെടുക്കുക.
3. **Environment Variables** എന്ന ഭാഗത്ത്:
   - **Name:** `GEMINI_API_KEY`
   - **Value:** നിങ്ങളുടെ Google AI Studio API Key (`AIzaSy...`) നൽകുക.
4. **Deploy** അമർത്തുക! നിങ്ങൾക്ക് `traderbro.vercel.app` പോലൊരു **Live Link** ലഭിക്കും.
   *(ഇതോടെ ആപ്പ് തുറക്കുന്ന ആര്ക്കും API Key അടിക്കാതെ തന്നെ AI ചാറ്റ് ഉപയോഗിക്കാം!)*

---

## Android APK / Google Play Store-ലേക്ക് മാറ്റുന്ന വിധം

1. Vercel-ൽ നിന്ന് ലഭിച്ച നിങ്ങളുടെ Live HTTPS ലിങ്ക് കോപ്പി ചെയ്യുക.
2. [PWABuilder.com](https://www.pwabuilder.com) തുറന്ന് ആ ലിങ്ക് പേസ്റ്റ് ചെയ്ത് **Start** അമർത്തുക.
3. **Package for Stores → Android** തിരഞ്ഞെടുത്താൽ Google Play Store-ൽ അപ്‌ലോഡ് ചെയ്യാനുള്ള `.aab` ഫയലും ഫോണിൽ നേരിട്ട് ഇൻസ്റ്റാൾ ചെയ്യാനുള്ള `.apk` ഫയലും ലഭിക്കും.
