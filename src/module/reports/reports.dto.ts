import { createZodDto } from "nestjs-zod";
import { z } from "zod";

export const ReportDto = createZodDto(
  z.object({
    id: z.string().uuid(),
    title: z.string().min(1).max(255),
    description: z.string().optional(),
    createdAt: z.date(),
    updatedAt: z.date(),
  })
);
