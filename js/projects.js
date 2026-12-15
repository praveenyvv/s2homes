/* ==========================================================================
   S2 Homes — Project data + rendering
   Single source of truth for all 3 real projects, used across
   index.html (featured), projects.html (listing) and project-detail.html
   ========================================================================== */

const RH_PROJECTS = {
  brindavanam: {
    id: "brindavanam",
    slug: "brindavanam",
    name: "Brindavanam 1",
    theme: "green",
    tag: "DTCP Proposed · DTLP 231/2021",
    highlight: "Up to 70% Bank Loan Available — own your dream plot with minimal initial investment.",
    type: "Villa & Open Plots",
    location: "Sy. No. 445/A, 44/E & 524 Part, Chowlapally (V), Farooqnagar (M), Shadnagar, R.R. Dist.",
    shortLocation: "Chowlapally, Shadnagar",
    shortDesc: "A DTCP-approved gated layout (Plots 01–211 & Extension Plots 1–41) at Chowlapally, Shadnagar — with 30', 33', 38', 40' BT roads and 60' & 80' main road frontage.",
    longDesc: "Brindavanam 1 & Extension is a DTCP residential layout (DTLP. 231/2021/HRO/H1) spread across Survey Nos. 445/A, 44/E and 524 (part) at Chowlapally village, Farooqnagar Mandal, Ranga Reddy District. Featuring Plots 01–211 in the main enclave and Plots 1–41 in the extension, it combines wide 30'–40' internal BT roads, 60' & 80' main road frontage, dedicated park & children's play area, and complete underground infrastructure minutes from RGI Airport and ORR.",
    heroImage: "images/projects/brindavanam/entrance.jpg",
    cardImage: "images/projects/brindavanam/entrance-gate.jpg",
    gallery: [
      { src: "images/projects/brindavanam/entrance.jpg", caption: "Project entrance" },
      { src: "images/projects/brindavanam/master-layout.jpg", caption: "Brindavan Enclave & Extension Master Layout Plan (DTLP. 231/2021/HRO/H1)" },
      { src: "images/projects/brindavanam/location-map.jpg", caption: "Location Plan — Shadnagar & Chowlapally connectivity" },
      { src: "images/projects/brindavanam/entrance-gate.jpg", caption: "Entrance gate" },
      { src: "images/projects/brindavanam/entrance-inside.jpg", caption: "View from inside the entrance" },
      { src: "images/projects/brindavanam/roads.jpg", caption: "Internal layout roads" },
      { src: "images/projects/brindavanam/beside-homes.jpg", caption: "Plots beside developed homes" },
      { src: "images/projects/brindavanam/site-view.jpg", caption: "Site view" },
      { src: "images/projects/brindavanam/site-view-1.jpg", caption: "Site view" }
    ],
    amenities: [
      "DTCP Approved Layout", "30 Ft & 33–40 Ft Wide BT Roads", "Underground Drainage",
      "Underground Electricity", "Overhead Water Tank", "Avenue Plantation",
      "Park & Children's Play Area", "Well-Demarcated Plots", "Compound Entrance Arch",
      "Clear & Litigation-Free Title"
    ],
    locationAdvantages: [
      "In close proximity to Rajiv Gandhi International Airport",
      "Close to Shadnagar MMTS Railway Station",
      "Close to the Outer Ring Road and the Regional Ring Road",
      "Close to Asia's biggest amusement park",
      "Close to TATA Social Science University & Symbiosis University",
      "Near Ramaswaram Temple, Shadnagar",
      "Close to Johnson & Johnson, P&G, Amazon, NRSC and the Rail Cargo Cluster",
      "Surrounded by educational institutions, cinema theatres and function halls"
    ],
    masterplanNote: "Proposed layout on Sy. No. 445/A, 44/E and 524 (part), Chowlapally (V), Farooqnagar (M), Ranga Reddy Dist. — plots arranged along 30' and 33'–40' wide roads with a dedicated park, children's play area, avenue plantation and complete underground infrastructure. A Brindavanam Extension phase continues the same layout standard on the adjoining survey number.",
    hasVideo: false
  },

  "brindavanam-2": {
    id: "brindavanam-2",
    slug: "brindavanam-2",
    name: "Brindavanam 2",
    theme: "green",
    tag: "DTCP Layout · TLP 77/2019",
    highlight: "6.5 Acres · Plots 1–103 with 30' & 33' BT Roads & Two Dedicated Parks.",
    type: "Villa & Open Plots",
    location: "Sy. No. 86 Part & 87 Part, Chowlapally (V), Farooqnagar (M), Shadnagar, R.R. Dist.",
    shortLocation: "Chowlapally, Shadnagar",
    shortDesc: "DTCP-approved 6.5-acre plotted enclave (TLP. No. 77/2019/HRO/H1) featuring Plots 1–103 along Mogiligidda & Pirlaguda Roads with two dedicated parks and complete underground utilities.",
    longDesc: "Brindavanam 2 is a DTCP-approved residential layout (TLP. No. 77/2019/HRO/H1) spread over 6.5 acres in Survey Nos. 86 Part & 87 Part at Chowlapally Village, Farooqnagar Mandal, Ranga Reddy District. Featuring 103 well-demarcated plots along 30' & 33' wide BT roads (with Mogiligidda Road and Pirlaguda Road access), two dedicated parks (806.7 & 1,514.5 Sq. Yds.), footpaths with curbing stones, and underground drainage and electricity.",
    heroImage: "images/projects/brindavanam-2/entrance-arch.jpg",
    cardImage: "images/projects/brindavanam-2/entrance-arch.jpg",
    gallery: [
      { src: "images/projects/brindavanam-2/entrance-arch.jpg", caption: "Brindavanam 2 grand entrance arch render" },
      { src: "images/projects/brindavanam-2/master-layout.jpg", caption: "Proposed Layout Plan — 6.5 Acres, Plots 1–103 (TLP. No. 77/2019/HRO/H1)" },
      { src: "images/projects/brindavanam-2/location-map.jpg", caption: "Location Plan — Chowlapally, Shadnagar & NH-44 connectivity" }
    ],
    amenities: [
      "DTCP Layout (TLP. No. 77/2019/HRO/H1)", "30' & 33' Wide BT Roads", "Underground Drainage",
      "Underground Electricity", "Overhead Water Tank", "Two Dedicated Parks",
      "Children's Play Area", "Footpath with Curbing Stone", "Avenue Plantation & Landscaping"
    ],
    locationAdvantages: [
      "Close to Rajiv Gandhi International Airport",
      "Close to the Outer Ring Road (ORR) & Regional Ring Road (RRR)",
      "Close to Asia's Biggest Amusement Park",
      "Close to TATA Social Science University & Symbiosis University",
      "Close to Johnson & Johnson, P&G, Amazon, NRSC & Rail Cargo Cluster"
    ],
    masterplanNote: "DTCP Layout TLP. No. 77/2019/HRO/H1 · 6.5 Acres on Sy. No. 86 Part & 87 Part, Chowlapally (V), Farooqnagar (M). Plots 1–103 with Future Extension, two parks, and 30' & 33' BT roads.",
    hasVideo: false
  },

  "nature-city": {
    id: "nature-city",
    slug: "nature-city",
    name: "Nature City",
    theme: "blue",
    tag: "Open Plots",
    landmarks: ["Microsoft Data Center", "Amazon Data Center", "P&G", "Rajiv Gandhi International Airport", "Regional Ring Road", "Statue of Equality", "Shadnagar Railway Station"],
    type: "Residential Open Plots",
    location: "Kothur Road, Shadnagar, Ranga Reddy Dist., Telangana",
    shortLocation: "Shadnagar",
    shortDesc: "An emerging open-plot development along Shadnagar's growth corridor, with roads, street lighting and an on-site sales office already in place.",
    longDesc: "Nature City is a plotted residential development positioned along the Shadnagar growth belt in Ranga Reddy District. The layout's core infrastructure — internal roads, street lighting and a dedicated on-site office — is already operational, giving prospective owners a clear, on-ground sense of the community taking shape. Its location keeps it close to Shadnagar town, the NH-44 corridor and the wider airport-side development that has drawn homebuyers and investors to this belt.",
    heroImage: "images/projects/nature-city/entrance-arch.jpg",
    cardImage: "images/projects/nature-city/entrance-arch.jpg",
    gallery: [
      { src: "images/projects/nature-city/entrance-arch.jpg", caption: "Entrance arch" },
      { src: "images/projects/nature-city/connectivity-entrance.jpg", caption: "Approach road to the entrance" },
      { src: "images/projects/nature-city/beautiful-roads.jpg", caption: "Internal roads" },
      { src: "images/projects/nature-city/developed-roads.jpg", caption: "Developed layout roads" },
      { src: "images/projects/nature-city/street-lights.jpg", caption: "Street lighting" },
      { src: "images/projects/nature-city/beautiful-view.jpg", caption: "Site view" },
      { src: "images/projects/nature-city/complete-developments.jpg", caption: "Completed development stretch" },
      { src: "images/projects/nature-city/site-view.jpg", caption: "Site view" },
      { src: "images/projects/nature-city/office-exterior.jpg", caption: "On-site office" },
      { src: "images/projects/nature-city/office-outside.jpg", caption: "On-site office, exterior view" }
    ],
    amenities: [
      "Developed BT Roads", "Street Lighting", "On-Site Sales Office",
      "Entrance Arch & Boundary Wall", "Avenue Plantation (Ongoing)", "Site Security"
    ],
    locationAdvantages: [
      "Located along the fast-developing Shadnagar growth corridor",
      "Good connectivity to NH-44 and the Bangalore Highway",
      "Reasonable drive to Rajiv Gandhi International Airport",
      "Close to Shadnagar town's civic and educational infrastructure",
      "Near the industrial and data-center investment belt around Shadnagar"
    ],
    masterplanNote: "Exact survey numbers and the approved layout plan will be shared on request — site infrastructure including roads and street lighting is already developed on the ground, as seen in the gallery above.",
    hasVideo: false
  },

  "silicon-city": {
    id: "silicon-city",
    slug: "silicon-city",
    name: "Silicon City",
    theme: "brown",
    tag: "HMDA Approved · RERA Registered",
    badges: ["HMDA Approved", "RERA Registered", "Bank Loan Available"],
    type: "Residential Open Plots",
    location: "NH-44, Shadnagar, Ranga Reddy Dist., Telangana",
    shortLocation: "Shadnagar",
    shortDesc: "Open plots positioned along the Shadnagar data-center and industrial corridor, with roads, footpaths and the site office actively under development.",
    longDesc: "Silicon City sits along the Shadnagar stretch that has become Telangana's fastest-growing data-center and industrial corridor. The layout is in an active development phase — boundary and entrance work, internal roads and footpaths are being completed in stages, with an on-site office already operational to support the process. For investors tracking this corridor, Silicon City offers an early entry point close to upcoming enterprise campuses.",
    heroImage: "images/projects/silicon-city/entrance-arch.jpg",
    cardImage: "images/projects/silicon-city/entrance-arch.jpg",
    gallery: [
      { src: "images/projects/silicon-city/entrance-arch.jpg", caption: "Entrance arch" },
      { src: "images/projects/silicon-city/entrance-view.jpg", caption: "View of the entrance" },
      { src: "images/projects/silicon-city/roads.jpg", caption: "Layout roads" },
      { src: "images/projects/silicon-city/road-completion.jpg", caption: "Road development in progress" },
      { src: "images/projects/silicon-city/footpath.jpg", caption: "Footpath construction" },
      { src: "images/projects/silicon-city/development-work.jpg", caption: "Ongoing site development" },
      { src: "images/projects/silicon-city/office-building.jpg", caption: "On-site office building" },
      { src: "images/projects/silicon-city/site-1.jpg", caption: "Site view" },
      { src: "images/projects/silicon-city/site-2.jpg", caption: "Site view" },
      { src: "images/projects/silicon-city/icon-view.jpg", caption: "Silicon City signage" }
    ],
    amenities: [
      "Entrance Arch", "Roads Under Development", "Footpaths Under Construction",
      "On-Site Office Building", "Layout Boundary Marking", "Active Site Development"
    ],
    locationAdvantages: [
      "Positioned along the Shadnagar data-center and industrial investment corridor",
      "Direct access from NH-44 / the Bangalore Highway",
      "Within driving distance of Rajiv Gandhi International Airport",
      "Close to upcoming enterprise and logistics campuses in the Shadnagar belt",
      "Part of the wider Shadnagar residential growth zone"
    ],
    masterplanNote: "Exact survey numbers and the approved layout plan will be shared on request. As shown in the gallery and site video, road-laying and footpath work are in active progress.",
    hasVideo: true,
    videoSrc: "images/projects/silicon-city/site-development.mp4",
    videoPoster: "images/projects/silicon-city/icon-view.jpg"
  },

  "dream-city": {
    id: "dream-city",
    slug: "dream-city",
    name: "Dream City",
    theme: "green",
    tag: "HMDA & TG RERA Approved",
    badges: ["HMDA Approved", "TG RERA Registered", "Spot Registration"],
    type: "Premium Villa Plots",
    location: "Sy. No. 111P, Nagulapally Village, Farooq Nagar Mandal, Shadnagar Town",
    shortLocation: "Nagulapally, Shadnagar",
    shortDesc: "HMDA & TG-RERA approved 113-plot gated community right off the Proposed 100' Wide Road connecting Shadnagar and Nagulapally, with 30' & 40' CC roads and clear title.",
    longDesc: "Dream City is an HMDA & TG-RERA approved 113-plot gated residential community (L.P. 0974/HMDA/SWDL/2025, RERA P0240010529) positioned off the Proposed 100' Wide Road between Shadnagar and Nagulapally. Offering plot sizes from 150 to 380 Sq. Yds. with 30' and 40' CC roads, two dedicated parks, underground drainage, and spot registration, it combines immediate legal clarity with Shadnagar's fast-growing industrial and data-center corridor.",
    heroImage: "images/projects/dream-city/villa-elevation.jpg",
    cardImage: "images/projects/dream-city/villa-elevation.jpg",
    gallery: [
      { src: "images/projects/dream-city/villa-elevation.jpg", caption: "Dream City architectural villa elevation" },
      { src: "images/projects/dream-city/master-layout.jpg", caption: "Master Layout Plan — 113 Villa Plots (L.P. 0974/HMDA/SWDL/2025)" },
      { src: "images/projects/dream-city/location-map.jpg", caption: "NH-44 & Shadnagar Town connectivity map" }
    ],
    amenities: [
      "30' & 40' CC Roads", "Proposed 100' Wide Road Frontage", "2 Dedicated Parks",
      "Underground Drainage System", "Water Pipeline to Every Plot", "Rainwater Harvesting Pits",
      "Compound Wall & Entrance Arch", "Footpaths & Street Lights"
    ],
    locationAdvantages: [
      "3 mins to Shadnagar Bus Stand & Railway Station",
      "6 mins to Adani Connex & Microsoft Data Center",
      "10 mins to Symbiosis University & Regional Ring Road (RRR)",
      "10 mins to Natco Pharma, P&G & Johnson & Johnson",
      "20 mins to RGI Airport & Outer Ring Road (ORR)"
    ],
    masterplanNote: "HMDA Layout Permit L.P. 0974/HMDA/SWDL/2025 · TG RERA P0240010529. 113 plots ranging from 150 to 380 Sq. Yds. with two dedicated parks and social infrastructure.",
    hasVideo: false
  },

  "platinum-pride": {
    id: "platinum-pride",
    slug: "platinum-pride",
    name: "Platinum Pride",
    theme: "blue",
    tag: "HMDA & TG RERA Approved",
    badges: ["HMDA 2026 Layout", "TG RERA Approved", "ORR Connectivity"],
    type: "Premium Villa Plots",
    location: "Sy. No. 44/P, 45/P, 47/P, 48/P, 49/P & 57/P, Inmulnarva, Kothur Mandal",
    shortLocation: "Inmulnarva, Kothur",
    shortDesc: "Strategic 76-plot HMDA & TG-RERA approved villa plot venture in Kothur off the P&G 100' Wide Road, surrounded by Microsoft Data Center, Natco Pharma, and direct ORR access.",
    longDesc: "Platinum Pride is a 76-plot HMDA & TG-RERA approved villa plot venture (L.P. 2049/HMDA/SWDL/2026) located in Inmulnarva, Kothur Mandal off the P&G 100' Wide Road. Offering 150 to 391 Sq. Yds. plots with 30' & 33' BT roads, jogging track, two open parks, rainwater harvesting, and 24/7 security, it sits in the heart of Kothur's enterprise and pharma belt with direct Outer Ring Road connectivity.",
    heroImage: "images/projects/platinum-pride/gated-entrance.jpg",
    cardImage: "images/projects/platinum-pride/gated-entrance.jpg",
    gallery: [
      { src: "images/projects/platinum-pride/gated-entrance.jpg", caption: "Platinum Pride night-lit gated entrance" },
      { src: "images/projects/platinum-pride/master-layout.jpg", caption: "Master Layout Plan — 76 Villa Plots (L.P. 2049/HMDA/SWDL/2026)" },
      { src: "images/projects/platinum-pride/location-map.jpg", caption: "Kothur, P&G 100' Road & ORR connectivity map" }
    ],
    amenities: [
      "P&G 100' Wide Road Access", "30' & 33' BT Roads", "Jogging Track & Landscaping",
      "Security Room & Entrance Arch", "Two Open Parks & Social Infra", "Rainwater Harvesting Pits",
      "Water Pipeline to Every Plot", "Footpaths & Street Lights"
    ],
    locationAdvantages: [
      "Immediate access to P&G Campus & 100' Wide Road",
      "Nearby Natco Pharma, Hetero Pharma & Microsoft Data Center",
      "Direct access to Outer Ring Road (ORR) & NH-44 Bypass",
      "Short drive to Symbiosis University & LV Prasad Eye Institute",
      "Easy connectivity to Rajiv Gandhi International Airport (Shamshabad)"
    ],
    masterplanNote: "HMDA Layout Permit L.P. 2049/HMDA/SWDL/2026 · TG RERA Approved. 76 plots ranging from 150 to 391 Sq. Yds. in Inmulnarva, Kothur Mandal.",
    hasVideo: false
  }
};

