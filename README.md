# Open Timelogger

A small web app to log your hours by project and know what to invoice: a stopwatch, a price per hour for each billing period, and what each day, week, month and period is worth.

**[Try the demo](https://jpp-works.github.io/open-timelogger/)**: it opens without signing up, with made-up data. Everything stays in your browser.

[![28-second tour of Open Timelogger](docs/images/tour.webp)](https://jpp-works.github.io/open-timelogger/tour.mp4)

[▶ Watch with sound](https://jpp-works.github.io/open-timelogger/tour.mp4)

The interface comes in Portuguese and English, on phones and computers.

> Ideas and bugs are welcome in the [issues](https://github.com/jpp-works/open-timelogger/issues), but there is no promise of replies, deadlines or security updates. Read [Before real use](#before-real-use) first.

## What it does

- **Hours:** start and stop the stopwatch, or write the hours by hand. One stopwatch at a time, and it keeps counting with the page closed. Work that goes past midnight is split by day.
- **Projects:** a code, a name, a colour and the first billing period. Nothing else is needed.
- **Billing periods:** each one has its own start, end and price, all adjustable. The next one can be created by itself. Before a change touches hours already logged, the app shows how many and how the value changes.
- **Invoiced periods** are closed: their hours and price do not change unless you reopen them.
- **Costs** by day, week, month or billing period, with charts, and a CSV file to go with the invoice.
- **Accounts:** by invitation. Each person sees only their own hours, administrators included. Anyone can export everything they have, or delete their account.

The costs of a month, with the hours of each day by project:

![Costs of a month, with the hours of each day by project](docs/images/month-en.png)

Prices are in euros. The seconds of a period are added, rounded to hours with two decimals and then multiplied by the price.

## Only for you, on one Windows computer

The [PC edition](docs/LOCAL.md) opens from a shortcut and keeps the hours in a file, with copies in a folder you choose. No database, no sign-in, no monthly cost.

## Install it on your computer

You need [Node.js 22](https://nodejs.org), [pnpm 9](https://pnpm.io/installation) and [Docker](https://www.docker.com/products/docker-desktop/), which runs the database.

```bash
git clone https://github.com/jpp-works/open-timelogger.git
cd open-timelogger
cp .env.example .env
pnpm install
```

Put a random secret in `BETTER_AUTH_SECRET`, in `.env`:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64url'))"
```

Then start the database, create the tables and the sample data, and run the app:

```bash
pnpm db:up
pnpm exec prisma migrate deploy
pnpm db:seed
pnpm dev
```

Open http://localhost:3002/en and sign in with `dev@example.test` and the password `only-for-development-1`. The app asks for a code: in development no email goes out, and the code is in the last line of `.outbox/emails.jsonl`. The sample account is in Portuguese; you change the language in **Account** (_Conta_).

To run only the demo: `pnpm demo:dev`.

## Before real use

Do your own review first. Some points to know:

- **Emails:** without an email service ([Resend](https://resend.com)) the sign-in codes do not arrive and nobody can sign in.
- **Whoever runs the server** can technically read the database. The app does not show them other people's hours, but the data is not encrypted against them.
- **IP address:** the attempt limits trust the `X-Real-IP` header. Your proxy must replace whatever the visitor sends.
- **Leaked passwords:** when someone chooses a password, the first 5 characters of its hash go to Have I Been Pwned. Never the password.
- **Sample data:** never run `pnpm db:seed` in a real installation: it deletes everything first.

The [hosting guide](docs/HOSTING.md) explains what is needed, the backups and how to restore them. To report a security problem, see [SECURITY.md](SECURITY.md).

## Licence

[MIT](LICENSE): you can use, copy, change and sell it, as long as you keep the copyright notice. The code comes without any warranty. The parts by other authors are in the [third-party notices](THIRD-PARTY-NOTICES.md).
