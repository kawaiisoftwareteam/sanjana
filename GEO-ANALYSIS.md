# GEO Analysis: sanjanahr.com

Third audit, 20 December 2026 at 13:58, against the live site, the built pages in `frontend/out`, and the source. The first two audits were earlier the same day. Scores are audit heuristics, not data from Google or any AI provider. Google's position is that AI-search optimization [is still SEO](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), and this report follows that.

## 1. GEO Readiness Score: 57/100

| Area | 1st audit | 2nd | Now | Main reason |
|---|---|---|---|---|
| Citability | 12/25 | 15/25 | 17/25 | Core facts now agree across English and Bangla |
| Structure | 13/20 | 15/20 | 15/20 | No comparison tables |
| Multi-modal | 7/15 | 7/15 | 7/15 | Photos only, no video |
| Authority and brand | 6/20 | 8/20 | 8/20 | OTIT lists linked; no social profiles or mentions found |
| Technical access | 9/20 | 10/20 | 10/20 | Three major AI crawlers still get a 403 |
| **Total** | **47** | **55** | **57** | |

Text edits have now delivered most of what they can. The remaining points depend on the hosting block, Japanese pages, original content and outside mentions.

### Fixed since the second audit

- Japanese 上場 (stock-exchange listed) corrected to 掲載
- "Ranked No. 29" removed from the English pages and `llms.txt`
- Bangla section now says MoEWOE approves and OTIT publishes the list
- "16" and "16+" SSW fields changed to 19
- The last "16 Years" heading changed

## 2. Platform breakdown

| Platform | Score | What limits it |
|---|---|---|
| Google AI Overviews / AI Mode | 62 | Googlebot has access. Limited by authority and no Japanese URLs. |
| ChatGPT search | 23 | OAI-SearchBot, which builds its search index, is still blocked. |
| Claude | 33 | ClaudeBot is still blocked; Claude-SearchBot gets through. |
| Perplexity | 56 | Access is fine. No third-party mentions found. |
| Bing Copilot | 56 | Access is fine. Authority is limited. |

## 3. AI crawler access

**Not fixed yet, across all three audits.** `robots.txt` allows every AI crawler, but the server overrides it. Each bot's user-agent string was tested on `/`, `/robots.txt` and `/japan/ssw/`:

| Crawler | robots.txt | Live response |
|---|---|---|
| **GPTBot** | Allowed | **403 on all three** |
| **OAI-SearchBot** | Allowed | **403 on all three** |
| **ClaudeBot** | Allowed | **403 on all three** |
| ChatGPT-User, Claude-SearchBot, Claude-User | Allowed | 200 |
| PerplexityBot, Perplexity-User | Allowed | 200 |
| Googlebot, Bingbot, Applebot, CCBot | Allowed | 200 |

The 403 is a LiteSpeed error page. Nothing in `frontend/public/.htaccess` causes it, so the likely source is a bot rule or firewall at the hosting company.

The test used the bots' names from an ordinary IP address. The access logs will confirm whether the real crawlers get the same response.

**Message to send to the host:**

> Our site sanjanahr.com returns 403 Forbidden to the user agents GPTBot, OAI-SearchBot and ClaudeBot, including on /robots.txt. Please remove these three from any server-level bot blocklist, ModSecurity or firewall rule for our domain. Please also check our access logs for 403 responses to them.

**To check the fix** (should print 200):

```
curl -s -o /dev/null -w "%{http_code}\n" -A "OAI-SearchBot/1.0" https://sanjanahr.com/
```

## 4. llms.txt

Present, live and well formed. Google Search ignores this file, and no major AI provider has confirmed using it. The facts in it have been corrected.

## 5. Brand mentions

