/**
 * Human-readable labels for lead emails. Labels only: recipients live in lead.ts.
 *
 * FORM_LABELS: the native forms (homepage scheduler, /contact-us, /careers), keyed by the same
 * route name handleLead() uses. Labels are each field's own on-page label.
 *
 * ELEMENTOR_FORM_LABELS: forms rendered from spec/all-pages-elementor-data.json, keyed by the
 * form element id, which stub-form.tsx sends as `form_el_id` (handleLead strips it before Sheets
 * and email). Take labels from this site's own definitions. Do NOT copy Super Inspector's map:
 * the same ids mean different things there (c58d5de is City here, Zip there).
 */
export const FORM_EL_ID_KEY = "form_el_id";

type Labels = Record<string, string>;

const FORM_LABELS = new Map<string, Labels>([
  [
    "schedule",
    {
      form: "Form",
      name: "Full Name",
      email: "Email",
      phone: "Phone",
      address: "Full Address",
      city: "City",
      state: "State",
      zip: "Zip Code",
      sqftscheduling: "Square Feet",
      inspectionType: "Inspection Type",
      hearAbout: "How did you hear about us?",
      sqft: "Square Feet (pricing slider)",
      yearBuilt: "Year Home Built",
      foundation: "Foundation Type",
      addOns: "Service Add-Ons",
      total: "Total",
    },
  ],
  [
    "contact",
    {
      form: "Form",
      first_name: "First Name",
      last_name: "Last Name",
      email: "Email",
      phone: "Phone",
      message: "Message",
    },
  ],
  [
    "careers",
    {
      form: "Form",
      first_name: "First Name",
      last_name: "Last Name",
      email: "Email",
      phone: "Phone",
      city: "City of Residence",
      state: "State",
      position: "What position are you applying for?",
      acknowledgement:
        "By selecting this checkbox, I acknowledge that all Office positions are in-person (NOT remote):",
      resume: "Resume/CV",
      hear_about: "How did you hear about this job opening?",
      interest: "What about this role interests you?",
      looking_for: "What are you looking for in your next job?",
      know_about: "What do you know about our organization?",
    },
  ],
]);

const ELEMENTOR_FORM_LABELS = new Map<string, Labels>([
  [
    "1e9e6424", // /utilities
    {
      form: "Form",
      name: "Full Name",
      field_7e539c7: "Phone",
      email: "Email",
      field_22f6294: "Full Address",
      field_c58d5de: "City",
      field_858d24f: "State",
      field_c5dccc8: "Zip Code",
    },
  ],
]);

/** Email title for a form whose Elementor name is a generic default. Email only; routing and Sheets never read it. */
const ELEMENTOR_FORM_TITLES = new Map<string, string>([["1e9e6424", "Utilities Help Request"]]);

export function withFormTitle(payload: Record<string, unknown>, formElId: unknown): Record<string, unknown> {
  const title = typeof formElId === "string" ? ELEMENTOR_FORM_TITLES.get(formElId) : undefined;
  return title ? { ...payload, form: title } : payload;
}

export function labelsFor(formName: string, formElId: unknown): Labels {
  const byId = typeof formElId === "string" ? ELEMENTOR_FORM_LABELS.get(formElId) : undefined;
  return byId ?? FORM_LABELS.get(formName) ?? {};
}
