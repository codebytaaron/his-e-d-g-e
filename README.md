# His E.D.G.E.

Website for His E.D.G.E., a New Jersey 501(c)(3) nonprofit that educates, guides, and empowers adolescent boys, young men, and their families through health awareness, with a current focus on testicular cancer.

**Live:** [hisedge.org](https://www.hisedge.org)

## Stack

Next.js, React, Tailwind CSS, deployed on Vercel. Every push to `main` deploys.

## Develop

```bash
pnpm install
pnpm dev
```

## Blog

Posts live in `content/posts/` and are published from `/admin`. Production needs these environment variables in Vercel:

- `ADMIN_PASSWORD`: admin login password
- `GITHUB_TOKEN`: token with write access to this repo, used to publish posts

## Contact

hisedgenj@gmail.com
