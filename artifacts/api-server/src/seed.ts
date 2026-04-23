import { db, projectsTable, servicesTable, contentTable } from "@workspace/db";

async function run() {
  const existingProjects = await db.select().from(projectsTable);
  if (existingProjects.length === 0) {
    await db.insert(projectsTable).values([
      {
        title: "Islamabad Commercial Tower",
        slug: "islamabad-commercial-tower",
        category: "completed",
        location: "Blue Area, Islamabad",
        client: "Capital Holdings (Pvt) Ltd",
        shortDescription:
          "A 14-storey premium commercial tower delivered with structural steel and glass curtain wall facade.",
        description:
          "Zain Manzoor & Co served as the principal contractor for this 14-storey premium commercial development in Islamabad's Blue Area. The scope covered foundation, super-structure, MEP coordination, and a unitized glass curtain-wall facade. Delivered safely within an aggressive 22-month programme.",
        coverImage: "/seed/parked.jpg",
        gallery: ["/seed/parked.jpg", "/seed/fleet.jpg", "/seed/truck1.jpg"],
        scope: [
          "Earthworks & deep foundations",
          "Reinforced concrete super-structure",
          "Curtain wall facade installation",
          "MEP first & second fix coordination",
          "Handover & commissioning",
        ],
        startDate: "2023-01",
        endDate: "2024-11",
        progress: 100,
        value: "PKR 2.4 B",
      },
      {
        title: "Motorway M-14 Heavy Hauling Contract",
        slug: "motorway-m14-heavy-hauling",
        category: "completed",
        location: "Hakla – D.I. Khan",
        client: "National Highway Authority",
        shortDescription:
          "Heavy hauling and aggregate supply for a 280 km motorway corridor using a 30+ HOWO dumper fleet.",
        description:
          "ZMC delivered a sustained heavy-hauling and aggregate supply contract along the M-14 corridor, mobilising a fleet of HOWO 6x4 dumpers and CAT 330D excavators. Scheduled around tight construction windows, the team logged over 1.2 million safe-haul kilometres.",
        coverImage: "/seed/fleet.jpg",
        gallery: ["/seed/fleet.jpg", "/seed/truck1.jpg", "/seed/excavators.jpg"],
        scope: [
          "Aggregate quarrying & crushing",
          "Heavy hauling (30+ dumper fleet)",
          "On-site loading with CAT 330D",
          "Plant maintenance & yard ops",
        ],
        startDate: "2022-06",
        endDate: "2024-03",
        progress: 100,
        value: "PKR 1.8 B",
      },
      {
        title: "Indus River Crossing Bridge",
        slug: "indus-river-crossing-bridge",
        category: "in_progress",
        location: "Mianwali, Punjab",
        client: "Punjab Highways Department",
        shortDescription:
          "A 1.4 km cable-supported bridge across the Indus, currently in deck-segment lift phase.",
        description:
          "A landmark cable-supported river crossing, executed in joint venture. The current focus is the central 600 m deck-segment lift programme, supported by a temporary marine works yard and an in-house quality assurance lab.",
        coverImage: "/seed/excavators.jpg",
        gallery: ["/seed/excavators.jpg", "/seed/parked.jpg", "/seed/fleet.jpg"],
        scope: [
          "Pier shafts & pile caps",
          "Pre-cast deck segment yard",
          "Marine works & temporary jetty",
          "Cable stay erection",
        ],
        startDate: "2024-08",
        endDate: "2027-04",
        progress: 42,
        value: "PKR 6.1 B",
      },
      {
        title: "Mangla Dam Spillway Rehabilitation",
        slug: "mangla-dam-spillway-rehabilitation",
        category: "in_progress",
        location: "Mirpur, AJK",
        client: "WAPDA",
        shortDescription:
          "Heavy civil rehabilitation of the auxiliary spillway including controlled excavation and concrete works.",
        description:
          "A specialised rehabilitation programme on the auxiliary spillway, combining controlled rock excavation, mass concrete pours, and downstream apron strengthening. Project executed under a strict water-management schedule with WAPDA.",
        coverImage: "/seed/truck1.jpg",
        gallery: ["/seed/truck1.jpg", "/seed/excavators.jpg", "/seed/parked.jpg"],
        scope: [
          "Controlled rock excavation",
          "Mass concrete works",
          "Apron strengthening",
          "Instrumentation & monitoring",
        ],
        startDate: "2025-02",
        endDate: "2026-12",
        progress: 28,
        value: "PKR 3.7 B",
      },
      {
        title: "Lahore Ring Road Northern Loop",
        slug: "lahore-ring-road-northern-loop",
        category: "upcoming",
        location: "Lahore, Punjab",
        client: "Lahore Development Authority",
        shortDescription:
          "Design-build contract for a 38 km signature route segment with three grade-separated interchanges.",
        description:
          "Awarded design-build contract for the Northern Loop of the Lahore Ring Road. Mobilisation begins next quarter, with three grade-separated interchanges and an instrumented bridge crossing scheduled.",
        coverImage: "/seed/parked.jpg",
        gallery: ["/seed/parked.jpg", "/seed/fleet.jpg"],
        scope: [
          "Detailed engineering design",
          "Earthworks & sub-grade",
          "Asphalt wearing course",
          "Three grade-separated interchanges",
        ],
        startDate: "2026-07",
        endDate: "2029-06",
        progress: 0,
        value: "PKR 9.2 B",
      },
      {
        title: "Gwadar Port Logistics Yard",
        slug: "gwadar-port-logistics-yard",
        category: "upcoming",
        location: "Gwadar, Balochistan",
        client: "Gwadar Port Authority",
        shortDescription:
          "Heavy-duty paving and warehousing development inside the free-zone phase II expansion.",
        description:
          "Upcoming engagement for the Gwadar free-zone phase II logistics yard. Scope includes heavy-duty paving, warehouse pads, and storm drainage works tailored for container handling.",
        coverImage: "/seed/excavators.jpg",
        gallery: ["/seed/excavators.jpg", "/seed/fleet.jpg"],
        scope: [
          "Heavy-duty paving",
          "Warehouse foundations",
          "Storm drainage",
          "Site lighting & utilities",
        ],
        startDate: "2026-10",
        endDate: "2028-04",
        progress: 0,
        value: "PKR 4.5 B",
      },
    ]);
  }

  const existingServices = await db.select().from(servicesTable);
  if (existingServices.length === 0) {
    await db.insert(servicesTable).values([
      {
        title: "Commercial & Architectural Construction",
        slug: "commercial-construction",
        shortDescription:
          "Premium commercial buildings, mixed-use towers and architectural structures delivered turn-key.",
        description:
          "End-to-end commercial construction — from foundation to facade. Our delivery model wraps structural concrete, MEP coordination, dry-walling, and curtain-wall systems into a single accountable team that protects programme and quality.",
        icon: "Building2",
        image: "/seed/parked.jpg",
        features: [
          "High-rise & mid-rise structures",
          "Architectural concrete finishes",
          "Curtain wall & glazing",
          "Turn-key MEP coordination",
        ],
        order: 1,
      },
      {
        title: "Bridge Construction",
        slug: "bridge-construction",
        shortDescription:
          "Cable-stayed, segmental and conventional reinforced concrete bridges across challenging terrain.",
        description:
          "We design and build bridges that earn the trust of highway authorities — from short rural crossings to long-span cable-stayed river crossings. Marine yards, segmental yards, and stay-cable erection are run with our own crews.",
        icon: "Bridge",
        image: "/seed/excavators.jpg",
        features: [
          "Cable-stayed & segmental decks",
          "Pier shafts & pile caps",
          "Marine works & temporary jetties",
          "Specialist deck-lift crews",
        ],
        order: 2,
      },
      {
        title: "Dam & Hydraulic Structures",
        slug: "dam-construction",
        shortDescription:
          "Heavy civil works for dams, spillways, and large hydraulic structures.",
        description:
          "Specialist heavy civil capability for dams and large hydraulic structures — including controlled rock excavation, mass concrete works, spillway rehabilitation, and downstream apron strengthening, executed within strict water-management schedules.",
        icon: "Droplets",
        image: "/seed/truck1.jpg",
        features: [
          "Controlled rock excavation",
          "Mass concrete works",
          "Spillway rehabilitation",
          "Instrumentation & monitoring",
        ],
        order: 3,
      },
      {
        title: "Roads, Highways & Motorways",
        slug: "roads-highways",
        shortDescription:
          "Earthworks, sub-grade, base courses and asphalt paving for national highway corridors.",
        description:
          "From sub-grade to wearing course, ZMC executes long-corridor highway works with an in-house plant fleet, materials testing lab, and quality control team. We hold experience across motorway and provincial highway scopes.",
        icon: "Route",
        image: "/seed/fleet.jpg",
        features: [
          "Earthworks & sub-grade",
          "Aggregate base & sub-base",
          "Asphalt wearing course",
          "Grade-separated interchanges",
        ],
        order: 4,
      },
      {
        title: "Heavy Hauling & Plant Hire",
        slug: "heavy-hauling-plant-hire",
        shortDescription:
          "30+ HOWO 6x4 dumpers, CAT 330D excavators, and a quarrying / crushing setup available on contract.",
        description:
          "A modern fleet of HOWO 6x4 dumpers, CAT 330D excavators, loaders, dozers, and a portable crushing setup — available on long-term hauling contracts or short-term plant hire with experienced operators.",
        icon: "Truck",
        image: "/seed/fleet.jpg",
        features: [
          "30+ HOWO 6x4 dumpers",
          "CAT 330D excavators",
          "On-site crushing setup",
          "Experienced operators included",
        ],
        order: 5,
      },
      {
        title: "Civil Works & Earth Movement",
        slug: "civil-works-earth-movement",
        shortDescription:
          "Bulk earthworks, deep excavations, retaining structures and site development.",
        description:
          "Bulk earthworks and site development for industrial estates, logistics yards, and large commercial sites. We bring our own fleet, surveyors, and quality control team — coordinated with our heavy hauling division for fast turn-around.",
        icon: "Construction",
        image: "/seed/excavators.jpg",
        features: [
          "Bulk earthworks",
          "Deep excavations",
          "Retaining structures",
          "Site development & paving",
        ],
        order: 6,
      },
    ]);
  }

  const baseContent = [
    {
      key: "hero",
      data: {
        title: "Zain Manzoor & Co",
        subtitle: "Building Pakistan's Modern Infrastructure",
        description:
          "A high-end commercial construction and heavy civil works company. We deliver towers, bridges, dams, and motorway-grade infrastructure with a modern in-house fleet and engineering team.",
        ctaLabel: "View Our Work",
        backgroundImage: "/seed/parked.jpg",
      },
    },
    {
      key: "about",
      data: {
        title: "Engineered to Endure",
        body: "Zain Manzoor & Co is a Pakistan-based construction and heavy civil works contractor. From premium commercial towers in Islamabad to motorway-grade hauling contracts and river-crossing bridges, our work is judged by one standard: it has to last. Our in-house fleet of HOWO dumpers and CAT excavators, paired with a disciplined engineering team, lets us own the programme end-to-end.",
        stats: [
          { label: "Years of operation", value: "15+" },
          { label: "Projects delivered", value: "120+" },
          { label: "Heavy plant fleet", value: "60+" },
          { label: "Site engineers", value: "40+" },
        ],
      },
    },
    {
      key: "careers",
      data: {
        title: "Build Your Career With Us",
        intro:
          "We're always looking for site engineers, plant operators, project managers, and surveyors who want to work on projects that matter. If you'd like to join Zain Manzoor & Co, send your CV and a short cover note to the email below — we read every application.",
        applicationEmail: "careers@zainmanzoor.com",
        ctaLabel: "Apply by Email",
      },
    },
    {
      key: "contact",
      data: {
        title: "Get in Touch",
        intro:
          "For tenders, partnerships, or general enquiries, please reach out using the details below.",
        email: "info@zainmanzoor.com",
        phone: "+92 51 000 0000",
        address: "Office #1, Blue Area, Islamabad, Pakistan",
      },
    },
    {
      key: "footer",
      data: {
        tagline:
          "High-end commercial construction and heavy civil works across Pakistan.",
        copyright: "© Zain Manzoor & Co. All rights reserved.",
      },
    },
  ];

  for (const block of baseContent) {
    await db
      .insert(contentTable)
      .values({ key: block.key, data: block.data, updatedAt: new Date() })
      .onConflictDoNothing();
  }

  // eslint-disable-next-line no-console
  console.log("Seed complete");
  process.exit(0);
}

run().catch((err) => {
  // eslint-disable-next-line no-console
  console.error(err);
  process.exit(1);
});
