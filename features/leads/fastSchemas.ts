import { z } from "zod";

export const fastLeadSchema = z.object({
  fullName: z.string().min(2, "Name is required"),
  phone: z.string().min(6, "Valid phone required"),
  companyName: z.string().optional(),
  interest: z.enum(["yes", "exploring"]),
});

export type FastLeadInput = z.infer<typeof fastLeadSchema>;
