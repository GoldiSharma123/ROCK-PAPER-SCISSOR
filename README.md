# RPS Battle Arena — starter prototype

A responsive front-end prototype for a social Rock Paper Scissors gaming platform.

## Run it
1. Extract the ZIP.
2. Open `index.html` in a modern browser.
3. For best results, use a local web server (for example VS Code Live Server).

## What works in this prototype
- Responsive gaming dashboard and navigation
- Editable display name and avatar selection
- Boy and girl character gallery with All / Boys / Girls filters
- Rock Paper Scissors game against a computer opponent
- Score, match result, coins and win counter
- Friendly, optional challenge prompts
- Animated virtual reactions: kiss, playful punch, hug, laugh, heart and clap
- Sample lobby players, sample leaderboard and invite-code UI
- Safety guidance

## Important: what is not connected yet
The online player list is sample data. This prototype does **not** yet provide real accounts, real matchmaking across devices, persistent chat, voice calls, or a live global leaderboard. The invite code is a demo.

To launch a real multi-user service, connect a backend such as Firebase or Supabase:
- Authentication for accounts
- Realtime database for rooms, matches, chat and presence
- Server-side validation for scores/rewards
- Moderation, reporting, blocking and rate limits
- WebRTC plus signaling and a TURN service for voice calls

Do not publish an open voice/chat system without moderation and privacy controls. Keep dares optional and non-risky. Never ask users to reveal personal details.

## Suggested next build phase
1. Create Firebase project and register a Web app.
2. Add authentication and database rules.
3. Replace sample player data with authenticated presence.
4. Implement room creation and server-validated RPS match state.
5. Add moderated text chat.
6. Add voice only after consent, block/report, and moderation controls are ready.


## Visual Upgrade
- Added original illustrated SVG player avatars with selectable skin tones, hair styles, hair colours, outfit colours and accessories.
- Added an Avatar Studio button; saved custom looks persist in the browser on the same device.
- Updated lobby visuals with richer gradients, glass-style panels and hover/animation effects.
- Sample lobby users are labelled as demo players. This package does not create real online accounts or cross-device multiplayer by itself.

## To publish
Upload the contents of this folder to a static host such as GitHub Pages, Netlify or Vercel. For actual online users, friends, chat, live dares and voice, connect an authentication/database/realtime backend (for example Firebase or Supabase) and a voice service with user consent.


## Winner-picked dare feature
- A match win opens a dare chooser for the winner.
- The winner selects one dare from Funny, Creative, Emoji, Acting or Friendly categories.
- The chosen dare is then shown in the losing-player step, with Accept and Skip choices.
- A preview button is also added to the Challenges area so the flow can be tested without finishing a match.
- Dares are age-appropriate, non-contact and optional.
- This is a front-end demo. To synchronize the winner's choice to a real opponent on another device, connect Firebase/Supabase realtime services and implement player sessions.
