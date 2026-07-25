# Upcoming delivery communication

A full-stack implementation of the personalised upcoming delivery experience. The repository keeps the supplied NestJS backend, adds a responsive React SPA, and shares one runtime-validated API contract between them.

## Run locally

The project supports Node 18 or later and uses Yarn Classic workspaces.

```sh
nvm install
corepack enable
corepack prepare yarn@1.22.22 --activate
yarn install --frozen-lockfile
yarn dev
```

Open the example customer at:

<http://localhost:5173/welcome/ff535484-6880-4653-b06e-89983ecf4ed5>

The API runs at <http://localhost:3000>. Its interactive Scalar reference is available at <http://localhost:3000/docs>, with the OpenAPI document at <http://localhost:3000/openapi.json>.

The frontend development server proxies `/comms` to the local API. Set `VITE_API_URL` when the API is hosted at a different origin.

## Workspace structure

```text
apps/
  api/          NestJS communication API
  web/          React and Vite single-page app
packages/
  contracts/    Shared ts-rest and Zod contract
docs/
  adr/          Architecture decision records
```

The contract package is the source of truth for request parameters, successful responses, and expected errors. NestJS validates its responses against that contract, React Query infers its client types from it, and the OpenAPI document is generated from it.

The API reads and validates `data.json` once through a repository. The delivery service works in integer pence, includes only active cats, and uses `Intl.ListFormat` for customer-facing cat names.

## Useful commands

```sh
yarn dev
yarn test
yarn typecheck
yarn lint
yarn build
yarn format:check
```

## Product behaviour

- `/welcome/:userId` validates the customer ID before requesting the API.
- Loading, malformed link, missing customer, missing upcoming delivery, and network failure states have dedicated UI.
- The delivery actions remain enabled as shown in the supplied design. They display a toast explaining that their workflows are outside this assessment.
- The free gift label is shown only when the delivery total exceeds £120.

## Technical choices

Yarn Classic workspaces provide the small monorepo with shared scripts and dependencies without adding a task runner. Vite and React are sufficient because the requested frontend is an SPA and does not require server rendering.

The project deliberately targets Node 18 compatible versions. With a newer runtime baseline, oRPC would be worth reconsidering for its current integrations. TanStack Start could also be considered for a product that benefits from server functions or rendering, but it would add unnecessary server architecture here.

The frontend uses shadcn components built on Base UI, Tailwind CSS, and a small KatKin-inspired theme. Tests focus on pricing and personalisation rules, API boundaries, frontend state handling, and the enabled action behaviour.

## Further production work

- Replace the file repository with a durable data source and explicit cache policy.
- Add observability, request correlation, and service health checks.
- Serve the web application and API behind a shared origin, or configure a restricted CORS policy.
- Add visual regression and end-to-end coverage for supported browsers.
- Connect the delivery actions to their product workflows.

## Image attribution

The cat photograph is [Maine Coon Cat by Björn Hasslevall](https://commons.wikimedia.org/wiki/File:Maine_Coon_Cat.jpg), used under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