const RH_PROJECT_ORDER = ["silicon-city", "dream-city", "platinum-pride", "nature-city", "brindavanam", "brindavanam-2"];

const RH_PROJECT_CATEGORIES = [
  { id: "s2-homes", label: "S2 Homes", projects: ["silicon-city", "dream-city", "platinum-pride"] },
  { id: "century-homes", label: "Century Homes", projects: ["nature-city", "brindavanam", "brindavanam-2"] }
];

const RH_HOME_SHOWCASE_META = {
  "silicon-city": {
    status: "Ongoing — Active Development",
    approval: "HMDA & TS RERA Approved",
    loanNote: "Up to 70% Bank Loan Available",
    plotSizes: "200 Sq. Yds. Duplex Villas & Open Plots",
    subtitle: "Step Into The Light — Villas & Plots",
    brochureUrl: "docs/silicon-city.pdf",
    highlights: [
      { label: "Shamshabad Intl. Airport", distance: "Easy Access" },
      { label: "Shadnagar Town", distance: "6 Km" },
      { label: "Shadnagar Railway Station", distance: "10 Km" },
      { label: "Industrial Park Chandanvelly", distance: "30 Km" },
      { label: "Kanha Shantivanam", distance: "40 Km" },
      { label: "Statue of Equality (Muchintal)", distance: "40 Km" }
    ],
    frames: [
      { label: "Entrance Arch (Real Site)", src: "images/projects/silicon-city/entrance-arch.jpg", fit: "cover", caption: "Silicon City entrance arch on site" },
      { label: "Duplex Villa Render", src: "images/projects/silicon-city/villa-render.jpg", fit: "cover", caption: "200 Sq. Yds. Contemporary Duplex Villas" },
      { label: "Location Map", src: "images/projects/silicon-city/location-map.jpg", fit: "contain", caption: "NH-44 & Shadnagar corridor connectivity map" }
    ]
  },
  "dream-city": {
    status: "Ongoing — Open for Registration",
    approval: "HMDA & TG RERA Approved",
    loanNote: "L.P. 0974/HMDA · RERA P0240010529",
    plotSizes: "113 Plots (150 – 380 Sq. Yds.)",
    subtitle: "Premium Villa Plots",
    brochureUrl: "docs/dream-city.pdf",
    highlights: [
      { label: "Shadnagar Bus & Rly. Station", distance: "3 Mins" },
      { label: "Adani Connex & Microsoft", distance: "6 Mins" },
      { label: "Symbiosis Univ. & RRR", distance: "10 Mins" },
      { label: "Natco Pharma, P&G & J&J", distance: "10 Mins" },
      { label: "Kanha & Statue of Equality", distance: "15 Mins" },
      { label: "RGI Airport & ORR", distance: "20 Mins" }
    ],
    frames: [
      { label: "Master Layout Plan", src: "images/projects/dream-city/master-layout.jpg", fit: "contain", caption: "113 Villa Plots — Sy. No. 111P, Nagulapally" },
      { label: "Villa Elevation", src: "images/projects/dream-city/villa-elevation.jpg", fit: "cover", caption: "Dream City architectural villa concept" },
      { label: "Location Map", src: "images/projects/dream-city/location-map.jpg", fit: "contain", caption: "NH-44 & Shadnagar Town connectivity map" }
    ]
  },
  "platinum-pride": {
    status: "Ongoing — HMDA 2026 Layout",
    approval: "HMDA & TG RERA Approved",
    loanNote: "L.P. 2049/HMDA/SWDL/2026",
    plotSizes: "76 Plots (150 – 391 Sq. Yds.)",
    subtitle: "Premium Villa Plots",
    brochureUrl: "docs/platinum-pride.pdf",
    highlights: [
      { label: "P&G Campus (100' Road)", distance: "Immediate" },
      { label: "Natco & Hetero Pharma", distance: "Nearby" },
      { label: "Microsoft Data Center", distance: "Nearby" },
      { label: "Outer Ring Road (ORR)", distance: "Direct Access" },
      { label: "Symbiosis & LV Prasad", distance: "Short Drive" },
      { label: "RGI Airport (Shamshabad)", distance: "Easy Access" }
    ],
    frames: [
      { label: "Master Layout Plan", src: "images/projects/platinum-pride/master-layout.jpg", fit: "contain", caption: "76 Villa Plots — Inmulnarva, Kothur" },
      { label: "Gated Entrance", src: "images/projects/platinum-pride/gated-entrance.jpg", fit: "cover", caption: "Platinum Pride night-lit avenue & gated entrance" },
      { label: "Location Map", src: "images/projects/platinum-pride/location-map.jpg", fit: "contain", caption: "Kothur, P&G 100' Road & ORR connectivity map" }
    ]
  },
  brindavanam: {
    status: "DTCP Approved — Open for Registration",
    approval: "DTCP · DTLP. 231/2021/HRO/H1",
    loanNote: "Up to 70% Bank Loan Available",
    plotSizes: "Plots 01–211 + Ext. 1–41 · 30'–40' BT Roads",
    subtitle: "Brindavanam 1 & Extension — Chowlapally",
    brochureUrl: "docs/brindavanam-1.pdf",
    highlights: [
      { label: "RGI Airport (Shamshabad)", distance: "Close Proximity" },
      { label: "Shadnagar MMTS Station", distance: "Nearby" },
      { label: "ORR & Regional Ring Road", distance: "Direct Access" },
      { label: "TATA & Symbiosis Univ.", distance: "Nearby" },
      { label: "P&G, J&J & Amazon Hub", distance: "Nearby" },
      { label: "Ramaswaram Temple", distance: "Nearby" }
    ],
    frames: [
      { label: "Entrance Gate", src: "images/projects/brindavanam/entrance-gate.jpg", fit: "cover", caption: "Brindavanam 1 gated layout entrance" },
      { label: "Master Layout Plan", src: "images/projects/brindavanam/master-layout.jpg", fit: "contain", caption: "Brindavan Enclave & Extension Layout (DTLP. 231/2021/HRO/H1)" },
      { label: "Location Map", src: "images/projects/brindavanam/location-map.jpg", fit: "contain", caption: "Chowlapally, Shadnagar & NH-44 Location Plan" }
    ]
  },
  "brindavanam-2": {
    status: "DTCP Approved — 6.5 Acres",
    approval: "DTCP · TLP. No. 77/2019/HRO/H1",
    loanNote: "Clear Title & Guided Support",
    plotSizes: "Plots 1–103 · 30' & 33' BT Roads",
    subtitle: "6.5 Acres — Chowlapally, Shadnagar",
    brochureUrl: "docs/brindavanam-2.pdf",
    highlights: [
      { label: "RGI Airport (Shamshabad)", distance: "Close Proximity" },
      { label: "ORR & Regional Ring Road", distance: "Direct Access" },
      { label: "TATA & Symbiosis Univ.", distance: "Nearby" },
      { label: "P&G, J&J & Amazon Hub", distance: "Nearby" },
      { label: "Mogiligidda & Pirlaguda Rd", distance: "Direct Frontage" },
      { label: "Two Dedicated Parks", distance: "806 & 1,514 Sq. Yds." }
    ],
    frames: [
      { label: "Entrance Arch", src: "images/projects/brindavanam-2/entrance-arch.jpg", fit: "cover", caption: "Brindavanam 2 grand entrance arch" },
      { label: "Master Layout Plan", src: "images/projects/brindavanam-2/master-layout.jpg", fit: "contain", caption: "6.5 Acres Proposed Layout Plan — Plots 1–103" },
      { label: "Location Map", src: "images/projects/brindavanam-2/location-map.jpg", fit: "contain", caption: "Chowlapally, Shadnagar & NH-44 Location Plan" }
    ]
  },

  "nature-city": {
    status: "Developed Infrastructure — Ready to Visit",
    approval: "Open Plots Layout",
    loanNote: "Clear Title & Guided Support",
    plotSizes: "Residential Open Plots",
    subtitle: "Kothur Road — Shadnagar Corridor",
    brochureUrl: null,
    highlights: [
      { label: "Microsoft Data Center", distance: "Corridor Hub" },
      { label: "Amazon Data Center", distance: "Corridor Hub" },
      { label: "P&G & Industrial Belt", distance: "Nearby" },
      { label: "RGI Airport (Shamshabad)", distance: "Easy Drive" },
      { label: "Regional Ring Road (RRR)", distance: "Nearby" },
      { label: "Shadnagar Railway Station", distance: "Nearby" }
    ],
    frames: [
      { label: "Entrance Arch", src: "images/projects/nature-city/entrance-arch.jpg", fit: "cover", caption: "Nature City grand entrance arch" },
      { label: "Developed Roads & Lights", src: "images/projects/nature-city/beautiful-roads.jpg", fit: "cover", caption: "Developed internal roads & street lighting" },
      { label: "On-Site Sales Office", src: "images/projects/nature-city/office-exterior.jpg", fit: "cover", caption: "Operational on-site sales office" }
    ]
  }
};

