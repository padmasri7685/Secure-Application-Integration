const { z } = require("zod");

const applicationSchema = z.object({
  fullName: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(120),
  phone: z.string().trim().regex(/^[0-9+() -]{7,20}$/),
  internshipId: z.coerce.number().int().positive(),
  resumeUrl: z.string().trim().url().max(300).refine(value => {
    try { return ["http:", "https:"].includes(new URL(value).protocol); }
    catch { return false; }
  })
});

module.exports = { applicationSchema };
