export type CommercialPageSection = {
  heading: string;
  body: string;
  points?: string[];
};

export type CommercialPage = {
  slug: string;
  navLabel: string;
  eyebrow: string;
  /** SEO <title> */
  title: string;
  description: string;
  keywords: string;
  h1: string;
  intro: string;
  heroImage: string;
  highlights: { label: string; value: string }[];
  sections: CommercialPageSection[];
  /** Optional transparent planning-assumption table */
  assumptions?: {
    heading: string;
    rows: { label: string; value: string }[];
    note: string;
  };
  faqs: { question: string; answer: string }[];
  related: { label: string; to: string }[];
};

const COMMERCIAL_IMAGE =
  'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80';

export const COMMERCIAL_ASSUMPTION_NOTE =
  'These are illustrative planning assumptions for UK commercial rooftop solar, not a quotation. Actual cost, generation and payback depend on your site survey, load profile, energy contract and DNO connection. Always confirm figures with your installer and accountant.';

export const COMMERCIAL_PAGES: CommercialPage[] = [
  {
    slug: 'installation',
    navLabel: 'Commercial Installation',
    eyebrow: 'Commercial Installation',
    title: 'Commercial Solar Installation UK | Business Solar Installers',
    description:
      'How commercial solar installation works in the UK: project stages, system sizing, DNO connection and what to check before appointing a business solar installer.',
    keywords:
      'commercial solar installation UK, business solar installation, commercial solar installers UK, commercial solar project',
    h1: 'Commercial solar installation in the UK',
    intro:
      'A commercial solar installation is a multi-stage engineering project, not an off-the-shelf purchase. Understanding the stages, the decisions that shape design, and how to evaluate installers is what separates a smooth project from an expensive one.',
    heroImage: COMMERCIAL_IMAGE,
    highlights: [
      { label: 'Typical size range', value: '50 kWp - 1 MWp+' },
      { label: 'Programme', value: 'Weeks to months' },
      { label: 'Design life', value: '25+ years' },
    ],
    sections: [
      {
        heading: 'How a commercial solar project is delivered',
        body: 'Most UK commercial projects follow a consistent sequence. Skipping or rushing any stage is the most common cause of delays, cost overruns, and disappointing generation once the system is live.',
        points: [
          'Feasibility review of your load profile, tariffs and site constraints',
          'Physical site survey and structural assessment of the mounting surface',
          'System design and yield modelling for the specific roof orientation and pitch',
          'DNO (Distribution Network Operator) application and grid connection approval',
          'Installation, testing and commissioning of the array and inverters',
          'Handover, monitoring setup and an agreed operations & maintenance plan',
        ],
      },
      {
        heading: 'What actually determines system size',
        body: 'Commercial system size is not simply "how many panels fit on the roof". Good design balances three limits - physical space, on-site demand, and the export capacity your network operator will allow.',
        points: [
          'Usable area after shading, rooflights, plant and access routes',
          'Daytime electrical demand, which drives the value of each generated kWh',
          'Roof loading capacity and the condition of the roof covering',
          'The export limit and metering arrangement agreed with your DNO',
        ],
      },
      {
        heading: 'How to evaluate a commercial installer',
        body: 'For projects at commercial scale, capability matters as much as price. Compare installers on the depth of design work they provide and the clarity of their aftercare offer, not just the headline figure.',
        points: [
          'MCS certification where the project and tariff support it',
          'Demonstrated experience at your project scale and sector',
          'In-house design, electrical and commissioning capability',
          'A written O&M and monitoring proposal, not a verbal promise',
          'Clear warranty, performance and workmanship terms in the contract',
        ],
      },
    ],
    faqs: [
      {
        question: 'How long does a commercial solar installation take?',
        answer:
          'Smaller commercial systems can be installed in days once approved, but the full project - from survey and design through DNO approval to commissioning - usually runs for several weeks to a few months depending on grid connection requirements and site access.',
      },
      {
        question: 'Do I need planning permission for commercial solar?',
        answer:
          'Many rooftop commercial installations fall under permitted development, but listed buildings, conservation areas, ground-mount arrays and certain roof types usually need a formal planning application. Your installer should confirm the position for your specific site before work starts.',
      },
      {
        question: 'Can solar be installed without disrupting operations?',
        answer:
          'On most commercial sites, yes. A competent installer will agree working hours, crane or access arrangements, and electrical shutdown windows in advance so the installation is phased around your operating schedule rather than disrupting it.',
      },
    ],
    related: [
      { label: 'Commercial solar costs', to: '/commercial-solar/costs' },
      { label: 'Commercial solar ROI', to: '/commercial-solar/roi' },
      { label: 'Get commercial quotes', to: '/commercial-solar/quotes' },
      { label: 'Commercial solar calculator', to: '/commercial-solar/calculator' },
    ],
  },
  {
    slug: 'warehouse-solar',
    navLabel: 'Warehouse Solar',
    eyebrow: 'Warehouse Solar',
    title: 'Solar Panels for Warehouses | Warehouse Solar UK',
    description:
      'How solar panels work for UK warehouses and distribution centres: roof structure, large-array sizing, daytime load matching and payback assumptions.',
    keywords:
      'solar panels for warehouses, warehouse solar, warehouse solar panels UK, distribution centre solar',
    h1: 'Solar panels for warehouses and distribution centres',
    intro:
      'Warehouses combine very large roof areas with long daytime operating hours. That combination - lots of space plus demand that runs while the sun is up - is why warehouse solar is often the strongest commercial case in the UK.',
    heroImage: COMMERCIAL_IMAGE,
    highlights: [
      { label: 'Roof area', value: 'Often 1,000s m²' },
      { label: 'Daytime load', value: 'High' },
      { label: 'Indicative payback', value: '4 - 7 years' },
    ],
    sections: [
      {
        heading: 'Why warehouses suit solar so well',
        body: 'The economics of solar improve with scale and self-consumption, and warehouses tend to score well on both. Large uninterrupted roofs allow big arrays, while forklift charging, refrigeration, lighting and automation create steady daytime demand.',
        points: [
          'Large, continuous roof planes with limited shading',
          'Operating hours that overlap peak solar generation',
          'Forklift and EV fleet charging that can absorb midday surplus',
          'Economies of scale that lower cost per installed kWp',
        ],
      },
      {
        heading: 'Roof structure and loading',
        body: 'The roof is the single biggest technical variable on a warehouse project. Standing-seam and trapezoidal metal roofs are common and usually straightforward, but loading capacity, covering age and waterproofing all influence design and cost.',
        points: [
          'Purlin spacing and structural loading capacity',
          'Roof covering type, age and remaining service life',
          'Fixed, ballasted or rail-mounted system depending on the roof',
          'Penetration strategy and how waterproofing warranties are protected',
        ],
      },
      {
        heading: 'Size to the load, not just the roof',
        body: 'Filling every square metre is rarely the best plan. The goal is to match generation to consumption so most kilowatt-hours are used on site, with any surplus either stored or exported within your DNO limit.',
        points: [
          'Prioritise self-consumption over raw generation volume',
          'Check the export limit before committing to a system size',
          'Consider battery storage to shift midday surplus into the evening',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can my warehouse roof take solar panels?',
        answer:
          'In most cases yes, but it depends on the structure and the covering. A structural assessment checks loading capacity, purlin spacing and roof condition, while the installer confirms how the mounting system protects waterproofing and warranties.',
      },
      {
        question: 'How much electricity can a warehouse roof generate?',
        answer:
          'Generation scales with installed capacity and location. As a guide, each installed kWp produces roughly 850-1,000 kWh per year in the UK, so a large distribution centre can offset a substantial share of its daytime demand. Exact output depends on orientation, pitch and shading.',
      },
      {
        question: 'Is warehouse solar worth it if we only use power during the day?',
        answer:
          'That is often the ideal scenario. Because warehouse operations run while the sun is up, a high proportion of generation can be consumed on site instead of exported at a lower rate, which is what drives strong payback.',
      },
    ],
    related: [
      { label: 'Commercial solar costs', to: '/commercial-solar/costs' },
      { label: 'Commercial solar ROI', to: '/commercial-solar/roi' },
      { label: 'Commercial battery storage', to: '/commercial-solar/battery-storage' },
      { label: 'Get commercial quotes', to: '/commercial-solar/quotes' },
    ],
  },
  {
    slug: 'agricultural-solar',
    navLabel: 'Agricultural Solar',
    eyebrow: 'Agricultural Solar',
    title: 'Solar Panels for Farms | Agricultural Solar UK',
    description:
      'Solar panels for UK farms: sizing for dairy, poultry and crop loads, barn roofs versus ground-mount, planning considerations and payback assumptions.',
    keywords:
      'solar panels for farms, agricultural solar, farm solar panels UK, solar for farms',
    h1: 'Solar panels for farms and agricultural businesses',
    intro:
      'Farms usually have the two things solar needs most: space and daytime electrical demand. Dairy, poultry, grain drying, irrigation and cold storage loads all run when the sun is up, which makes agriculture a natural fit for solar PV.',
    heroImage: COMMERCIAL_IMAGE,
    highlights: [
      { label: 'Ground-mount', value: 'Often viable' },
      { label: 'Demand', value: 'Daytime-heavy' },
      { label: 'Indicative payback', value: '5 - 8 years' },
    ],
    sections: [
      {
        heading: 'Which farm loads suit solar',
        body: 'Solar works best when generation lines up with demand. Many agricultural operations run their heaviest equipment during daylight hours, so a high share of generation can be used on site rather than exported.',
        points: [
          'Dairy: milking, parlour cooling and slurry handling',
          'Poultry: ventilation, lighting and feed systems',
          'Arable: grain drying, handling and irrigation pumping',
          'Cold storage and refrigeration that runs around the clock',
        ],
      },
      {
        heading: 'Barn roofs versus ground-mount',
        body: 'Older barn roofs may not be strong enough or may be close to the end of their life, which is why ground-mount arrays are common on farms. The right choice depends on roof condition, available land and planning constraints.',
        points: [
          'Rooftop arrays avoid using productive land',
          'Ground-mount allows larger capacity and easier maintenance',
          'Ground-mount normally needs a planning application',
          'Access, security and shading all influence layout',
        ],
      },
      {
        heading: 'Planning and grid considerations',
        body: 'Agricultural solar has its own planning and connection landscape. Rural grid capacity can be limited, so understanding your DNO position early avoids designing a system that cannot be connected as planned.',
        points: [
          'Confirm permitted development rights versus a full application',
          'Check landscape, heritage and green-belt designations',
          'Assess rural grid capacity and export limits early',
          'Understand how solar interacts with diversification plans',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is solar a good investment for a farm?',
        answer:
          'Often yes, because farms typically have both space and daytime electrical demand. The strength of the case depends on your load profile, the export limit your network operator grants, and how much of the generation you use on site rather than export.',
      },
      {
        question: 'Do I need planning permission for farm solar?',
        answer:
          'Rooftop solar on farm buildings frequently falls under permitted development, subject to conditions. Ground-mount arrays almost always require a planning application. Because rules vary by site and designation, confirm the position before committing.',
      },
      {
        question: 'Can solar power grain drying and cold storage?',
        answer:
          'It can contribute meaningfully, but the fit depends on timing. Grain drying is seasonal and heavy, while cold storage runs continuously. Both can be well matched alongside a battery that shifts generation to when the equipment actually runs.',
      },
    ],
    related: [
      { label: 'Commercial solar costs', to: '/commercial-solar/costs' },
      { label: 'Commercial solar ROI', to: '/commercial-solar/roi' },
      { label: 'Commercial battery storage', to: '/commercial-solar/battery-storage' },
      { label: 'Get commercial quotes', to: '/commercial-solar/quotes' },
    ],
  },
  {
    slug: 'industrial-solar',
    navLabel: 'Industrial Solar',
    eyebrow: 'Industrial Solar',
    title: 'Solar Panels for Factories | Industrial Solar UK',
    description:
      'Industrial solar for UK factories and manufacturing sites: large continuous loads, three-phase supply, phased rollout and DNO capacity constraints.',
    keywords:
      'solar panels for factories, industrial solar UK, factory solar panels, manufacturing solar',
    h1: 'Solar panels for factories and industrial sites',
    intro:
      'Factories and manufacturing sites run large, continuous electrical loads. That demand can absorb a lot of solar generation on site, but industrial projects also bring grid capacity, phasing and process-continuity considerations that need planning.',
    heroImage: COMMERCIAL_IMAGE,
    highlights: [
      { label: 'Load type', value: 'High & continuous' },
      { label: 'Supply', value: 'Three-phase' },
      { label: 'Indicative payback', value: '4 - 8 years' },
    ],
    sections: [
      {
        heading: 'Matching solar to industrial demand',
        body: 'Industrial sites often have enough daytime demand to consume most of what a large array generates, which maximises the value of each kilowatt-hour. The design challenge is matching generation to the load curve across shifts.',
        points: [
          'Identify the continuous versus intermittent load blocks',
          'Check how shift patterns affect daytime consumption',
          'Separate electrical loads from process heat and fuel demand',
          'Model self-consumption honestly rather than assuming it',
        ],
      },
      {
        heading: 'Grid, power quality and phasing',
        body: 'Industrial connections are more complex than domestic ones. Switchgear, power factor, harmonics and available capacity all matter, and projects are often delivered in phases to control cost and disruption.',
        points: [
          'Available capacity on the existing supply and any upgrade cost',
          'Switchgear, protection and inverter compatibility',
          'Phasing installation to align with capital budgets',
          'Coordinating works with production schedules and shutdowns',
        ],
      },
      {
        heading: 'Where industrial solar pays back fastest',
        body: 'The strongest industrial cases share three features: high daytime demand, good roof or land availability, and the ability to use generation on site rather than exporting it at a lower value.',
        points: [
          'High, predictable daytime electrical consumption',
          'Suitable roof area or adjacent land for a large array',
          'Export limits that still leave room for meaningful self-consumption',
        ],
      },
    ],
    faqs: [
      {
        question: 'How big can an industrial solar system be?',
        answer:
          'Industrial systems commonly range from a few hundred kWp to multi-megawatt installations. Practical size is set by usable roof or land area, the site\u2019s daytime demand and the export capacity the DNO will grant.',
      },
      {
        question: 'Can solar cover a factory\u2019s entire electricity use?',
        answer:
          'Usually it covers a portion, not all of it. Generation peaks at midday and stops at night, while factories often run around the clock. Solar can significantly reduce daytime import, with a battery helping to extend coverage into the evening.',
      },
      {
        question: 'Will solar disrupt production during installation?',
        answer:
          'A well-planned project phases the work to avoid disrupting production, with electrical connection windows agreed in advance. Roof-mounted arrays typically cause far less disruption than sites with complex switchgear upgrades.',
      },
    ],
    related: [
      { label: 'Commercial solar costs', to: '/commercial-solar/costs' },
      { label: 'Commercial solar ROI', to: '/commercial-solar/roi' },
      { label: 'Commercial battery storage', to: '/commercial-solar/battery-storage' },
      { label: 'Get commercial quotes', to: '/commercial-solar/quotes' },
    ],
  },
  {
    slug: 'office-solar',
    navLabel: 'Office Solar',
    eyebrow: 'Office Solar',
    title: 'Solar Panels for Offices | Commercial Office Solar UK',
    description:
      'Office solar in the UK: matching generation to 9-to-5 demand, HVAC loads, ESG and EPC drivers, plus landlord and tenant considerations.',
    keywords:
      'solar panels for offices, office solar UK, commercial office solar panels, business solar',
    h1: 'Solar panels for offices',
    intro:
      'Offices have a demand profile that lines up unusually well with solar. The heaviest demand - lighting, HVAC and IT - sits squarely in the working day, when generation is at its peak.',
    heroImage: COMMERCIAL_IMAGE,
    highlights: [
      { label: 'Peak demand', value: '9am - 5pm' },
      { label: 'Main load', value: 'HVAC & IT' },
      { label: 'Indicative payback', value: '5 - 9 years' },
    ],
    sections: [
      {
        heading: 'Why the office load profile suits solar',
        body: 'Because office demand peaks during working hours, a large share of generation can be consumed on site instead of exported. That high self-consumption is what makes the numbers work.',
        points: [
          'Lighting, HVAC and IT demand during daylight hours',
          'Lower weekend and evening load that storage can help bridge',
          'Workplace charging for EV fleets adding further daytime demand',
        ],
      },
      {
        heading: 'ESG, EPC and building performance',
        body: 'For many organisations the driver is not only cost. On-site renewable generation supports carbon reporting and building performance goals, which increasingly influence leasing, procurement and corporate reporting.',
        points: [
          'Supports carbon reduction and ESG reporting commitments',
          'Can contribute to Energy Performance Certificate (EPC) improvement',
          'Strengthens the sustainability case for occupiers and investors',
        ],
      },
      {
        heading: 'Landlord and tenant considerations',
        body: 'Who pays for the system and who benefits from the generation is the key question for leased offices. Getting the commercial structure right upfront avoids disputes later.',
        points: [
          'Landlord-owned systems versus occupier-funded installations',
          'Licence to alter and lease terms for roof access',
          'How benefits are shared between owner and tenant',
          'Metering and billing arrangements for the generated power',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is solar worth it for an office building?',
        answer:
          'It can be, particularly where the occupier pays for electricity and demand peaks during working hours. The strength of the case depends on the building\u2019s daytime load, roof availability and the commercial structure between landlord and tenant.',
      },
      {
        question: 'Can a tenant install solar on a leased office?',
        answer:
          'Often yes, but it requires landlord consent and usually a licence to alter. The agreement should set out ownership of the system, roof access, and how the generated electricity is metered and valued.',
      },
      {
        question: 'Does office solar help with EPC ratings?',
        answer:
          'On-site renewable generation can support building performance and carbon objectives, which feed into how energy performance is assessed and reported. Your installer and energy assessor can explain the specific impact for your building.',
      },
    ],
    related: [
      { label: 'Commercial solar costs', to: '/commercial-solar/costs' },
      { label: 'Commercial solar ROI', to: '/commercial-solar/roi' },
      { label: 'Commercial battery storage', to: '/commercial-solar/battery-storage' },
      { label: 'Get commercial quotes', to: '/commercial-solar/quotes' },
    ],
  },
  {
    slug: 'costs',
    navLabel: 'Commercial Costs',
    eyebrow: 'Commercial Costs',
    title: 'Commercial Solar Costs UK | Business Solar Prices',
    description:
      'What commercial solar costs in the UK, the drivers of price per kWp at scale, and how to compare business solar quotes on a like-for-like basis.',
    keywords:
      'commercial solar costs, commercial solar cost UK, business solar prices, cost of commercial solar panels',
    h1: 'Commercial solar costs in the UK',
    intro:
      'Commercial solar is priced differently from domestic solar. It is quoted per kilowatt-peak, and the cost per kWp typically falls as system size increases - but the cheapest headline figure is rarely the best value once design and aftercare are compared.',
    heroImage: COMMERCIAL_IMAGE,
    highlights: [
      { label: 'Priced per', value: '£ / kWp' },
      { label: 'Scale effect', value: 'Larger = cheaper' },
      { label: 'Key driver', value: 'Site & grid works' },
    ],
    sections: [
      {
        heading: 'What drives commercial solar cost',
        body: 'Two systems of the same size can differ substantially in price. The differences come from the site itself, the electrical works required, and how much design and aftercare is included.',
        points: [
          'Access, scaffolding, crane lifts and roof safety systems',
          'Roof type, condition and any strengthening required',
          'DNO connection works and switchgear upgrades',
          'Battery storage, monitoring and communications',
          'The level of design, commissioning and O&M included',
        ],
      },
      {
        heading: 'Cost per kWp falls with scale',
        body: 'Because fixed project costs - design, mobilisation, grid works - are spread across more capacity, larger systems usually achieve a lower cost per installed kWp. The bands below are illustrative planning ranges, not quotes.',
        points: [
          'Larger arrays benefit most from economies of scale',
          'Battery storage is usually quoted separately from the array',
          'Site-specific grid works can move the final figure either way',
        ],
      },
      {
        heading: 'Why the cheapest quote is rarely the best',
        body: 'Compare quotes on a like-for-like basis. A low price is only meaningful if the design, equipment specification, guarantees and aftercare are equivalent to the alternatives.',
        points: [
          'Check the equipment make, model and warranty terms',
          'Confirm what grid and electrical works are included',
          'Ask how performance will be monitored and maintained',
          'Compare yield estimates, not just system size',
        ],
      },
    ],
    assumptions: {
      heading: 'Illustrative cost ranges by system size',
      rows: [
        { label: '50 kWp system', value: 'approx. £900 - £1,100 / kWp' },
        { label: '100 kWp system', value: 'approx. £800 - £1,000 / kWp' },
        { label: '250 kWp system', value: 'approx. £700 - £900 / kWp' },
        { label: '500 kWp+ system', value: 'approx. £650 - £850 / kWp' },
      ],
      note: COMMERCIAL_ASSUMPTION_NOTE,
    },
    faqs: [
      {
        question: 'How much do commercial solar panels cost in the UK?',
        answer:
          'Cost is quoted per kilowatt-peak and falls with scale. As an illustrative guide, larger systems typically land in the region of £650-£1,100 per kWp, with smaller commercial installations at the higher end. Site-specific grid and roof works can move the final figure.',
      },
      {
        question: 'Is commercial solar cheaper than domestic solar per kW?',
        answer:
          'Usually yes on a per-kWp basis. Commercial projects spread fixed design, mobilisation and grid costs across much larger systems, which lowers the cost per installed kilowatt even though the total project cost is far higher.',
      },
      {
        question: 'What is not included in a commercial solar quote?',
        answer:
          'It varies. Roof strengthening, major switchgear upgrades, some DNO works and battery storage are often priced separately. Always confirm exactly what a quote includes before comparing it with another.',
      },
    ],
    related: [
      { label: 'Commercial solar ROI', to: '/commercial-solar/roi' },
      { label: 'Commercial installation process', to: '/commercial-solar/installation' },
      { label: 'Commercial solar calculator', to: '/commercial-solar/calculator' },
      { label: 'Get commercial quotes', to: '/commercial-solar/quotes' },
    ],
  },
  {
    slug: 'roi',
    navLabel: 'Commercial ROI',
    eyebrow: 'Commercial ROI',
    title: 'Commercial Solar ROI UK | Payback & Returns Explained',
    description:
      'How commercial solar ROI works in the UK: self-consumption, tariffs, capital allowances and financing, with a transparent payback model and stated assumptions.',
    keywords:
      'commercial solar ROI, commercial solar payback, business solar returns UK, solar ROI calculation',
    h1: 'Commercial solar ROI and payback in the UK',
    intro:
      'Commercial solar returns are driven by a small number of measurable levers. Understanding which ones matter most - and how sensitive the outcome is to each - tells you whether a project is genuinely worth pursuing.',
    heroImage: COMMERCIAL_IMAGE,
    highlights: [
      { label: 'Biggest lever', value: 'Self-consumption' },
      { label: 'Modelled payback', value: '4 - 8 years' },
      { label: 'Asset life', value: '25+ years' },
    ],
    sections: [
      {
        heading: 'How commercial solar ROI is calculated',
        body: 'Return on investment compares the net cost of the system against the value of the electricity it displaces and any export income. The higher your self-consumption, the stronger the return, because on-site power is worth more than exported power.',
        points: [
          'Value of every kWh used on site (your import tariff)',
          'Value of any exported kWh (SEG or a Power Purchase Agreement)',
          'System cost after any capital allowances or grants',
          'Expected annual generation and degradation over time',
        ],
      },
      {
        heading: 'The levers that move returns',
        body: 'Small changes to a few assumptions can shift payback significantly. Modelling the sensitivities honestly is more useful than a single headline payback figure.',
        points: [
          'Self-consumption rate - the single most powerful driver',
          'Your commercial electricity price and its expected direction',
          'Capital allowances such as Full Expensing for qualifying plant',
          'CAPEX versus lease or PPA structures',
          'Whether a battery improves the share used on site',
        ],
      },
      {
        heading: 'A transparent payback model',
        body: 'The table below shows the assumptions behind a typical commercial model. Substitute your own figures to sense-check any quote you receive.',
        points: [
          'Treat payback as a range, not a single number',
          'Stress-test the model if your tariff or load profile changes',
          'Ask installers to show the assumptions behind their figures',
        ],
      },
    ],
    assumptions: {
      heading: 'Illustrative ROI model assumptions',
      rows: [
        { label: 'Assumed electricity price', value: '£0.22 - £0.30 / kWh' },
        { label: 'Self-consumption', value: '60% - 90% of generation' },
        { label: 'Installed cost', value: '£650 - £1,100 / kWp' },
        { label: 'Annual panel degradation', value: 'approx. 0.5% per year' },
        { label: 'Modelled payback', value: '4 - 8 years' },
      ],
      note: COMMERCIAL_ASSUMPTION_NOTE,
    },
    faqs: [
      {
        question: 'What is a good ROI for commercial solar in the UK?',
        answer:
          'There is no single answer, because returns depend on your self-consumption rate, electricity price and system cost. As an illustrative planning range, well-matched daytime-heavy sites often model payback in the region of 4-8 years, but your own result will differ.',
      },
      {
        question: 'How does self-consumption affect commercial solar payback?',
        answer:
          'It is the most important factor. Electricity used on site displaces power you would otherwise buy at retail rates, whereas exported power earns a much lower rate. Higher self-consumption therefore shortens payback considerably.',
      },
      {
        question: 'Can UK businesses claim capital allowances on solar?',
        answer:
          'Capital allowances may be available on qualifying solar plant and machinery, including under the Full Expensing regime for companies. Eligibility depends on your circumstances, so confirm the position with your accountant before relying on it in a business case.',
      },
    ],
    related: [
      { label: 'Commercial solar costs', to: '/commercial-solar/costs' },
      { label: 'Commercial solar calculator', to: '/commercial-solar/calculator' },
      { label: 'Commercial battery storage', to: '/commercial-solar/battery-storage' },
      { label: 'Get commercial quotes', to: '/commercial-solar/quotes' },
    ],
  },
  {
    slug: 'battery-storage',
    navLabel: 'Commercial Batteries',
    eyebrow: 'Commercial Batteries',
    title: 'Commercial Solar Battery Storage UK | Business Batteries',
    description:
      'Commercial solar battery storage in the UK: shifting generation to peak periods, reducing demand charges, and sizing storage for business sites.',
    keywords:
      'commercial solar battery storage, business battery storage UK, commercial battery storage, solar battery for business',
    h1: 'Commercial solar battery storage',
    intro:
      'A commercial battery lets a business store solar generation instead of exporting it, then use that power when it is worth most. For sites with the right load profile, storage can improve returns well beyond what solar alone delivers.',
    heroImage: COMMERCIAL_IMAGE,
    highlights: [
      { label: 'Main benefit', value: 'Higher self-consumption' },
      { label: 'Also reduces', value: 'Peak demand charges' },
      { label: 'Sizing', value: 'Load-driven' },
    ],
    sections: [
      {
        heading: 'Why businesses pair batteries with solar',
        body: 'Solar generates at midday, but many businesses use most of their power in the morning and evening. A battery bridges that gap, moving generation to the times it would otherwise be bought from the grid at a higher price.',
        points: [
          'Stores midday surplus for use in peak periods',
          'Reduces the volume of power bought at expensive times',
          'Improves the share of solar used on site rather than exported',
        ],
      },
      {
        heading: 'Peak shaving and load shifting',
        body: 'Many commercial tariffs include demand-based charges that penalise short spikes in consumption. A battery can discharge to shave those peaks, which is a benefit solar alone cannot provide.',
        points: [
          'Cutting maximum demand to reduce capacity charges',
          'Shifting cheap or self-generated power into expensive windows',
          'Supporting resilience and certain grid-service revenues where eligible',
        ],
      },
      {
        heading: 'When a commercial battery makes sense - and when it does not',
        body: 'Storage is not automatically worth adding. It pays best where the spread between import and export value is wide and where the load profile creates something for the battery to do.',
        points: [
          'Strong case: high evening demand, low solar self-consumption without storage',
          'Weaker case: demand already well matched to daytime generation',
          'Always size storage to the load, not to the array',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do commercial solar systems need a battery?',
        answer:
          'Not always. If a business uses most of its electricity during the day, solar generation can be largely self-consumed without storage. A battery adds the most value where evening demand is significant, or where demand charges are high.',
      },
      {
        question: 'How is a commercial battery sized?',
        answer:
          'Sizing starts with the load profile, not the solar array. The goal is to store the amount of surplus generation the site can realistically use later, so the battery is driven by consumption patterns and tariff structure.',
      },
      {
        question: 'Can a commercial battery reduce demand charges?',
        answer:
          'It can. On tariffs with demand-based components, discharging the battery during short peaks can lower billed maximum demand. The value depends on your specific tariff structure and how spiky your consumption is.',
      },
    ],
    related: [
      { label: 'Commercial solar ROI', to: '/commercial-solar/roi' },
      { label: 'Commercial solar costs', to: '/commercial-solar/costs' },
      { label: 'Commercial solar calculator', to: '/commercial-solar/calculator' },
      { label: 'Get commercial quotes', to: '/commercial-solar/quotes' },
    ],
  },
];

export const COMMERCIAL_PAGE_LINKS = COMMERCIAL_PAGES.map((page) => ({
  label: page.navLabel,
  to: `/commercial-solar/${page.slug}`,
}));

export function getCommercialPage(slug: string) {
  return COMMERCIAL_PAGES.find((page) => page.slug === slug);
}