const RH_VILLA_PLANS = {
  east: {
    id: "east",
    facing: "East",
    label: "East-Facing Plan — 200 Sq. Yds.",
    plotSize: "200 Sq. Yds.",
    groundFloor: "800 Sft",
    firstFloor: "800 Sft",
    totalBuiltUp: "1,600 Sft",
    image: "images/villas/east-plan.jpg",
    rooms: [
      "Ground Floor: Parking (12'9\"×15'), Puja (4'×6'2\"), Kitchen (10'5\"×10'2\"), Dining (15'2\"×13'), Hall (12'5\"×13'), Master Bedroom (14'9\"×12'8\") + Store & 2 Toilets",
      "First Floor: Family Room (18'3\"×13'), Balcony (12'9\"×10'6\"), Master Bedroom (14'9\"×12'8\"), Bedroom (14'9\"×10'2\"), Lobby & 2 Toilets"
    ]
  },
  west: {
    id: "west",
    facing: "West",
    label: "West-Facing Plan — 200 Sq. Yds.",
    plotSize: "200 Sq. Yds.",
    groundFloor: "800 Sft",
    firstFloor: "800 Sft",
    totalBuiltUp: "1,600 Sft",
    image: "images/villas/west-plan.jpg",
    rooms: [
      "Ground Floor: Parking (12'9\"×16'6\"), Puja (4'×6'), Kitchen (10'9\"×10'9\"), Dining (12'×11'2\"), Hall (12'×13'1\"), Master Bedroom (14'9\"×12'8\") + Common & Attached Toilet",
      "First Floor: Family Room (11'2\"×10'9\"), Look Down (12'×5'9\"), Balcony (12'9\"×10'6\"), Master Bedroom (14'9\"×12'8\"), Bedroom (12'×11'6\"), Store & Toilet"
    ]
  }
};

