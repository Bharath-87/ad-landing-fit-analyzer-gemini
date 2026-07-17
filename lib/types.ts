import { z } from "zod";
export const recommendationSchema = z.object({ title:z.string(), impact:z.enum(["High","Medium","Low"]), confidence:z.enum(["High","Medium","Low"]), effort:z.enum(["High","Medium","Low"]), evidence:z.string(), reasoning:z.string() });
export const reportSchema = z.object({
 overallScore:z.number().min(0).max(100), verdict:z.string(), summary:z.string(), strengths:z.array(z.string()).max(5), gaps:z.array(z.string()).max(5), recommendations:z.array(recommendationSchema).max(5),
 trustSignals:z.object({ score:z.number().min(0).max(100), present:z.array(z.string()), missing:z.array(z.string()), assessment:z.string() }),
 messageAlignment:z.object({ score:z.number().min(0).max(100), matches:z.array(z.string()), mismatches:z.array(z.string()) }),
 ctaAnalysis:z.object({ score:z.number().min(0).max(100), current:z.array(z.string()), assessment:z.string() }),
 conversionRisks:z.array(z.object({ risk:z.string(), severity:z.enum(["High","Medium","Low"]), evidence:z.string() })).max(5),
 rewrites:z.array(z.object({ issue:z.string(), heroHeadline:z.string(), heroSubheading:z.string(), cta:z.string() })).max(3)
});
export type AnalysisReport = z.infer<typeof reportSchema>;
export type LandingPage = { url:string; title:string; metaDescription:string; headings:string[]; hero:string[]; ctas:string[]; body:string; images:string[] };