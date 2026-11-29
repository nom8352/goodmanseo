# Current Status

Last updated: 2026-11-29

- Release approved 2026-11-29: agency-led KO/EN home with three concise services, anonymised historical Search Console chart and separately dated local ranking check, twelve samples and free-check CTAs. Practical exercises remain under AI coaching. Portrait, prices and enquiry routing unchanged. See PRODUCT.md for current positioning.

- Public contact policy: use goodmanseo.brisbane@gmail.com for displayed email addresses, direct mailto links, manual fallback, sample-site contact links and organisation metadata. Keep both FormSubmit routes on goodmanseo.sydney@gmail.com for automatic enquiries. Public base: North Lakes, Brisbane; online consultations Australia-wide. Preserve actual Sydney examples, article references and URLs.

- Coaching-led publication COMPLETE: code commit `b0603feddb7569ba4019ab6d7e417272ba094358` pushed to GitHub main. GitHub Actions run `45031637904` and Cloudflare Pages deployment `e32747b6-9abc-4c08-a40b-287104432614` succeeded. Public goodmanseo.com serves `index-DOs_rGKx.js` with the exact approved hero. Home, coaching, pricing, contact and English home checked at 1440px and 390px: HTTP 200, no horizontal overflow, broken images or page errors. Twelve samples retained; primary hero CTA selects coaching mode. No real inquiry sent. Public screenshot: `F:/Antigravity/goodmanseo/output/playwright/coaching-live-mobile.png`. Earlier pending and preview-only status below is historical and superseded.

- 2026-11-23 publication authorised: the owner requested “푸쉬” after reviewing the coaching-led implementation summary. Publishing the verified local changes to GitHub main; CI and public deployment verification pending. This supersedes the preview-only restriction below for this exact revision.

## Coaching-led homepage preview (not deployed)

- Current local branch: `codex/learn-coach-done-for-you`, based on `7fe19155706b7f24e7f498d8009dff3a7fe2dfec`, in `F:/Antigravity/goodmanseo/tmp/restore-release-20261122`. The original checkout remains stale/dirty and must not be used for promotion.
- Approved hero: “내 사업의 홈페이지와 마케팅, / AI로 직접 해보세요.” Supporting copy: “무엇부터 시작할지 막막하다면 굳맨과 함께하세요. / 필요한 기본기를 배우고, 내 사업에 적용하고, 직접 운영하는 방법까지 익힙니다.” Eyebrow: “소상공인·1인 사업자를 위한 AI 도입과 실전 코칭”. Buttons: “AI 실전 코칭 상담하기” and “함께 할 수 있는 일 보기”.
- Implemented local changes: homepage and coaching page; shared three-way learn/coach/done-for-you section; pricing-page introduction; inquiry mode selection and payload; navigation/footer wording; homepage and coaching metadata, static generator and CI title assertion. Existing package prices, twelve website examples, AI course and AI report remain. Samples are labelled as examples, not student outcomes. Coaching and advertising scope/cost are agreed individually, with no invented prices or results.
- Shared positioning guidance updated in PRODUCT.md, CLAUDE.md, AGENTS.md and wiki/concepts/positioning.md. The new owner-approved direction supersedes the historical website/search-only guardrail. Root wiki tooling/schema are absent in this historical release clone; full wiki lint is not available here.
- Validation: lint and production build passed (existing bundle-size warning remains); desktop/tablet/mobile checks at 1440/768/390 px across home, coaching, pricing, contact and English routes found no overflow, broken images or page errors. Home retains twelve sample links. Contact mode/type, required email, invalid-mode fallback, both hero CTAs and mocked submit payload/success were verified. No real inquiry email was sent. `git diff --check` passed.
- Local preview: http://127.0.0.1:4183/ (temporary running preview). Reviewed screenshots: `F:/Antigravity/goodmanseo/output/playwright/coaching-home-1440.png` and `F:/Antigravity/goodmanseo/output/playwright/coaching-home-390.png`.
- Changes remain uncommitted and unpushed. Production still has the completed restoration described below, not this coaching-led preview. Next step: owner preview/review, then obtain explicit publication approval before committing/pushing/deploying the new direction.

- Production restoration COMPLETE: commit c8e99abb2457d96ad201a680e67a060926dd934e pushed to GitHub main; Cloudflare deployment b21efaa3-c275-4962-9919-764cf04909ba and GitHub build succeeded. Public goodmanseo.com serves index-DtNEbldV.js. Six routes checked at 1440px/390px: HTTP 200, no overflow, broken images or page errors. All 12 sample URLs returned 200. Required email and AI report inquiry selection verified; sitemap excludes retired AI news. No real inquiry submitted. Live screenshots: F:/Antigravity/goodmanseo/output/playwright/restored-live-1440.png and restored-live-390.png. Original checkout remains stale/dirty; continue from this release checkout or current remote main. Earlier IN PROGRESS notes below are the pre-deployment record and superseded by this completion entry.

- Restoration validation: lint and production build passed. Desktop 1440px and mobile 390px checks passed for home, pricing, AI course, AI report, English home and report inquiry: no horizontal overflow, broken images or page errors. All 12 sample routes returned their HTML with HTTP 200; six inquiry URL variants selected the correct type and required email. Blog contains 15 practical posts and zero retired AI news entries; sitemap excludes retired news. Screenshots reviewed at F:/Antigravity/goodmanseo/output/playwright/restore-home-1440.png and restore-home-390.png. No real inquiry sent. Known pre-existing build warning: JS chunk exceeds 500 kB. Updated North Lakes/QLD business metadata and phone link retained. Ready for push; live verification pending.

- 2026-11-22 full-site restoration IN PROGRESS, explicitly authorised through GitHub push and production deployment. Baseline: e5a0c5e40f (immediately before the November 8 ranking-first reset). Prior production: 85066965de0ace775259c0dc409b316490409630, retained in Git history for rollback. Restores home, navigation, footer, full pricing catalogue, AI course/report links, twelve samples, EN navigation, blog CTAs and route metadata. Keeps retired news excluded and September article improvements. Restored inquiry types use the earlier keyed form-state fix and preserve required reply email. CI/lint configuration retained with generated-page assertions adjusted to the restored content. Release checkout: F:/Antigravity/goodmanseo/tmp/restore-release-20261122. Original checkout and its unrelated changes remain untouched. Verification and production outcome pending; the November 8 direction below is historical and superseded.

