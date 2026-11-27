import { biayaBudget2026 } from './biaya-budget-2026'
import { customVsTemplate } from './custom-vs-template'
import { companyProfilePanduan } from './company-profile-panduan'
import { jasaProfesional } from './jasa-profesional'
import { kecepatanWebsite } from './kecepatan-website'

/**
 * Long-form rewrites of the five published articles. The applier script
 * (`src/seed/apply-article-content.ts`) matches by slug and only touches
 * `content` + `readingTime`, so titles, covers, tags and dates in the CMS stay
 * exactly as the editor left them.
 */
export const articleDrafts = [
  biayaBudget2026,
  kecepatanWebsite,
  jasaProfesional,
  companyProfilePanduan,
  customVsTemplate,
]
