-- CreateEnum
CREATE TYPE "LeadStatus" AS ENUM ('NEW', 'QUALIFIED', 'IN_PROGRESS', 'CLOSED_WON', 'CLOSED_LOST');

-- CreateEnum
CREATE TYPE "LeadPriority" AS ENUM ('LOW', 'MEDIUM', 'HIGH', 'VIP');

-- CreateEnum
CREATE TYPE "CompanySize" AS ENUM ('SMALL', 'MID_MARKET', 'ENTERPRISE');

-- CreateEnum
CREATE TYPE "WhatsAppVolumeBand" AS ENUM ('UNDER_10K', 'FROM_10K_TO_50K', 'FROM_50K_TO_200K', 'ABOVE_200K');

-- CreateEnum
CREATE TYPE "BuyingTimeline" AS ENUM ('ASAP', 'THIS_QUARTER', 'THIS_YEAR', 'EXPLORING');

-- CreateTable
CREATE TABLE "AdminUser" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "hashedPassword" TEXT NOT NULL,
    "name" TEXT,
    "role" TEXT NOT NULL DEFAULT 'ADMIN',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "AdminUser_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AutomationInterest" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "description" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "AutomationInterest_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Lead" (
    "id" TEXT NOT NULL,
    "boothSessionId" TEXT,
    "fullName" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT,
    "companyName" TEXT NOT NULL,
    "country" TEXT,
    "industry" TEXT,
    "companySize" "CompanySize",
    "role" TEXT,
    "whatsAppVolume" "WhatsAppVolumeBand",
    "currentTools" TEXT,
    "painPoints" TEXT,
    "buyingTimeline" "BuyingTimeline",
    "budgetRange" TEXT,
    "isDecisionMaker" BOOLEAN,
    "status" "LeadStatus" NOT NULL DEFAULT 'NEW',
    "priority" "LeadPriority" NOT NULL DEFAULT 'MEDIUM',
    "notesInternal" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Lead_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AutomationInterestOnLead" (
    "leadId" TEXT NOT NULL,
    "automationInterestId" TEXT NOT NULL,
    "importance" INTEGER,

    CONSTRAINT "AutomationInterestOnLead_pkey" PRIMARY KEY ("leadId","automationInterestId")
);

-- CreateTable
CREATE TABLE "LeadNote" (
    "id" TEXT NOT NULL,
    "leadId" TEXT NOT NULL,
    "adminUserId" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "LeadNote_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "AdminUser_email_key" ON "AdminUser"("email");

-- CreateIndex
CREATE UNIQUE INDEX "AutomationInterest_slug_key" ON "AutomationInterest"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Lead_boothSessionId_key" ON "Lead"("boothSessionId");

-- CreateIndex
CREATE INDEX "Lead_status_priority_createdAt_idx" ON "Lead"("status", "priority", "createdAt");

-- CreateIndex
CREATE INDEX "Lead_status_buyingTimeline_idx" ON "Lead"("status", "buyingTimeline");

-- CreateIndex
CREATE INDEX "LeadNote_leadId_idx" ON "LeadNote"("leadId");

-- CreateIndex
CREATE INDEX "LeadNote_adminUserId_idx" ON "LeadNote"("adminUserId");

-- AddForeignKey
ALTER TABLE "AutomationInterestOnLead" ADD CONSTRAINT "AutomationInterestOnLead_leadId_fkey" FOREIGN KEY ("leadId") REFERENCES "Lead"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AutomationInterestOnLead" ADD CONSTRAINT "AutomationInterestOnLead_automationInterestId_fkey" FOREIGN KEY ("automationInterestId") REFERENCES "AutomationInterest"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LeadNote" ADD CONSTRAINT "LeadNote_leadId_fkey" FOREIGN KEY ("leadId") REFERENCES "Lead"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LeadNote" ADD CONSTRAINT "LeadNote_adminUserId_fkey" FOREIGN KEY ("adminUserId") REFERENCES "AdminUser"("id") ON DELETE CASCADE ON UPDATE CASCADE;