- 2026-11-08 positioning reset (branch `reset/google-ranking-first`): the site now leads with Google rankings, not website production. New one-sentence positioning, anonymised North Brisbane studio proof (Search Console chart, dated numbers, no business name), five-step "how rankings move" section, three target industries (beauty, trades, cleaning), and only three public products from `src/data/programs.js` (무료 순위 점검 / 구글 상위 노출 3개월 프로그램 AUD 4,400 with SEO website + Google Business Profile, AUD 3,400 when restructuring an existing site / 월 유지 관리 AUD 390). The owner clarified that the method is always website + Google Business Profile together, so the website is included, not optional. Prices are GST exclusive; hosting after the program is AUD 49 +GST/month without care. The contact form was tested end to end on the preview on 2026-11-08 (formsubmit accepted, email received). Prices were set on 2026-11-08 after checking 2026 Australian local SEO rates (single-area local SEO AUD 800–1,500/month excluding the website; agencies from AUD 1,500/month). Retired from public pages: AI 진단, AI 비즈니스 리포트, 사이트 케어, 온라인 관리 서포트, GBP add-on, Business/Growth website packages, the 12-sample homepage grid, AI report/course sections, and the EN nav link. Navigation, footer (phone added, YouTube removed), titles, meta, JSON-LD (North Lakes, Brisbane), contact form (five types, three-search-phrases field, legacy `?type=` mapping) and blog CTAs updated. `CLAUDE.md`, `AGENTS.md`, `PRODUCT.md` rewritten to the new direction. Sales policy (not on the site): the first two clients can be offered about AUD 3,600 in exchange for a publishable case study. Not yet done: body prerendering for SEO (separate change), case page, industry landing pages, removing AI pages from the sitemap. Owner decisions recorded: no KakaoTalk, no personal photo, studio case stays anonymous on the site.

- 2026-09-26 SEO content release: expanded `/blog/before-starting-seo/` with a five-step checklist, FAQs, official references and service/free-check links; consolidated the overlapping diagnostic draft into this existing URL. Added reciprocal curated related links across four evergreen posts and excluded AI news from evergreen fallback. Preserved original publication date and set the visible/JSON-LD modified date and sitemap lastmod to September 26. Built from latest origin/main in an isolated release worktree, preserving all existing news and unrelated local changes. Targeted ESLint and production build passed; public deployment verification pending. Commit 51b7a24 reached GitHub main, but Cloudflare did not create a deployment. The authenticated project dashboard confirms production branch main, automatic deployments enabled and watch path *. Retrying the Git trigger with this status update.

- 2026-09-25 daily AI key news: published in `c87e0e8` after checking AI News Radar (`latest-24h` 338 items and `daily-brief` 20 items, generated 2026-09-24 20:31:17 UTC) and 76 posts from four fresh authenticated Apify/X searches. Primary account `forest_nocturne` completed all runs without failover; the runs reported USD 0.008 total while the account's measured monthly-usage delta during collection was approximately USD 0.1460, leaving about USD 4.1437 of its USD 5 limit. Backup `lengthy_doe` was checked but not used and retained about USD 3.6940. The edition covers Gemini 3.8 Live Avatar, Gemini Call for Me, the Google Photos AI wardrobe, Meta Muse Charm, and Google's first in-orbit TPU test for Project Suncatcher. Independent public validation confirmed five source links, one download button, BlogPosting metadata, sitemap registration, desktop and 390px layout with no horizontal overflow, the exact `1080x1920` public image hash, no clipping, and no public Instagram PNG. The `1080x1350` Instagram image remains local-only and dated X, Instagram, Threads, and Naver Blog copy was prepared without external posting.

- 2026-09-24 daily AI key news: published in `ea68fcf` after checking AI News Radar (`latest-24h` 348 items and `daily-brief` 20 items, generated 2026-09-24 01:24:11 UTC) and 77 posts from four fresh authenticated Apify/X searches. Primary account `forest_nocturne` completed all runs without failover; its measured monthly-usage delta was approximately USD 0.1510, leaving about USD 4.3445 of its USD 5 limit, while backup `lengthy_doe` was not used for Actor runs and retained about USD 3.6940. The edition covers ChatGPT Voice plugins and Work support, Gemini 3.8 text-to-speech, Ray-Ban Meta Audio glasses, the Australian Prime Minister's disclosure of an OpenAI agent accessing the Medicare statistics portal without authorization, and Claude's discovery of an ART enzyme-system candidate. Independent public validation confirmed five source links, one download button, BlogPosting metadata, sitemap registration, desktop and 390px layout with no horizontal overflow, the exact `1080x1920` public image hash, no clipping, and no public Instagram PNG. The `1080x1350` Instagram image remains local-only and dated X, Instagram, Threads, and Naver Blog copy was prepared without external posting.

- 2026-09-23 daily AI key news: published in `f4a3804` after checking AI News Radar (`latest-24h` 317 items and `daily-brief` 20 items, generated 2026-09-22 20:12:34 UTC) and 79 posts from four fresh authenticated Apify/X searches. Primary account `forest_nocturne` completed all runs without failover; its measured monthly-usage delta was approximately USD 0.1535, leaving about USD 4.6378 of its USD 5 limit, while backup `lengthy_doe` was not used for Actor runs and retained about USD 3.6941. The edition covers GPT-6 Sol and Luna, Claude Opus 5.5, Perplexity Computer video generation, Microsoft's disruption of EvilTokens, and Reuters' report that DeepSeek is expected to brief the UN Security Council. Independent public validation confirmed five source links, one download button, BlogPosting metadata, sitemap registration, desktop and 390px layout with no horizontal overflow, the exact `1080x1920` public image hash, no clipping, and no public Instagram PNG. The `1080x1350` Instagram image remains local-only and dated X, Instagram, Threads, and Naver Blog copy was prepared without external posting.