const RH_VILLA_SPECS = [
  { title: "Structure & Super Structure", detail: "RCC-framed structure as per structural design. Red brick work in cement mortar: 9\" external walls and 4\" internal walls." },
  { title: "Doors & Windows", detail: "Main Door: Teak wood frame with veneered door shutter. Internal Doors: Teak wood frame flush door laminate with Godrej locks. Windows: UPVC with safety iron grills & mosquito mesh provision." },
  { title: "Plastering, Flooring & Steps", detail: "Internal plastering with cement mortar; external sponge finish C.M (1:4). Vitrified 2'×2' tiles of reputed make; Sadarali internal steps with black granite risers." },
  { title: "Kitchen & Toilets", detail: "Black granite kitchen platform with stainless steel sink and 2' tile dadoing. Anti-skid ceramic toilet tiles with dadoing up to door level." },
  { title: "Plumbing & Electrical", detail: "Hindware/Parryware commodes with Ashirvad pipes and Hindware/Jaquar economy taps. Concealed PVC pipes with Havells/V-Guard/Polycab wiring and Havells/Legrand switches." },
  { title: "Painting & Backup", detail: "Internal wallcare putty with primer and two coats of white Asian paint; textured external paint. Generator backup for all villas, common areas, pumps, parks & clubhouse." }
];

