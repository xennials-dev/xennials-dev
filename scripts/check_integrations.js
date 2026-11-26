const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
async function run() {
  const list = await prisma.integration.findMany();
  console.log(JSON.stringify(list.map(i => ({
    id: i.id,
    name: i.name,
    provider: i.providerIdentifier,
    inBetween: i.inBetweenSteps,
    refresh: i.refreshNeeded,
    disabled: i.disabled,
    tokenExpires: i.tokenExpiresAt
  })), null, 2));
  process.exit(0);
}
run();