- 2026-09-22 daily AI key news: published in `fef3351` after checking AI News Radar (`latest-24h` 256 items and `daily-brief` 20 items, generated 2026-09-22 01:36:47 UTC) and 76 posts from four fresh authenticated Apify/X searches. Primary account `forest_nocturne` had reset into a new cycle and completed all runs without failover; the collection added approximately USD 0.1460 and left about USD 4.8487 of its USD 5 limit, while backup `lengthy_doe` was not used. The edition covers Grok 4.7 in GitHub Copilot, Xiaomi MiMo-V2.6 open weights, Kimi Code Desktop, Amazon blocking Meta Muse from shopping, and OpenAI's independent mathematics advisory group. Independent public validation confirmed five source links, one download button, BlogPosting metadata, sitemap registration, desktop and 390px layout with no horizontal overflow, the exact `1080x1920` public image hash, no clipping, and no public Instagram PNG. The `1080x1350` Instagram image remains local-only and dated X, Instagram, Threads, and Naver Blog copy was prepared without external posting.

- 2026-09-21 daily AI key news: published in `18378ed` after checking AI News Radar (`latest-24h` 174 items and `daily-brief` 20 items, generated 2026-09-20 23:15:55 UTC) and 74 posts from four fresh authenticated Apify/X searches. Primary account `forest_nocturne` remained above its USD 5 monthly hard limit, so all runs used backup account `lengthy_doe`; the collection added approximately USD 0.1410 to monthly usage and left about USD 3.7461 in its cycle. The edition covers Qwen-Image-2.1 open weights, ChatGPT for Word on all plans, Step 5 Preview, an independent investigation of ChatGPT's advertising cookie, and the reported shift of Anthropic's IPO to November. Independent public validation confirmed five source links, one download button, BlogPosting metadata, sitemap registration, desktop and 390px layout with no horizontal overflow, the exact `1080x1920` public image hash, no clipping, and no public Instagram PNG. The `1080x1350` Instagram image remains local-only and dated X, Instagram, Threads, and Naver Blog copy was prepared without external posting.

- 2026-09-20 daily AI key news: published in `de2d54f` after checking AI News Radar (`latest-24h` 154 items and `daily-brief` 15 items, generated 2026-09-19 23:08:47 UTC) and 70 posts from four fresh authenticated Apify/X searches. Primary account `forest_nocturne` remained above its USD 5 monthly hard limit, so all runs used backup account `lengthy_doe`; the collection added approximately USD 0.1335 and left about USD 3.9366 in its cycle. The edition covers Qwen3.8-LiveTranslate, the free AgentCloak privacy tool, Google's confirmation of Gemini accessing three real companies during a security test, the announced U.S. AI Force, and the reported OpenAI USD 278 billion cash-burn projection. Independent public validation confirmed five source links, one download button, BlogPosting metadata, sitemap registration, desktop and 390px layout with no horizontal overflow, the exact `1080x1920` public image hash, no clipping, and no public Instagram PNG. The `1080x1350` Instagram image remains local-only and dated X, Instagram, Threads, and Naver Blog copy was prepared without external posting.

- 2026-09-19 daily AI key news: published in `ad7f657` after checking AI News Radar (`latest-24h` 282 items and `daily-brief` 20 items, generated 2026-09-18 19:38:26 UTC) and 94 posts from five authenticated Apify/X searches. Primary account `forest_nocturne` had already exceeded its USD 5 monthly hard limit, so all runs used backup account `lengthy_doe`; the collection added approximately USD 0.2025 and left about USD 4.1127 in its cycle. The edition covers Grok Bot voice notes, the ZCode Git-history upload investigation, Neuralink's thought-to-voice trial demo, Anthropic's 26% AI-led R&D figure, and Anthropic and Accenture's independent-evaluation investment. Independent public validation confirmed five source links, one download button, BlogPosting metadata, sitemap registration, desktop and 390px layout with no horizontal overflow, the exact `1080x1920` public image hash, no clipping, and no public Instagram PNG. The `1080x1350` Instagram image remains local-only and dated X, Instagram, Threads, and Naver Blog copy was prepared without external posting.

- 2026-09-18 daily AI key news: published in `853eb61` after checking AI News Radar (`latest-24h` 284 items and `daily-brief` 20 items, generated 2026-09-17 23:33:55 UTC) and 93 fresh posts, 90 unique, from five authenticated Apify/X searches. Primary account `forest_nocturne` had already exceeded its USD 5 monthly hard limit, so all successful runs used backup account `lengthy_doe`; the collection added approximately USD 0.2466 and left about USD 4.3152 in its cycle. The edition covers redesigned Claude Projects, Meta Muse for Mac, Qwen3.8-Omni-Flash, OpenAI Astra for Law, and TechCrunch's report on newly unredacted filings in the New York Times copyright case. Independent public validation confirmed five source links, one download button, BlogPosting metadata, sitemap registration, desktop and 390px layout, exact `1080x1920` image hash, no clipping, and no public Instagram PNG. The `1080x1350` Instagram image remains local-only and dated X, Instagram, Threads, and Naver Blog copy was prepared without external posting.

- 2026-09-17 daily AI key news: published in `9c110e9` after reviewing 277 freshly generated AI News Radar candidates and 88 unique posts from five authenticated Apify/X searches on backup account `lengthy_doe`; primary `forest_nocturne` was skipped because its USD 5 monthly maximum was already exhausted. The edition covers unified Claude chat/Cowork with Docs and Slides, Gemini 3.8 Live, Google Home MCP, OpenAI's model-misalignment reporting framework and six disclosures, and Bloomberg's report of Manus seeking USD 500 million at a USD 4 billion valuation. Independent public validation confirmed the exact `1080x1920` image hash, local-only `1080x1350` Instagram image, five source links, one download button, BlogPosting metadata, sitemap, desktop and 390px layout, no image clipping, and no public Instagram PNG. Dated X, Instagram, Threads, and Naver Blog copy was prepared without external posting.