/* ---------- Helpers ---------- */
function rhIcon(name) {
  const icons = {
    road: "bi-signpost-2", drain: "bi-droplet", power: "bi-lightning-charge",
    tank: "bi-water", tree: "bi-tree", park: "bi-flower1", plot: "bi-grid-3x3-gap",
    gate: "bi-shield-check", title: "bi-file-earmark-check", office: "bi-building",
    light: "bi-lightbulb", security: "bi-shield-lock", boundary: "bi-bounding-box"
  };
  return icons[name] || "bi-check2-circle";
}
const AMENITY_ICON_MAP = {
  "DTCP Approved Layout": "title", "30 Ft & 33–40 Ft Wide BT Roads": "road",
  "Underground Drainage": "drain", "Underground Electricity": "power",
  "Overhead Water Tank": "tank", "Avenue Plantation": "tree",
  "Park & Children's Play Area": "park", "Well-Demarcated Plots": "plot",
  "Compound Entrance Arch": "gate", "Clear & Litigation-Free Title": "title",
  "Developed BT Roads": "road", "Street Lighting": "light",
  "On-Site Sales Office": "office", "Entrance Arch & Boundary Wall": "gate",
  "Avenue Plantation (Ongoing)": "tree", "Site Security": "security",
  "Entrance Arch": "gate", "Roads Under Development": "road",
  "Footpaths Under Construction": "road", "On-Site Office Building": "office",
  "Layout Boundary Marking": "boundary", "Active Site Development": "plot"
};

/* ---------- Card renderer (used on Home + Projects listing) ---------- */
function rhRenderProjectCard(p, index) {
  const cat = RH_PROJECT_CATEGORIES.find(c => c.projects.includes(p.id));
  const catId = cat ? cat.id : "s2-homes";
  const badgesHtml = p.badges ? `<div class="project-card-badges">${p.badges.map(b => `<span class="mini-badge"><i class="bi bi-check-circle-fill"></i>${b}</span>`).join("")}</div>` : "";
  const highlightHtml = p.highlight ? `<div class="project-card-highlight"><i class="bi bi-bank"></i> ${p.highlight}</div>` : "";
  const landmarksHtml = p.landmarks ? `<div class="project-card-landmarks"><div class="landmarks-label">Nearby Landmarks</div><div class="landmarks-chips">${p.landmarks.map(l => `<span>${l}</span>`).join("")}</div></div>` : "";
  return `
  <div class="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="${index * 100}">
    <div class="project-card theme-${p.theme}" data-category="${catId}" data-project="${p.id}">
      <div class="project-card-img tilt-wrap">
        <img src="${p.cardImage}" alt="${p.name} — ${p.shortLocation}" loading="lazy">
        <span class="project-card-tag">${p.tag}</span>
      </div>
      <div class="project-card-body">
        <div class="project-card-loc"><i class="bi bi-geo-alt-fill"></i> ${p.shortLocation}</div>
        <h3>${p.name}</h3>
        <p class="desc">${p.shortDesc}</p>
        ${badgesHtml}
        ${highlightHtml}
        ${landmarksHtml}
        <a href="project-detail.html?project=${p.slug}" class="btn-rh btn-rh-outline"><span>Know More</span> <i class="bi bi-arrow-right"></i></a>
      </div>
    </div>
  </div>`;
}

function rhRenderFeaturedProjects(targetSelector) {
  const target = document.querySelector(targetSelector);
  if (!target) return;
  target.innerHTML = RH_PROJECT_ORDER.map((id, i) => rhRenderProjectCard(RH_PROJECTS[id], i)).join("");
}

function rhRenderProjectListing(targetSelector) {
  const target = document.querySelector(targetSelector);
  if (!target) return;
  target.innerHTML = RH_PROJECT_ORDER.map((id, i) => rhRenderProjectCard(RH_PROJECTS[id], i)).join("");
}

/* ---------- Project detail page ---------- */
function rhGetProjectFromURL() {
  const params = new URLSearchParams(window.location.search);
  const slug = params.get("project") || "brindavanam";
  return RH_PROJECTS[slug] || RH_PROJECTS["brindavanam"];
}

