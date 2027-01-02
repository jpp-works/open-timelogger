// Made-up data for development: `pnpm db:seed`. Two accounts, dev@example.test and
// other@example.test, with the password in PASSWORD (it works nowhere else). It deletes
// everything there is: only for a database on this computer.
import "dotenv/config";
import { randomUUID } from "node:crypto";
import { hashPassword } from "better-auth/crypto";
import { sampleState } from "../core/sample";
import { prisma } from "../server/data/db";
import { writeState } from "../server/data/import";

const PASSWORD = "only-for-development-1";

async function createAccount(email: string, { isAdmin = false } = {}) {
  const id = randomUUID();
  const name = email.split("@")[0]!;
  await prisma.user.create({ data: { id, name, email, isAdmin, emailVerified: true } });
  await prisma.account.create({
    data: {
      id: randomUUID(),
      accountId: id,
      providerId: "credential",
      userId: id,
      password: await hashPassword(PASSWORD),
    },
  });
  return id;
}

async function main() {
  const host = new URL(process.env.DATABASE_URL!).hostname;
  if (host !== "localhost" && host !== "127.0.0.1") {
    throw new Error("pnpm db:seed only writes to a database on this computer.");
  }
  await prisma.user.deleteMany();
  const dev = await createAccount("dev@example.test", { isAdmin: true });
  await createAccount("other@example.test");
  await writeState(prisma, dev, sampleState(new Date().toISOString(), "Europe/Lisbon"));
  console.log("Accounts: dev@example.test (administrator, with sample hours), other@example.test.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