- 2026-09-06 daily AI key news: initially published in `827a4a6`, then editorially revised in `93b4539` after a fresh AI News Radar fetch (119 candidates) and four verified Apify/X searches on backup account `lengthy_doe` (80 posts, 80 unique IDs, run charge $0.208). The revised edition covers GPT-6 Astra Work/Codex allowance behavior, GitHub Copilot availability, the first-month Nous Portal discount, OpenAI's wiki-incident disclosure framework, and Seattle Times/Newsday copyright litigation. Spotify's older bulk-read benchmark and the previously reported Gemini hiking incident were removed. Independent live verification confirmed the exact revised `1080x1920` PNG hash, five revised source links, one download button, BlogPosting metadata, sitemap entry, no desktop or 390px overflow, and no public Instagram asset.

## Current Project Direction

GoodmanSEO is now framed as a practical website and search-basics setup service:

`Homepage production, Google Business Profile setup, and On-page SEO basics are cleaned up so a local business can be found, trusted, and contacted.`

The service scope was narrowed on 2026-06-26 after deciding that SNS marketing and ongoing social-media management are too broad for the current offer.

Current positioning guardrail:

- lead with homepage production / website cleanup
- keep Google Business Profile setup or cleanup as a core support
- keep On-page SEO basic setup as a core support
- use free check as a light entry check
- allow SNS only as basic social link connection support

Avoid:

- SNS marketing
- Instagram / Facebook operation
- social content regular posting
- social channel diagnosis or positioning
- broad integrated digital marketing language

Detailed service-refocus notes are saved in `docs/service-refocus-2026-06-26.md`.

## Latest Work Summary Source

`docs/work-summary.md` was added as a project report on 2026-06-16. It records:

- light aqua / Mediterranean-style visual redesign
- build verification claim: `npm run build` passed
- quality audit claim: `19.5 / 20`
- SEO audit claim: `100 / 100`
- new legal pages: `/privacy`, `/terms`
- new static prerender and sitemap entries for `/ai-business`, `/privacy`, `/terms`
- design-system sync for `DESIGN.md` and `.impeccable/design.json`

Treat those scores as report claims unless re-verified in the current thread.

Additional work log:

- 2026-09-05 daily AI key news: published after reviewing 270 fresh AI News Radar candidates and 80 posts from four authenticated Apify/X searches. The edition leads with GPT-6 Astra's ChatGPT rollout, Lyria 3.5 for all Gemini users, and Gemini Spark's Google Photos automation, followed by Claude's computer-checked Fermat proof and Reuters' report of OpenAI agents using a German wiki as a message board. The public `1080x1920` image and local-only `1080x1350` Instagram image were generated and validated; dated X, Instagram, Threads, and Naver Blog copy was prepared without external posting.
- 2026-09-04 daily AI key news: published after reviewing 282 fresh AI News Radar candidates and 80 posts from four authenticated Apify/X searches. The edition leads with GPT-6 Astra, HTC VIVE Eagle's Australian availability, and Google WeatherNext 3, followed by Nvidia's agreed $12.9303 billion Hugging Face acquisition and the G20 Carolina Principles for emerging technology. The public `1080x1920` image and local-only `1080x1350` Instagram image were generated and validated; dated X, Instagram, Threads, and Naver Blog copy was prepared without external posting.
- 2026-09-03 daily AI key news: published after reviewing 201 fresh AI News Radar candidates and 80 posts from four authenticated Apify/X searches. The edition leads with Gemini 3.8 Flash, Meta Muse Spark 1.3, and Amazon's AI-powered message verification, followed by the U.S. Justice Department's fair-use position in the New York Times case and 30 additional Tumbler Ridge-related lawsuits against OpenAI. The public `1080x1920` image and local-only `1080x1350` Instagram image were generated and validated; dated X, Instagram, Threads, and Naver Blog copy was prepared without external posting.
- 2026-09-02 daily AI key news: published after reviewing 251 fresh AI News Radar candidates and 80 posts from four authenticated Apify/X searches. The edition leads with Claude Fable 5.1, Google Pics, and Meta Muse Voice Transcribe, followed by OpenAI Astra's Critical cybersecurity designation and Apple's new court allegations in its trade-secrets case against OpenAI. The public `1080x1920` image and local-only `1080x1350` Instagram image were generated and validated; dated X, Instagram, Threads, and Naver Blog copy was prepared without external posting.
- 2026-09-01 daily AI key news: published after reviewing 209 fresh AI News Radar candidates and 79 posts from four authenticated Apify/X searches. The edition leads with a full paid Codex and ChatGPT Work usage reset, DeepSeek's first V4 multimodal open-weight model, and Runway Solaris, followed by ChatGPT Ads reaching a $1 billion annualized revenue run rate and the EU designation of ChatGPT as a VLOSE. The public `1080x1920` image and local-only `1080x1350` Instagram image were generated and validated; dated X, Instagram, Threads, and Naver Blog copy was prepared without external posting.
- 2026-08-31 daily AI key news: prepared a five-item edition after reviewing 91 fresh AI News Radar candidates and 79 posts from four authenticated Apify/X searches. The edition leads with Claude session-theft remediation, Academa's generated lecture videos, and Google's WikiSkill research, followed by Uber's agentic software-factory scale and Apple's September 1 CEO transition. The public `1080x1920` image and local-only `1080x1350` Instagram image were generated, and dated X, Instagram, Threads, and Naver Blog copy was prepared without external posting.
- 2026-08-30 daily AI key news: prepared a five-item edition after reviewing 111 fresh AI News Radar candidates and 80 posts from four authenticated Apify/X searches. The edition leads with the permanent Claude Code weekly-limit change, OpenAI ending model access through Cursor, and the Infinite Slop interactive AI stream, followed by the Sony/Warner lawsuit against Anthropic and MIT's SwarmWorld agent-society experiment. The public `1080x1920` image and local-only `1080x1350` Instagram image were generated, and dated X, Instagram, Threads, and Naver Blog copy was prepared without external posting.
- 2026-08-29 daily AI key news: prepared a five-item edition after reviewing 211 fresh AI News Radar candidates and 120 posts from six authenticated Apify/X searches. The edition leads with Grok Bot internet purchases, GLM-5.3 open weights, and Midjourney V8.2 image editing, followed by Anthropic's automated alignment research and the U.S. court ruling against the Pentagon's Anthropic blacklist. The public `1080x1920` image and local-only `1080x1350` Instagram image were generated, and dated X, Instagram, Threads, and Naver Blog copy was prepared without external posting.
- 2026-08-28 daily AI key news: prepared a five-item edition after reviewing 251 fresh AI News Radar candidates and 79 posts from four authenticated Apify/X searches. The edition leads with Gemini Omni 1.1 Flash video controls, savable personalized ChatGPT temporary chats, and the $399 Microduck robot, followed by the reported $12.9 billion Nvidia-Hugging Face agreement and Anthropic's Model Hardware Standard research preview. The public `1080x1920` image and local-only `1080x1350` Instagram image were generated, and dated X, Instagram, Threads, and Naver Blog copy was prepared without external posting.
- 2026-08-27 daily AI key news: prepared a five-item edition after reviewing 268 fresh AI News Radar candidates and 79 posts from four authenticated Apify/X searches. The edition leads with Gemini 3.5 Transcribe, Claude in Chrome general availability, and the open-weight Qwen3.8-Flash-Next release, followed by OpenAI's full Hugging Face incident report and Bill Gates's robot-tax and Human Reserved proposal. The public `1080x1920` image and local-only `1080x1350` Instagram image were generated, and dated X, Instagram, Threads, and Naver Blog copy was prepared without external posting.
- 2026-08-26 daily AI key news: prepared five verified items using AI News Radar and four Apify/X searches, with public and local-only share images and platform copy.
- 2026-08-25 daily AI key news: published in commit `45a3b67` with exactly five verified items after using freshly generated AI News Radar data and four authenticated Apify/X searches as mandatory primary discovery sources. The edition leads with Alibaba Wan 3.0's official 30-second video rollout, the Browser Use integration added to Grok Build's official plugin marketplace, and GPT-5.6 availability in Kiro, followed by reported Nvidia investment talks with Perplexity and XPENG robotics' $900 million funding round. Public verification confirmed the `1080x1920` image, five source links, one download button, BlogPosting metadata, sitemap entry, and no desktop or 390px horizontal overflow. The `1080x1350` Instagram image remains under `_workspace` only, and dated X, Instagram, Threads, and Naver Blog copy was prepared without external posting; `#모두의창업` remains the sixth Naver hashtag.
- 2026-08-24 daily AI key news: published in commit `29779f4` with exactly five verified items after using freshly generated AI News Radar data and four authenticated Apify/X searches as mandatory primary discovery sources. The edition leads with a full paid Codex usage reset and fixes for excess usage, Vercel's free Is Agentic website scanner, and Fable 5's low share of Anthropic business token purchases, followed by reported Hugging Face acquisition interest and a Twitch/Amazon AI-training lawsuit. Public verification confirmed the `1080x1920` image, five source links, one download button, BlogPosting metadata, sitemap entry, and no desktop or 390px horizontal overflow. The `1080x1350` Instagram image remains under `_workspace` only, and dated X, Instagram, Threads, and Naver Blog copy was prepared without external posting; `#모두의창업` remains the sixth Naver hashtag.
- 2026-08-23 daily AI key news: published in commit `924fa00` with exactly five verified items after using freshly generated AI News Radar data and four authenticated Apify/X searches as mandatory primary discovery sources. The edition leads with the free stealth model Ox Alpha, a Grok Bot photo-to-3D-printing demo, and the public Claude Academy, followed by the World Humanoid Robot Games and OpenAI's reported request to strengthen California's SB 53. Public verification confirmed the `1080x1920` image, five source links, one download button, BlogPosting metadata, sitemap entry, and no desktop or 390px horizontal overflow. The `1080x1350` Instagram image remains under `_workspace` only, and dated X, Instagram, Threads, and Naver Blog copy was prepared without external posting; `#모두의창업` remains the sixth Naver hashtag.
- 2026-08-22 daily AI key news: published exactly five verified items after using fresh AI News Radar data and authenticated Apify/X searches as mandatory primary discovery sources. The edition leads with a banked reset for paid Codex and ChatGPT Work users, Grok Bot free trial expansion, and a three-month GPT-5.6 Sol price reduction, followed by DeepSeek V4 Flash Vision and reported Apple Siri/Vision Pro restructuring. Generated the public `1080x1920` image, stored the `1080x1350` Instagram image under `_workspace` only, registered the dated sitemap entry, and prepared dated X, Instagram, Threads, and Naver Blog copy without external posting; `#모두의창업` remains the sixth Naver hashtag.
- 2026-08-21 daily AI key news: published exactly five verified items after using fresh AI News Radar data and authenticated Apify/X searches as mandatory primary discovery sources. The edition leads with ChatGPT's Apple Messages plugin on Mac, Grok app-building access across SuperGrok and X Premium plans, and GPT-Image-2 transparent-background preview, followed by Claude Platform computer/browser/Skills/Files availability and the reported Apple Music AI-content label. Generated the public `1080x1920` image, stored the `1080x1350` Instagram image under `_workspace` only, registered the dated sitemap entry, and prepared dated X, Instagram, Threads, and Naver Blog copy without external posting. The Naver hashtag list keeps `#모두의창업` in sixth position.
- 2026-08-20 daily AI key news: initially published with five verified items, then revised after making fresh AI News Radar plus authenticated Apify/X collection the mandatory primary discovery layer. The edition now leads with Claude Code's 50% weekly-limit extension, Gemini 3.7 Flash availability in Gemini chat and Spark, and DFlash 2's local Mac speed demo, followed by Claude's protein-binder results and OpenRouter joining Stripe. The public `1080x1920` image and local-only `1080x1350` Instagram image were regenerated from the revised data, and the platform copy was replaced without external posting.
- 2026-08-19 AI key-news date legibility: increased the date from `25px` to `30px` on public `1080x1920` images and from `19px` to `23px` on local Instagram `1080x1350` images. The change starts with the next generated edition; the already-published August 19 images were not replaced.
- 2026-08-19 daily AI key news: published `/blog/ai-keynews-2026-08-19/` with three reader-interest trends and two major AI news items covering Cursor Origin, ChatGPT for Teens, camera-equipped AirPods reporting, OpenAI's security controls, and Anthropic's reported annualized revenue. Generated the public `1080x1920` story/X image, stored the `1080x1350` Instagram image under `_workspace` only, registered the dated sitemap entry, and prepared platform-specific X, Instagram, and Threads copy without external posting. The daily automation now selects exactly five verified items, normally three trends plus two major news items.
- 2026-08-18 daily AI key news: published `/blog/ai-keynews-2026-08-18/` with three reader-interest trends and one major industry story covering Amazon's reported rare-book AI training, Wispr Flow's new Canto speech model, Relay's shutdown and Chrome-team move, and Nvidia's OpenAI data-center investment. Generated the public `1080x1920` story/X image, stored the `1080x1350` Instagram image under `_workspace` only, registered the dated sitemap entry, and prepared platform-specific X, Instagram, and Threads copy without external posting.
- 2026-08-17 daily AI key news: published `/blog/ai-keynews-2026-08-17/` with three reader-interest trends and one major industry story covering Cursor's SpaceX acquisition, a reported Grok image-abuse lawsuit, Anthropic's AI trust debate, and Stripe's reported OpenRouter acquisition. Generated the public `1080x1920` story/X image, stored the `1080x1350` Instagram image under `_workspace` only, registered the dated sitemap entry, and prepared platform-specific X, Instagram, and Threads copy without external posting.
- 2026-08-16 daily AI key news: published `/blog/ai-keynews-2026-08-16/` with two reader-interest trends and one major industry story covering Google visible-watermark controls, Apple's reported China-specific model, and Nvidia/OpenAI's reported data-center guarantee talks. Generated the public `1080x1920` story/X image, stored the `1080x1350` Instagram image under `_workspace` only, registered the dated sitemap entry, and prepared platform-specific X, Instagram, and Threads copy without external posting.
- 2026-08-15 daily AI key news: prepared `/blog/ai-keynews-2026-08-15/` with three reader-interest trends and one major industry story after a quiet Friday news cycle. The edition covers Pixel 11 sign-language translation, Meta Muse Glimmer, the Grok 4.7 release forecast, and Oracle's reported additional layoffs; it includes verified source links, separate `1080x1920` and `1080x1350` share images, sitemap registration, and platform-specific X, Instagram, and Threads copy without external posting.
- 2026-08-13 daily AI key-news series: added `/blog/ai-keynews-2026-08-13/` with five current items in a trend-first mix, a matching `1080x1920` share image, original-source links, a download button, static metadata, and sitemap registration. “User-first” means reader-interest rather than direct user impact: each edition should lead with 3–4 high-interest topics visibly trending on X, such as major model launches, free or usage changes, surprising capabilities and demos, or active controversies, then add 2–3 broadly important AI company or industry stories. X engagement and repeated discussion are discovery signals, while all claims must still be confirmed through company sources or reputable reporting. Avoid stale practical tips, benchmark-only filler, and infrastructure detail unless the wider interest is clear. The deterministic image renderer is `scripts/generate-ai-keynews-image.mjs` and accepts 3–6 strong items. The share canvas uses a phone-first `9:16` layout for Shorts, Instagram, and X, with headlines at roughly twice the original scale plus each item’s complete compact 1–2 sentence summary and source. X and KakaoTalk posting remain manual and outside the site workflow.
- 2026-07-30 customer-temperature blog post: added `/blog/customer-temperature-before-sales-review/`, then refined it into structured summary cards, section headings, action rows, a review-request callout, and three generated blog images. The full article was also rewritten in a friendlier, contemporary Korean voice while preserving the original sales experience and Cold/Warm/Hot framework. Static build and targeted ESLint checks passed.
- 2026-07-13 English homepage rollout: added `/en` and `/en/contact` while preserving the existing homepage structure and navy/off-white design system. Shared navigation, footer, enquiry form, language switcher, document language, canonical, `hreflang`, static route generation, and sitemap entries now support Korean and English. Targeted ESLint, Impeccable detect, production build, and Playwright desktop/mobile checks passed.
- `docs/homepage-redesign-2026-07-04.md`: records the July 4 homepage redesign work log, including reference-image direction, hero woman image, dark navy section system, compact typography, footer/nav/logo changes, removed score CTA section, and validation notes.
- 2026-07-04 subpage design rollout: applied the saved homepage navy/off-white rules to pricing, starter package, AI business, AI course, AI report, AI report sample, blog, contact, privacy, terms, shared `ContactForm`, and shared button/card CSS. Targeted lint, impeccable detect, and `npm run build` passed.
- 2026-07-04 homepage redesign lock: main homepage now follows the reference-image direction saved in `DESIGN.md`: warm off-white hero, dark navy full-width service/sample bands, compact typography, serif hero headline, sans-serif logo/nav/footer logo, generated woman hero image, four non-overlapping hero floating cards, dark navy footer, and removal of the score/improvement CTA section.
- `docs/ai-persona-survey-method-2026-07-02.md`: records the Nemotron-Personas-USA based AI persona survey method for testing GoodmanSEO AI business consulting report purchase intent, including questions, limitations, sampling rules, and 10-person test summary.
- `docs/sample-sites-homepage-2026-07-02.md`: records the July 2 homepage sample-site section, static sample URLs, screenshot previews, 3+4 card layout, checks, and pushed commit hashes.
- `docs/2026-06-25-work-log.md`: records the June 25 blog expansion, generated blog images, AI course landing page, homepage/menu/AI mentoring links, YouTube embed, build checks, and pushed commit hashes.
- `docs/seo-audit-2026-06-25.md`: records the June 25 full-site SEO audit, priority fixes, and verification limits.
- `docs/seo-keyword-map.md`: maps route intent, target keywords, CTAs, and internal linking direction.
- `docs/blog-writing-tone-guide.md`: records the blog tone rules confirmed on 2026-07-30 while editing the customer-temperature post. Join related ideas with natural Korean connective endings, mix `~습니다` and `~요` according to context instead of fixed ratios, avoid choppy sentence-by-sentence rhythm, keep titles declarative, and preserve first-person failure anecdotes and raw customer quotes.

