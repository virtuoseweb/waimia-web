// Rapports PDF des outils gratuits. Point d'entrée serveur : le résultat est TOUJOURS
// recalculé depuis les réponses brutes (src/lib/lead-tools) avant d'arriver ici.
import type { LeadToolResult } from '../lead-tools';
import { renderDiagnosticPdf, DIAGNOSTIC_PDF_FILENAME } from './diagnostic';
import { renderRoiPdf, ROI_PDF_FILENAME } from './roi';
import type { Fini, ReportContext } from './kit';

export { renderDiagnosticPdf, renderRoiPdf };
export type { ReportContext };

export interface RapportPdf extends Fini {
  filename: string;
  /** Où trouver quoi, en une phrase : reprise par l'e-mail qui porte le rapport. */
  depart: string;
}

export async function renderLeadToolPdf(res: LeadToolResult, ctx: ReportContext): Promise<RapportPdf> {
  if (res.tool === 'diagnostic-maturite-ia') {
    return { ...(await renderDiagnosticPdf(res, ctx)), filename: DIAGNOSTIC_PDF_FILENAME };
  }
  return { ...(await renderRoiPdf(res, ctx)), filename: ROI_PDF_FILENAME };
}
