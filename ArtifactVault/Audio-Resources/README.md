# Audio-Resources — ovoz effektlari va musiqa

## Holat: hali yuklanmagan (keyingi bosqich — litsenziya tekshiruvi bilan)

| Manba | Litsenziya | Holat | Izoh |
|---|---|---|---|
| Kenney.nl assets (kenney.nl) | **CC0** | UNVERIFIED | SFX to'plamlari (UI, game, cinematic) — erkin |
| Pixabay Audio | Pixabay License (bepul, attribution shart emas) | UNVERIFIED | musiqa + SFX |
| YouTube Audio Library | YouTube sharti | UNVERIFIED | bepul musiqa |
| freesound.org | **har biri alohida** (CC0/BY/BY-NC) | REJECTED (noma'lum/NC qismlar) | faqat CC0/BY filtrlanadi |
| opus-motion-library audio component | MIT | REVIEWED | `audio-clip`, `audio-visualizer` komponentlari (Remotion uchun) |

## Mavjud pipeline (TEYNEX AI video)
- Joriy: ElevenLabs (`voiceover-uz.mp3`, 28.19s) + SFX `render_ai.py` orqali.
- Reja: VoiceStudio (lokal TTS) bilan o'zbek ovoz → `voiceover-uz.mp3` almashtiriladi.
- FFmpeg: `D:\TEYNEX\VideoStudio\node_modules\@ffmpeg-installer\win32-x64\ffmpeg.exe`
  - Muhim: stderr → faylga (`ffmpeg_err.log`), aks holda deadlock.
  - 30s aniq uzunlik: `apad,atrim=0:30` filtridan foydalaning.

## Xavfsizlik qoidalari
- Noma'lum litsenziyali audio kiritilmaydi.
- NC (non-commercial) litsenziyalar mijoz ishida ishlatilmaydi.
- Audio fayllar D: diskda saqlanadi.
