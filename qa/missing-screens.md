# Missing screens inventory (2026-11-27)
Paths are relative to C:\Users\Lopty\Desktop\App\prezlo\client\src. "dead" = label exists but only opens the generic preview.

## 1. Workspace shell (sidebar, header, account)  -> shell-plus.js
- Profile switcher popover (components/workspace-profile-switcher.tsx:45-66; layout.tsx:361): "Your profiles" + count, "Find a profile…" search with clear, list with type label + check, empty state, footer "Add profile" ("For a person, business or tool"). Prototype: dead (data-action="profile-switch").
- Collapse sidebar toggle + icon rail (layout.tsx:348-355; profile-side-menu.tsx:121-131): 68px icon-only mode, remembered. Missing.
- Plan meter card (layout.tsx:416-443): tier name, "Super" badge, Upgrade link, "N of M profiles used" bar, "X credits available", Plan details / Add credits. Missing.
- Invite & earn card (layout.tsx:446-463): "Invite a friend and you both receive 50 Prezlo credits", Copy referral link -> "Link copied" + toast. Missing in sidebar.
- Account row (layout.tsx:469-506): avatar + first name/email, "…" menu: Log out, Settings. Missing.
- Account Settings dialog (layout.tsx:649-713): email, Account ID, Marketing emails opt-out switch, Activity & progress emails opt-out switch, Danger Zone "Delete my account", Cancel / Save preferences. Missing (prototype /app/settings is an unrelated concept form).
- Delete account confirmation (layout.tsx:743-758): "Delete your account?" / "Yes, delete everything". Missing.
- Report a bug: floating button (layout.tsx:563) + dialog (715-741): textarea "What happened? What did you expect instead?", Cancel / Send report. Missing.
- Billing banners (layout.tsx:632-638): overdue "Payment overdue… Pay invoice"; full-page lock "Your {plan} plan is paused" + "Open Plans & billing". Missing (show via a demo toggle, not by default).
- First-run welcome video (components/product-video.tsx:138; layout.tsx:520): "Welcome to Prezlo", video, "Skip for now", once per user. Missing.
- Header "Public profile" link (pages/profile-detail.tsx:6399) -> /verified/:username in new tab. Missing.
- Profile actions "…" menu (profile-detail.tsx:6400-6407): View public profile, "Profile details & performance" toggle, Share AI proof (/proof/:username), Profile settings. Missing.
- Profile pulse panel (profile-detail.tsx:6409-6620): Show/Hide profile pulse; avatar with camera hover upload, name, @handle, industry, location, "Scanning" badge; performance strip (components/profile-performance.tsx): Authority, Impressions, AI visibility, Target ranking, Knowledge base, each opens an evidence dialog (profile-performance.tsx:18); Causality insights. Missing.
- Profile Settings dialog (profile-detail.tsx:6500-6526; dashboard.tsx:1017): Brand settings ("Edit profile brand settings"), Add-on profile + "Cancel Add-on", Danger Zone "Delete Profile". Missing. Delete profile confirmation (6529) with prepaid-slot note; Cancel add-on confirmation (6543 "Keep it" / "Yes, cancel add-on"); "This profile is paused" banner + "Reactivate profile" (6558); "This profile is locked" banner (6624) blurred + "View Plans". Missing.
- Score / ERI: "Your score, explained" (components/RecommendationScoreCard.tsx:183) equation, composition bar, formula legend, raw-points note: inline only. Per-signal "See the calculation" (174): present. "What's moving your score" dialog and ERI trend chart "Underlying ERI" with range pills (profile-detail.tsx:1490, 1521): missing. The founder wants a score bar in the top bar that opens a dropdown/panel with the score formulas.
- Mobile (layout.tsx:573-610): mobile top bar (menu button, "Prezlo", Home, Plans, "+" new profile, Bug, Log out) and a 280px slide-out drawer with close, mode switch and the full sidebar (profile switcher, Command Centre, Setup/Analyze/Optimize, Workspace: Automations, Add-ons, Plans & billing; Community: Forum, Partner Specs; plan meter; invite; account menu). Missing: today Forum, Partner Specs, Automations, Add-ons, Plans and account are unreachable on mobile (bottom bar only).
- Agent-mode mobile drawer (layout.tsx:543-544). Missing.
- Note: the real app has no notifications feature and no desktop top bar; the prototype has a top bar with Ask Devy, bell, avatar. Keep a slim top bar but make it useful: score pill (dropdown with formulas), Public profile link, profile "…" actions, account avatar menu. The bell may show an honest "No notifications" panel.