function rhRenderProjectDetail() {
  const heroEl = document.getElementById("pd-hero");
  if (!heroEl) return; // not on detail page

  const p = rhGetProjectFromURL();
  document.title = `${p.name} — ${p.shortLocation} | S2 Homes`;
  document.body.setAttribute("data-theme", p.theme);

  document.getElementById("pd-hero-img").src = p.heroImage;
  document.getElementById("pd-hero-img").alt = p.name;
  document.getElementById("pd-tag").textContent = p.tag;
  document.getElementById("pd-name").textContent = p.name;
  document.getElementById("pd-location").textContent = p.location;
  document.getElementById("pd-type").textContent = p.type;
  document.getElementById("pd-crumb").textContent = p.name;
  document.getElementById("pd-longdesc").textContent = p.longDesc;
  document.getElementById("pd-masterplan").textContent = p.masterplanNote;

  // Amenities
  const amenEl = document.getElementById("pd-amenities");
  amenEl.innerHTML = p.amenities.map(a => `
    <div class="col-md-6 col-lg-4">
      <div class="amenity-chip"><i class="bi ${rhIcon(AMENITY_ICON_MAP[a])}"></i><span>${a}</span></div>
    </div>`).join("");

  // Location advantages
  const locEl = document.getElementById("pd-location-list");
  locEl.innerHTML = p.locationAdvantages.map(l => `<li><i class="bi bi-check-circle-fill"></i><span>${l}</span></li>`).join("");

  // Gallery
  const galEl = document.getElementById("pd-gallery");
  galEl.innerHTML = p.gallery.map((g, i) => `
    <div class="gallery-item${i === 0 ? " big" : ""}" data-index="${i}">
      <img src="${g.src}" alt="${g.caption}" loading="lazy">
    </div>`).join("");

  window.RH_CURRENT_GALLERY = p.gallery;

  // Video (Silicon City only) — click-to-play, no video bytes fetched until requested
  const videoSection = document.getElementById("pd-video-section");
  if (p.hasVideo && videoSection) {
    videoSection.style.display = "";
    const posterImg = document.getElementById("pd-video-poster-img");
    const posterWrap = document.getElementById("pd-video-poster-wrap");
    const playBtn = document.getElementById("pd-video-play-btn");
    const videoWrap = document.getElementById("pd-video-wrap");
    const videoEl = document.getElementById("pd-video");
    posterImg.src = p.videoPoster;
    posterWrap.style.display = "";
    if (videoWrap) videoWrap.style.display = "none";

    function loadAndPlayVideo() {
      const source = document.createElement("source");
      source.src = p.videoSrc;
      source.type = "video/mp4";
      videoEl.innerHTML = "";
      videoEl.appendChild(source);
      videoEl.setAttribute("poster", p.videoPoster);
      videoEl.load();
      posterWrap.style.display = "none";
      if (videoWrap) videoWrap.style.display = "flex";
      videoEl.play().catch(() => {});
    }
    playBtn.onclick = loadAndPlayVideo;
    posterWrap.onclick = loadAndPlayVideo;
  } else if (videoSection) {
    videoSection.style.display = "none";
  }

  // Enquiry project pre-fill
  const enquirySelect = document.getElementById("pd-enquiry-project");
  if (enquirySelect) enquirySelect.value = p.name;

  // theme accent class on card-ish elements
  document.querySelectorAll(".theme-target").forEach(el => {
    el.classList.remove("theme-green", "theme-blue", "theme-brown");
    el.classList.add(`theme-${p.theme}`);
  });

  // Related projects (the other two)
  const relatedEl = document.getElementById("pd-related");
  if (relatedEl) {
    const others = RH_PROJECT_ORDER.filter(id => id !== p.id);
    relatedEl.innerHTML = others.map((id, i) => rhRenderProjectCard(RH_PROJECTS[id], i)).join("");
  }

  if (window.AOS) setTimeout(() => AOS.refreshHard(), 60);
}

/* ---------- Tabs ---------- */
function rhInitDetailTabs() {
  const tabs = document.querySelectorAll(".detail-tab");
  if (!tabs.length) return;
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      document.querySelectorAll(".detail-pane").forEach(p => p.classList.remove("active"));
      tab.classList.add("active");
      document.getElementById(tab.dataset.pane).classList.add("active");
    });
  });
}

/* ---------- Filter chips (Projects listing page — 2-level category + project filter) ---------- */
function rhInitProjectFilters() {
  const catEl = document.getElementById("projects-cat-tabs");
  const subEl = document.getElementById("projects-sub-tabs");
  if (!catEl || !subEl) return;

  let activeCat = "all";
  let activeProj = "all";

  function applyFilter() {
    document.querySelectorAll("#all-projects-grid .project-card").forEach(card => {
      const catMatch = activeCat === "all" || card.dataset.category === activeCat;
      const projMatch = activeProj === "all" || card.dataset.project === activeProj;
      card.closest("[data-aos]").style.display = (catMatch && projMatch) ? "" : "none";
    });
  }

  function renderSubTabs() {
    subEl.style.display = "none";
    subEl.innerHTML = "";
  }

  function renderCatTabs() {
    const cats = [{ id: "all", label: "All Projects" }, ...RH_PROJECT_CATEGORIES];
    catEl.innerHTML = cats.map(c =>
      `<button type="button" class="hp-cat-tab${c.id === activeCat ? " active" : ""}" data-cat="${c.id}">${c.label}</button>`
    ).join("");
    catEl.querySelectorAll(".hp-cat-tab").forEach(btn => {
      btn.addEventListener("click", () => {
        activeCat = btn.dataset.cat;
        activeProj = "all";
        renderCatTabs();
        renderSubTabs();
        applyFilter();
      });
    });
  }

  renderCatTabs();
  renderSubTabs();
  applyFilter();
}

/* ---------- Lightbox ---------- */
function rhInitLightbox() {
  const lb = document.getElementById("rh-lightbox");
  if (!lb) return;
  const lbImg = document.getElementById("rh-lightbox-img");
  let currentIndex = 0;

  function open(index) {
    const gallery = window.RH_CURRENT_GALLERY || [];
    if (!gallery.length) return;
    currentIndex = index;
    lbImg.src = gallery[currentIndex].src;
    lbImg.alt = gallery[currentIndex].caption;
    lb.classList.add("show");
    document.body.style.overflow = "hidden";
  }
  function close() {
    lb.classList.remove("show");
    document.body.style.overflow = "";
  }
  function nav(dir) {
    const gallery = window.RH_CURRENT_GALLERY || [];
    currentIndex = (currentIndex + dir + gallery.length) % gallery.length;
    lbImg.src = gallery[currentIndex].src;
    lbImg.alt = gallery[currentIndex].caption;
  }

  document.addEventListener("click", (e) => {
    const item = e.target.closest(".gallery-item");
    if (item) open(parseInt(item.dataset.index, 10));
  });
  lb.querySelector(".rh-lightbox-close").addEventListener("click", close);
  lb.querySelector(".prev").addEventListener("click", () => nav(-1));
  lb.querySelector(".next").addEventListener("click", () => nav(1));
  lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("show")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") nav(-1);
    if (e.key === "ArrowRight") nav(1);
  });
}

