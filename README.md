# fairs.acevedomiguel.com

Static placeholder site for independent, flat-fee technical trade-show scouting pages (EN/ES).

## Structure

- `/` — Region hub (`fairs.acevedomiguel.com`)
- `/hk/` — Hong Kong export trade fairs (`HKTDC`, `InnoEX`, `Global Sources`). Supports `?lang=es` for direct Spanish links.
- `/cn/` — Reserved for future Mainland China fairs (not yet created).

## Cloudflare Pages Deployment (Zero Cost)

Connect this GitHub repository in **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**:

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Framework preset | `None` |
| Build command | *(leave empty)* |
| Build output directory | `.` |
| Custom domain | `fairs.acevedomiguel.com` |

No bundler or runtime dependencies are required.

## Public Repository Hygiene

This repository is public. Never commit secrets, tokens, API keys, `.env` files, personal phone numbers, home addresses, private client data, or local AI tooling files/transcripts.