## 2. Auth, onboarding, add profile  -> auth-flow.js
- Auth page /auth (pages/auth-page.tsx): modes login, register, forgot. Google + LinkedIn OAuth buttons (disabled "not configured" state exists) then "or with email" divider (444-516). Register: first name, last name, email, phone (required), password (min 6, show/hide). Login: email, password, "Forgot password?". Forgot: email, "Send reset link" -> "Check your email" (190). Banners: claim-a-profile, prefilled audit, referral, OAuth error (218-237). Customer-review testimonial panel with dots (422). Footer Help / Privacy / Terms. No magic link. Prototype /login,/signup (app.js auth()) is a concept: replace it.
- Reset password page (pages/reset-password.tsx): new + confirm password, Update password -> "Password updated".
- Email verification gate (components/account-gate.tsx:340): "Check your email", "Resend verification email".
- Mandatory plan picker (account-gate.tsx:200): "Choose your plan", trial copy, phone for OAuth users, discount code, Pro/Growth cards, Start free trial / Subscribe.
- Onboarding survey (account-gate.tsx:420): "A few quick questions", 3 steps (Person / Company / Intent), ~14 fields.
- Post-signup pricing modal (components/signup-pricing-modal.tsx:106): "Choose your plan" / "Get more out of Prezlo". Commitment offer dialog (hooks/use-commitment-checkout.tsx): "Review your commitment offer", "Accept and continue".
- Onboarding wizard /onboard (pages/onboard-ai.tsx, step labels :66): Step 0 "Start with your website" (345): paste links or enter details manually, "Reading your public links" progress, link-match claim box ("is one yours?", That's me / Not mine, Claim sent). Step 1 "Confirm the basics" (385): person/business, business kind (Company/brand, Software/tool, two agency types), name, "How AI will recognise you" aliases, headline, industry, location, "How should we describe you?". Step 2 Brand guidance (523). Step 3 "Your diagnosis" (568): score/100, "Who AI recommends right now", suggested improvements. Step 4 IcpSetup + OnboardingPositioning (components/onboarding-positioning.tsx: "How AI understands you", "Retry perception check", "What should you be known for?"). Step 5 "Customer searches to focus on" (645): add a search, "Edit positioning". Step 6 "A couple last details" (697): show contact, email, phone, availability (Always available / Set hours later / By appointment only). Step 7 "Your workspace is ready" (762): journey progress, Pro/Growth cards or "Open my workspace". Prototype /onboarding/* (app.js onboarding()) is an unrelated concept: replace it with /onboard.
- Add profile routing (layout.tsx:234-250): /onboard, or /?addProfile=true, or "Profile limit reached" toast -> /pricing.
- "Add another profile" paid-slot dialog (dashboard.tsx:988-1012): price label, prepaid / trial / prorated variants, "Add profile, already paid for". "Choose your active profile(s)" after downgrade (dashboard.tsx:943). Change Avatar dialog (dashboard.tsx:1069-1118): preset avatar grid, Upload photo, drag an image.
- Empty dashboard (dashboard.tsx:1135): "Start building your AI presence", Create My Profile. Dashboard banners: Verify your email + Resend (1417), "Free trial · N days left" (1434), "Engine starting up" (1179), "Unlock full AI visibility" (1191).
- Review discovery dialog (dashboard.tsx:335: evidence, Reject / Approve) and "Waiting for your approval" (components/approvals-prompt.tsx:44: "Yes, this is about me" / "Not me, remove").
- Buyer focus first-run dialog (components/icp-setup.tsx:62; profile-detail.tsx:6643) "Open in Setup".

## 3. Dialogs in Setup and Analyze tabs  -> dialogs-analyze.js
- Keyword detail "Activate keyword" (profile-detail.tsx:6963): Monthly Volume, Difficulty. Prototype: dead (real-setup.js tog).
- Scan question detail (profile-detail.tsx:9392) and keyword "What AI said" (9456): prototype rows show "›" doing nothing (AI mentions Query results and Keywords tables, prezlo-real.js).
- Manual keyword check "View platform breakdown" (profile-detail.tsx:10779 kwModal): dead.
- "Analyze this competitor" confirmation (profile-detail.tsx:11809) and competitor detail side panel (11833-12000): avatar, threat level, Scan again, Found for these searches, Seen on, Summary, About, services, Why AI recommends them, shared topics, they cover / you cover, strengths, "Their gaps, your opportunity", posting activity. Missing.
- AI Playbook: per-platform detail (components/AiPlaybookCard.tsx:380) missing; Expert diagnosis (509) inline only. Case detail (PlaybookCases.tsx:60) inline only / dead row buttons; Recommendation detail (NextActions.tsx:40) and brand signal (SentimentResearch.tsx:28) missing. "Your intended positioning" editor (positioning-monitor.tsx:40) missing.
- Profile performance metric evidence dialogs (components/profile-performance.tsx:18): owned by shell-plus, not you.
- Brand voice · Images & documents (profile-ai-assistant.tsx:977) and evidence "Transcript & understanding" (trust-evidence-library.tsx:109). Missing. Trust tools: "Use Prezlo in your tools", "Test the Trust API" (trust-api-connections.tsx:22, trust-api-workbench.tsx:41), "Where your facts are used" / Review content / Content references (trust-content-tools.tsx:30): dead.
- Smaller: "Add Hub numbers" (chatgpt-hub-panel.tsx:126), "Return inputs" (roi-panel.tsx:131). Missing.
- Service add-on prompt "Want us to handle this?" (service-addon-ui.tsx; profile-detail.tsx:6640). Missing.

## 4. Dialogs in Optimize and Command Centre  -> dialogs-optimize.js
- Article row menu (profile-detail.tsx:8742-8772): Read article, View live page, Ask for mentions, LinkedIn share/open, Edit, Delete. Dead ("More actions" fold). Article reader dialog (8789). Dead.
- Content brief / plan item (profile-detail.tsx:9937): inline only.
- Add a signal page, Add a profile link, Add a press mention (profile-detail.tsx:10179, 10193, 10206). Missing.
- Press placement brief "Every business has a story." (profile-detail.tsx:11699): full name, phone, email, company, story. Missing.
- Not enough credits / buy credits (profile-detail.tsx:11752): one-time pack purchase. Missing.
- Profile brand settings / cover designer (profile-detail.tsx:6528; weekly-content-workbench.tsx:91; components/post-cover-designer.tsx): enable branded covers, cover headline, brand colour, display name + logo, cover photo + alt text, customer review quote, design selection (mixed/typography/image-led), template picker, preview, "Use your own image". Missing (founder: "brand guide, deciding your brand imagery").
- Weekly plan dialogs: "Plan your week" (weekly-workspace.tsx:134), task (140), "Review your change" (143): missing; "Growth Agent schedule" (144) + day dialog (activity-calendar-panel.tsx:318): dead; this-week inbox item (this-week-inbox.tsx:67): missing. Content workbench item review/edit (weekly-content-workbench.tsx:79) and connection setup (92): missing.
- Publishing destination dialogs (publishing-channels.tsx:154, 207; account-connections.tsx:55): "Choose a publishing destination", connect form ("Which profiles use this account?", "Only this profile", "What happens when you connect"), "Choose this profile's destination". Missing ("Change destination" is text only).
- Connect AI assistant (ai-connections-card.tsx:263): inline only.
- Website flow: "Questions buyers ask AI", Your pages, Website history, Article publishing, advanced (website-flow.tsx:204-274): inline only. "All backlinks for {domain}" (backlink-discovery.tsx:808): dead. Free backlink site kit (free-backlink-sites.tsx:327).

## 5. Devy, plans, add-ons, community  -> devy-billing.js
- Devy agent rail (profile-ai-assistant.tsx:982-1144): profile dropdown, Growth Roadmap button + dialog (1053), New chat, chat history list, delete with "Delete this chat?" confirmation, "Chat limit reached" and "Daily Diagnose limit reached" notices, floating assistant panel (minimize / fullscreen / restore). No-profile state (agent-mode-host.tsx): "Create a profile to start working with Devy". Prototype /app/agent uses the OLD app.js shell (prezlo-real.js returns _pPrevShell): render Devy inside the new shell (appShell) with its own rail.
- Plans & billing (pages/pricing.tsx): missing "Switch to the free plan?" with keep-one-profile picker (670), "Cancel your subscription?" (690; prototype button dead), "Get started with Enterprise" form (962), outstanding invoices / Pay invoice (subscription-invoices.tsx), "Start paying now".
- Add-ons (pages/addons.tsx): missing "Cancel {name} renewals?" (132), brief form ("Send brief"), "Accept delivery", "Continue checkout".
- Partner Specs (pages/partners.tsx:63): "Clear filters" and empty state missing.
- Forum: "Ask a question" dialog (pages/forum.tsx:374) inline only; question page (pages/forum-question.tsx) missing: answers, accepted answer, replies "Write a reply…", share popover (copy, X, LinkedIn, Facebook) (59), "Your Answer" with "Answer as", Post answer.

## 6. Public pages  -> public-pages.js
- /verified/:username public profile (server-rendered in Prezlo: server/routes/public-profile-pages.ts; linked from profile-detail.tsx:6399, 6402).
- /proof/:username (pages/proof.tsx): AI Mentions / Referrals / Platforms, recent activity, endorsements, "Write an endorsement", "Share your AI recognition".
- /portfolio/:username and /portfolio/:username/blog, /signal/:username/:slug, /a/:slug article page, /experts, /portfolios, /partners.
