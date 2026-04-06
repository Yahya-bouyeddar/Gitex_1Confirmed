import type {
  BuyingTimeline,
  CompanySize,
  WhatsAppVolumeBand,
} from "@/lib/generated/prisma/client";

export type BoothQualification = {
  companySize: CompanySize | null;
  industry: string;
  role: string;
  whatsAppVolume: WhatsAppVolumeBand | null;
  currentTools: string;
  painPoints: string;
  buyingTimeline: BuyingTimeline | null;
  budgetRange: string;
  isDecisionMaker: boolean | null;
  interestSlugs: string[];
};

export type BoothContact = {
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  country: string;
};

export type BoothFlowState = {
  boothSessionId: string;
  qualification: Partial<BoothQualification>;
  contact: Partial<BoothContact>;
};
