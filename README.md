> 📊 **free trading signals — daily picks** · [daily picks](https://194-242-56-10.sslip.io/m/gh)

# Arbijuie Frontend

Telegram Mini App UI for the arbitrage screener.

Documentation is in **[docs/](docs/index.md)** (table of contents). This repository contains only the frontend; runtime and API docs live in [arbijuie/backend](https://github.com/arbijuie/backend).

## Quick start

```bash
pnpm install
cp .env.local.example .env.local
pnpm dev
```

Default URL: `http://localhost:5173`

Minimal `.env.local`:

```bash
VITE_ARB_API_URL=http://127.0.0.1:8000
VITE_ARB_WS_URL=
VITE_ARB_TELEGRAM_SESSION_HEADER_NAME=X-Arb-Telegram-Session
```

Leave `VITE_ARB_WS_URL` empty to derive the WebSocket URL from `VITE_ARB_API_URL`. Values prefixed with `VITE_` are bundled into the browser, so do not put secrets there.

## Navigation

The bottom menu is rendered via `OperatorLayout`:

- Default bar: **Deals · Stats · Backtest · More**
- Live-entry bar: **Deals · Auto · Stats · Backtest · More**

Settings under More: **Display & alerts** (`/settings/display-alerts`) provides trading style presets with meaning-grouped personal fields—except for the five Deals knobs score / hold / order / slip / max diff APR—plus notifications and hidden deals. **Fees & venues** (`/settings/fees-venues`) shows last-pass live taker fees, not Settings seeds. **Shared defaults** (`/settings/shared-defaults`) contains the operator's full number set. The five knobs are edited through Deals → For experts. Legacy personal group paths redirect to Display & alerts `#style`. These settings never appear as bar tabs.

Stats (`/learn/statistics`, page title Statistics) is on the primary bar. Legacy `/config` redirects to Shared defaults, and `/settings#style|notifications|hidden-deals` redirects to Display & alerts. Health (`/status`) is under More → Tools and is not a bar tab. Backtest stays on the primary bar. About "Choose in Display & alerts" goes to `/settings/display-alerts`. Operations (`/operations`) is the operator actions/positions/guardrails/snapshot-health surface (renamed from System logs). Execution readiness is `/execution/preflight`.

## Stack

React 19, TypeScript, Vite, SCSS modules, TanStack Query, React Router.

## Quality checks

```bash
pnpm lint
pnpm test
pnpm build
pnpm types:check
pnpm audit:ci
pnpm test:e2e:install
pnpm test:e2e
```

## Links

- [Product and developer guide](docs/guide.md)
- [Public product layer](docs/architecture/public-product-layer.md)
- [UX redesign (historical)](docs/ux-redesign/README.md)
- [Issues](https://github.com/arbijuie/frontend/issues)

---

### 📡 Follow

free trading signals — daily picks → https://194-242-56-10.sslip.io/m/gh