/* ---------- Home Interactive Showcase + Villa Floor Plans + Zoom Modal ---------- */
let rhZoomState = { items: [], index: 0 };

function rhOpenZoomModal({ items, index = 0, title, caption, src }) {
  const modal = document.getElementById("rh-zoom-modal");
  if (!modal) return;
  rhZoomState.items = items && items.length ? items : [{ src, label: title || "", caption: caption || "" }];
  rhZoomState.index = Math.max(0, Math.min(index, rhZoomState.items.length - 1));
  rhUpdateZoomModal();
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function rhUpdateZoomModal() {
  const modal = document.getElementById("rh-zoom-modal");
  if (!modal) return;
  const item = rhZoomState.items[rhZoomState.index];
  document.getElementById("rh-zoom-img").src = item.src;
  document.getElementById("rh-zoom-img").alt = item.label || "";
  document.getElementById("rh-zoom-title").textContent = item.title || item.label || "";
  document.getElementById("rh-zoom-caption").textContent = item.caption || "";
  const multi = rhZoomState.items.length > 1;
  document.getElementById("rh-zoom-prev").style.display = multi ? "" : "none";
  document.getElementById("rh-zoom-next").style.display = multi ? "" : "none";
}

function rhInitZoomModal() {
  const modal = document.getElementById("rh-zoom-modal");
  if (!modal) return;
  const close = () => {
    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };
  const nav = (dir) => {
    if (rhZoomState.items.length <= 1) return;
    rhZoomState.index = (rhZoomState.index + dir + rhZoomState.items.length) % rhZoomState.items.length;
    rhUpdateZoomModal();
  };
  document.getElementById("rh-zoom-close").addEventListener("click", close);
  document.getElementById("rh-zoom-prev").addEventListener("click", () => nav(-1));
  document.getElementById("rh-zoom-next").addEventListener("click", () => nav(1));
  modal.addEventListener("click", (e) => { if (e.target === modal) close(); });
  document.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("show")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") nav(-1);
    if (e.key === "ArrowRight") nav(1);
  });
}

function rhInitHomeShowcase() {
  const catEl = document.getElementById("home-category-tabs");
  const tabsEl = document.getElementById("home-project-tabs");
  if (!tabsEl) return;

  let activeCat = RH_PROJECT_CATEGORIES[0].id;
  let activeId = RH_PROJECT_CATEGORIES[0].projects[0];
  let frameIndex = 0;

  function renderCategories() {
    if (!catEl) return;
    catEl.innerHTML = RH_PROJECT_CATEGORIES.map(c =>
      `<button type="button" class="hp-cat-tab${c.id === activeCat ? " active" : ""}" data-cat="${c.id}">${c.label}</button>`
    ).join("");
    catEl.querySelectorAll(".hp-cat-tab").forEach(btn => {
      btn.addEventListener("click", () => {
        activeCat = btn.dataset.cat;
        const catObj = RH_PROJECT_CATEGORIES.find(c => c.id === activeCat) || RH_PROJECT_CATEGORIES[0];
        activeId = catObj.projects[0];
        frameIndex = 0;
        renderCategories();
        renderProjectTabs();
        renderProject();
      });
    });
  }

  function renderProjectTabs() {
    const catObj = RH_PROJECT_CATEGORIES.find(c => c.id === activeCat) || RH_PROJECT_CATEGORIES[0];
    tabsEl.innerHTML = catObj.projects.map(id => {
      const p = RH_PROJECTS[id];
      return `<button type="button" class="hp-tab${id === activeId ? " active" : ""}" data-project="${id}">${p.name}</button>`;
    }).join("");
    tabsEl.querySelectorAll(".hp-tab").forEach(btn => {
      btn.addEventListener("click", () => {
        activeId = btn.dataset.project;
        frameIndex = 0;
        renderProject();
      });
    });
  }

  function renderProject() {
    const p = RH_PROJECTS[activeId];
    const meta = RH_HOME_SHOWCASE_META[activeId];
    const frames = meta.frames;
    const activeFrame = frames[frameIndex] || frames[0];

    tabsEl.querySelectorAll(".hp-tab").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.project === activeId);
    });

    document.querySelector("#hp-approval-badge span").textContent = meta.approval;
    document.getElementById("hp-type-badge").textContent = p.type;

    const mainImg = document.getElementById("hp-main-img");
    mainImg.src = activeFrame.src;
    mainImg.alt = `${p.name} - ${activeFrame.label}`;
    mainImg.className = activeFrame.fit === "cover" ? "fit-cover" : "fit-contain";

    const thumbsEl = document.getElementById("hp-thumbs");
    thumbsEl.innerHTML = frames.map((f, idx) => `
      <button type="button" class="hp-thumb-btn${idx === frameIndex ? " active" : ""}" data-frame="${idx}">
        <div class="hp-thumb-img"><img src="${f.src}" alt="${f.label}" loading="lazy"></div>
        <span>${f.label}</span>
      </button>
    `).join("");

    thumbsEl.querySelectorAll(".hp-thumb-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        frameIndex = parseInt(btn.dataset.frame, 10);
        renderProject();
      });
    });

    const openGalleryZoom = () => {
      rhOpenZoomModal({
        items: frames.map(f => ({ ...f, title: `${p.name} — ${f.label}` })),
        index: frameIndex
      });
    };
    document.getElementById("hp-zoom-btn").onclick = openGalleryZoom;
    document.getElementById("hp-main-stage").onclick = openGalleryZoom;

    document.getElementById("hp-status").textContent = meta.status;
    document.getElementById("hp-plot-pill").textContent = meta.plotSizes;
    document.getElementById("hp-name").textContent = p.name;
    document.getElementById("hp-subtitle").textContent = `— ${meta.subtitle}`;
    document.getElementById("hp-location").textContent = p.location;
    document.getElementById("hp-summary").textContent = p.shortDesc;
    document.getElementById("hp-approval-val").textContent = meta.approval;
    document.getElementById("hp-loan-val").textContent = meta.loanNote;

    document.getElementById("hp-highlights").innerHTML = meta.highlights.map(h => `
      <div class="hp-highlight-item">
        <span class="hp-hl-label">${h.label}</span>
        <span class="hp-hl-dist">${h.distance}</span>
      </div>
    `).join("");

    document.getElementById("hp-amenities").innerHTML = p.amenities.slice(0, 8).map(a => `
      <div class="hp-amenity-item"><i class="bi bi-check-circle-fill"></i><span>${a}</span></div>
    `).join("");

    const primaryCta = document.getElementById("hp-primary-cta");
    primaryCta.innerHTML = `<i class="bi bi-file-earmark-text"></i> Request Brochure`;
    primaryCta.onclick = () => rhOpenBrochureModal(p.name);

    const secondaryCta = document.getElementById("hp-secondary-cta");
    secondaryCta.href = `project-detail.html?project=${p.slug}`;
    secondaryCta.textContent = `Explore ${p.name}`;
  }

  window.rhSelectHomeProject = (catId, projId) => {
    activeCat = catId;
    activeId = projId;
    frameIndex = 0;
    renderCategories();
    renderProjectTabs();
    renderProject();
  };

  renderCategories();
  renderProjectTabs();
  renderProject();
}