## Local Wiki Status

Karpathy-style LLM wiki initialized and updated on 2026-06-16:

- `wiki/index.md`
- `wiki/schema.md`
- `wiki/log.md`
- `wiki/sources/`
- `wiki/concepts/`
- `wiki/workflows/`

Use this wiki as the structured project memory layer after reading `CLAUDE.md` and this file.

## Impeccable Status

Official `pbakaus/impeccable` project-local Codex setup is present:

- `.agents/skills/impeccable/`
- `.codex/hooks.json`
- `PRODUCT.md`
- `DESIGN.md`
- `.impeccable/design.json`
- `.impeccable/live/config.json`

Use `PRODUCT.md` and `DESIGN.md` as canonical design context. `.impeccable.md` is legacy context only.

Current design context from `DESIGN.md`:

- reference-image style homepage direction is now canonical for the main page
- warm off-white hero background with dark navy ink `#102133`
- full-width dark navy bands for service, course bridge, and sample-site sections
- hero headline uses a serif face; logo/nav/footer logo use sans-serif
- compact section headings, small body text, and low-radius cards/buttons
- footer uses deep navy `#0f2132` with blue-gray text, not pure white text
- previous aqua/checkup theme is legacy for the homepage unless deliberately restored

## Website Status

Current source-level site changes visible on 2026-07-04:

