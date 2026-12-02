# Agent-Skills — agent uchun MCP va SKILL fayllar

## Mavjud (clone qilingan, REVIEWED)

### 1. gsap-vault skill
- Yo'l: `_sources\free-gsap-effects\skills\gsap-vault\`
- Fayllar: `SKILL.md`, `catalog.md`
- Nima qiladi: 407 ta GSAP Vault mahsulotini biladi, bepul olanlarni to'g'ridan-to'g'ri o'rnatadi, integratsiya qoidalarini (scope, cleanup, a11y) olib yuradi.
- O'rnatish: `npx skills add jaydickinson/free-gsap-effects` yoki qo'lda nusxa.
- Litsenziya: MIT.

### 2. opus-motion MCP server
- Yo'l: `_sources\opus-motion-library\mcp\server.mjs`
- Bin: package.json da `"opus-motion-mcp": "mcp/server.mjs"`
- Nima qiladi: motion katalogni list/suggest/render qiladi — agentga "qaysi komponent kerak" deb javob beradi.
- Ishlatish: `node _sources/opus-motion-library/mcp/server.mjs` → MCP client'ga ulanadi.
- Litsenziya: MIT. Dependency: `@modelcontextprotocol/sdk`.
- ⚠️ TEYNEX MCP konfiguratsiyasiga qo'shish **faqat foydalanuvchi tasdiqidan keyin** — hech qanday config fayl hozir o'zgartirilmadi.

### 3. onda CLAUDE.md (qattiq qoidalar)
- Yo'l: `_sources\onda\CLAUDE.md`
- Rendering qoidalari: `Math.random` YO'Q, `useState` YO'Q, faqat `useCurrentFrame()` dan pure funksiyalar, token'lar, komponent kontrakti.
- Bu qoidalar TEYNEX komponentlarini yozishda ham qo'llanadi.

### 4. opus-motion-library AGENTS.md / CLAUDE.md
- Yo'l: `_sources\opus-motion-library\AGENTS.md`, `CLAUDE.md`
- Agent uchun integratsiya yo'riqnomasi.

## Reja
1. Skill fayllarni `Agent-Skills\` bo'limiga nusxa olish.
2. Kerakli skill'ni agent sessiyasiga yuklash (foydalanuvchi tasdig'i bilan).
3. Yangi skill yaratish (TEYNEX uchun) — `create-skill` yo'riqnomasi bo'yicha.
