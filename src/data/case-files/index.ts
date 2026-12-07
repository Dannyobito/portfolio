import type { CaseFile } from "@/types";
import { tessraos } from "./tessraos";
import { projectNexus } from "./project-nexus";
import { aiSalesManager } from "./ai-sales-manager";
import { acantpay } from "./acantpay";
import { mypraxishub } from "./mypraxishub";
import { fleetManagementSaas } from "./fleet-management-saas";
import { jrbAdminPortal } from "./jrb-admin-portal";
import { tinVerificationPortal } from "./tin-verification-portal";
import { nrsAdminPortal } from "./nrs-admin-portal";
import { confris } from "./confris";
import { otwiseai } from "./otwiseai";
import { marketingAnalyticsSuite } from "./marketing-analytics-suite";
import { obitoPortfolio } from "./obito-portfolio";
import { realEstateMarketplace } from "./real-estate-marketplace";

/** Full write-ups keyed by mission slug. Missions without one stay card-only. */
export const caseFiles: Record<string, CaseFile> = {
  tessraos,
  "project-nexus": projectNexus,
  "ai-sales-manager": aiSalesManager,
  acantpay,
  mypraxishub,
  "fleet-management-saas": fleetManagementSaas,
  "jrb-admin-portal": jrbAdminPortal,
  "tin-verification-portal": tinVerificationPortal,
  "nrs-admin-portal": nrsAdminPortal,
  confris,
  otwiseai,
  "marketing-analytics-suite": marketingAnalyticsSuite,
  "obito-portfolio": obitoPortfolio,
  "real-estate-marketplace": realEstateMarketplace,
};