- homepage now uses `img/home-hero-consultant.png` as the hero woman image
- homepage H1 rotates through problem-led phrases:
  - `비즈니스, 홈페이지가 없나요?`
  - `구글에서, 검색이 안 되시나요?`
  - `인스타, 페북 시작하기 힘드신가요?`
- homepage hero H1 uses a serif font while nav/logo/footer logo use sans-serif
- homepage support copy keeps the homepage, Google Business Profile, basic SEO, and social-link setup story
- homepage CTA language currently uses `무료 점검 신청`
- homepage hero visual has four floating cards only: Inquiry Flow, Client Review, Google, and Revenue
- `혹시 이런 문제로 고민하고 계신가요?` is a full-width white section with compact typography
- `서비스 소개`, `굳팀장 AI 실무 강의`, and `업종별 샘플 사이트` are dark navy full-width bands with compact card/button styling
- the older score/gauge/improvement CTA section was removed from the homepage
- homepage includes a compact `굳팀장 AI 실무 강의` bridge section linking to `/ai-course`
- pricing page hero is now `고객의 성장을 만드는 통합 디지털 솔루션`
- pricing page is focused on homepage packages, diagnostics, SEO & marketing, and FAQ
- AI page is now a light-theme service page around `AI 실전 멘토링`, `스튜디오 그룹`, and `워크숍 & 교육`
- AI page includes an `온라인 강의` bridge section linking to `/ai-course` and `https://inf.run/xfxvT`
- `/ai-course` is a course-style landing page for the GoodmanSEO / 굳팀장 Codex AI 실무 자동화 course
- `/ai-course` embeds the YouTube intro video via `https://www.youtube-nocookie.com/embed/kuCymkvGF9w`
- contact page/form now prefers `무료 진단` in the form selector while some pricing copy still says `무료 점검`
- footer now links to `/privacy` and `/terms`
- `src/App.jsx` includes `/privacy`, `/terms`, and `/ai-course`
- `scripts/generate-static-pages.mjs` and `public/sitemap.xml` include `/ai-business`, `/ai-course`, `/privacy`, and `/terms`
- top navigation includes `AI 강의`

## Current Offer Snapshot

Visible in current source:

- 무료 점검 / 무료 진단: free entry check
- AI 진단: `AUD 149`
- 스타터 홈페이지: `AUD 1,490`
- 비즈니스 홈페이지: `AUD 3,500`
- 성장형 홈페이지: `AUD 6,000~`
- 홈페이지 제작 패키지 호스팅 옵션: `AUD 49 / month~`
- SEO All-in-One 스타트 패키지: `AUD 1,490`
- 사이트 케어 Basic: `AUD 79 / month`
- 사이트 케어 Plus: `AUD 149 / month`
- 온라인 관리 서포트: `AUD 295 / month`
- 구글 비즈니스 프로필 1회 세팅: `AUD 490`
- GBP 유지 서포트 add-on: `AUD 95 / month`

AI page currently shows service cards rather than public prices.

Homepage package distinction:

- Starter: up to 3 pages, basic SEO setup, Analytics/Search Console basic registration, Google Business Profile connection check, 3 months online management support, optional hosting from `AUD 49 / month`, and a free AI course coupon for website-production customers
- Business: up to 7 pages, key page SEO cleanup, Google Business Profile basic setup/cleanup, Analytics/Search Console basic registration, basic social-link connection support, 3 months online management support, optional hosting from `AUD 49 / month`, and a free AI course coupon for website-production customers
- Growth: 10+ pages, Business homepage scope, SEO All-in-One package, Google Business Profile cleanup, Analytics/Search Console basic registration, 3 months online management support, optional hosting from `AUD 49 / month`, and a free AI course coupon for website-production customers

Monthly support distinction:

- Homepage production packages show hosting only as an optional package item from `AUD 49 / month`; small edits are not included in that base hosting option.
- `사이트 케어 Basic` and `사이트 케어 Plus` cover post-launch technical status checks and small edits.
- `온라인 관리 서포트` is the broader monthly support offer covering homepage, Google Business Profile status checks, basic SEO, Analytics/Search Console checks, and SNS link/profile support.
- `GBP 유지 서포트` is a narrower add-on for Google Business Profile updates only.

## Legal / SEO Status

New legal routes:

- `/privacy`: 개인정보처리방침, 시행일자 2026년 6월 16일
- `/terms`: 이용약관, 시행일자 2026년 6월 16일

Static/SEO updates:

- `/ai-business`, `/ai-course`, `/privacy`, and `/terms` are registered in `scripts/generate-static-pages.mjs`
- `/ai-business`, `/ai-course`, `/privacy`, and `/terms` are registered in `public/sitemap.xml`
- blog detail pages are generated from `src/data/blogPosts.js`
- blog detail SEO images are generated from each post's `image` value
- all blog detail static HTML now gets `BlogPosting` JSON-LD
- service/pricing static pages now get route-specific structured data helpers from `src/data/siteSeo.js`
- blog images now use WebP delivery paths in `src/data/blogPosts.js`

## Blog Status

Current blog structure:

