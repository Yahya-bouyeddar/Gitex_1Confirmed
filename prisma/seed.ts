import "dotenv/config";
import bcrypt from "bcryptjs";
import {
  BuyingTimeline,
  CompanySize,
  LeadPriority,
  LeadStatus,
  WhatsAppVolumeBand,
} from "../lib/generated/prisma/client";
import { prisma } from "../lib/prisma";

async function main() {
  const email = process.env.ADMIN_SEED_EMAIL;
  const password = process.env.ADMIN_SEED_PASSWORD;

  if (!email || !password) {
    throw new Error("ADMIN_SEED_EMAIL and ADMIN_SEED_PASSWORD must be set");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  await prisma.adminUser.upsert({
    where: { email },
    update: { hashedPassword },
    create: {
      email,
      hashedPassword,
      name: "GITEX Admin",
      role: "ADMIN",
    },
  });

  const interestsData = [
    {
      slug: "lead-qualification-bot",
      label: "Lead qualification chatbot",
      description:
        "Qualify inbound leads on WhatsApp instead of static web forms.",
    },
    {
      slug: "customer-support-triage",
      label: "Customer support triage",
      description: "24/7 triage, FAQs and smart routing to human agents.",
    },
    {
      slug: "reengagement-campaigns",
      label: "Re-engagement campaigns",
      description: "Win-back flows for inactive or churn-risk customers.",
    },
    {
      slug: "abandoned-cart-recovery",
      label: "Abandoned cart recovery",
      description: "Recover dropped checkouts with conversational WhatsApp flows.",
    },
    {
      slug: "nps-csat-surveys",
      label: "NPS & CSAT surveys",
      description:
        "Capture NPS/CSAT in WhatsApp after purchases or support tickets.",
    },
    {
      slug: "post-purchase-updates",
      label: "Post-purchase updates",
      description:
        "Order status, delivery notifications and cross-sell on WhatsApp.",
    },
  ];

  for (const interest of interestsData) {
    await prisma.automationInterest.upsert({
      where: { slug: interest.slug },
      update: {
        label: interest.label,
        description: interest.description,
        isActive: true,
      },
      create: {
        ...interest,
        isActive: true,
      },
    });
  }

  if (process.env.SEED_DEMO_LEADS === "true") {
    const existing1 = await prisma.lead.findFirst({
      where: { email: "growth@gcc-ecom.com" },
    });
    const demoLead1 =
      existing1 ??
      (await prisma.lead.create({
        data: {
          fullName: "Head of Growth",
          email: "growth@gcc-ecom.com",
          phone: "+971500000001",
          companyName: "GCC Ecom Group",
          country: "UAE",
          industry: "E-commerce marketplace",
          companySize: CompanySize.ENTERPRISE,
          role: "Head of Growth",
          whatsAppVolume: WhatsAppVolumeBand.ABOVE_200K,
          currentTools: "Salesforce, Zendesk, in-house BSP",
          painPoints:
            "Agents overwhelmed, slow first response, no consistent lead qualification on WhatsApp.",
          buyingTimeline: BuyingTimeline.THIS_QUARTER,
          budgetRange: "USD 50k–150k / year",
          isDecisionMaker: true,
          status: LeadStatus.QUALIFIED,
          priority: LeadPriority.VIP,
          notesInternal:
            "Met at GITEX booth. Interested in consolidating automation on 1Confirmed.",
        },
      }));

    const existing2 = await prisma.lead.findFirst({
      where: { email: "product@finxpay.com" },
    });
    const demoLead2 =
      existing2 ??
      (await prisma.lead.create({
        data: {
          fullName: "Product Lead",
          email: "product@finxpay.com",
          phone: "+971500000002",
          companyName: "FinX Pay",
          country: "Saudi Arabia",
          industry: "Fintech wallets",
          companySize: CompanySize.MID_MARKET,
          role: "Product Lead",
          whatsAppVolume: WhatsAppVolumeBand.FROM_10K_TO_50K,
          currentTools: "HubSpot, Intercom, BSP partner",
          painPoints:
            "No unified view of conversations, manual follow-ups, no NPS on WhatsApp.",
          buyingTimeline: BuyingTimeline.THIS_YEAR,
          budgetRange: "USD 20k–60k / year",
          isDecisionMaker: false,
          status: LeadStatus.NEW,
          priority: LeadPriority.MEDIUM,
          notesInternal:
            "Early exploration; wants a pilot on support triage + NPS.",
        },
      }));

    const joinData: { leadId: string; slug: string; importance: number }[] =
      [
        {
          leadId: demoLead1.id,
          slug: "lead-qualification-bot",
          importance: 3,
        },
        {
          leadId: demoLead1.id,
          slug: "reengagement-campaigns",
          importance: 2,
        },
        {
          leadId: demoLead2.id,
          slug: "customer-support-triage",
          importance: 3,
        },
        {
          leadId: demoLead2.id,
          slug: "nps-csat-surveys",
          importance: 2,
        },
      ];

    for (const item of joinData) {
      const interest = await prisma.automationInterest.findUnique({
        where: { slug: item.slug },
      });
      if (!interest) continue;

      await prisma.automationInterestOnLead.upsert({
        where: {
          leadId_automationInterestId: {
            leadId: item.leadId,
            automationInterestId: interest.id,
          },
        },
        update: { importance: item.importance },
        create: {
          leadId: item.leadId,
          automationInterestId: interest.id,
          importance: item.importance,
        },
      });
    }
  }
}

main()
  .then(async () => {
    console.log("Seed complete");
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
