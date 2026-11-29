import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

const pool = new Pool({ connectionString: process.env.DIRECT_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("Seeding portfolio database with SwiftCare Pharmacy + 6 core projects...");

  const projects = [
    {
      title: "SwiftCare Pharmacy — Online Pharmacy & Drug Inventory System",
      slug: "swiftcare-pharmacy-inventory",
      summary:
        "Next-generation online pharmacy premise and real-time drug inventory management system engineered for batch expiry tracking, prescription dispensing, and patient medication fulfillment.",
      description: `## Architectural Overview

Currently in active development: **SwiftCare Pharmacy**, an end-to-end digital pharmacy premise and pharmaceutical inventory platform built to eliminate stockouts, prevent expired medication dispensing, and streamline online patient orders.

### Core Capabilities & Engineering Highlights
- **Real-Time Drug Inventory & Batch Control:** Tracks stock levels by batch/lot number, manufacturer, active ingredients, and expiration dates with automated low-stock and near-expiry alerts.
- **Online Pharmacy Premise & Dispensing:** Enables patients to browse OTC and prescription medications, upload prescriptions for pharmacist verification, and place doorstep delivery orders.
- **Role-Based Clinical Governance:** Leverages Supabase Row-Level Security (RLS) and authentication to isolate Pharmacist, Inventory Manager, and Customer permissions with full dispensing audit logs.`,
      techStack: [
        "Next.js",
        "TypeScript",
        "Supabase",
        "PostgreSQL",
        "Bootstrap",
        "Row-Level Security",
        "REST API",
      ],
      liveUrl: null,
      //repoUrl: "https://github.com",
      featured: false,
      upcoming: true,
      order: 0,
    },
    {
      title: "Pearl Banking — Digital Retail Banking Platform",
      slug: "pearl-banking-app",
      summary:
        "Full-stack digital retail banking web application delivering instant peer-to-peer fund transfers, real-time account balance tracking, beneficiary management, and auditable transaction statements.",
      description: `## Architectural Overview

Designed and engineered **Pearl Banking**, a secure retail banking web application built to provide customers with seamless digital account management, instant domestic transfers, and transparent financial record-keeping.

### Core Capabilities & Engineering Highlights
- **Atomic Fund Transfers & Ledger Integrity:** Built RESTful Node.js and Express.js endpoints enforcing strict balance verification, transactional consistency, and immutable debit/credit audit trails.
- **Account Security & Session Hardening:** Implemented encrypted password hashing, JWT authentication, protected account routes, and automatic session timeouts to protect customer funds.
- **Comprehensive Customer Banking Portal:** Crafted a responsive React.js and Bootstrap interface featuring account summaries, searchable transaction receipts, beneficiary whitelisting, and transfer notifications.`,
      techStack: [
        "React.js",
        "Node.js",
        "Express.js",
        "JavaScript (ES6+)",
        "Bootstrap",
        "JWT Auth",
        "REST API",
      ],
      liveUrl: "https://example.com",
      //repoUrl: "https://github.com",
      featured: true,
      upcoming: false,
      order: 1,
    },
    {
      title: "Royal Blizz — Multi-Vendor E-Commerce & Editorial Marketplace",
      slug: "royal-blizz-ecommerce",
      summary:
        "Two-sided e-commerce platform combining a full buyer/seller marketplace with registered vendor CRUD capabilities, product storytelling blogs, and mandatory admin approval workflows.",
      description: `## Architectural Overview

Architected **Royal Blizz**, a full-stack e-commerce and content-driven marketplace where registered merchants and creators publish products and brand stories under an administrative quality-control pipeline.

### Core Capabilities & Engineering Highlights
- **Self-Service Vendor CRUD & Admin Moderation:** Registered users can create, edit, and manage their own product listings and promotional blog posts, routed through an admin approval queue before going live on the storefront.
- **End-to-End Commerce Engine:** Built dynamic product search, category filtering, persistent shopping cart, inventory tracking, and order checkout flows with React.js, Node.js, and Express.js.
- **Integrated Blogging & Merchandising:** Combined editorial product guides and style articles directly within the storefront to drive organic discovery and buyer engagement.`,
      techStack: [
        "React.js",
        "Node.js",
        "Express.js",
        "JavaScript (ES6+)",
        "Bootstrap",
        "RBAC",
        "REST API",
      ],
      liveUrl: "https://royal-blizz-ttoy.vercel.app/",
      //repoUrl: "https://github.com",
      featured: true,
      upcoming: false,
      order: 2,
    },
    {
      title: "The Holocene News Desk — Community Journalism & Blogging Platform",
      slug: "the-holocene-news-desk",
      summary:
        "Multi-author digital newsroom and blogging web application empowering registered contributors to publish and manage articles subject to editorial admin approval.",
      description: `## Architectural Overview

Built **The Holocene News Desk**, a collaborative digital publishing and news platform engineered for independent journalists, guest writers, and readers seeking curated editorial coverage.

### Core Capabilities & Engineering Highlights
- **Contributor CRUD & Editorial Gatekeeping:** Registered writers have full Create, Read, Update, and Delete control over their drafts and articles, while administrators review, approve, or unpublish submissions before public release.
- **Structured Newsroom Experience:** Organized breaking headlines, topic categories, author profiles, and clean long-form reading layouts built with React.js and Bootstrap.
- **Modular Publishing Backend:** Powered by Node.js and Express.js APIs enforcing role separation between readers, registered contributors, and managing editors.`,
      techStack: [
        "React.js",
        "Node.js",
        "Express.js",
        "JavaScript (ES6+)",
        "Bootstrap",
        "JWT Auth",
        "REST API",
      ],
      liveUrl: "https://theholocene-vc8o.vercel.app/",
      //repoUrl: "https://github.com",
      featured: false,
      upcoming: false,
      order: 3,
    },
    {
      title: "Lead SuperStore — Online Supermarket & Fast-Food Delivery Mall",
      slug: "lead-superstore-delivery",
      summary:
        "All-in-one digital shopping mall combining supermarket grocery aisles, hot fast-food ordering, promo bundles, and express doorstep delivery tracking.",
      description: `## Architectural Overview

Engineered **Lead SuperStore**, an integrated online supermarket and quick-service food delivery platform designed to let shoppers order daily groceries and freshly prepared fast food in a single checkout.

### Core Capabilities & Engineering Highlights
- **Multi-Department Storefront:** Intuitive browsing across fresh produce, pantry staples, household essentials, beverages, and hot fast-food combos with real-time stock status.
- **Express Cart & Delivery Scheduling:** Built dynamic quantity updates, delivery fee calculation, order status tracking (Preparing, Out for Delivery, Delivered), and order history in Node.js and Express.js.
- **Responsive Retail UI:** Styled with React.js and Bootstrap for fast product discovery and effortless mobile ordering.`,
      techStack: [
        "React.js",
        "Node.js",
        "Express.js",
        "JavaScript (ES6+)",
        "Bootstrap",
        "REST API",
      ],
      liveUrl: "https://lead-super-store.vercel.app/",
      //repoUrl: "https://github.com",
      featured: false,
      upcoming: false,
      order: 4,
    },
    {
      title: "ATMak Chat App — Real-Time Multi-Room Community Messenger",
      slug: "atmak-chat-app",
      summary:
        "Real-time social chat web application featuring dedicated live discussion rooms for Sports, Politics, Tech, and Business powered by Firebase.",
      description: `## Architectural Overview

Developed **ATMak Chat App**, a real-time multi-channel messaging platform enabling users to join topic-focused communities and exchange live messages instantaneously across devices.

### Core Capabilities & Engineering Highlights
- **Dedicated Topic Chat Rooms:** Structured interactive channels for **Sports**, **Politics**, **Tech**, and **Business** allowing users to switch rooms seamlessly and follow live conversations.
- **Instant Cloud Sync & Presence:** Built on Firebase Realtime Database / Firestore and Firebase Authentication for sub-second message delivery, user identity badges, and live timestamps without page reloads.
- **Lightweight Cross-Device Interface:** Engineered with vanilla JavaScript, HTML5, CSS3, and Bootstrap for snappy performance on both desktop and mobile browsers.`,
      techStack: [
        "JavaScript (ES6+)",
        "Firebase Realtime DB",
        "Firebase Auth",
        "Bootstrap",
        "HTML5",
        "CSS3",
      ],
      liveUrl: "https://example.com",
      //repoUrl: "https://github.com",
      featured: false,
      upcoming: false,
      order: 5,
    },
    {
      title: "Omni Mart — Multi-Vendor E-Commerce & Seller Marketplace",
      slug: "omni-mart-marketplace",
      summary:
        "Live full-stack buying and selling e-commerce platform empowering registered merchants to manage product inventory via full CRUD operations gated by administrative approval.",
      description: `## Architectural Overview
      
      Engineered and deployed **Omni Mart**, a full-stack online commerce marketplace enabling registered users and independent vendors to list, price, and sell products while safeguarding buyer trust through an administrative verification pipeline.

### Core Capabilities & Engineering Highlights
- **Self-Service Seller CRUD & Admin Approval:** Registered users can create, update, manage stock levels, and delete their own product listings through a dedicated merchant dashboard, with every new or modified listing entering an admin moderation queue prior to public storefront visibility.
- **Buyer Storefront & Checkout Experience:** Built dynamic multi-category browsing, keyword search, detailed product specification pages, persistent shopping cart management, and streamlined order checkout flows.
- **Full-Stack Architecture & Security:** Powered by a modular Node.js and Express.js REST API with JWT authentication, role-based access control (Buyer, Seller, Admin), and a responsive React.js + Bootstrap frontend.`,
      techStack: [
        "React.js",
        "Node.js",
        "Express.js",
        "JavaScript (ES6+)",
        "Bootstrap",
        "JWT Auth",
        "RBAC",
        "REST API",
      ],
      liveUrl: "https://omni-mart-5ss4.vercel.app/",
      //repoUrl: "https://github.com",
      featured: false,
      upcoming: false,
      order: 6,
    },
  ];

  const result = await prisma.project.createMany({
    data: projects,
    skipDuplicates: true,
  });

  console.log(`Added ${result.count} projects; existing projects were preserved.`);

  const posts = [
    {
      title: "Building new Portfolio with a Modern Full-Stack Stack",
      slug: "building-my-portfolio-full-stack",
      excerpt:
        "A look at how Next.js, TypeScript, Tailwind CSS, Prisma, and PostgreSQL power my portfolio.",
      content: `A portfolio is more than a collection of links; it is a small product of its own. I built mine with Next.js and TypeScript, using reusable React components to bring my projects, writing, and contact details together.

Tailwind CSS handles the responsive interface, while Prisma and PostgreSQL power the project and blog content. This stack gives me a solid foundation to keep improving the site and sharing the work behind it.`,
      tags: ["Portfolio", "Next.js", "TypeScript", "Prisma", "PostgreSQL"],
      published: true,
      publishedAt: new Date(),
    },
    {
      title: "SwiftCare Pharmacy: Thoughtful Inventory for Better Care",
      slug: "swiftcare-pharmacy-inventory",
      excerpt:
        "SwiftCare is an online pharmacy and inventory platform concept focused on batch tracking, expiry alerts, and safer fulfilment.",
      content: `SwiftCare Pharmacy is an active build exploring how digital tools can make pharmacy inventory and order fulfilment more dependable. The platform is designed to track stock by batch and expiry date, helping teams spot low stock and products nearing expiry.

The planned experience also includes online ordering and pharmacist review for prescription requests. Built with Next.js, TypeScript, Supabase, and PostgreSQL, SwiftCare brings inventory workflows and patient-facing features into one product.`,
      tags: ["SwiftCare", "Healthcare", "Next.js", "Supabase", "PostgreSQL"],
      published: true,
      publishedAt: new Date(),
    },
    {
      title: "The Holocene News Desk: News of Time",
      slug: "the-holocene-news-desk-news-of-time",
      excerpt:
        "The Holocene is a community journalism platform guided by its motto: “News of time.”",
      content: `“News of time” is the motto behind The Holocene News Desk, a community journalism and blogging platform built to help contributors share timely stories.

Writers can prepare and manage articles, while an editorial approval workflow helps keep published content reviewed and organized. The project brings together a React frontend and a Node.js and Express backend to support a clear path from draft to newsroom.`,
      tags: ["The Holocene", "Journalism", "React", "Node.js", "News"],
      published: true,
      publishedAt: new Date(),
    },
  ];

  const postResult = await prisma.post.createMany({
    data: posts,
    skipDuplicates: true,
  });

  console.log(`Published ${postResult.count} articles; existing posts were preserved.`);
}

main()
  .catch((error: unknown) => {
    console.error("Failed to seed portfolio database:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });