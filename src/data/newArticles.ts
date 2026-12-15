import { currentMonth, currentYear } from './articles';
import type { ArticleData } from './articles';

export const NEW_ARTICLES: Record<string, ArticleData> = {
  'solar-panel-savings-uk': {
    title: `How Much Do Solar Panels Save in the UK? (${currentYear})`,
    description: 'A clear guide to typical solar panel savings in the UK, covering annual bill cuts, payback periods, export income and what a battery can add to the total.',
    category: 'Analysis',
    date: `${currentMonth} ${currentYear}`,
    authorId: 'solarpedia-team',
    readTime: '8 min read',
    aiSummary: 'Solar savings come mostly from using your own generation instead of buying power at around 26.32p per kWh under the Ofgem price cap. Most homes offset a large share of daytime and shoulder-hour use, with payback typically falling in the 7 to 9 year range. A battery can lift self-consumption from roughly 40% to about 75%, but its cost must be weighed against the extra value.',
    content: `
      <p>Solar panels lower your electricity bills by generating power you would otherwise buy from the grid. How much you actually save depends on three things: how much electricity the system produces, how much of it you use in the home rather than export, and how much that electricity would have cost you. Because all three vary from property to property, two neighbours can see very different results from a similar-looking installation. This guide sets out typical UK figures and the factors that move them.</p>

      <div class="my-8 bg-brand-white border border-brand-accent p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h3 class="!mt-0 !mb-1 text-lg font-bold text-brand-navy">Estimate your own savings</h3>
          <p class="!my-0 text-sm text-brand-muted">Use your postcode, roof and usage to model annual savings and payback.</p>
        </div>
        <a href="/wizard/" class="bg-brand-navy text-white px-6 py-3 rounded-full font-bold text-sm hover:opacity-90 transition-opacity whitespace-nowrap">Check My Savings</a>
      </div>

      <h2>Typical solar panel savings in the UK</h2>
      <p>A standard 4kWp system on an unshaded south-facing roof is the common baseline for UK homes. In a typical year it can cover a large share of a household's daytime and shoulder-hour electricity, though the exact figure depends on where you live and how you use power. Homes in the sunnier south tend to generate more than those in the north, but the difference is smaller than many people expect, because modern panels perform well in diffuse light.</p>
      <p>Most of the value comes from avoided import. Every kilowatt-hour you generate and use yourself replaces a unit you would have bought from your supplier. With the Ofgem price cap for a typical household sitting around 26.32p per kWh, self-consumed solar is worth considerably more than it was when energy was cheaper, which has shortened payback periods across the country.</p>

      <h2>A simple way to frame the numbers</h2>
      <p>The table below shows how the main components of savings typically break down. It is a framework for thinking about your own home rather than a quote, and the relative importance will shift depending on your tariff and habits.</p>
      <div class="overflow-x-auto my-8">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-brand-navy text-white">
              <th class="p-4 rounded-tl-xl font-bold">Component</th>
              <th class="p-4 font-bold">What it is</th>
              <th class="p-4 rounded-tr-xl font-bold">Typical importance</th>
            </tr>
          </thead>
          <tbody class="text-brand-muted">
            <tr class="border-b border-brand-accent">
              <td class="p-4 font-bold text-brand-navy">Avoided import</td>
              <td class="p-4">Solar you use at home instead of buying it</td>
              <td class="p-4">Usually the largest saving</td>
            </tr>
            <tr class="border-b border-brand-accent bg-brand-white">
              <td class="p-4 font-bold text-brand-navy">Export income</td>
              <td class="p-4">Payments for surplus power via the Smart Export Guarantee</td>
              <td class="p-4">Smaller, varies by tariff</td>
            </tr>
            <tr class="border-b border-brand-accent">
              <td class="p-4 font-bold text-brand-navy">Battery self-consumption</td>
              <td class="p-4">Shifting daytime solar into the evening</td>
              <td class="p-4">Significant if you add storage</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>Notice that export income is usually the smallest slice. That is why self-consumption, using your own power, drives most of the return over the life of the system.</p>

      <h2>What drives your savings up or down</h2>
      <ul>
        <li><strong>Roof orientation and pitch:</strong> South-facing roofs at around 30 to 40 degrees perform best, but east and west roofs still work well and spread generation across the day.</li>
        <li><strong>Shading:</strong> Chimneys, trees and neighbouring buildings reduce output, so a proper survey matters.</li>
        <li><strong>Your usage pattern:</strong> Homes that use more electricity during the day capture more of their own generation.</li>
        <li><strong>Tariff and export rate:</strong> SEG rates vary widely, from around 1p to 15p per kWh depending on supplier.</li>
      </ul>
      <p>Of these, orientation, shading and usage pattern tend to have the biggest effect on real-world results. A well-angled, unshaded roof in a home that uses power during the day will outperform a shaded roof in a home that sits empty until the evening, even if the two systems are identical.</p>

      <h2>Export income and the Smart Export Guarantee</h2>
      <p>Any surplus you do not use can be sold back to the grid through the Smart Export Guarantee (SEG). Rates are set by suppliers and vary widely, from around 1p to 15p per kWh, so it is worth shopping around rather than accepting a default rate. Export income is a useful top-up, but it rarely matches the value of using the power yourself, which is why self-consumption remains the priority.</p>

      <h2>How battery storage changes the picture</h2>
      <p>Without a battery, many homes export a large share of midday generation and then buy power back in the evening. Adding storage lets you keep more of that energy for when you need it. A battery can lift self-consumption from roughly 40% to around 75%, which raises the value of each unit you generate. That added value has to be weighed against the cost and lifespan of the battery itself.</p>
      <p>If you are weighing up storage, our guide to <a href="/solar-battery-cost/">solar battery costs</a> explains what drives the price.</p>

      <h2>How long before solar pays for itself</h2>
      <p>Payback is simply the upfront cost divided by the annual saving. For a typical 4kWp system costing roughly £5,500 to £7,000, payback commonly falls somewhere in the 7 to 9 year range, after which the electricity is effectively free for the remaining life of the panels. Your own figure will depend on your roof, your usage and your export tariff, so it is worth checking before you assume any single number applies to you.</p>

      <h2>Getting a realistic estimate</h2>
      <p>Rules of thumb are useful for planning, but they cannot account for your specific roof and habits. A tailored estimate based on your postcode, roof details and usage will always be more reliable. When you are ready to move forward, you can <a href="/solar-panel-quotes/">compare solar panel quotes</a> from installers near you.</p>
    `,
    sources: [
      { name: 'Energy Saving Trust', link: 'https://energysavingtrust.org.uk/' },
      { name: 'Ofgem', link: 'https://www.ofgem.gov.uk/' },
      { name: 'GOV.UK', link: 'https://www.gov.uk/' },
    ],
  },
  'solar-panel-grants-uk': {
    title: `Solar Panel Grants and Funding in the UK (${currentYear})`,
    description: 'Solar panel grants and funding for UK homes explained: 0% VAT, Smart Export Guarantee income and what support you can realistically expect today.',
    category: 'Costs & Financing',
    date: `${currentMonth} ${currentYear}`,
    authorId: 'solarpedia-team',
    readTime: '7 min read',
    aiSummary: 'There is currently no universal government grant for residential solar panels in the UK. The support that genuinely exists comes through 0% VAT on qualifying installations, income from the Smart Export Guarantee, and, for businesses, capital allowances and Full Expensing where eligible. Verify current rules with your installer or accountant and check your council for any local scheme.',
    content: `
      <p>Many homeowners assume there is a government grant waiting for them when they buy solar panels. In practice, the UK has not offered a universal, open-to-all residential solar grant for years. The support that does exist is real, but it arrives through the tax system, export payments and business reliefs rather than as a single cheque. This guide explains what is genuinely available and what to check before you rely on anything.</p>

      <div class="my-8 bg-brand-white border border-brand-accent p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h3 class="!mt-0 !mb-1 text-lg font-bold text-brand-navy">See real prices for your home</h3>
          <p class="!my-0 text-sm text-brand-muted">Compare quotes and check how VAT and system size affect the upfront cost.</p>
        </div>
        <a href="/solar-panel-quotes/" class="bg-brand-navy text-white px-6 py-3 rounded-full font-bold text-sm hover:opacity-90 transition-opacity whitespace-nowrap">Compare Quotes</a>
      </div>

      <h2>Is there a UK government grant for solar panels?</h2>
      <p>At the time of writing there is no universal grant for residential solar panels that any homeowner can simply claim. Schemes that do appear tend to be targeted, temporary, or run by individual councils or devolved administrations. Anyone promising a guaranteed "government grant" for a standard home installation should be treated with caution.</p>
      <p>That does not mean there is no support at all. It simply arrives through the tax system, export payments or business reliefs rather than through a single application form.</p>
      <p>Much of the confusion stems from the old Feed-in Tariff, which paid a generation tariff to early solar adopters and closed to new applicants years ago. The current landscape works differently, which is why older advice about "solar grants" no longer applies to most homes.</p>

      <h2>Support that genuinely exists</h2>
      <ul>
        <li><strong>0% VAT:</strong> Qualifying residential installations of solar panels, and batteries installed alongside them, currently benefit from a 0% VAT rate rather than the standard 20%. This is effectively a saving on the upfront price.</li>
        <li><strong>Smart Export Guarantee (SEG):</strong> Large suppliers are required to pay you for surplus electricity you export. Rates are set by suppliers and typically range from around 1p to 15p per kWh.</li>
        <li><strong>Business reliefs:</strong> For commercial installations, capital allowances and Full Expensing may apply where your business and the asset qualify, which is where business solar can be especially tax-efficient.</li>
      </ul>
      <p>VAT rules, reliefs and eligibility change over time, so confirm the current position with your installer, your accountant or HMRC before you build any of these into your budget.</p>

      <h2>A note on council and local schemes</h2>
      <p>Some councils and community groups run their own solar or retrofit programmes, sometimes in partnership with local installers. These are not national grants, and availability varies by area. It is worth checking your own council's website directly, because these schemes open and close with little notice and rarely apply across the whole country.</p>

      <h2>What to watch out for</h2>
      <p>Be sceptical of cold calls or adverts that promise a "free government grant" or refer to a solar grant you have never heard of. Reputable installers will explain the real costs and the genuine tax treatment rather than inventing schemes. If a claim sounds too good to be true, check it against an independent source such as GOV.UK or the Energy Saving Trust.</p>
      <p>It also helps to know which costs are genuine. Scaffolding, structural checks, an inverter and a battery are all normal line items, and the VAT treatment is a matter of fact rather than negotiation. Work from a written quote, and ask for the VAT position to be stated clearly on it before you commit.</p>

      <h2>How the Smart Export Guarantee pays in practice</h2>
      <p>The Smart Export Guarantee does not arrive as a grant. Instead, a participating supplier pays you a small amount for every unit of electricity you export, usually credited against your energy bill or paid into your account. To qualify you need an MCS-certified installation and a smart meter capable of half-hourly readings. Because rates vary so widely, from around 1p to 15p per kWh, the supplier you choose can matter as much as the size of your array.</p>
      <p>To understand the full upfront picture, including how VAT and system size interact, see our <a href="/solar-panels-cost/">solar panels cost guide</a>.</p>

      <h2>Business solar and tax reliefs</h2>
      <p>For commercial sites, the economics can differ meaningfully from a home. Capital allowances let many businesses deduct the cost of qualifying plant and machinery, and Full Expensing allows full relief on qualifying new equipment for eligible companies. Whether a specific solar project qualifies depends on your structure, your asset and your circumstances, so take professional advice rather than assuming.</p>
      <p>Our <a href="/commercial-solar/">commercial solar</a> overview covers the wider business case, from load profiles to procurement.</p>

      <h2>The bottom line</h2>
      <p>For most homeowners, "funding" today means 0% VAT, export income and a sensibly sized system rather than a grant. Businesses have additional tax levers worth exploring. Confirm all of it against current guidance, and be wary of anyone selling a scheme that does not exist.</p>
    `,
    sources: [
      { name: 'GOV.UK', link: 'https://www.gov.uk/' },
      { name: 'HMRC', link: 'https://www.gov.uk/government/organisations/hm-revenue-customs' },
      { name: 'Ofgem', link: 'https://www.ofgem.gov.uk/' },
      { name: 'Energy Saving Trust', link: 'https://energysavingtrust.org.uk/' },
    ],
  },
  'best-solar-panels-uk': {
    title: `Best Solar Panels in the UK: How to Choose (${currentYear})`,
    description: 'How to choose the best solar panels in the UK today: efficiency, warranties, panel types and the factors that really matter more than headline brand names.',
    category: 'Solar Panels',
    date: `${currentMonth} ${currentYear}`,
    authorId: 'j-davies',
    readTime: '7 min read',
    aiSummary: 'There is no single best solar panel for every home. The right choice balances efficiency, power rating, warranties and cost against your roof space and budget. For most UK properties, installer quality and correct system design matter more than the brand on the panel.',
    content: `
      <p>There is no single best solar panel that suits every home. The right choice balances efficiency, warranty, cost and how the panel fits your roof and budget. This guide walks through what actually matters, so you can judge quotes on substance rather than brand marketing.</p>

      <div class="my-8 bg-brand-white border border-brand-accent p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h3 class="!mt-0 !mb-1 text-lg font-bold text-brand-navy">Compare panels and prices</h3>
          <p class="!my-0 text-sm text-brand-muted">Get up to 3 local quotes that show the exact panel and inverter models.</p>
        </div>
        <a href="/solar-panel-quotes/" class="bg-brand-navy text-white px-6 py-3 rounded-full font-bold text-sm hover:opacity-90 transition-opacity whitespace-nowrap">Get Quotes</a>
      </div>

      <h2>What "best" really means for a UK roof</h2>
      <p>For most UK homes, roof space is the limiting factor rather than panel quality. If you can only fit a certain number of panels, higher-efficiency panels let you generate more from the same area. If space is plentiful, you may get better overall value from mid-range panels and putting the difference towards a battery or a better inverter.</p>

      <h2>The specs worth comparing</h2>
      <ul>
        <li><strong>Efficiency:</strong> The percentage of sunlight converted into electricity. Higher efficiency means more output per square metre, which matters most on smaller roofs.</li>
        <li><strong>Power rating:</strong> The wattage per panel. Modern residential panels commonly sit in the 400W to 450W range, though ratings keep rising.</li>
        <li><strong>Temperature coefficient:</strong> How much output drops as panels heat up. A better coefficient means less loss on warm days.</li>
        <li><strong>Warranties:</strong> The product warranty covers the panel itself, while the performance warranty guarantees output over time. They are separate and both matter.</li>
        <li><strong>Degradation rate:</strong> The expected annual drop in output. A lower figure means more generation across the panel's working life.</li>
      </ul>

      <h2>Panel types at a glance</h2>
      <div class="overflow-x-auto my-8">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-brand-navy text-white">
              <th class="p-4 rounded-tl-xl font-bold">Type</th>
              <th class="p-4 font-bold">Characteristics</th>
              <th class="p-4 rounded-tr-xl font-bold">Best for</th>
            </tr>
          </thead>
          <tbody class="text-brand-muted">
            <tr class="border-b border-brand-accent">
              <td class="p-4 font-bold text-brand-navy">Monocrystalline</td>
              <td class="p-4">Highest efficiency, dark uniform appearance</td>
              <td class="p-4">Small or constrained roofs</td>
            </tr>
            <tr class="border-b border-brand-accent bg-brand-white">
              <td class="p-4 font-bold text-brand-navy">All-black</td>
              <td class="p-4">Sleek appearance with no visible cell lines</td>
              <td class="p-4">Visible roofs where looks matter</td>
            </tr>
            <tr class="border-b border-brand-accent">
              <td class="p-4 font-bold text-brand-navy">Bifacial</td>
              <td class="p-4">Can capture light on both faces</td>
              <td class="p-4">Certain ground-mount and reflective settings</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>Most residential installations in the UK today use monocrystalline panels, often in an all-black finish for a cleaner look on the roofline.</p>

      <h2>Why the installer matters more than the badge</h2>
      <p>Two homes can buy identical panels and get very different outcomes. Mounting quality, correct inverter pairing, string design, cable routing and roof sealing all affect performance and durability. An MCS-certified installer who surveys the roof properly and stands behind their workmanship is usually worth more than a marginally better panel.</p>

      <h2>What to check in a quote</h2>
      <p>Ask for the expected annual generation, not just a price. Compare the panel brand and model, the inverter model, the product and performance warranties, the workmanship guarantee, and whether extras such as bird protection and monitoring are included. Watch for quotes that hide extras or use vague, brandless components.</p>
      <p>To see how specifications translate into cost, read our <a href="/solar-panels-cost/">solar panels cost guide</a>, then <a href="/solar-panel-quotes/">compare quotes</a> from local installers.</p>

      <h2>Understanding warranties and degradation</h2>
      <p>Panel warranties typically come in two parts. The product warranty covers defects in the panel itself and often runs for around 12 to 25 years, while the performance warranty guarantees that the panel will still produce a set percentage of its original output after 25 years. A typical performance guarantee promises somewhere around 80% to 87% of the original output at the 25-year mark, which corresponds to a low annual degradation rate.</p>
      <p>It is worth reading both figures rather than assuming a long headline warranty means strong long-term output. A panel with a longer product warranty but a faster degradation rate may deliver less over its life than a cheaper panel with a slower rate.</p>

      <h2>Matching panels to the inverter</h2>
      <p>The panels are only half of the system. The inverter converts the direct current the panels produce into usable alternating current, and its capacity and type affect how well the array performs. String inverters, micro-inverters and hybrid inverters each suit different roofs and goals. A hybrid inverter can make adding a battery later simpler, while micro-inverters can help on a shaded or complex roof.</p>
      <p>Ask your installer how the panels and inverter were matched, and whether the design leaves room to add storage or more panels in future.</p>

      <h2>Aesthetics and roof integration</h2>
      <p>Panels are a long-term fixture, so how they look matters to many owners. All-black modules and hidden mounting rails can give a cleaner finish on a visible roof, while in-roof systems sit flush with the tiles rather than on top of them. In-roof mounting often costs more and takes longer, but it can look neater on a prominent elevation. It is worth deciding early, because it affects both the quote and the installation schedule.</p>

      <h2>Common mistakes to avoid</h2>
      <p>Chasing the highest efficiency on a large open roof can be poor value. Ignoring warranty terms to save a little upfront is another. And choosing on price alone often leads to weaker components or rushed workmanship, which can cost more over the life of the system than the initial saving.</p>
    `,
    sources: [
      { name: 'Microgeneration Certification Scheme (MCS)', link: 'https://mcscertified.com/' },
      { name: 'Energy Saving Trust', link: 'https://energysavingtrust.org.uk/' },
    ],
  },
  'how-many-solar-panels-uk': {
    title: 'How Many Solar Panels Do I Need in the UK?',
    description: 'How many solar panels do I need in the UK? Find out how to size an array around your energy use, roof space, budget and export potential, with typical costs.',
    category: 'Technical Guides',
    date: `${currentMonth} ${currentYear}`,
    authorId: 'j-davies',
    readTime: '7 min read',
    aiSummary: 'Sizing a solar array comes down to your electricity use, your usable roof space and how the two line up. A typical family home using around 2,700 to 4,000 kWh a year often points to a 3kWp to 4kWp system, roughly 8 to 10 modern panels. A survey is the only way to confirm the exact figure for your roof.',
    widget: 'SystemSize',
    content: `
      <p>Working out how many solar panels you need comes down to three things: how much electricity you use, how much roof space you have, and how the two line up. This guide shows you how to size an array sensibly rather than guessing.</p>

      <div class="my-8 bg-brand-white border border-brand-accent p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h3 class="!mt-0 !mb-1 text-lg font-bold text-brand-navy">Size your system in minutes</h3>
          <p class="!my-0 text-sm text-brand-muted">Use your bill and roof details to get an indicative system size and cost.</p>
        </div>
        <a href="/wizard/" class="bg-brand-navy text-white px-6 py-3 rounded-full font-bold text-sm hover:opacity-90 transition-opacity whitespace-nowrap">Size My System</a>
      </div>

      <h2>Start with your electricity usage</h2>
      <p>Look at your annual electricity consumption in kWh, which appears on your bill. This is the anchor for sizing. A typical home might use somewhere in the region of 2,700 to 4,000 kWh a year, though larger homes and those with electric vehicles or heat pumps use considerably more.</p>

      <h2>How much does each panel produce?</h2>
      <p>In the UK, a rough planning figure is that each kWp of installed capacity generates somewhere in the order of 850 to 950 kWh a year, depending on location, orientation and shading. A modern 430W panel is therefore roughly 0.43kWp. Multiply the number of panels by that figure to estimate total installed capacity.</p>

      <h2>Matching array size to usage</h2>
      <div class="overflow-x-auto my-8">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-brand-navy text-white">
              <th class="p-4 rounded-tl-xl font-bold">Household</th>
              <th class="p-4 font-bold">Typical annual use</th>
              <th class="p-4 font-bold">Indicative size</th>
              <th class="p-4 rounded-tr-xl font-bold">Roughly how many panels</th>
            </tr>
          </thead>
          <tbody class="text-brand-muted">
            <tr class="border-b border-brand-accent">
              <td class="p-4 font-bold text-brand-navy">Low use (1 to 2 people)</td>
              <td class="p-4">Around 2,000 to 2,700 kWh</td>
              <td class="p-4">2 to 3 kWp</td>
              <td class="p-4">5 to 7 panels</td>
            </tr>
            <tr class="border-b border-brand-accent bg-brand-white">
              <td class="p-4 font-bold text-brand-navy">Average family</td>
              <td class="p-4">Around 2,700 to 4,000 kWh</td>
              <td class="p-4">3 to 4 kWp</td>
              <td class="p-4">8 to 10 panels</td>
            </tr>
            <tr class="border-b border-brand-accent">
              <td class="p-4 font-bold text-brand-navy">Home with EV or heat pump</td>
              <td class="p-4">4,500 kWh and above</td>
              <td class="p-4">5 to 6 kWp and above</td>
              <td class="p-4">12 to 15+ panels</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>These are indicative starting points. Because most generation happens during the day, a larger array usually makes sense if you can store or use the output, for example with a battery or an electric vehicle charged at home.</p>

      <h2>Roof space and panel count</h2>
      <p>A typical panel is around 1.7m by 1.1m, so each one needs roughly 1.9 square metres of usable roof. Chimneys, dormers, Velux windows and uneven roof shapes all reduce the usable area. A quick way to estimate the maximum is to divide your usable roof area by around 1.9 to get a likely panel count.</p>

      <h2>Should you size for generation or for export?</h2>
      <p>Oversizing purely to export is rarely the best value, because export rates are lower than import prices. Sizing to match your own demand, then adding storage to keep more of that energy, usually gives a stronger return. If you plan to buy an electric vehicle or a heat pump soon, it can be worth sizing for that future load rather than today's only.</p>

      <h2>Why usage matters more than your total bill</h2>
      <p>Sizing on annual consumption alone can be misleading. What matters is how much of your electricity you use when the sun is shining. A household that runs appliances, works from home or charges a car during the day will self-consume a far higher share of its solar generation than one that is empty until the evening. That in turn affects how many panels are worth installing.</p>
      <p>If most of your usage happens after dark, a smaller array paired with a battery often makes more sense than a very large array that mostly exports at low rates.</p>

      <h2>How export fits into the decision</h2>
      <p>Export provides useful income, but at rates typically of around 1p to 15p per kWh it is worth far less than the electricity you avoid buying at around 26.32p per kWh under the Ofgem price cap. That gap is the reason to design around self-consumption first, and treat export as a bonus rather than the main goal.</p>

      <h2>Should you add a battery?</h2>
      <p>A battery lets you store daytime generation for the evening and can lift self-consumption from roughly 40% to about 75%. If you are unable to use much solar during the day, storage is often the single biggest lever for improving the value of a system. Sizing the battery to cover your evening and overnight use, rather than to power the home for days, keeps the cost sensible.</p>

      <h2>Panel efficiency and how it changes the count</h2>
      <p>Higher-efficiency panels produce more power in the same footprint, which can reduce the number you need on a small roof. A 450W panel generates more per unit of area than a 400W panel, so fewer may be required to hit your target capacity. On a large roof the difference matters less, and standard-efficiency panels often deliver better overall value.</p>

      <h2>Location and how it affects output</h2>
      <p>Where you live influences how much each kWp produces. The south of England receives more sunlight than northern Scotland, so an array in Cornwall will generally generate more than the same array in the Highlands. The difference is real but usually smaller than the effects of orientation and shading, so it should not change the basic approach to sizing, only the exact figure.</p>

      <h2>Getting a precise number</h2>
      <p>A survey is the only way to confirm the exact figure for your roof. Start with an estimate, then verify it with installers. Use our <a href="/wizard/">savings wizard</a> for a tailored starting point, then <a href="/installers/">find MCS-certified installers</a> to confirm the final design.</p>
    `,
    sources: [
      { name: 'Energy Saving Trust', link: 'https://energysavingtrust.org.uk/' },
      { name: 'Microgeneration Certification Scheme (MCS)', link: 'https://mcscertified.com/' },
    ],
  },
  'solar-panels-flat-roof-uk': {
    title: 'Solar Panels for Flat Roofs: A UK Guide',
    description: 'Solar panels for flat roofs across the UK: mounting options, tilt systems, planning considerations and how to get the most from a low-pitch installation.',
    category: 'Applications',
    date: `${currentMonth} ${currentYear}`,
    authorId: 'solarpedia-team',
    readTime: '7 min read',
    aiSummary: 'Flat roofs can host solar well when panels are mounted on tilted frames, often ballasted to avoid penetrating the waterproofing. A tilt of around 10 to 15 degrees improves output and drainage. Roof condition, structural capacity and adequate spacing between rows are the main things to check.',
    widget: 'RoofSuitability',
    content: `
      <p>Flat roofs are common on extensions, garages, commercial buildings and some modern homes. They can host solar perfectly well, but the mounting approach differs from a pitched roof, and getting the tilt and layout right matters for output and weather resistance.</p>

      <div class="my-8 bg-brand-white border border-brand-accent p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h3 class="!mt-0 !mb-1 text-lg font-bold text-brand-navy">Check if your roof is suitable</h3>
          <p class="!my-0 text-sm text-brand-muted">Assess pitch, orientation, shading and usable area in minutes.</p>
        </div>
        <a href="/wizard/" class="bg-brand-navy text-white px-6 py-3 rounded-full font-bold text-sm hover:opacity-90 transition-opacity whitespace-nowrap">Check My Roof</a>
      </div>

      <h2>Can you install solar on a flat roof?</h2>
      <p>Yes. The main difference is that flat roofs need mounting systems that tilt the panels towards the sun and hold them clear of the surface. This protects the roof, lets rain run off and wash the panels, and improves generation compared with panels laid truly flat.</p>

      <h2>Mounting options</h2>
      <ul>
        <li><strong>Tilted frames:</strong> Panels are angled, usually at around 10 to 15 degrees, to catch more sun while staying stable in the wind.</li>
        <li><strong>Ballasted systems:</strong> Weighted bases avoid penetrating the roof membrane, which helps protect waterproofing. They need sufficient roof load capacity.</li>
        <li><strong>Penetrating mounts:</strong> Fixed directly to the structure where weight is a constraint, then sealed carefully to prevent leaks.</li>
        <li><strong>East-west layouts:</strong> Tilting panels in two opposing rows can increase the number you can fit and spread generation across the day.</li>
      </ul>

      <h2>Tilt, orientation and spacing</h2>
      <p>A modest tilt of around 10 to 15 degrees is typical on UK flat roofs: it improves self-cleaning and winter output without causing excessive wind loading. Panels also need spacing between rows so that one row does not shade the next, especially in winter when the sun sits low in the sky.</p>
      <p>Wind uplift is a particular consideration on exposed flat roofs, so the mounting system and ballast weighting should be specified for the site rather than copied from a generic kit. An installer should be able to explain how the layout handles the strongest winds your area is likely to see.</p>

      <h2>Planning and building considerations</h2>
      <p>Flat roofs raise a few extra points. Some flat-roof installations, and those above a certain height, may need more planning attention than a standard pitched roof. If you are in a conservation area or a listed building, check well before you commit. Structural load and roof condition also need assessing: a solar array adds weight, and it should not go onto a roof that is near the end of its life.</p>
      <p>For more on consent, see our guide to <a href="/education/article/planning-permission-for-solar-uk/">planning permission for solar</a>.</p>

      <h2>Getting the most from a flat roof array</h2>
      <p>Because flat-roof panels rarely sit at the ideal pitch, output per panel can be slightly lower than on a well-angled pitched roof. Careful layout, avoiding shade and choosing a sensible tilt can close much of that gap. Flat roofs are also common on commercial sites where daytime demand is high, which often makes the economics attractive.</p>
      <p>If you are sizing a commercial installation, our <a href="/commercial-solar/">commercial solar</a> overview explains what changes on a business building.</p>

      <h2>Roof condition and waterproofing</h2>
      <p>A flat roof should be sound before any array goes on it. If the covering is near the end of its life, it usually makes sense to renew it first, because lifting solar panels later to repair the membrane is expensive. Where possible, installers avoid drilling through the waterproof layer by using ballasted or non-penetrating mounts, which also helps keep the roof warranty intact.</p>
      <p>Drainage matters too. Panels and mounting frames should not block outlets or create pools of standing water, which can shorten the life of the roof beneath.</p>

      <h2>Maintenance on a flat roof</h2>
      <p>Flat roofs need a little more attention than pitched ones. Because they do not shed debris as easily, leaves and dirt can collect around the panels and affect drainage. A periodic visual check after storms, and clearing of any build-up, is usually enough. Where panels sit at a low tilt, rain helps keep the glass clean, so heavy manual cleaning is rarely necessary.</p>

      <h2>Working with installers on flat roofs</h2>
      <p>Ask any installer how they will protect the roof, how the mounting system handles wind loading, and whether they will provide a structural assessment. For commercial buildings, it also helps to discuss phasing and access, so that installation does not disrupt the business underneath. Our <a href="/installers/">installer directory</a> lists MCS-certified providers who can advise on the specifics of your site.</p>

      <h2>Is a flat roof right for solar?</h2>
      <p>For many garages, extensions and business premises, the answer is yes. The deciding factors are roof condition, structural capacity, adequate space between rows and a mounting system suited to the site. A proper survey will confirm whether it stacks up for your building.</p>
    `,
    sources: [
      { name: 'Microgeneration Certification Scheme (MCS)', link: 'https://mcscertified.com/' },
      { name: 'GOV.UK', link: 'https://www.gov.uk/' },
      { name: 'Energy Saving Trust', link: 'https://energysavingtrust.org.uk/' },
    ],
  },
  'solar-panels-ev-charging-uk': {
    title: 'Solar Panels and EV Charging: A UK Guide',
    description: 'Combining solar panels and EV charging in the UK: how to pair home solar with your electric car, cut charging costs and make the most of a home battery.',
    category: 'Applications',
    date: `${currentMonth} ${currentYear}`,
    authorId: 'j-davies',
    readTime: '7 min read',
    aiSummary: 'An electric car is one of the best ways to use the extra electricity a solar array produces. Charging during the day captures solar directly, while a battery stores daytime generation for evening charging. Solar-aware chargers and time-of-use tariffs can further cut the cost of motoring.',
    widget: 'EVCharging',
    content: `
      <p>An electric car is one of the best ways to use the extra electricity a solar array produces. Charging at home during the day can turn free solar generation into motoring miles, cutting both your bills and your carbon footprint. This guide explains how the two work together.</p>

      <div class="my-8 bg-brand-white border border-brand-accent p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h3 class="!mt-0 !mb-1 text-lg font-bold text-brand-navy">Model solar plus EV savings</h3>
          <p class="!my-0 text-sm text-brand-muted">See how charging an EV from solar changes your payback period.</p>
        </div>
        <a href="/wizard/" class="bg-brand-navy text-white px-6 py-3 rounded-full font-bold text-sm hover:opacity-90 transition-opacity whitespace-nowrap">Run the Numbers</a>
      </div>

      <h2>Why solar and an EV fit together</h2>
      <p>Electric vehicles need a lot of electricity, often several thousand kWh a year. Left to charge at peak times, that can be expensive. Charged from your own solar, some of that energy costs you nothing beyond the installation you already have, because you avoid buying it from the grid at prices around the Ofgem price cap.</p>

      <h2>Timing is everything</h2>
      <p>The catch is timing. Cars are often at home in the evening, when the sun has gone. Without planning, much of your solar is exported during the day while the car charges later on expensive grid power. There are three common ways to fix this:</p>
      <ul>
        <li><strong>Charge during the day:</strong> Where you can work from home or charge at weekends, daytime charging captures solar directly.</li>
        <li><strong>Add a battery:</strong> Store daytime solar and discharge it into the car in the evening. Storage can lift self-consumption from around 40% to about 75%.</li>
        <li><strong>Use a smart charger and tariff:</strong> Intelligent chargers can charge from solar when it is available and from cheap overnight rates when it is not.</li>
      </ul>

      <h2>Solar-aware EV charging</h2>
      <p>Some chargers can be configured to use only surplus solar, diverting the power that would otherwise be exported. This is sometimes called solar diversion. It maximises self-use but can be slow, since it depends on how much the array is producing at that moment. For faster charging, a battery or a time-of-use tariff usually helps.</p>

      <h2>Sizing considerations</h2>
      <p>If you are adding solar and an EV together, it is worth sizing the array and any battery with the car in mind. A household with an EV will typically use more electricity than one without, so a slightly larger array can make sense. The extra load also strengthens the case for storage, because there is more demand to soak up stored energy in the evening.</p>
      <p>To plan the numbers, see our <a href="/solar-battery-cost/">solar battery cost guide</a> and the wider <a href="/solar-panels-cost/">solar panels cost guide</a>.</p>

      <h2>Grant support for home charging</h2>
      <p>There have been government schemes for home and workplace chargepoints, and these change over time. The EV chargepoint grant has supported certain flats and rented properties, and separate support has existed for businesses. Availability and eligibility rules change, so check the current position on GOV.UK before you budget for a charger.</p>

      <h2>Cost of charging at home versus on the road</h2>
      <p>Charging at home is usually far cheaper than rapid charging on the public network, and cheaper still when the electricity comes from your own solar. That is one reason many EV owners see solar as a natural partner: it lowers the running cost per mile. The exact saving depends on your tariff, how much you drive and how much of your charging you can shift into daylight hours.</p>

      <h2>Charging speeds and solar output</h2>
      <p>A home chargepoint typically delivers anywhere from around 3.6kW to 7.4kW, while a solar array of 4kWp might produce a similar figure at midday but far less in the morning, evening or winter. That mismatch is why charging purely from surplus solar is slow: you only charge as fast as the panels are generating. Blending solar with grid power, or drawing on a battery, keeps charging practical while still using your own generation.</p>

      <h2>Choosing the right tariff</h2>
      <p>A tariff with cheaper overnight electricity pairs well with an EV, because you can charge the car cheaply when solar is unavailable and use solar to cover daytime loads. Some suppliers also offer higher export rates during peak hours, which can suit a home with a battery that exports in the evening. The best combination depends on when you drive, when you are home and how large your array is.</p>

      <h2>The bottom line</h2>
      <p>Pairing solar with an EV makes both investments work harder. The key is to store or time your charging so the car uses your own generation rather than expensive peak power. Get the sizing and the charger right, and your motoring can run largely on sunshine.</p>
    `,
    sources: [
      { name: 'GOV.UK', link: 'https://www.gov.uk/' },
      { name: 'Ofgem', link: 'https://www.ofgem.gov.uk/' },
      { name: 'Energy Saving Trust', link: 'https://energysavingtrust.org.uk/' },
    ],
  },
  'solar-panel-cost-uk': {
    title: 'How Much Do Solar Panels Cost in the UK in 2027?',
    description: 'Find out how much solar panels cost in the UK in 2027. Compare installation prices, system sizes, battery costs, potential savings and available government support.',
    category: 'Costs & Financing',
    date: `${currentMonth} ${currentYear}`,
    authorId: 'solarpedia-team',
    readTime: '10 min read',
    aiSummary: 'Energy Saving Trust estimates put a typical UK domestic installation at around £7,600 for a system of roughly 4.5kWp, while DESNZ figures for 2025/26 show a median of about £1,595 per kW for systems up to 4kW. Your own price depends on system size, panel and inverter specification, roof complexity and whether a battery is included. Zero-rated VAT on qualifying installations is scheduled to end on 31 March 2027.',
    content: `
      <p>Installing solar panels is becoming an increasingly attractive option for UK homeowners looking to reduce their electricity bills, protect themselves against rising energy prices and become less reliant on the national grid.</p>

      <p>But how much does it actually cost to install solar panels in 2027?</p>

      <p>A typical residential solar installation in the UK costs approximately £7,600, according to Energy Saving Trust estimates. The final price depends on the size of the system, the equipment selected, the property and the complexity of the installation.</p>

      <p>Adding battery storage increases the initial investment but can allow homeowners to use more of the electricity they generate rather than purchasing it from their energy supplier. With electricity prices continuing to put pressure on household budgets, understanding the costs, potential savings and long-term benefits of solar energy is more important than ever.</p>

      <div class="my-8 bg-brand-white border border-brand-accent p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h3 class="!mt-0 !mb-1 text-lg font-bold text-brand-navy">Estimate your own installation and savings</h3>
          <p class="!my-0 text-sm text-brand-muted">Use your postcode, roof and usage to model system size, savings and payback.</p>
        </div>
        <a href="/wizard/" class="bg-brand-navy text-white px-6 py-3 rounded-full font-bold text-sm hover:opacity-90 transition-opacity whitespace-nowrap">Check My Numbers</a>
      </div>

      <p>This guide covers system sizes, battery storage, installation considerations and how long it takes to recover your investment.</p>

      <h2>1. Average solar panel installation costs in the UK</h2>
      <p>The cost of solar panels depends primarily on the size of the system you need. The latest government installation statistics, published by the Department for Energy Security and Net Zero (DESNZ), provide a useful benchmark for residential solar installation costs.</p>
      <p>For 2025/26, the median installation cost was:</p>
      <ul>
        <li>£1,595 per kW for systems up to 4kW.</li>
        <li>£1,546 per kW for systems between 4kW and 10kW.</li>
        <li>£1,204 per kW for systems between 10kW and 50kW.</li>
      </ul>
      <p>These figures are based on total installed capacity and exclude battery storage. Using them, the table below provides indicative installation costs for different system sizes.</p>

      <div class="overflow-x-auto my-8">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-brand-navy text-white">
              <th class="p-4 rounded-tl-xl font-bold">System size</th>
              <th class="p-4 rounded-tr-xl font-bold">Estimated installed cost</th>
            </tr>
          </thead>
          <tbody class="text-brand-muted">
            <tr class="border-b border-brand-accent">
              <td class="p-4 font-bold text-brand-navy">3kWp</td>
              <td class="p-4">£4,785</td>
            </tr>
            <tr class="border-b border-brand-accent bg-brand-white">
              <td class="p-4 font-bold text-brand-navy">4kWp</td>
              <td class="p-4">£6,380</td>
            </tr>
            <tr class="border-b border-brand-accent">
              <td class="p-4 font-bold text-brand-navy">4.5kWp</td>
              <td class="p-4">£6,957</td>
            </tr>
            <tr class="border-b border-brand-accent bg-brand-white">
              <td class="p-4 font-bold text-brand-navy">5kWp</td>
              <td class="p-4">£7,730</td>
            </tr>
            <tr class="border-b border-brand-accent">
              <td class="p-4 font-bold text-brand-navy">6kWp</td>
              <td class="p-4">£9,276</td>
            </tr>
            <tr class="border-b border-brand-accent bg-brand-white">
              <td class="p-4 font-bold text-brand-navy">8kWp</td>
              <td class="p-4">£12,368</td>
            </tr>
            <tr class="border-b border-brand-accent">
              <td class="p-4 font-bold text-brand-navy">10kWp</td>
              <td class="p-4">£15,460</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>Prices are calculated using the relevant DESNZ median cost per kW for 2025/26. They are indicative benchmarks, not individual installation quotations, and battery storage is excluded.</p>
      <p>Energy Saving Trust estimates put a typical domestic solar installation at approximately 4.5kWp, with an average installation cost of around £7,600. For most households, a system between 3kWp and 6kWp is a reasonable starting point for assessing requirements.</p>
      <p>Choosing the right system is not simply about installing as many panels as possible. Your electricity consumption, available roof space, orientation and future energy requirements should all influence the final design.</p>

      <h2>2. How many solar panels do you need?</h2>
      <p>One of the most important considerations when planning a solar installation is determining how much electricity your household actually uses. Rather than choosing a system based on the number of bedrooms in a property, installers should consider annual electricity consumption.</p>
      <p>Modern residential solar panels commonly have capacities of approximately 450W, which means:</p>

      <div class="overflow-x-auto my-8">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-brand-navy text-white">
              <th class="p-4 font-bold">Number of panels</th>
              <th class="p-4 font-bold">Individual panel capacity</th>
              <th class="p-4 rounded-tr-xl font-bold">Total system size</th>
            </tr>
          </thead>
          <tbody class="text-brand-muted">
            <tr class="border-b border-brand-accent">
              <td class="p-4 font-bold text-brand-navy">6</td>
              <td class="p-4">450W</td>
              <td class="p-4">2.7kWp</td>
            </tr>
            <tr class="border-b border-brand-accent bg-brand-white">
              <td class="p-4 font-bold text-brand-navy">7</td>
              <td class="p-4">450W</td>
              <td class="p-4">3.15kWp</td>
            </tr>
            <tr class="border-b border-brand-accent">
              <td class="p-4 font-bold text-brand-navy">9</td>
              <td class="p-4">450W</td>
              <td class="p-4">4.05kWp</td>
            </tr>
            <tr class="border-b border-brand-accent bg-brand-white">
              <td class="p-4 font-bold text-brand-navy">10</td>
              <td class="p-4">450W</td>
              <td class="p-4">4.5kWp</td>
            </tr>
            <tr class="border-b border-brand-accent">
              <td class="p-4 font-bold text-brand-navy">12</td>
              <td class="p-4">450W</td>
              <td class="p-4">5.4kWp</td>
            </tr>
            <tr class="border-b border-brand-accent bg-brand-white">
              <td class="p-4 font-bold text-brand-navy">14</td>
              <td class="p-4">450W</td>
              <td class="p-4">6.3kWp</td>
            </tr>
            <tr class="border-b border-brand-accent">
              <td class="p-4 font-bold text-brand-navy">17</td>
              <td class="p-4">450W</td>
              <td class="p-4">7.65kWp</td>
            </tr>
            <tr class="border-b border-brand-accent bg-brand-white">
              <td class="p-4 font-bold text-brand-navy">22</td>
              <td class="p-4">450W</td>
              <td class="p-4">9.9kWp</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>The actual number of panels required will depend on the panel specification and the available roof space.</p>

      <h3>Choosing a system based on electricity consumption</h3>
      <p>A useful starting point is to estimate how much electricity a solar installation could generate annually. For illustration, these figures use an estimated UK generation yield of 850kWh per kWp annually.</p>

      <div class="overflow-x-auto my-8">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-brand-navy text-white">
              <th class="p-4 font-bold">Annual household usage</th>
              <th class="p-4 font-bold">Example system size</th>
              <th class="p-4 rounded-tr-xl font-bold">Approximate annual generation</th>
            </tr>
          </thead>
          <tbody class="text-brand-muted">
            <tr class="border-b border-brand-accent">
              <td class="p-4 font-bold text-brand-navy">2,000kWh</td>
              <td class="p-4">2.7kWp</td>
              <td class="p-4">2,295kWh</td>
            </tr>
            <tr class="border-b border-brand-accent bg-brand-white">
              <td class="p-4 font-bold text-brand-navy">3,000kWh</td>
              <td class="p-4">3.6kWp</td>
              <td class="p-4">3,060kWh</td>
            </tr>
            <tr class="border-b border-brand-accent">
              <td class="p-4 font-bold text-brand-navy">4,000kWh</td>
              <td class="p-4">4.8kWp</td>
              <td class="p-4">4,080kWh</td>
            </tr>
            <tr class="border-b border-brand-accent bg-brand-white">
              <td class="p-4 font-bold text-brand-navy">5,000kWh</td>
              <td class="p-4">6kWp</td>
              <td class="p-4">5,100kWh</td>
            </tr>
            <tr class="border-b border-brand-accent">
              <td class="p-4 font-bold text-brand-navy">6,000kWh</td>
              <td class="p-4">7.2kWp</td>
              <td class="p-4">6,120kWh</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>These are illustrative comparisons, not recommended system sizes. Actual solar generation varies according to geographical location, roof orientation, pitch, shading and system performance.</p>
      <p>Generating the same amount of electricity your household consumes annually does not necessarily mean you will be self-sufficient. Solar generation is highest during the summer months, while household electricity consumption may be higher during winter. A properly designed system should consider when you use electricity, not just how much you use.</p>

      <h2>3. How much does solar battery storage cost?</h2>
      <p>Solar panels generate electricity during daylight hours, but households do not always use electricity when it is being generated. This is where battery storage becomes useful: it allows you to store surplus electricity generated during the day and use it later, such as during the evening or overnight, reducing the amount you need to purchase from your energy supplier.</p>
      <p>Typical battery storage costs vary depending on capacity, manufacturer and installation requirements.</p>

      <div class="overflow-x-auto my-8">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-brand-navy text-white">
              <th class="p-4 rounded-tl-xl font-bold">Battery capacity</th>
              <th class="p-4 rounded-tr-xl font-bold">Indicative installed cost</th>
            </tr>
          </thead>
          <tbody class="text-brand-muted">
            <tr class="border-b border-brand-accent">
              <td class="p-4 font-bold text-brand-navy">3–5kWh</td>
              <td class="p-4">£1,500–£4,000</td>
            </tr>
            <tr class="border-b border-brand-accent bg-brand-white">
              <td class="p-4 font-bold text-brand-navy">5–8kWh</td>
              <td class="p-4">£3,000–£5,500</td>
            </tr>
            <tr class="border-b border-brand-accent">
              <td class="p-4 font-bold text-brand-navy">10kWh</td>
              <td class="p-4">£4,000–£7,000</td>
            </tr>
            <tr class="border-b border-brand-accent bg-brand-white">
              <td class="p-4 font-bold text-brand-navy">13–15kWh</td>
              <td class="p-4">£5,000–£9,000</td>
            </tr>
            <tr class="border-b border-brand-accent">
              <td class="p-4 font-bold text-brand-navy">20kWh</td>
              <td class="p-4">£7,000–£12,000</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>These are indicative market estimates rather than official government median prices. Actual quotations depend on battery technology, inverter compatibility and installation requirements.</p>
      <p>Some homeowners choose to install solar panels without battery storage initially and add a battery later, although installing both together can sometimes reduce overall installation costs.</p>

      <h3>Is a solar battery worth it?</h3>
      <p>A solar battery can increase the amount of solar electricity you use yourself rather than exporting it to the grid. Whether it is financially worthwhile depends on several factors:</p>
      <ul>
        <li>How much electricity your household consumes.</li>
        <li>How much surplus electricity your panels generate.</li>
        <li>The price you pay for electricity.</li>
        <li>The export tariff available from your energy supplier.</li>
        <li>Whether you can benefit from cheaper overnight electricity tariffs.</li>
      </ul>
      <p>For households with high evening electricity consumption, battery storage can be particularly attractive. For more detail, read our guide to <a href="/education/article/battery-storage-worth-it-uk/">whether battery storage is worth it in the UK</a>.</p>

      <h2>4. What factors affect the cost of solar panels?</h2>
      <p>There is no single price for solar panel installation because every property is different. Several factors can influence the final quotation.</p>

      <h3>System size</h3>
      <p>Larger installations cost more overall but can offer better value per kilowatt of installed capacity. Your installer will calculate the appropriate system size based on your electricity requirements and available roof space.</p>

      <h3>Solar panel quality</h3>
      <p>Different manufacturers offer different levels of efficiency, performance and warranty protection. Higher-efficiency panels can generate more electricity from a smaller roof area, which is particularly beneficial for properties with limited space.</p>

      <h3>Roof type and condition</h3>
      <p>The condition, pitch and construction of your roof can influence installation costs, and older roofs may require additional work before solar panels can be safely installed. Complex roof designs, difficult access and shading can also increase costs.</p>

      <h3>Battery storage</h3>
      <p>Adding battery storage increases the initial investment but can provide greater control over when you use the electricity you generate.</p>

      <h3>Inverter technology</h3>
      <p>An inverter converts the electricity generated by your solar panels into usable electricity for your home. The choice of inverter, including standard string inverters and microinverters, can influence the overall installation price.</p>

      <p>For a closer look at how these variables play out in real quotations, read our guide to <a href="/education/article/solar-panel-installation-cost-uk/">what drives solar panel installation costs in the UK</a>.</p>

      <h2>5. Can you get government support for solar panels in 2027?</h2>
      <p>Government support can make renewable energy installations more affordable for eligible households. However, it is important to understand which schemes are currently available and their eligibility requirements.</p>

      <h3>VAT on solar panel installations</h3>
      <p>One important financial consideration in 2027 is VAT. The installation of qualifying energy-saving materials, including solar panels and battery storage, currently benefits from a zero-rate VAT provision. However, this temporary relief is scheduled to end on 31 March 2027, and from 1 April 2027 the reduced VAT rate of 5% is scheduled to apply to qualifying installations.</p>
      <p>This means homeowners planning an installation should factor the timing of their purchase into their budget. Always confirm the applicable VAT treatment with your installer before signing a contract.</p>

      <h3>The Warm Homes Plan</h3>
      <p>The government's Warm Homes Plan is intended to support improvements to household energy efficiency and the adoption of low-carbon technologies. The Energy Saving Trust identifies the potential for fully funded support for eligible low-income households, alongside loan support for homeowners, but specific eligibility requirements and delivery arrangements matter. Homeowners should check the latest government guidance before making financial decisions.</p>

      <h3>Smart Export Guarantee</h3>
      <p>The Smart Export Guarantee (SEG) allows eligible households to receive payments for surplus electricity exported to the grid, so you can potentially earn money from electricity your panels generate but your household does not use. Different energy suppliers offer different export tariffs, so comparing available rates is important. Read our guide to <a href="/education/article/seg-explained/">how the Smart Export Guarantee works</a>.</p>

      <h2>6. How much money can solar panels save you?</h2>
      <p>One of the biggest advantages of solar panels is the potential to reduce your electricity bills. The amount you save depends on how much electricity your system generates and how much of that electricity you use yourself. A household that uses a significant amount of electricity during daylight hours may benefit more than one that is empty throughout the day, and battery storage can help address this by allowing surplus daytime generation to be used later.</p>
      <p>Potential savings are influenced by:</p>
      <ul>
        <li>The size and efficiency of your solar installation.</li>
        <li>Your geographical location.</li>
        <li>The direction and pitch of your roof.</li>
        <li>Your household electricity consumption.</li>
        <li>The amount of electricity exported to the grid.</li>
        <li>Your electricity and export tariff rates.</li>
      </ul>
      <p>The Energy Saving Trust provides illustrative annual savings for a typical three-bedroom semi-detached property with a 4.5kWp solar system. Its estimates, without export payments, include:</p>

      <div class="overflow-x-auto my-8">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-brand-navy text-white">
              <th class="p-4 rounded-tl-xl font-bold">Location</th>
              <th class="p-4 font-bold">Home all day</th>
              <th class="p-4 font-bold">Home half the day</th>
              <th class="p-4 rounded-tr-xl font-bold">Out all day</th>
            </tr>
          </thead>
          <tbody class="text-brand-muted">
            <tr class="border-b border-brand-accent">
              <td class="p-4 font-bold text-brand-navy">South of England</td>
              <td class="p-4">£330</td>
              <td class="p-4">£270</td>
              <td class="p-4">£200</td>
            </tr>
            <tr class="border-b border-brand-accent bg-brand-white">
              <td class="p-4 font-bold text-brand-navy">North of England</td>
              <td class="p-4">£310</td>
              <td class="p-4">£250</td>
              <td class="p-4">£190</td>
            </tr>
            <tr class="border-b border-brand-accent">
              <td class="p-4 font-bold text-brand-navy">Scotland</td>
              <td class="p-4">£290</td>
              <td class="p-4">£240</td>
              <td class="p-4">£180</td>
            </tr>
            <tr class="border-b border-brand-accent bg-brand-white">
              <td class="p-4 font-bold text-brand-navy">Wales</td>
              <td class="p-4">£320</td>
              <td class="p-4">£270</td>
              <td class="p-4">£190</td>
            </tr>
            <tr class="border-b border-brand-accent">
              <td class="p-4 font-bold text-brand-navy">Northern Ireland</td>
              <td class="p-4">£440</td>
              <td class="p-4">£360</td>
              <td class="p-4">£260</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>These figures are illustrative estimates based on the Energy Saving Trust's stated assumptions, not guaranteed savings. The actual financial benefit will depend on your property, electricity usage and energy tariff.</p>

      <h2>7. How long does it take for solar panels to pay for themselves?</h2>
      <p>The payback period is the amount of time it takes for the financial benefits of your solar installation to recover the initial investment. Energy Saving Trust estimates, using electricity prices from July 2026 and including export payments, suggest payback periods of approximately 9–12 years across its example UK locations.</p>
      <p>This is not guaranteed for every household. A property with high electricity consumption, a suitable roof and good solar generation may recover its investment more quickly. On the other hand, households that export most of their generated electricity, or that face particularly expensive installation requirements, may experience longer payback periods.</p>
      <p>Solar panels are generally designed to operate for 25 years or more, meaning homeowners can potentially benefit from reduced electricity costs long after the initial investment has been recovered.</p>

      <h2>8. Are solar panels worth it in the UK in 2027?</h2>
      <p>For many homeowners, solar panels can be a worthwhile long-term investment. They offer several potential benefits.</p>

      <h3>Lower electricity bills</h3>
      <p>Generating your own electricity can reduce the amount you need to purchase from your energy supplier.</p>

      <h3>Greater energy independence</h3>
      <p>Solar panels can reduce your reliance on the national electricity grid and help protect your household from some future electricity price increases.</p>

      <h3>Potential property appeal</h3>
      <p>Energy-efficient properties may be more attractive to prospective buyers, although the impact on property value varies.</p>

      <h3>Reduced carbon footprint</h3>
      <p>Solar electricity can help reduce the amount of electricity your household needs from the grid.</p>

      <p>Ultimately, whether solar panels are worthwhile depends on your property, your energy consumption and your installation costs. The best way to establish whether solar is suitable for your home is to obtain a professional assessment.</p>

      <h2>9. How to choose the right solar panel installer</h2>
      <p>Choosing the right installer is just as important as selecting the right equipment. Before committing to an installation, homeowners should consider:</p>
      <ol>
        <li>MCS certification and relevant installation credentials.</li>
        <li>Experience installing similar systems.</li>
        <li>Manufacturer warranties and workmanship guarantees.</li>
        <li>The quality and specifications of the proposed equipment.</li>
        <li>Whether battery storage is included.</li>
        <li>The expected annual electricity generation.</li>
        <li>The estimated financial savings and payback period.</li>
        <li>What is included in the final quotation.</li>
      </ol>
      <p>We recommend obtaining multiple quotations before making a decision, which allows you to compare equipment, installation costs and expected performance. You should also ensure that your installer explains the system clearly and provides a realistic breakdown of the expected financial benefits. You can <a href="/installers/">browse MCS-certified installers</a> or <a href="/solar-panel-quotes/">compare local quotes</a> to get started.</p>

      <h2>The bottom line</h2>
      <p>Solar panels offer UK homeowners an opportunity to take greater control of their electricity consumption while potentially reducing their long-term energy costs. Although the initial investment can be significant, the combination of reduced electricity purchases, potential export payments and long-term energy generation can make solar an attractive option.</p>
      <p>The most important thing is choosing a system that matches your household's actual energy requirements rather than simply opting for the cheapest installation. Explore <a href="/education/">our other solar guides</a> to learn more about solar panels, battery storage, installation costs and the latest developments in UK renewable energy.</p>
    `,
    sources: [
      { name: 'Department for Energy Security and Net Zero (DESNZ)' },
      { name: 'Energy Saving Trust', link: 'https://energysavingtrust.org.uk/' },
      { name: 'Ofgem', link: 'https://www.ofgem.gov.uk/' },
    ],
  },
};

