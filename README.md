# Kinloop - Mobile-first social network preview

Kinloop is the working name for a teen-focused social product concept. This repository contains a responsive React + TypeScript frontend preview. It is not yet a production social network.

## Included
- Responsive desktop and mobile navigation
- Sample community feed with local post creation, likes, search and saved posts
- Interest-based communities with local join/leave interactions
- Shared Moments prompt and sample community collection
- Profile privacy and wellbeing preview
- Short-video preview with native playback controls
- Local-only video selection for testing a clip without uploading it
- Demo video likes and comments that are not sent to a server
- Messaging placeholder that explains required safety controls
- PWA manifest and app icon

## Not connected yet
- No real user registration, age assurance, authentication or database
- No real messaging, public video uploads, video storage, publishing, notifications or moderation service
- A selected video is previewed locally in the browser only; demo likes/comments and report notices are not submitted to a backend
- No Stripe checkout or payment processing
- Demo posts and interactions are held in local app state and reset on refresh

## Safeguarding before a public teen-facing launch
A qualified adult operator, child-safeguarding lead and privacy/legal review are required. Implement age-aware access controls, private-by-default accounts, restricted messaging, blocking, reporting, appeals, trained human moderation and incident response before enabling real user-generated content. Complete applicable child privacy and online-safety assessments for every launch region.

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
```

## Stack
- React 19
- TypeScript
- Vite
- Responsive CSS

Kinloop is a working name only. Check trademark, domain and app-store availability before adopting it commercially.
