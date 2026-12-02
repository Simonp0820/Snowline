(function(root){
  'use strict';
  const checked='2026-12-01';
  // Provider offers are local examples, not market-wide price or competition estimates.
  // Only a confirmed, comparable full-season package may enter automatic pricing.
  const records=[
    {
      id:'jppm-edmonton-monthly',provider:'JP Property Maintenance (JPPM)',
      markets:['ca-4811061'],currency:'CAD',amount:249.99,billing:'month',
      priceText:'From CAD 249.99/month + GST',eligible:false,reviewed:checked,
      season:'Monthly service, November 1–March 31',seasonYear:'Not specified',
      size:'Double driveway; property size and frontage affect quote',trigger:'Not specified on pricing page',
      tax:'GST extra',scope:'Driveway, front walkway, steps and adjacent public sidewalk unless excluded in quote',
      notes:'West Edmonton and North Edmonton west of 97 Street only. Ice management is optional. Address and route availability require confirmation. This is a monthly starting rate, not a season total.',
      reason:'Monthly starting price; excluded from the automatic full-season sample.',
      url:'https://jppm.ca/edmonton/snow-removal/'
    },
    {
      id:'snowforge-ottawa-double-bundle',provider:'Snowforge / Benny’s Lawn Care & Snow Removal',
      markets:['ca-3506008'],currency:'CAD',amount:824,billing:'season',
      priceText:'From CAD 824/season + HST (CAD 575 + CAD 249 add-on)',eligible:false,reviewed:checked,
      season:'Seasonal; exact dates confirmed in written agreement',seasonYear:'Not specified',
      size:'Double driveway, standard walkway and approximately 5 front steps',trigger:'5 cm Regular plan',
      tax:'HST extra',scope:'Double driveway plus walkway and standard front-step bundle',
      notes:'Calculated starting total: CAD 575 driveway + CAD 249 walkway/steps. Includes up to 250 cm cumulative snowfall; later qualifying events cost extra. Salt is separate. Ottawa address and route capacity must be confirmed.',
      reason:'Starting rates and custom property review; not a guaranteed full-season package price.',
      url:'https://snowforgeottawa.ca/pricing'
    },
    {
      id:'castlerock-whitehorse-quote',provider:'Castle Rock Enterprises',
      markets:['ca-6001009'],currency:'CAD',amount:null,billing:'quote',
      priceText:'Quote required; no residential package total published',eligible:false,reviewed:checked,
      season:'Contract period not published',seasonYear:'Not specified',
      size:'Property-specific',trigger:'Not published',tax:'Not published',
      scope:'Residential driveway clearing; snow hauling and salt/sanding also advertised',
      notes:'Whitehorse-based provider explicitly offers residential driveway clearing. Walkways, steps, recurring contract dates and price need a written quote. No coverage is assigned to other Yukon communities from this listing.',
      reason:'No published seasonal amount or complete driveway/walkway/steps package.',
      url:'https://www.castlerockent.com/snow-removal'
    },
    {
      id:'prime-duluth-residential',provider:'Prime Landscapes',
      markets:['us-place-2717000'],currency:'USD',amount:null,billing:'quote',
      priceText:'Quote required; per-visit, monthly and season-prepay options',eligible:false,reviewed:checked,
      season:'Season-prepay option; dates not published',seasonYear:'Not specified',
      size:'Property-specific',trigger:'Not published',tax:'Not published',
      scope:'Residential driveway and sidewalk snow clearing',
      notes:'Duluth, Minnesota provider. Advertises per-visit, fixed-monthly and season-prepay plans, plus follow-up communication about plow ridges and refreezes. Step clearing and exact contract inclusions require confirmation.',
      reason:'Quote-only pricing and unconfirmed steps; excluded from automatic pricing.',
      url:'https://primeduluth.com/snow-removal/'
    },
    {
      id:'snowbusiness-anchorage-double',provider:'Snow Business, LLC',
      markets:['us-place-0203000'],currency:'USD',amount:835,billing:'season',
      priceText:'USD 835/season, driveway only; walks add USD 45/month',eligible:false,reviewed:checked,
      season:'October 15–April 15; unlimited qualifying call-outs',seasonYear:'Not specified',
      size:'Double-wide driveway with 4-car parking',trigger:'2 inches per snow event',tax:'Not published',
      scope:'Driveway snow blowing; walk shoveling is separately priced',
      notes:'Anchorage provider. The published season pass covers driveway clearing. Walk shoveling adds USD 45/month and sanding costs extra. Steps are not explicitly included; no full-package total is inferred.',
      reason:'Driveway-only seasonal price; walkway add-on is monthly and step inclusion is unconfirmed.',
      url:'https://snowbusinessllc.com/services/'
    },
    {
      id:'kg-minneapolis-residential',provider:'KG Landscape',
      markets:['us-place-2743000'],currency:'USD',amount:null,billing:'quote',
      priceText:'Quote required for the residential plan',eligible:false,reviewed:checked,
      season:'November–March',seasonYear:'Not specified',
      size:'Property-specific',trigger:'1- or 2-inch choice',tax:'Not published',
      scope:'Residential driveway, front steps, stoops, public walk, salt and street-plow ridge',
      notes:'The Minneapolis page explicitly separates residential routes from commercial routes. Residential package amounts are not published on the reviewed page; request an address-specific agreement.',
      reason:'Local service is documented, but no published residential full-season amount.',
      url:'https://www.kglandscape.com/service-area/minneapolis-mn/snow-removal-services'
    },
    {
      id:'babcock-buffalo-residential',provider:'Babcock Development',
      markets:['us-place-3611000'],currency:'USD',amount:null,billing:'quote',
      priceText:'Quote required; seasonal contracts available',eligible:false,reviewed:checked,
      season:'Seasonal contracts; dates not published',seasonYear:'Not specified',
      size:'Property-specific',trigger:'Not published',tax:'Not published',
      scope:'Residential driveway and walkway clearing; hauling and de-icing offered',
      notes:'Provider explicitly lists Buffalo, New York residential service. Emergency clearing and seasonal contracts are offered. Exact price, steps, snowfall trigger and included extras require confirmation.',
      reason:'No published seasonal price or confirmed step-clearing package.',
      url:'https://www.babcock-development.com/residential-snow-removal'
    },
    {
      id:'coronado-greenbay-residential',provider:'Coronado Property Services',
      markets:['us-place-5531000'],currency:'USD',amount:null,billing:'quote',
      priceText:'USD 30–75 per storm; seasonal monthly rate requires quote',eligible:false,reviewed:checked,
      season:'November–April seasonal plan, billed at a fixed monthly rate',seasonYear:'Not specified',
      size:'Varies by driveway size',trigger:'2 inches',tax:'Not published',
      scope:'Driveway, front walkway and front steps; salt/ice melt is an add-on',
      notes:'Green Bay service is explicit. Per-storm prices are a USD 30–75 range; no season total or monthly package amount is published. The per-storm range is not used as a seasonal benchmark.',
      reason:'Published range is per storm, while the seasonal plan requires a quote.',
      url:'https://coronadopropertyservices.com/services/snow-removal'
    },
    {
      id:'snowscholars-burlington-vt',provider:'Snow Scholars',
      markets:['us-place-5010675'],currency:'USD',amount:null,billing:'quote',
      priceText:'Pay per snowfall; amount confirmed through signup',eligible:false,reviewed:checked,
      season:'2026–2027 full-season dispatch plan; charged per event',seasonYear:'2026–2027',
      size:'Property-specific',trigger:'0.5- or 1-inch choice for full-season dispatch',tax:'Not published',
      scope:'Residential shoveling and snow blowing; areas selected during signup',
      notes:'Burlington, Vermont service. The plan named full season charges per snowfall, with an extra fee above 6 inches. Vacation plans use dates-based upfront fees. A flat full-season amount and exact clearing scope are not published.',
      reason:'Full-season dispatch is pay-per-event, not a fixed seasonal contract price.',
      url:'https://www.snowscholars.com/snow-removal-burlington'
    },
    {
      id:'ice-montreal-component-package',provider:'Déneigement Ice',
      markets:['ca-2466023'],currency:'CAD',amount:1300,billing:'season',
      priceText:'CAD 1,300/season before tax, calculated from three listed components',eligible:false,reviewed:checked,
      season:'First snowfall through last snowfall',seasonYear:'2026–2027',
      size:'Double driveway, walkway under 50 sq ft, 2–7 steps',trigger:'More than 5 cm',tax:'Before taxes',
      scope:'Mechanical driveway clearing plus manual walkway and step clearing',
      notes:'Calculated CAD 755 driveway + CAD 265 walkway + CAD 280 steps from the 2026–2027 list. Selected Montréal neighbourhoods only. Salt is separately priced. Provider invites combining services; confirm the combined written quote and address availability.',
      reason:'Calculated component total rather than one confirmed bundle quote; retained as evidence, excluded from the automatic sample.',
      url:'https://www.deneigementice.com/listedeprix'
    },
    {
      id:'gch-quebec-residential',provider:'Groupe GCH',
      markets:['ca-2423027'],currency:'CAD',amount:null,billing:'quote',
      priceText:'Quote required; no residential package total published',eligible:false,reviewed:checked,
      season:'Contract dates require quote',seasonYear:'Not specified',
      size:'Property-specific',trigger:'Not published',tax:'Not published',
      scope:'Residential driveways and optional manual pedestrian-walkway clearing',
      notes:'Québec City upper-town and lower-town sectors are explicitly served. Provider advertises follow-up after municipal plowing and arrival alerts. Steps, full-season inclusions and price need confirmation.',
      reason:'No published seasonal amount or complete confirmed driveway/walkway/steps package.',
      url:'https://www.groupegch.ca/deneigement-residentiel'
    }
  ];
  root.SnowProviders={checked,records};
})(typeof window==='undefined'?globalThis:window);
