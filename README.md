# AutoMind Platform

Web app for AutoMind: prepare datasets, train models and publish predictions.

[![Node.js](https://img.shields.io/badge/Node.js-20.9%2B-5FA04E?logo=nodedotjs&logoColor=white)](https://nodejs.org/) [![Next.js](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2FAutoMindML%2Fplatform%2Fmain%2Fpackage.json&query=dependencies.next&label=Next.js&color=000000&logo=nextdotjs&logoColor=white)](https://nextjs.org/)

A user can do these tasks in the app:

- Upload CSV datasets and combine them in a data fusion.
- Clean a dataset and engineer its features from the recommendations of an LLM.
- Train models in a project and predict with them.
- Publish an endpoint with an API key.

## Install

Install these tools first:

- [Node.js](https://nodejs.org/) 20.9 or later
- [pnpm](https://pnpm.io/installation) 12

Then install the packages and generate the database client:

```sh
git clone https://github.com/AutoMindML/platform.git
cd platform
pnpm install --frozen-lockfile
pnpm run db-gen
```

The app also needs two running services:

- SQL Server, with the schema from [AutoMind Core](https://github.com/AutoMindML/core/tree/main/api/create-db).
- The [AutoMind API](https://github.com/AutoMindML/core/tree/main/api), connected to the same database.

## Configuration

Copy the template, and then set each value in `.env`. Git ignores this file.

```sh
cp .env.example .env
```

| Variable | Value |
| --- | --- |
| `NEXT_PUBLIC_NODE_ENV` | `development`, `test` or `production` |
| `DATABASE_URL` | [Connection string](https://www.prisma.io/docs/orm/overview/databases/sql-server) of SQL Server |
| `NEXTAUTH_URL` | Address of the app, such as `http://localhost:3000` |
| `NEXTAUTH_SECRET` | Random string for [NextAuth.js](https://next-auth.js.org/configuration/options#secret), such as the output of `openssl rand -base64 32` |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | OAuth client of Google |
| `FACEBOOK_CLIENT_ID`, `FACEBOOK_CLIENT_SECRET` | OAuth client of Facebook |
| `WKESSO_CLIENT_ID`, `WKESSO_CLIENT_SECRET` | OAuth client of the WKE SSO server |
| `WKESSO_CALLBACK_URL` | `<NEXTAUTH_URL>/api/auth/callback/wkesso` |
| `AUTOMIND_BACKEND_URL` | Address of the AutoMind API |

The app checks these values when it builds and starts. `NEXT_PUBLIC_NODE_ENV` defaults to `development`, and the development server accepts an empty `NEXTAUTH_SECRET`. Any other empty value is an error, also for a sign-in provider that you do not use. Give such a provider any text.

Register `<NEXTAUTH_URL>/api/auth/callback/google` and `<NEXTAUTH_URL>/api/auth/callback/facebook` as the redirect addresses of the OAuth clients.

## Usage

Start the development server:

```sh
pnpm run dev
```

Then open <http://localhost:3000> and sign in.

For production, build the app and start it:

```sh
pnpm run build
pnpm run start
```

## Reference docs

Build the reference of the source code from its comments:

```sh
pnpm run docs
```

Then open `docs-site/index.html`.

## Boundaries

Each shared task has one owner:

| Task | Owner |
| --- | --- |
| Sign users in and create their sessions | This app |
| Check the session of an API request | The AutoMind API, from the `X-User-Id` header |
| Define the database schema | AutoMind Core, in `api/create-db/` |
| Read lists and details from the database | This app |
| Rename projects, datasets and models | This app |
| Process datasets, and train and run models | The AutoMind API |

## License

[MIT](LICENSE). The fonts in `src/app/[lng]/fonts/` have their own license, the SIL Open Font License 1.1.