function rhInitVillaShowcase() {
  const tabsEl = document.getElementById("villa-facing-tabs");
  const accEl = document.getElementById("vp-specs-accordion");
  if (!tabsEl || !accEl) return;

  let facing = "east";
  let openSpec = 0;

  function renderPlan() {
    const plan = RH_VILLA_PLANS[facing];
    tabsEl.querySelectorAll(".hp-tab").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.facing === facing);
    });
    const img = document.getElementById("vp-plan-img");
    img.src = plan.image;
    img.alt = plan.label;
    document.getElementById("vp-plot-size").textContent = plan.plotSize;
    document.getElementById("vp-gf-area").textContent = plan.groundFloor;
    document.getElementById("vp-ff-area").textContent = plan.firstFloor;
    document.getElementById("vp-total-area").textContent = plan.totalBuiltUp;
    document.getElementById("vp-rooms-box").innerHTML = plan.rooms.map(r => `
      <div class="vp-room-line"><i class="bi bi-house-door"></i><span>${r}</span></div>
    `).join("");

    document.getElementById("vp-inspect-btn").onclick = () => {
      rhOpenZoomModal({
        src: plan.image,
        title: plan.label,
        caption: `Total Built-Up Area: ${plan.totalBuiltUp} (${plan.groundFloor} GF + ${plan.firstFloor} FF)`
      });
    };
  }

  function renderSpecs() {
    accEl.innerHTML = RH_VILLA_SPECS.map((s, idx) => `
      <div class="vp-acc-item${openSpec === idx ? " open" : ""}">
        <button type="button" class="vp-acc-btn" data-spec="${idx}">
          <span>${s.title}</span>
          <i class="bi bi-chevron-down"></i>
        </button>
        <div class="vp-acc-body">${s.detail}</div>
      </div>
    `).join("");

    accEl.querySelectorAll(".vp-acc-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.dataset.spec, 10);
        openSpec = openSpec === idx ? -1 : idx;
        renderSpecs();
      });
    });
  }

  tabsEl.querySelectorAll(".hp-tab").forEach(btn => {
    btn.addEventListener("click", () => {
      facing = btn.dataset.facing;
      renderPlan();
    });
  });

  renderPlan();
  renderSpecs();
}

function rhOpenBrochureModal(projectName) {
  const modal = document.getElementById("rh-brochure-modal");
  if (!modal) return;
  const form = document.getElementById("rh-brochure-form");
  const success = document.getElementById("rh-brochure-success");
  document.getElementById("rh-brochure-title").textContent = `Request ${projectName} Brochure`;
  document.getElementById("br-project").value = projectName;
  document.getElementById("br-success-project").textContent = projectName;
  if (form) { form.style.display = ""; form.reset(); document.getElementById("br-project").value = projectName; }
  if (success) success.style.display = "none";
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function rhInitBrochureModal() {
  const modal = document.getElementById("rh-brochure-modal");
  if (!modal) return;
  const close = () => {
    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };
  document.getElementById("rh-brochure-close").addEventListener("click", close);
  modal.addEventListener("click", (e) => { if (e.target === modal) close(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("show")) close();
  });
  const form = document.getElementById("rh-brochure-form");
  const success = document.getElementById("rh-brochure-success");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      form.style.display = "none";
      if (success) success.style.display = "block";
    });
  }
}

function rhInitAllProjectsPopup() {
  const modal = document.getElementById("rh-all-projects-modal");
  const body = document.getElementById("ap-modal-body");
  if (!modal || !body) return;

  body.innerHTML = RH_PROJECT_CATEGORIES.map(cat => {
    const items = cat.projects.map(id => {
      const p = RH_PROJECTS[id];
      const meta = RH_HOME_SHOWCASE_META[id];
      return `
        <div class="ap-item" data-ap-cat="${cat.id}" data-ap-proj="${id}" role="button" tabindex="0">
          <div class="ap-item-img">
            <img src="${p.cardImage}" alt="${p.name}">
            <span class="ap-item-badge">${meta.approval}</span>
          </div>
          <div class="ap-item-info">
            <div class="ap-item-loc"><i class="bi bi-geo-alt-fill"></i> ${p.shortLocation}</div>
            <h5>${p.name}</h5>
            <p>${meta.plotSizes}</p>
            <div class="ap-item-links">
              <span class="ap-item-preview">Preview on Home <i class="bi bi-arrow-down-short"></i></span>
              <a href="project-detail.html?project=${p.slug}" class="ap-item-detail" onclick="event.stopPropagation()">Details <i class="bi bi-arrow-right"></i></a>
            </div>
          </div>
        </div>
      `;
    }).join("");
    return `
      <div class="ap-group">
        <div class="ap-group-head">
          <span class="hg-group-badge">${cat.label}</span>
          <span class="ap-group-sub">${cat.projects.length} Projects</span>
        </div>
        <div class="ap-grid">${items}</div>
      </div>
    `;
  }).join("");

  const open = () => {
    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };
  const close = () => {
    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    try { sessionStorage.setItem("rh_all_projects_seen", "1"); } catch {}
  };

  document.getElementById("ap-modal-close").addEventListener("click", close);
  modal.addEventListener("click", (e) => { if (e.target === modal) close(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("show")) close();
  });

  const triggerBtn = document.getElementById("open-all-projects-btn");
  if (triggerBtn) triggerBtn.addEventListener("click", open);

  body.querySelectorAll(".ap-item").forEach(card => {
    const pick = () => {
      const catId = card.dataset.apCat;
      const projId = card.dataset.apProj;
      close();
      if (typeof window.rhSelectHomeProject === "function") {
        window.rhSelectHomeProject(catId, projId);
      }
      const showcase = document.getElementById("home-projects-showcase");
      if (showcase) showcase.scrollIntoView({ behavior: "smooth", block: "start" });
      if (window.AOS) setTimeout(() => AOS.refreshHard(), 450);
    };
    card.addEventListener("click", pick);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); }
    });
  });

  let seen = false;
  try { seen = !!sessionStorage.getItem("rh_all_projects_seen"); } catch {}
  if (!seen) {
    setTimeout(open, 1400);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  rhInitHomeShowcase();
  rhInitAllProjectsPopup();
  rhInitVillaShowcase();
  rhInitZoomModal();
  rhInitBrochureModal();
  rhRenderFeaturedProjects("#featured-projects-grid");
  rhRenderProjectListing("#all-projects-grid");
  rhRenderProjectDetail();
  rhInitDetailTabs();
  rhInitProjectFilters();
  rhInitLightbox();
});