export const NEW_ARTICLE_META: Record<string, {
  primaryKeyword: string;
  keywords: string;
  excerpt: string;
  image: string;
  faqs: { question: string; answer: string }[];
}> = {
  'solar-panel-savings-uk': {
    primaryKeyword: 'solar panel savings UK',
    keywords: 'solar panel savings UK, solar payback period, solar ROI UK, solar savings calculator, do solar panels save money',
    excerpt: 'Typical UK solar savings, payback periods and export income, and how battery storage changes your return.',
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=800&q=80',
    faqs: [
      {
        question: 'How much do solar panels save on a typical UK home?',
        answer: 'There is no single figure, but most of the saving comes from using your own generation instead of buying power at around 26.32p per kWh under the Ofgem price cap. A 4kWp system can make a meaningful dent in the bill, and a battery helps by storing daytime power for the evening.',
      },
      {
        question: 'How long does it take for solar to pay for itself?',
        answer: 'For a typical 4kWp system costing roughly £5,500 to £7,000, payback commonly falls in the 7 to 9 year range. Your own figure depends on your roof, your usage and your export tariff.',
      },
      {
        question: 'Do I need a battery to save money with solar?',
        answer: 'No, but a battery can lift self-consumption from around 40% to about 75% by moving daytime solar into the evening, which raises the value of each unit you generate. That benefit needs to be weighed against the added cost of the battery.',
      },
    ],
  },
  'solar-panel-grants-uk': {
    primaryKeyword: 'solar panel grants UK',
    keywords: 'solar panel grants UK, solar funding UK, 0% VAT solar, Smart Export Guarantee, solar panel funding for business',
    excerpt: 'What funding actually exists for UK solar, from 0% VAT to SEG income, and what to check with your installer.',
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=800&q=80',
    faqs: [
      {
        question: 'Is there a government grant for solar panels in the UK?',
        answer: 'At the time of writing there is no universal grant open to all homeowners for residential solar. Support usually comes through 0% VAT, income from the Smart Export Guarantee, and, for businesses, capital allowances and Full Expensing where eligible.',
      },
      {
        question: 'What VAT do I pay on solar panels?',
        answer: 'Qualifying residential solar installations, and batteries installed alongside them, currently benefit from a 0% VAT rate rather than the standard 20%. Rules can change, so confirm the current position with your installer or HMRC.',
      },
      {
        question: 'Do solar panels qualify for business tax relief?',
        answer: 'For commercial installations, capital allowances and Full Expensing may apply where your business and the asset qualify, which can make business solar more tax-efficient. Take professional advice on your specific circumstances.',
      },
    ],
  },
  'best-solar-panels-uk': {
    primaryKeyword: 'best solar panels UK',
    keywords: 'best solar panels UK, solar panel efficiency, solar panel warranties, tier 1 solar panels, how to choose solar panels',
    excerpt: 'What to compare when choosing panels, from efficiency and warranties to the quotes that hide the real value.',
    image: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=800&q=80',
    faqs: [
      {
        question: 'What is the best solar panel brand in the UK?',
        answer: 'There is no single best brand for every home. The right choice balances efficiency, warranty and cost against your roof space and budget, and the quality of the installer often matters more than the name on the panel.',
      },
      {
        question: 'Does higher efficiency always mean better value?',
        answer: 'Not necessarily. On a small roof, higher efficiency lets you generate more from limited space. On a large open roof, mid-range panels combined with a battery may give a better overall return.',
      },
      {
        question: 'What should I compare in a solar quote?',
        answer: 'Compare the expected annual generation, the panel and inverter models, the product and performance warranties, the workmanship guarantee, and whether extras such as bird protection are included.',
      },
    ],
  },
  'how-many-solar-panels-uk': {
    primaryKeyword: 'how many solar panels do I need',
    keywords: 'how many solar panels do I need, solar system size UK, kWp calculator, solar array size, solar panels for my house',
    excerpt: 'Work out the right array size for your home using your energy use, roof space and budget.',
    image: 'https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=800&q=80',
    faqs: [
      {
        question: 'How many panels do I need for an average UK home?',
        answer: 'It depends on usage and roof space, but a typical family home using around 2,700 to 4,000 kWh a year often points to a 3kWp to 4kWp system, roughly 8 to 10 modern panels.',
      },
      {
        question: 'How much roof space does each solar panel need?',
        answer: 'A typical panel is around 1.7m by 1.1m, so allow roughly 1.9 square metres each. Chimneys, dormers, Velux windows and uneven shapes all reduce the usable area.',
      },
      {
        question: 'Should I oversize my system to export more?',
        answer: 'Usually not. Export rates are lower than import prices, so sizing to your own demand and adding storage generally gives a stronger return than exporting large volumes.',
      },
    ],
  },
  'solar-panels-flat-roof-uk': {
    primaryKeyword: 'solar panels flat roof',
    keywords: 'solar panels flat roof, flat roof solar mounting, tilt mounting solar, low pitch solar, commercial flat roof solar',
    excerpt: 'Mounting, tilt and planning for flat roofs, and how to maximise output from a low-pitch array.',
    image: 'https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?auto=format&fit=crop&w=800&q=80',
    faqs: [
      {
        question: 'Can you put solar panels on a flat roof?',
        answer: 'Yes. Flat roofs use tilted mounting systems, often ballasted to avoid penetrating the waterproofing, which hold panels at around 10 to 15 degrees for better output and drainage.',
      },
      {
        question: 'Do flat roof solar panels need planning permission?',
        answer: 'Often not, but flat-roof installations and taller buildings may need more attention than a standard pitched roof, especially in conservation areas or listed buildings. Check before you commit.',
      },
      {
        question: 'Are flat roof solar panels less efficient?',
        answer: 'They can produce slightly less per panel than a well-angled pitched roof, because the tilt is rarely ideal. Careful layout, a sensible tilt and avoiding shade close much of the gap.',
      },
    ],
  },
  'solar-panels-ev-charging-uk': {
    primaryKeyword: 'solar panels and EV charging',
    keywords: 'solar panels and EV charging, solar EV charger, EV charging cost UK, solar car charging, home EV charging',
    excerpt: 'How to pair home solar with an EV to cut charging costs and lift self-consumption with a battery.',
    image: 'https://images.unsplash.com/photo-1558449028-b53a39d100fc?auto=format&fit=crop&w=800&q=80',
    faqs: [
      {
        question: 'Can I charge my electric car with solar panels?',
        answer: 'Yes. Charging at home during the day lets you use your own solar generation, cutting the cost of motoring. If you charge in the evening, a battery or a smart tariff helps you use stored or cheaper power.',
      },
      {
        question: 'Do I need a battery to charge an EV from solar?',
        answer: 'Not strictly, but a battery lets you store daytime solar and use it to charge the car in the evening, when the car is often at home and the sun has already gone.',
      },
      {
        question: 'Is there a grant for home EV chargers?',
        answer: 'Government support for home and workplace chargepoints has existed but changes over time, with schemes aimed at certain flats and rented properties and separate support for businesses. Check the current rules on GOV.UK.',
      },
    ],
  },
  'solar-panel-cost-uk': {
    primaryKeyword: 'solar panel cost UK',
    keywords: 'solar panel cost UK, solar panel prices UK, how much do solar panels cost, solar panel installation cost, battery storage cost UK, solar panel cost 2027',
    excerpt: 'Find out how much solar panels cost in the UK in 2027. Compare installation prices, system sizes, battery costs, potential savings and available government support.',
    image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=800&q=80',
    faqs: [
      {
        question: 'How much do solar panels cost in the UK in 2027?',
        answer: 'The Energy Saving Trust estimates that a typical domestic solar installation costs around £7,600. Actual prices depend on system size, equipment and installation requirements.',
      },
      {
        question: 'How much do solar panels cost for a three-bedroom house?',
        answer: 'The number of bedrooms does not determine the correct system size. A typical three-bedroom property may use a 4.5kWp system as a starting point, but actual requirements depend on annual electricity consumption, roof suitability and usage patterns.',
      },
      {
        question: 'How many solar panels do I need for my home?',
        answer: 'This depends on your electricity consumption and the output of your chosen panels. For example, ten 450W panels create a 4.5kWp system.',
      },
      {
        question: 'Are solar panels cheaper in 2027?',
        answer: 'Installation costs depend on equipment prices, installer availability and market conditions. The latest DESNZ statistics show that median installation costs decreased between 2024/25 and 2025/26. However, the scheduled VAT change from 0% to 5% on qualifying residential installations from April 2027 could increase the cost of installations completed after that date.',
      },
      {
        question: 'Do solar panels work in winter?',
        answer: 'Yes. Solar panels continue generating electricity during winter, although shorter daylight hours and lower sunlight levels generally mean reduced generation compared with summer.',
      },
      {
        question: 'Do I need a battery with solar panels?',
        answer: 'No. Solar panels can operate without battery storage. However, a battery allows you to store surplus electricity for use later, potentially increasing the amount of solar energy your household consumes.',
      },
      {
        question: 'How long do solar panels last?',
        answer: 'Most modern solar panels are designed to operate for 25 years or more. Their electricity generation gradually decreases over time, but they can continue producing electricity beyond their initial warranty period.',
      },
      {
        question: 'Can I sell electricity back to the grid?',
        answer: 'Yes. Eligible households can receive payments for surplus electricity exported to the grid through the Smart Export Guarantee, depending on their chosen supplier and tariff.',
      },
      {
        question: 'Do solar panels increase property value?',
        answer: 'Solar panels can make a property more attractive to buyers by offering the potential for lower electricity bills. However, the impact on property value depends on the property and local housing market.',
      },
    ],
  },
};
