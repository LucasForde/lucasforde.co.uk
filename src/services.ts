export const services = [
  {
    id: "web-design",
    name: "Web design and development",
    description: "I design and build websites and web applications. If you’re promoting a single offer, a landing page may be all you need.",
  },
  {
    id: "website-improvements",
    name: "Website improvements and SEO",
    description: "A full rebuild isn’t always necessary. I can review your site, improve the design and help people find it through search engine optimisation.",
  },
  {
    id: "email-campaigns",
    name: "Email campaigns and newsletters",
    description: "Have an update for your customers? I can plan the campaign, design the newsletter and send it for you.",
  },
] as const;

export const hosting = {
  id: "managed-hosting",
  label: "Hosting",
  name: "Managed hosting and ongoing website maintenance",
  description: "Every plan includes UK hosting, SSL, uptime and certificate monitoring, backups from the host and help with hosting issues. I also apply compatible updates where needed.",
  plans: [
    { id: "essential", name: "Essential", price: 45, description: "Basic maintenance and small site changes." },
    { id: "care", name: "Care", price: 65, description: "Monthly traffic reports, with more frequent maintenance and changes." },
    { id: "support", name: "Support", price: 85, description: "SEO support, traffic reports, regular maintenance and changes." },
  ],
} as const;

export const allServices = [...services, hosting];
