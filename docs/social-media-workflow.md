---
name: social-media-workflow
description: >-
  Master end-to-end Social Media workflow skill for Techstarz 101 (techstarz101.com / techstores101.com) and Hermes Agent.
  Covers source ingestion, multi-network copy synthesis, self-hosted Shlink link attribution, dynamic 1080x1080 quote card rendering,
  channel link self-healing on the Hostinger VPS Postiz stack (http://2.25.238.185:4200), immediate/scheduled broadcasting across all 35 platforms
  (Bluesky, Instagram, Facebook, X, TikTok, Reddit, Discord, Threads, YouTube, Pinterest, LinkedIn), pre/post launch checklists, and weekly calendar orchestration.
---

# Social Media End-to-End Workflow (`techstarz101.com` / `techstores101.com`)

## 🎯 Overview
This skill powers the **Social Media** autonomous workflow agent and connects Hermes Agent directly to the 24/7 Postiz stack on Hostinger VPS (`http://2.25.238.185:4200`), Shlink attribution engine (`https://techstarz101.com/go/`), and local model routers.

---

## 🛠️ Integrated Tool Suite

The workflow bundles five production scripts in `scripts/`:
1. `postiz_cli.py`: Multi-channel publisher with per-platform character limits, automated card injection, and zero-failure staging.
2. `link_attribution_engine.py`: Shlink REST API client that generates platform-specific UTM short links (`go.techstarz101.com/<slug>`).
3. `render_social_quote_card.py`: Sub-second 1080x1080 dynamic visual quote card generator for media-mandatory networks.
4. `token_refresh_daemon.py`: Proactive monitor for 60-day Meta/LinkedIn OAuth expiration windows with Telegram alerts.
5. `provision_client_tenant.py`: Turnkey 60-second multi-tenant client onboarding.

---

## 🔁 6-Stage Execution Pipeline

1. **Stage 1: Ingest Source & Extract Hooks**:
   - Extract the core thesis, 3 concrete ROI proof points, and destination CTA URL (`https://techstarz101.com/blueprint`, `/audit`, `/pricing`).
2. **Stage 2: Synthesize Platform-Specific Copy**:
   - **X (`x`) & Bluesky (`bluesky`)**: Punchy hook + core insight + link (`<= 280` chars for X, `<= 300` chars for Bluesky) + optional thread.
   - **LinkedIn / Facebook**: Professional structure: Hook → 5 Solutions → Rules → CTA.
   - **Reddit**: Discussion-driven markdown with sub-community framing (`r/selfhosted`, `r/SaaS`).
   - **Instagram & Threads**: Curiosity hook + bullet points + line breaks + 5-8 targeted hashtags.
   - **Discord & Telegram**: Markdown community announcement with bold headers and action pills.
   - **TikTok & YouTube**: High-CTR title + description + `#shorts`.
3. **Stage 3: Prepare Media & Attribution**:
   - Shorten destination URLs via `link_attribution_engine.py` to `https://go.techstarz101.com/<slug>`.
   - For image-heavy networks (Instagram, Pinterest), automatically synthesize a 1080x1080 quote card via `render_social_quote_card.py`.
4. **Stage 4: Audit & Self-Heal Channels**:
   - Run `python scripts/postiz_cli.py channels`.
5. **Stage 5: Autonomous Dispatch (`now` or `schedule`)**:
   - Run `python scripts/postiz_cli.py post --type now --content "..." --link "..."`.
6. **Stage 6: Verification & Telemetry**:
   - Confirm returned Postiz post IDs and public platform URLs.

---

## 📖 Master Article: How Social Media Automation Keeps Multi-Channel Tech Launches Running Smoothly

Managing launches, updates, and daily content across X, Instagram, TikTok, YouTube, Discord, Reddit, Facebook, and Threads quickly turns into repetitive copy-pasting. A dedicated social media automation tool turns that fragmented routine into a single, repeatable workflow.

### What Social Media Automation Actually Solves
- **One Calendar, Many Channels:** Plan and queue posts across connected social profiles from a single calendar view instead of jumping between separate dashboards.
- **Platform-Specific Tailoring:** A short update on X or Bluesky reads differently than a structured post on Reddit, a visual drop on Instagram, or a video share on YouTube. Good automation lets you start from one core idea and adjust the copy, media, or platform settings before publishing.
- **Consistent Cadence Without Burnout:** Batching drafts in advance, scheduling peak times, and setting up recurring or evergreen queues keeps channels active even during busy release weeks.
- **AI Assistance + Human Review:** AI assistants can help brainstorm captions, adapt formats, or draft replies, while keeping a human in the loop ensures tone, accuracy, and brand voice stay intact.
- **Built-In Tracking:** Reviewing engagement, reach, and click-through performance in one place makes it easier to spot which formats and channels drive real traffic.

### Connecting and Configuring Channels in Postiz
In Postiz, each connected profile or destination is managed as a channel—such as one X account, one YouTube channel, one TikTok profile, or one Discord server. From the sidebar, clicking **Add Channel** walks you through authorization (typically via OAuth or platform credentials, depending on whether you are using Postiz Cloud or a self-hosted instance where provider API keys are configured). Once linked, each platform brings its own publishing controls into the composer:

- **YouTube:** Requires a video title and privacy setting (and supports metadata like tags or playlists), so your upload is properly labeled before it hits the calendar.
- **TikTok:** Handles short-form video scheduling alongside TikTok-specific options such as privacy controls and interaction settings like duets or stitches.
- **X:** Supports standalone posts as well as multi-post threads and reply settings, making it easy to break a launch update into a sequence.
- **Discord:** Authorizes the Postiz bot into your server via OAuth so you can target specific text, announcement, or forum channels directly from the calendar, complete with message formatting, media, and scheduled send times.

Because Postiz lets you write in a shared **Global** tab and then unlock individual channel tabs, you can customize captions, mentions, or attachments for X or Discord without breaking what you set up for YouTube or TikTok. You can also save recurring channel combinations as **sets** and define default time slots so routine launches go out cleanly.

### Smart Rules for Automating Without Losing Your Voice
- **Automate the repetitive mechanics:** Scheduling, cross-channel queueing, recurring updates, and basic reporting save the most time.
- **Keep nuanced conversations human:** Product support questions, complaints, and community discussions still benefit from real human judgment—or fast routing to the right person.
- **Audit and refine:** Check which posts earn clicks and replies so your scheduled queue improves over time rather than running on autopilot blindly.

---

## 🚀 Platform-Native Content Pack & Adaptations

### 1. X Thread (Multi-Post Sequence)
- **1/6:** Shipping a tech drop or update shouldn't mean copy-pasting the same link across 8 tabs until your eyes blur.  
  Here's how a unified social media automation workflow (like Postiz) keeps multi-channel launches fast without sounding robotic:
- **2/6:** Start with one calendar instead of jumping between separate dashboards.  
  Queue launches, batch drafts ahead of release week, lock in peak time slots, and keep channels active without burning out during crunch time.
- **3/6:** A Discord ping, a YouTube title, a TikTok hook, and an X thread all need different framing.  
  Start in a Global draft, then unlock individual channel tabs to tailor captions, media, privacy settings, threads, or Discord channels before anything goes live.
- **4/6:** Connect once, publish cleanly:  
  • YouTube: titles, metadata & privacy settings  
  • TikTok: short-form video scheduling & interaction controls  
  • X: standalone posts + multi-post threads  
  • Discord: bot OAuth straight to target text or announcement channels
- **5/6:** Use AI to speed up drafting and formatting—never to replace judgment.  
  Automate the scheduling mechanics, save channel sets for repeat launches, and keep real humans on support, replies, and community nuance.
- **6/6:** Automation isn't "set it and forget it." Audit what actually gets clicks and replies so your queue sharpens every week.  
  Full breakdown on techstores101.com & techstarz101.com—how are you handling multi-channel launches right now?

### 2. Companion Threads Post
> Copy-pasting launch updates across X, YouTube, TikTok, and Discord is one of the fastest ways to lose momentum during a release.  
>  
> A solid social media automation setup fixes the busywork while keeping each platform native:  
> • Plan and schedule from one calendar instead of bouncing between apps  
> • Draft once, then unlock channel tabs to adjust copy, threads, metadata, or Discord channels per destination  
> • Save repeat channel sets and default time slots so routine drops stay consistent  
> • Let AI assist with drafts, keep humans on real conversations, and check which formats actually drive clicks  
>  
> More on building a calmer multi-channel workflow at techstores101.com. What's the biggest bottleneck in your publishing routine right now?

### 3. LinkedIn Post (Operators, Founders & Systems Builders)
> Shipping a new tool, store update, or feature drop shouldn't mean burning an hour copy-pasting the same announcement across half a dozen platforms.  
>  
> When you run multi-channel launches—across X, Threads, YouTube, TikTok, Discord, Reddit, or Facebook—the bottleneck usually isn't coming up with an idea. It's the operational friction of adapting it everywhere without losing consistency or sounding automated.  
>  
> A practical social media automation workflow solves the mechanics while keeping human judgment in the loop:  
>  
> 1️⃣ **Centralize the calendar:** Plan upcoming launches, batch drafts ahead of release week, and see your full cadence in one view instead of hopping between tabs.  
> 2️⃣ **Customize per channel:** Draft from a shared core update, then unlock individual channel tabs to tailor titles, threads, privacy settings, video hooks, or Discord announcements for how each platform actually works.  
> 3️⃣ **Save repeatable setups:** Reuse channel combinations and scheduled time slots for recurring drops so routine publishing doesn't eat focus time.  
> 4️⃣ **Pair AI drafting with real review:** Use AI to speed up formatting and variations, keep real people on replies, support, and nuance, and audit click-throughs so your queue improves over time.  
>  
> Automation works best when it removes repetitive busywork—not when it replaces real engagement.  
>  
> Full breakdown on techstores101.com & techstarz101.com. How do you structure your release cadence across channels without letting social updates slow down shipping?  
>  
> `#WorkflowAutomation #ContentOperations #TechLaunches #SocialMediaStrategy #ProductMarketing`

### 4. Reddit Community Post
> **Title:** How I cut down the busywork of posting tech updates across multiple channels without sounding like a bot  
> **Subreddits:** `r/selfhosted`, `r/SaaS`, `r/automation`  
>  
> When you're pushing out updates, demos, or store/product drops across a mix of platforms—like YouTube, TikTok, X, Threads, Discord, and Reddit—the manual copy-pasting and reformatting gets old fast. At the same time, blasting the exact same copy-pasted promo everywhere usually gets ignored or downvoted.  
>  
> A setup that's worked well for keeping things organized without turning every post into generic spam:  
>  
> 1. **One calendar for batching and timing:** Drafting ahead of a launch and locking in slots in a single calendar view keeps things moving when you're actually focused on building or shipping.  
> 2. **Shared draft, per-channel tweaks:** Start with the core announcement, then adjust per platform—YouTube needs clear titles and privacy settings, TikTok needs short-form framing, X works better broken up or tightened, and Discord needs to land in the right server channel.  
> 3. **Repeat queues for evergreen stuff, manual touch for real talk:** Recurring slots are fine for steady tips or reminders, while questions, feedback, and actual discussions still need real human replies.  
> 4. **Check what actually brings people in:** Track which posts get real clicks and conversations rather than letting an unreviewed queue run forever.  
>  
> I put together a fuller write-up on techstores101.com covering channel setup and weekly scheduling. Curious how others here handle multi-platform posting—do you batch everything in a scheduler, or post mostly on the fly?

### 5. 45-Second Video Script: Multi-Channel Launch Automation
- **Target Runtime:** 45 seconds (~110 words spoken)  
- **Pacing & Style:** Calm, clear, charismatic voiceover with quick UI cuts, calendar highlights, and vertical 9:16 or widescreen B-roll.

| Time | Visual / On-Screen Cue | Voiceover |
| :--- | :--- | :--- |
| **0:00–0:08** | Fast cut of multiple browser tabs and copy-paste chaos, snapping to one clean calendar view. | *Launching across multiple channels shouldn't mean copy-pasting the same update until your eyes blur.* |
| **0:08–0:18** | Highlight a single weekly calendar with scheduled slots and reusable channel sets. | *With social media automation, you plan from one calendar, batch drafts ahead of release week, and lock in your best time slots.* |
| **0:18–0:28** | Show a shared draft unlocking individual channel tabs for X, YouTube, TikTok, and Discord. | *Start with one core post, then unlock individual tabs so YouTube titles, TikTok clips, X threads, and Discord announcements fit each platform.* |
| **0:28–0:38** | Show AI draft assistance alongside reply notifications and a quick clicks-and-reach check. | *Let AI speed up drafting, save recurring setups, keep real humans on replies, and check what actually earns clicks.* |
| **0:38–0:45** | Clean end card featuring techstores101.com and TechStarz101. | *Automate the busywork so every launch stays sharp. Read the full guide at techstores101.com.* |

### 6. 15-Second B-Roll Shot List
| Time | Shot / Visual Action | Framing & Pacing | Purpose |
| :--- | :--- | :--- | :--- |
| **0:00–0:03** | **Tab & Copy-Paste Chaos:** Quick snap-zoom across cluttered social tabs, drafts, and copy-paste actions before whipping into a clean calendar view. | Fast whip-pan / screen push, 3s | Sets the multi-channel friction hook immediately. |
| **0:03–0:06** | **Unified Weekly Calendar:** Smooth pan across a color-coded weekly schedule showing queued posts and time slots locked in across days. | Medium screen pan, 3s | Visualizes central planning and batching ahead of launch week. |
| **0:06–0:09** | **Channel Tab Customization:** Close-up of a shared draft expanding into distinct channel controls for YouTube, TikTok, X, and Discord. | Tight UI focus cut, 3s | Shows platform-specific tailoring without starting from scratch. |
| **0:09–0:12** | **Human Review & Engagement:** Hands at keyboard/trackpad reviewing a draft and answering a live reply or comment notification. | Over-the-shoulder / desk close-up, 3s | Reinforces AI speed paired with human judgment and real replies. |
| **0:12–0:15** | **Brand & Site Lockup:** Clean end-frame transition landing on techstores101.com and TechStarz101 with a calm, high-contrast title card. | Smooth settle / hold, 3s | Anchors the call to action and domain recall. |

### 7. YouTube Video Metadata, Chapters & Pinned Comment
- **Title:** How Social Media Automation Streamlines Multi-Channel Tech Launches | techstores101.com  
- **Description:**  
  Stop burning launch hours copy-pasting the same announcement across every social platform. In 45 seconds, see how a unified social media automation workflow helps you batch drafts on one calendar, tailor posts per channel (YouTube, TikTok, X, Discord, and more), pair AI drafting with real human review, and track what actually drives clicks.  
  Read the full guide and setup walkthrough at https://techstores101.com  
  Explore more automation & AI workflows at https://techstarz101.com  
  `#TechStores101 #TechStarz101 #SocialMediaAutomation #MultiChannelMarketing #ContentWorkflow #TechLaunches`
- **Video Chapters:**  
  `0:00 Multi-Channel Launch Friction`  
  `0:08 One Calendar & Scheduled Slots`  
  `0:18 Per-Channel Customization`  
  `0:28 AI Drafting, Replies & Clicks`  
  `0:38 Full Guide at techstores101.com`
- **Pinned Comment:**  
  *Want the full breakdown on setting up a cleaner multi-channel launch workflow—from one shared calendar to per-channel tweaks, human reply routing, and tracking real clicks? Read the guide at techstores101.com and explore more automation & AI workflows at techstarz101.com. Which channel takes you the longest to format before a launch—YouTube, TikTok, X, or Discord?*
- **End-Screen Call to Action:**  
  *Spoken / On-Screen:* "Automate the busywork, keep your voice sharp, and read the full guide at techstores101.com—or subscribe for more TechStarz101 automation workflows."  
  *Placement:* Subscribe button on one side, Next Video/Playlist card on the other without obscuring domain text.

### 8. Short-Form Video Captions (TikTok & Instagram Reels)
- **TikTok Caption:**  
  Stop copy-pasting launch updates across every tab. Batch on one calendar, tailor per channel, keep real humans on replies, and check what actually gets clicks. Full breakdown at techstores101.com.  
  `#TechStores101 #TechStarz101 #SocialMediaAutomation #TechLaunches #ContentWorkflow #CreatorTools`
- **Instagram Reels Caption:**  
  Less copy-pasting, sharper launches. Plan from one calendar, customize per platform, pair AI drafts with human replies, and track real clicks—full guide at techstores101.com.  
  `#TechStores101 #TechStarz101 #SocialMediaAutomation #ContentStrategy #TechLaunches #WorkflowAutomation`

### 9. Launch Announcement Email
- **Subject:** Stop copy-pasting launches across every social tab — new guide on techstores101.com  
- **Preview Text:** How one calendar, per-channel tweaks, and human review keep multi-platform releases moving fast.  
- **Body:**  
  Hey there,  
  When you are shipping updates, product drops, or new guides across X, Threads, YouTube, TikTok, Instagram, Facebook, Reddit, Discord, and Bluesky, the manual copy-pasting adds up fast—and blasting the exact same post everywhere rarely lands well.  
  We just published a practical breakdown on techstores101.com on how a unified social media automation workflow keeps multi-channel launches moving smoothly without sounding robotic:  
  • **Plan from one calendar:** Batch drafts ahead of release week, lock in time slots, and reuse channel combinations instead of jumping between separate dashboards.  
  • **Tailor per channel:** Start with one core update, then unlock individual channel tabs so YouTube titles, TikTok clips, X threads, and Discord announcements fit each space.  
  • **Keep humans in the loop:** Use AI to speed up drafting and formatting, keep real people on replies and community discussions, and check which posts actually drive clicks.  
  Read the full walkthrough on techstores101.com, and explore more automation and AI workflows at techstarz101.com.  
  What's the biggest bottleneck in your publishing workflow right now—batching drafts ahead of time, adapting copy per platform, or tracking what actually gets clicks?  
  — TechStarz101 (techstarz101.com)

---

## 📅 Structured Weekly Posting Schedule Template (Postiz Calendar)

Queue directly inside [Postiz Calendar](http://2.25.238.185:4200/launches) across your connected channels (`Techstarz 101 (X)`, `Techstarz 101 (Threads)`, `Techstarz 101 (YouTube)`, `Techstarz 101 (TikTok)`, `Techstarz 101 (Instagram)`, `Techstarz 101 (Facebook Page)`, `Techstarz 101 (Reddit)`, `Techstarz 101 (Discord)`, `techstarz on Bluesky`):

| Day | Focus & Slot | Channels & Cadence |
| :--- | :--- | :--- |
| **Monday** | **Launch & Workflow Kickoff** — Core release note, automation tip, or build update (10:00 AM CST) | X thread + Threads, Bluesky, Facebook Page, and Discord announcement |
| **Tuesday** | **Short-Form Demo & Clip** — Quick walkthrough or vertical video clip (02:00 PM CST) | TikTok, YouTube Shorts, and Instagram Reels |
| **Wednesday** | **Deep Dive / How-To** — Practical guide or setup breakdown (11:00 AM CST) | techstores101.com post + Reddit community share + X summary |
| **Thursday** | **Tool & Stack Spotlight** — Highlight a workflow integration or feature (01:00 PM CST) | Threads, Bluesky, X, and Discord discussion prompt |
| **Friday** | **Weekly Recap & Wins** — Round up what shipped, what worked, and upcoming drops (03:00 PM CST) | Facebook Page, Instagram, X, and Discord |
| **Saturday** | **Evergreen / Batch Queue** — Pre-scheduled tips, FAQs, or recurring promos (07:00 PM CST) | *Repeat Post Every...* queue across Threads, Bluesky, and X |
| **Sunday** | **Prep & Queue Day** — Batch drafts, upload media, and lock next week's slots (No auto-publish) | Drafts saved in Postiz Calendar; human review & scheduling |

### How to Run This in Postiz Calendar:
1. **Batch on Sunday, unlock per channel:** Write the core idea in the shared editor first, then unlock individual channel tabs so Threads stays conversational, X uses threads or tight hooks, and Discord posts land in the right server channel.
2. **Use recurring queues for evergreen items:** Use *Repeat Post Every...* sparingly for timeless tips or recurring weekly reminders, and leave Sundays open so you aren't publishing unreviewed auto-posts over the weekend.
3. **Keep a buffer for real drops:** Leave open capacity around major techstores101.com releases so urgent updates don't collide with routine scheduled posts.

---

## 🔍 Pre-Launch Review Checklist & Post-Launch Metrics Routine

### Quick Pre-Launch Review Checklist
1. **Channel & Destination Accuracy:**
   - Confirm the post is mapped to the intended channel (X, Threads, YouTube, TikTok, Instagram, Facebook Page, Reddit, Discord, Bluesky).
   - Verify the exact target Discord channel or subreddit.
   - Verify tailored overrides on unlocked tabs.
2. **Media, Metadata & Links:**
   - Confirm images, 9:16 vertical video clips, or quote cards are attached, properly cropped, and free of awkward cuts or audio issues.
   - Check required fields like YouTube titles, tags, playlists, and TikTok interaction settings (duet/stitch/comment).
   - Test URLs (including `techstores101.com` and `techstarz101.com` links), check UTM/short links (`go.techstarz101.com/<slug>`), and confirm @handles match each platform.
3. **Timing, Tone & Human Touch:**
   - Verify date, time zone (CST), and spacing against other queued posts.
   - Read lines aloud to ensure natural tone, and assign a team member for reply duty.

### Quick Post-Launch Metrics Check Routine
- **Same-Day Check (2–4 Hours After):** Confirm delivery across target channels/rooms, reply to early comments/questions, and fix any broken links immediately.
- **48-Hour Check (Clicks & Reach):** Compare total impressions against link clicks via Shlink attribution. Identify which hook or format (short-form clip vs thread vs how-to) earned real traffic.
- **Weekly Friday Rollup (15 Minutes):** Roll up top 2-3 winners into the Sunday batching queue, trim low-signal time slots, and verify Telegram error logs.

### Weekly Performance Review Scorecard Template
```markdown
Weekly Social Media Review (techstores101.com / techstarz101.com)
Week Of: November 15–21, 2026 (CST)

1. Channel Scorecard:
- X & Bluesky:        Reach: ___ | Clicks: ___ | Replies: ___ | Notes: ___
- Threads & Instagram: Reach: ___ | Clicks: ___ | Replies: ___ | Notes: ___
- YouTube & TikTok:   Views: ___ | Clicks: ___ | Comments: ___ | Notes: ___
- Discord & Reddit:   Views: ___ | Clicks: ___ | Replies: ___ | Notes: ___
- Facebook Page:      Reach: ___ | Clicks: ___ | Replies: ___ | Notes: ___

2. Key Takeaways & Adjustments:
- Top Click Driver: [Post / format / channel override that sent the most real traffic]
- Best Conversation Starter: [Topic that generated highest organic discussion]
- Queue & Reliability Check: [Failures, timing adjustments, or retired slots]
```

---

## 💡 5 Evergreen Social Media Post Ideas for techstores101.com

1. **The "One Core Idea, Five Native Formats" Breakdown:**
   - *Angle:* Show how a single product drop turns into a tight X thread, conversational Threads post, 9:16 vertical hook, structured Reddit discussion, and Discord announcement.
   - *Primary Channels:* X, Threads, Reddit, Discord.
2. **Sunday Batching vs. Mid-Week Launch Chaos:**
   - *Angle:* Contrast scrambled launch-day posting against Sunday batching with pre-set channel sets and time slots.
   - *Primary Channels:* X, Bluesky, Threads, TikTok/YouTube.
3. **Why Automation Should Stop at the Reply Box:**
   - *Angle:* The clear boundary between automating mechanics (scheduling, queues) and keeping humans on product support and real community conversations.
   - *Primary Channels:* Threads, X, Reddit, Discord.
4. **Channel Setup Gotchas That Break Launches:**
   - *Angle:* Small platform details that trip up cross-posting (YouTube titles, TikTok privacy toggles, vertical 9:16 safe zones, Discord bot roles).
   - *Primary Channels:* YouTube, TikTok, Instagram, techstores101.com.
5. **Reach vs. Real Clicks: What to Check 48 Hours After a Drop:**
   - *Angle:* Why viral views don't always equal qualified traffic, and how to audit Shlink UTM attribution to refine next week's queue.
   - *Primary Channels:* X, Bluesky, Facebook Page, techstores101.com.

---

## 🏷️ SEO Metadata & Taxonomy

- **SEO Title:** How Social Media Automation Keeps Multi-Channel Tech Launches Running Smoothly
- **Meta Description:** Learn how a unified social media automation workflow streamlines multi-channel publishing, channel configuration, and weekly scheduling for tech launches without losing your brand voice.
- **Tags & Keywords:** `social media automation`, `multi-channel publishing`, `content scheduling`, `Postiz`, `social media calendar`, `tech launches`, `workflow automation`, `cross-platform marketing`, `TechStores101`, `TechStarz101`

---

## 💻 CLI Quickstart

```powershell
# 1. Audit connected channels
python scripts/postiz_cli.py channels

# 2. Publish multi-channel launch post with automatic Shlink attribution and auto quote-card
python scripts/postiz_cli.py post `
  --type now `
  --content "Managing launches across X, Instagram, TikTok, YouTube, Discord & Reddit is copy-paste chaos. A single sovereign calendar turns fragmented routines into 1 repeatable workflow—tailoring copy per platform without SaaS bloat." `
  --title "How Social Media Automation Keeps Multi-Channel Tech Launches Running Smoothly" `
  --link "https://techstores101.com" `
  --thread "Automate the repetitive mechanics (queues, UTM links). Keep conversations human. Full blueprint: https://techstarz101.com/blueprint" `
  --platforms "x,bluesky,linkedin,facebook,reddit,discord,threads"
```