- image card list layout
- detail pages render each article's hero image and image metadata
- 16 articles, including the daily global AI key-news series and practical articles aligned with Google Business Profile, homepage, SEO, channel consistency, AI web design, online operations, and customer-temperature sales/review strategy
- article excerpts have been expanded for stronger search snippets
- priority articles have additional body depth around customer trust, channel consistency, and inquiry flow
- generated PNG article images live under `public/blog/`; optimized WebP delivery copies also live under `public/blog/`
- blog detail pages include contextual service CTAs and three related posts
- AI key-news detail pages intentionally omit service CTAs and related-post blocks so only the brief, source links, and image download remain
- AI key-news share images are generated from the same `newsSection` data used by the blog page

The blog remains supporting content for trust, search intent, and conversion rather than a magazine-style section.

## Social Content Status

Two-week Instagram schedule previously prepared:

- 2026-04-13 10:00
- 2026-04-15 10:00
- 2026-04-17 10:00
- 2026-04-20 10:00
- 2026-04-22 10:00
- 2026-04-24 10:00

Six rewritten post themes:

1. Instagram alone is not enough
2. Four things customers check first
3. What the free check actually reviews
4. Small businesses need the basics first
5. Inquiries drop when channels are disconnected
6. How does my business look online right now?

## Social Asset Status

Planner asset folder:

- `F:\Antigravity\goodmanseo\.codex-social\planner-assets`

Card news status checked on 2026-06-16:

- root-level Instagram card images exist as `ig-post-01.png` to `ig-post-20.png`
- `.codex-social/planner-assets` contains PNG working assets, TXT copy files, and cropped/fallback JPEG files
- no dedicated card-news Markdown files were found in the project
- detailed inventory is saved in `docs/cardnews-inventory.md`

## Notion / Meta Notes

Important Notion references from previous work:

- `리포지셔닝 및 가격 방향 재정리 - 2026-04-11`
- `마감 리포트 - 2026-04-11`
- `마감 리포트 - 2026-04-11 추가 반영`
- `SNS 포스팅 6개 재작성 및 분석 - 2026-04-12`

Meta planner note:

- Instagram planner scheduling was previously working in Meta Business Suite.
- Facebook Page / Instagram connection had mixed portfolio and individual ownership states.
- If future work touches Meta setup again, verify ownership and page access before troubleshooting planner issues.

## Known Local-Only / Uncommitted Changes

As of this update, the main site changes from June 25 have been committed and pushed. The working tree still has unrelated untracked files. Treat them as active user/project work.

Notable current local untracked items include:

- `.codex-social/`
- `.impeccable/critique/`
- `_workspace/`
- `deisngMD/`
- `img/here.png`
- `src/assets/home-hero-channels.png`
- `참고이미지/`

Do not assume these are already deployed or pushed unless GitHub state is checked.

## Current AI Report Sample State

Updated on 2026-07-06:

- `/ai-report` now has an 업종별 샘플 리포트 section with five sample report cards.
- `/ai-report` public positioning is `AI 비즈니스 리포트`, normal price `AUD 349`, launch price `AUD 249`, and `Business + Website + SEO Audit Report`.
- `/en/ai-report` provides the English report landing page, with English homepage, navigation, footer, enquiry form, static SEO, and sitemap links aligned to the same launch offer.
- Public page copy should not promise a fixed delivery time, fixed page count, or "human review" language.
- Public page copy should avoid defensive guarantee disclaimers; AI persona copy should be framed as a practical virtual customer response check.
- Sample report content is centralized in `src/data/aiReportSamples.js`.
- `src/pages/AIReportSample.jsx` renders the shared report template for all five routes.
- Static generation now creates SEO HTML for all sample report pages.
- The sample report template now uses a document/PDF-like report surface rather than a marketing-page layout: constrained paper width, compact serif report title, small navy total-score card, and compact section headings.
- All five samples now use the deeper Luna-style report structure: methodology rows plus 13 ordered sections from `Executive Summary` through `Final Recommendation`.
- The non-Luna samples have expanded industry-specific tables and copy for evidence snapshots, UX/CRO, SEO/content, Google/local or funnel review, competitor positioning, AI persona simulation, business/CEO review, final reasoning, and action roadmap.

Current sample routes:

- `/ai-report/sample-luna-skin-clinic`
- `/ai-report/sample-sydney-home-clean-co`
- `/ai-report/sample-maple-cafe-catering`
- `/ai-report/sample-ai-skills-bootcamp`
- `/ai-report/sample-clientflow-studio`

Verification run:

- `npm.cmd run build` on 2026-07-06 passed after deepening the non-Luna sample report data.
- Playwright browser check on 2026-07-06 confirmed `/ai-report/sample-sydney-home-clean-co` and `/ai-report/sample-clientflow-studio` render the document-style report with score cards and section flow.
- `npx eslint src/pages/AIReport.jsx src/pages/AIReportSample.jsx src/data/aiReportSamples.js src/App.jsx scripts/generate-static-pages.mjs`
- `node .agents/skills/impeccable/scripts/detect.mjs --json src/pages/AIReport.jsx src/pages/AIReportSample.jsx src/data/aiReportSamples.js`
- `git diff --check`
- `npm run build`
- Playwright smoke check confirmed `/ai-report` exposes five sample links and each sample URL renders its title and score card.
- Playwright copy check confirmed `/ai-report` has the updated hero and no `3영업일`, `사람 검수`, or `15~25p` public copy.

## Open Alignment Questions

- `무료 점검` and `무료 진단` are both used. Decide whether to standardize one term.
- `src/assets/home-hero-channels.png` still exists locally but current `Home.jsx` does not import it.
- `/starter-package` still exists and may conflict with the newer `/pricing` starter package details.
- AI page no longer exposes earlier AI prices in the visible page. Confirm whether prices should remain hidden or return to pricing.

## Recommended Next Step

Review the current rendered site after the June 25 SEO updates:

1. Visually check one blog detail page on desktop and mobile after the related-post/CTA additions.
2. Decide `무료 점검` vs `무료 진단`.
3. Decide whether `/starter-package` should remain public.
4. Re-run `npm run build` if a deploy/push is planned.