| Source | Finding |
|---|---|
| OTIT list, technical intern training | **Listed.** [List dated 6 Oct 2026](https://www.otit.go.jp/upload/docs/261006_BGD.pdf), No. 29, BGD000036, RL-711 |
| OTIT tentative list, ESD | **Listed.** [List dated 6 Oct 2026](https://www.otit.go.jp/upload/docs/261006_BGD_ESD_ZANTEI.pdf), No. 29 of 97 |
| Web search, two brand queries | No pages about the company found |
| LinkedIn, YouTube, Facebook, Reddit, Wikipedia | None found in search. The site links to none, and its schema has no `sameAs`. |

This was a light search, so profiles may exist that it missed. If you have them, link them from the footer and schema.

The official listing is the strongest trust signal available. It is now linked from two pages; add the same links to the homepage, About and `/japan-employers/`. The brand searches were not repeated after the first audit.

The contact person on both OTIT lists is Dewan Ataur Rahman. The About page names Md Mizanur Rahman as Managing Director and does not mention Dewan Ataur Rahman. Check whether the OTIT entry or the page is out of date.

## 6. Passage-level citability

### Facts still to correct

| Where | Problem | Change to |
|---|---|---|
| `/japan/ssw/` field list | The text says 19 fields, but the page lists 16 | Add linen supply, logistics warehousing and resource circulation |
| `/japan/ssw/` text | Implies all 19 fields are open now | Say that fields added in January 2026 open only once Japan's [ministry rules are in place](https://www.moj.go.jp/isa/03_00169.html). Check each one's status. |
| `/japan/ssw/` description, site menu | "SSW (i) and SSW (ii) across 19" fields | SSW (ii) is not offered in every field. Say 19 for SSW (i), and check the current SSW (ii) list. |
| `/japan-employers/` | "19 Fields" labelled "SSW & TITP Sectors" | "SSW Fields" |
| `japan/page.tsx:67` | "under OTIT approval (BGD000036)" | "approved by MoEWOE and listed by OTIT (BGD000036)" |
| `layout.tsx:18, 36` | "OTIT-approved" in keywords and social preview text | "OTIT-listed" |
| `ethical-recruitment/page.tsx:10` | "OTIT approved BGD000036" | "OTIT listed BGD000036" |
| `sending-organization-bangladesh/page.tsx:12` | "OTIT approval" in the description | "OTIT listing" |

**Clear the saved Japanese text.** Visitors' browsers store translations, and stored text overrides the corrected dictionary. Anyone who viewed the Japanese version while 上場 was live may still see it. Change `sanjana-jp-cache-v2` to `sanjana-jp-cache-v3` in `frontend/src/lib/i18n.tsx:11`.

Two claims need your confirmation:

- **25+ years.** The site previously said 16+ in most places. Keep 25 only if you can document it, and state the founding year. The change was also applied to Md Mizanur Rahman's personal experience, so check that separately.
- **SSW requirements.** The OTIT lists cover technical interns and ESD, not SSW. Confirm the SSW rules with MoEWOE before describing them.

### Page by page

| Page | Citability | Note |
|---|---|---|
| `/sending-organization-bangladesh/` | Good | Best page: sourced and consistent in English and Bangla |
| `/japan/ssw/` | Fair | Useful requirements, but the field list is incomplete, with no sources, dates or fees |
| `/japan/titp/` | Good | Dated ESD answer with a source. Could go deeper on fees and eligibility. |
| `/about/`, `/services/`, `/training/` | Weak | General claims with no numbers |
| `/ethical-recruitment/` | Weak | Promises transparency on fees but gives no amounts |

## 7. Server-side rendering

All 21 public pages are static HTML, so crawlers can read them without JavaScript. The homepage FAQ and the redirects are fixed.

One gap remains. The Japanese translation runs in the browser and has no URL of its own, so search engines and AI crawlers only see English. Japanese employers searching in Japanese are unlikely to find the site.

## 8. Top 5 highest-impact changes

1. **Unblock GPTBot, OAI-SearchBot and ClaudeBot** at the host (section 3). No edit to the pages can make up for this.
2. **Create real Japanese pages** at `/ja/`, with human-checked translation and hreflang tags.
3. **Publish a full ESD page** before 1 April 2027: what changes from TITP, who can apply, and fees.
4. **Finish `/japan/ssw/`**: complete the field list, show which fields are open, link the official source and show an updated date.
5. **Build outside evidence**: real company profiles on LinkedIn, Facebook and YouTube, linked from the site and schema.

## 9. Schema recommendations

| Issue | Fix |
|---|---|
| Organization has no `sameAs` | Add your real social profiles only |
| The three managers have no markup | Add `Person` for each, with job title and a profile link |
| The agriculture `JobPosting` has 0 openings | Remove the markup. It is an interview registration, not an open job. |
| The construction `JobPosting` has no salary or end date, and joins two locations as "Tokyo & Hyogo" | Split it into three jobs, each with one location. Add `validThrough`, and `baseSalary` where the pay is confirmed. |
| Sitemap gives every main page the same date | Use each page's real last-changed date |

Schema helps machines identify the company, but it will not earn AI citations by itself.

## 10. Content rewrites

These drafts use facts checked for this report. Confirm them internally before publishing.

The sending-organization answers (English and Bangla) and the ESD section are live. Remaining rewrites:

**`/japan/ssw/`, opening answer:**

> Specified Skilled Worker (SSW, 特定技能) is a Japanese work status for people who pass a skills test and a Japanese language test. SSW (i) allows up to five years in total. Japan's Cabinet set 19 SSW fields in January 2026 and revised the policy on 15 December 2026. Newly added fields open only once the ministry rules for each are in place.

**Japanese credential line** (have a native speaker check it):

> バングラデシュ政府認定送出機関（RL-711）・OTIT送出機関リスト掲載（BGD000036）

**Add a comparison table to `/japan/`:** TITP, ESD, SSW (i) and SSW (ii), by purpose, length of stay, language level, skills test, family permission and changing employer. Source each row from the Immigration Services Agency.

**Publish information only you have.** This is the content AI answers cannot get elsewhere:

- A dated fee table showing what a worker pays, what the employer pays, and what is free
- Workers sent per year, by field
- Exam pass rates at the training center
- Typical time from interview to departure
- Interviews with workers now in Japan, with their consent, also published on YouTube

**Dates and authorship:** show a visible "last updated" date and a named reviewer on the SSW, TITP and sending-organization pages. Change the date only when the content changes.

## What was not checked

- Server logs, Search Console and analytics
- Actual citations inside ChatGPT, Perplexity or Google AI answers
- The RL-711 entry in BMET's own licence list; the number was confirmed only through OTIT's lists
