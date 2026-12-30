const email = "lucas@lucasforde.co.uk";

export const auditEnquiry = `mailto:${email}?subject=Free%20website%20audit`;

export const directContacts = [
  { label: "Email", href: `mailto:${email}`, text: email },
  { label: "Phone", href: "tel:+447539498166", text: "07539 498166" },
] as const;
