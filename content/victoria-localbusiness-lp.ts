/**
 * Victoria local-business landing page (/victoria-localbusiness-lp/), linked from cold emails.
 * Approved board: "Fixed version (v3.3)" on the staging canvas.
 */
export const lp = {
  path: "/victoria-localbusiness-lp/",
  /** Shown in the hero. Change it to target another suburb. */
  area: "Hawthorn, Melbourne",
  /** Form, footer and contact links. TODO before launch: confirm this mailbox receives mail. */
  email: "graham@webleta.com",
  /** TODO at launch: set true once the page is approved, and add it to app/sitemap.ts. */
  indexable: false,
  title: "Free website preview for local businesses in Hawthorn, Melbourne",
  description:
    "See your new website free, before you pay a cent. Webleta designs a real preview of your new homepage for local businesses in Hawthorn, Melbourne and across Victoria.",
  faqs: [
    {
      q: "Is the preview really free?",
      a: "Yes. We design a real preview of your new homepage before you pay anything. If you don’t like it, you owe us nothing.",
    },
    {
      q: "How much does a website cost?",
      a: "A new website starts at $2,460 AUD, paid once, or from $460 AUD a month on a subscription that includes hosting, your domain and updates.",
    },
    {
      q: "How long does it take?",
      a: "It depends on how many pages you need. You get a launch date with your quote, and the free preview comes first.",
    },
    {
      q: "Can I edit the website myself?",
      a: "Yes. Every project includes training so you can change text, photos and prices yourself.",
    },
    {
      q: "Will I own my website?",
      a: "Yes. Your domain and accounts stay in your name. On a subscription, you own the site once the 12-month term is done.",
    },
  ],
};
