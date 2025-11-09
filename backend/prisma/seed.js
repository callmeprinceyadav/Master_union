import { PrismaClient, Role, ActivityType } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const adminPass = await bcrypt.hash('admin123', 10);
  const managerPass = await bcrypt.hash('manager123', 10);
  const salesPass = await bcrypt.hash('sales123', 10);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: { email: 'admin@example.com', name: 'Admin', password: adminPass, role: Role.ADMIN }
  });

  const manager = await prisma.user.upsert({
    where: { email: 'manager@example.com' },
    update: {},
    create: { email: 'manager@example.com', name: 'Manager', password: managerPass, role: Role.MANAGER }
  });

  const sales = await prisma.user.upsert({
    where: { email: 'sales@example.com' },
    update: {},
    create: { email: 'sales@example.com', name: 'Sales Exec', password: salesPass, role: Role.SALES }
  });

  const lead1 = await prisma.lead.create({
    data: {
      name: 'Acme Corp - John',
      email: 'john@acme.com',
      phone: '+91-9999999999',
      company: 'Acme Corp',
      status: 'NEW',
      ownerId: sales.id
    }
  });

  await prisma.activity.create({
    data: {
      leadId: lead1.id,
      userId: sales.id,
      type: ActivityType.NOTE,
      content: 'Initial discovery call scheduled for tomorrow.'
    }
  });

  await prisma.notification.createMany({
    data: [
      { userId: sales.id, message: `Lead ${lead1.name} created` },
      { userId: manager.id, message: `Team created new lead ${lead1.name}` }
    ]
  });

  console.log('✅ Seed complete. Users: admin@example.com / manager@example.com / sales@example.com');
}

main()
  .catch(e => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
