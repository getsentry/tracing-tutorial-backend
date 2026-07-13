# Sentry Getting-Started Tutorial — Backend Sample

A small Express API used by the [Sentry getting-started tutorial](https://docs.sentry.io/product/sentry-basics/getting-started-tutorial/). It serves four product endpoints consumed by the companion [React frontend](https://github.com/getsentry/tracing-tutorial-frontend), plus a `/products/debug-sentry` route that throws an error you'll wire up to Sentry during the tutorial.

## Run it

Requires **Node 18+**.

```bash
npm install
npm start
```

The server runs at [http://localhost:3001](http://localhost:3001).

## Endpoints

| Path | What it does |
|---|---|
| `GET /` | Hello message |
| `GET /products` | Lists the products route |
| `GET /products/kitten-mittens` | Returns product info |
| `GET /products/doggles` | Returns product info |
| `GET /products/clown-shoes` | Returns product info |
| `GET /products/nonfat-water` | Returns product info |
| `GET /products/debug-sentry` | Throws a sample error |
| `GET /img/*` | Static product images |

## Tutorial steps

Follow the [tutorial](https://docs.sentry.io/product/sentry-basics/getting-started-tutorial/) for the full flow.
