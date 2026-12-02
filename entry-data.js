/* Official jurisdiction entry resources. Reviewed 2026-12-01.
 * These are starting points for due diligence, not a determination that a
 * particular operator is licensed or allowed to work in any municipality.
 * Directory-listed links may block automated retrieval. No municipal snow
 * deadlines, local tax rates, or universal licensing exemptions are inferred.
 */
(function (root) {
  "use strict";
  const checked = "2026-12-01";
  const caDirectory = "https://www.canada.ca/en/services/business/start/register-with-gov/register-corp/register-corp-prov.html";
  const usDirectory = "https://www.sba.gov/counseling/launch-your-business/state-registration-lookup/";
  // URLs observed in the official directories or the authorities' own pages.
  const ca = [
    ["AB","Alberta","Incorporating in Alberta","https://www.alberta.ca/incorporate-alberta-corporation"],
    ["BC","British Columbia","B.C. incorporated companies","https://www2.gov.bc.ca/gov/content/employment-business/business/managing-a-business/permits-licences/businesses-incorporated-companies/incorporated-companies"],
    ["MB","Manitoba","Manitoba Companies Office forms","https://companiesoffice.gov.mb.ca/forms.html"],
    ["NB","New Brunswick","Service New Brunswick corporate registry","https://www.pxw1.snb.ca/snb7001/e/2000/2500e.asp"],
    ["NL","Newfoundland and Labrador","Newfoundland and Labrador company incorporation","https://www.gov.nl.ca/gs/registries/companies/corp-inc/"],
    ["NT","Northwest Territories","NWT Corporate Registries","https://www.justice.gov.nt.ca/en/corporate-registries/"],
    ["NS","Nova Scotia","Nova Scotia Registry of Joint Stock Companies","https://www.novascotia.ca/programs-and-services/registry-joint-stock-companies"],
    ["NU","Nunavut","Nunavut territorial corporation registration","https://nunavutlegalregistries.ca/cr_bca_territorial_en.shtml"],
    ["ON","Ontario","Ontario Business Registry","https://www.ontario.ca/page/ontario-business-registry"],
    ["PE","Prince Edward Island","P.E.I. corporate and business name guidance","https://www.princeedwardisland.ca/en/information/justice-and-public-safety/guide-to-corporate-and-business-name-rules"],
    ["QC","Quebec","Quebec company registration and incorporation","https://www.quebec.ca/entreprises-et-travailleurs-autonomes/demarrer-entreprise/immatriculer-constituer-entreprise/immatriculer-constituer-entreprise-formes-juridiques/societe-par-actions"],
    ["SK","Saskatchewan","Saskatchewan registration and incorporation","https://www.saskregistries.ca/corporateregistry/registeringabusiness"],
    ["YT","Yukon","Yukon business corporation incorporation","https://yukon.ca/en/incorporate-yukon-business-corporation"]
  ];
  const us = [
    ["AL","Alabama","Alabama business services","https://www.sos.alabama.gov/business-services"],
    ["AK","Alaska","Alaska business name registration","https://www.commerce.alaska.gov/web/cbpl/Corporations/ReservingRegisteringBusinessName.aspx"],
    ["AZ","Arizona","Arizona Corporation Commission","https://www.azcc.gov/corporations/home"],
    ["AR","Arkansas","Arkansas business and commercial services","https://www.sos.arkansas.gov/business-commercial-services-bcs"],
    ["CA","California","California business entity filings","https://www.sos.ca.gov/business-programs/business-entities/forms"],
    ["CO","Colorado","Colorado business services","https://www.coloradosos.gov/pubs/business/businessHome.html"],
    ["CT","Connecticut","Connecticut business portal","https://business.ct.gov/"],
    ["DE","Delaware","Delaware business formation guidance","https://corp.delaware.gov/howtoform/"],
    ["DC","District of Columbia","D.C. business registration guidance","https://dlcp.dc.gov/page/corporations-division-business-registration-faqs"],
    ["FL","Florida","Florida business registration","https://dos.myflorida.com/sunbiz/start-business/"],
    ["GA","Georgia","Georgia corporations division","https://sos.ga.gov/index.php/corporations"],
    ["HI","Hawaii","Hawaii Business Express","https://hbe.dcca.hawaii.gov/"],
    ["ID","Idaho","Idaho business resources","https://sos.idaho.gov/business-resources/"],
    ["IL","Illinois","Illinois business services","https://www.ilsos.gov/departments/business-services.html"],
    ["IN","Indiana","Indiana INBiz business registration","https://inbiz.in.gov/BOS/BusinssEntity/StartMyBusiness"],
    ["IA","Iowa","Iowa business entity forms","https://sos.iowa.gov/businesses/business-entity-forms-and-fees"],
    ["KS","Kansas","Kansas business services","https://sos.ks.gov/businesses/businesses.html"],
    ["KY","Kentucky","Kentucky Business One Stop","https://onestop.ky.gov/Pages/default.aspx"],
    ["LA","Louisiana","Louisiana geauxBIZ","https://geauxbiz.sos.la.gov/"],
    ["ME","Maine","Maine corporations and business services","https://www.maine.gov/sos/cec/corp/index.html"],
    ["MD","Maryland","Maryland starting a business","https://business.maryland.gov/business-resources/starting-a-business"],
    ["MA","Massachusetts","Massachusetts new business guidance","https://www.mass.gov/guides/starting-a-new-business"],
    ["MI","Michigan","Michigan corporations division","https://www.michigan.gov/lara/bureau-list/cscl/corps."],
    ["MN","Minnesota","Minnesota business registration","https://www.sos.mn.gov/business-liens/start-a-business/how-to-register-your-business/"],
    ["MS","Mississippi","Mississippi Business One Stop","https://www.ms.gov/sos/onestopshop"],
    ["MO","Missouri","Missouri corporations division","https://www.sos.mo.gov/business/corporations/"],
    ["MT","Montana","Montana business registration portal","https://biz.sosmt.gov/"],
    ["NE","Nebraska","Nebraska corporate and business services","https://sos.nebraska.gov/business-services/corporate-and-business"],
    ["NV","Nevada","Nevada business portal","https://orion.nv.gov/portal/public/"],
    ["NH","New Hampshire","New Hampshire QuickStart","https://quickstart.sos.nh.gov/online/Account/LandingPage"],
    ["NJ","New Jersey","New Jersey business registration","https://business.nj.gov/pages/register-your-business"],
    ["NM","New Mexico","New Mexico business filing portal","https://portal.sos.state.nm.us/BFS/online/Account"],
    ["NY","New York","New York corporations and businesses","https://dos.ny.gov/existing-corporations-and-businesses"],
    ["NC","North Carolina","North Carolina business guidance","https://www.nc.gov/working/doing-business-nc"],
    ["ND","North Dakota","North Dakota business registration","https://www.sos.nd.gov/business/business-services/register-business"],
    ["OH","Ohio","Ohio starting a business","https://www.sos.state.oh.us/businesses/information-on-starting-and-maintaining-a-business/starting-a-business/"],
    ["OK","Oklahoma","Oklahoma Secretary of State","https://oklahoma.gov/sos.html"],
    ["OR","Oregon","Oregon business registration","https://sos.oregon.gov/business/register/pages/default.aspx"],
    ["PA","Pennsylvania","Pennsylvania business services","https://www.pa.gov/agencies/dos/programs/business"],
    ["RI","Rhode Island","Rhode Island business services","https://www.sos.ri.gov/divisions/business-services"],
    ["SC","South Carolina","South Carolina Business One Stop","https://scbos.sc.gov/"],
    ["SD","South Dakota","South Dakota business registration","https://sosenterprise.sd.gov/BusinessServices/Business/RegistrationInstr.aspx"],
    ["TN","Tennessee","Tennessee new business registration","https://tnbear.tn.gov/newbiz/"],
    ["TX","Texas","Texas business entity forms","https://www.sos.state.tx.us/corp/forms_option.shtml"],
    ["UT","Utah","Utah business registration guidance","https://corporations.utah.gov/faqs/how-to-register-a-business/"],
    ["VT","Vermont","Vermont business registration","https://sos.vermont.gov/corporations/registration/"],
    ["VA","Virginia","Virginia new business resources","https://scc.virginia.gov/pages/New-Business-Resources"],
    ["WA","Washington","Washington corporations division","https://www.sos.wa.gov/corps/"],
    ["WV","West Virginia","West Virginia business portal","https://business4.wv.gov/Pages/default.aspx"],
    ["WI","Wisconsin","Wisconsin One Stop Business Portal","https://onestop.wi.gov/OpenMyBusiness"],
    ["WY","Wyoming","Wyoming business services","https://sos.wyo.gov/Business/Default.aspx"]
  ];
  const regions = {};
  const directSources = new Set(["CA-NT","CA-SK","US-AZ","US-DC","US-HI","US-IL","US-MI","US-ND","US-WI"]);
  function add(country, rows, directory) {
    rows.forEach(function (row) {
      const key = country + "-" + row[0];
      regions[key] = {
        name: row[1],
        country: country,
        checked: checked,
        scope: country === "CA" ? "Province or territory" : (row[0] === "DC" ? "Federal district" : "State"),
        registration: {
          title: row[2],
          url: row[3],
          verification: directSources.has(key) ? "Official authority page reviewed" : "Official national directory link reviewed",
          directoryUrl: directory
        },
        action: "Use the authority's guidance for your legal structure and an existing out-of-jurisdiction branch. Registration, permits and permission to work are separate checks."
      };
    });
  }
  add("CA", ca, caDirectory);
  add("US", us, usDirectory);
  root.SnowEntryData = {
    checked: checked,
    version: 1,
    scope: "Country and province/territory/state entry resources; municipal rules require a separate local check.",
    sourceDirectories: [
      {title:"Canada provincial and territorial registrars",url:caDirectory},
      {title:"SBA state registration directory",url:usDirectory}
    ],
    countries: {
      CA: {
        name:"Canada",
        guidance:[
          {
            title:"Business structure and registration",
            url:"https://www.canada.ca/en/services/business/start/register-with-gov.html",
            fact:"Registration depends on business structure and the provinces or territories where you operate.",
            action:"Check the selected province or territory's registry for the filing route that fits your existing business or new branch."
          },
          {
            title:"Expansion and business tax accounts",
            url:caDirectory,
            fact:"An incorporated business expanding to another province or territory may need extra-provincial or extra-territorial registration. Tax accounts depend on the business and its activities.",
            action:"Confirm the branch registration, business number, GST/HST and payroll account requirements before taking contracts; include applicable taxes in your quote."
          },
          {
            title:"Permits, licences and municipal checks",
            url:"https://services.bizpal-perle.ca/?b=01",
            fact:"BizPaL helps identify permits and licences by location and activity; local requirements need to be checked for the actual service area.",
            action:"Look up the municipality and snow-removal activities, then confirm business licensing, equipment storage, snow disposal and sidewalk-clearing rules with the local authority. No local deadline is assumed here."
          },
          {
            title:"Provincial and territorial worker coverage",
            url:"https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/work-accident-illness.html",
            fact:"Canada's official directory identifies the provincial and territorial workers' compensation authorities.",
            action:"Ask the selected jurisdiction's board about snow-removal classification, owner and employee coverage, subcontractor clearance and crews working across provincial boundaries."
          }
        ]
      },
      US: {
        name:"United States",
        guidance:[
          {
            title:"State business registration",
            url:usDirectory,
            fact:"The SBA directory points to each state's business registration authority.",
            action:"Confirm whether your entity needs formation or foreign registration, a registered agent, or a local business-name filing. Use the selected state's official link."
          },
          {
            title:"Taxes, licences and local operating rules",
            url:"https://www.sba.gov/counseling/launch-your-business/",
            fact:"Tax accounts and licences depend on business activity and state, county and city location.",
            action:"Check snow-service taxability, employer accounts and local permits. Confirm snow disposal, equipment storage and sidewalk rules with the municipality; a state's link does not establish a city's snow deadline."
          },
          {
            title:"Worker coverage and insurance",
            url:"https://www.dol.gov/agencies/owcp/wc?lang=en",
            fact:"The U.S. Department of Labor provides a directory of state workers' compensation officials.",
            action:"Ask the state authority about employee and owner coverage and out-of-state crews. Get a snow-removal liability and commercial vehicle quote before treating insurance as a known cost."
          },
          {
            title:"Cross-border work eligibility",
            url:"https://travel.state.gov/content/travel/en/us-visas/tourism-visit/visitor.html",
            fact:"U.S. visitor status can permit business meetings and contract negotiations; it does not authorize employment.",
            action:"If an owner or crew will cross from Canada to deliver services or manage on-site operations, confirm the appropriate work authorization for the planned activities before committing to a launch."
          }
        ]
      }
    },
    regions: regions
  };
})(typeof window !== "undefined" ? window : globalThis);

