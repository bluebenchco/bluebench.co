# bluebench.co

Static farewell page for Blue Bench Co., on Netlify (project `bluebenchco`). Pushes to `main` deploy to production.

- `public/` is served as-is. There's no build step.
- `/.well-known/webfinger` (`netlify/functions/webfinger.mts`): points `acct:*@bluebench.co` at the Pocket ID issuer (`https://id.bluebench.co`). Tailscale reads it once, when setting up custom OIDC. `ISSUER` must match the `issuer` in https://id.bluebench.co/.well-known/openid-configuration exactly.

## Develop

```sh
netlify dev   # http://localhost:8888
```

## Deploys

Netlify clones the repo with a read-only deploy key, and a GitHub webhook (push events → `https://api.netlify.com/hooks/github`) triggers builds. Both are in the repo's GitHub settings.
