(function(root){
  'use strict';
  const defaults={CAD:{customers:40,price:null,minutes:18,crew:2,wage:27,variable:2.5,acquisition:40,fixed:6000,hours:16,startup:null,reserve:null},USD:{customers:40,price:null,minutes:18,crew:2,wage:23,variable:2.2,acquisition:50,fixed:6000,hours:16,startup:null,reserve:null}};
  const bounds={customers:[0,500,1],price:[0,10000,0.01],visits:[1,100,1],minutes:[1,240,1],crew:[1,12,1],wage:[0,200,0.01],variable:[0,200,0.1],acquisition:[0,2000,1],fixed:[0,1000000,100],hours:[1,48,1],startup:[0,1000000,100],reserve:[0,1000000,100]};
  function calculate(m,visits){
    const hasPrice=typeof m.price==='number'&&Number.isFinite(m.price);
    const revenue=hasPrice?m.customers*m.price:null;
    const labourPerCustomer=visits*m.minutes/60*m.crew*m.wage;
    const otherPerCustomer=visits*m.variable+m.acquisition;
    const contribution=hasPrice?m.price-labourPerCustomer-otherPerCustomer:null;
    const labour=m.customers*labourPerCustomer;
    const variable=m.customers*otherPerCustomer;
    const costs=labour+variable+m.fixed;
    const profit=hasPrice?revenue-costs:null;
    const breakEven=contribution>0?Math.ceil(m.fixed/contribution):null;
    const routeHours=m.customers*m.minutes/60;
    const capacity=Math.floor(m.hours*60/m.minutes);
    const hasStartup=typeof m.startup==='number'&&Number.isFinite(m.startup)&&m.startup>=0;
    const hasReserve=typeof m.reserve==='number'&&Number.isFinite(m.reserve)&&m.reserve>=0;
    // Startup spending is separate from seasonal operating costs. A reserve is held liquidity, not an expense.
    const startupFunding=hasStartup&&hasReserve?m.startup+m.reserve:null;
    const cashAfterStartup=hasPrice&&hasStartup?profit-m.startup:null;
    const breakEvenPrice=m.customers>0?costs/m.customers:null;
    return {hasPrice,revenue,labour,variable,costs,profit,contribution,breakEven,routeHours,capacity,capacityExceeded:routeHours>m.hours,margin:revenue>0?profit/revenue:null,hasStartup,hasReserve,startupFunding,cashAfterStartup,breakEvenPrice};
  }
  function stressTests(m){
    const price=typeof m.price==='number'&&Number.isFinite(m.price)?m.price*.9:null;
    const heavy=Math.max(32,m.visits),customers=Math.floor(m.customers*.75),wage=m.wage*1.2,minutes=m.minutes*1.25;
    const scenarios=[
      ['base','Current plan','Your current entered assumptions.',{}],
      ['heavy','More service visits','At least 32 visits, or your entered count if higher.',{visits:heavy}],
      ['customers','25% fewer customers','Customer count reduced by 25%, rounded down; fixed costs unchanged.',{customers}],
      ['labour','20% higher labour cost','Cost per worker-hour increased by 20%.',{wage}],
      ['price','10% lower contract price','Seasonal revenue per property reduced by 10%.',{price}],
      ['travel','25% longer job and travel time','Elapsed time per property increased by 25%.',{minutes}],
      ['combined','Combined downside','All five downside assumptions applied together.',{visits:heavy,customers,wage,price,minutes}]
    ];
    return scenarios.map(([id,label,description,changes])=>{const inputs={...m,...changes};return {id,label,description,inputs,result:calculate(inputs,inputs.visits)};});
  }
  function businessVerdict(m,marketRating){
    const result=calculate(m,m.visits),tests=stressTests(m),score=typeof marketRating==='number'?marketRating:marketRating?.score;
    const verdict=(tone,title,text)=>({tone,title,text:text+' Planning scenarios, not a forecast.'});
    if(!result.hasPrice)return verdict('unknown','Local price needed','Enter a full-season price for the same service package before assessing profitability.');
    if(m.customers<=0)return verdict('unknown','Set a customer target','The route has no customers; enter the number of properties you expect to serve.');
    if(result.capacityExceeded)return verdict('limited','Route exceeds your capacity','The current route exceeds the entered service window. Revise the route or crew plan before relying on its profit estimate.');
    if(result.profit<=0)return verdict('limited','Business plan needs changes','The current price and costs do not produce positive seasonal operating profit.');
    if(tests.some(t=>t.result.capacityExceeded))return verdict('mixed','Capacity is sensitive to travel time','A tested increase in job and travel time exceeds the service window, even if the profit estimate is positive.');
    if(tests.some(t=>t.inputs.customers<=0||t.result.profit<=0))return verdict('mixed','Profit is sensitive to assumptions','At least one tested downside produces no positive operating profit or leaves no customers. Review pricing, customer acquisition and workload before committing.');
    if(!result.hasStartup||!result.hasReserve)return verdict('unknown','Complete startup funding estimates','The operating tests are positive, but startup spending and a cash reserve must both be entered to assess the initial funding need.');
    if(result.cashAfterStartup<=0)return verdict('mixed','Startup spending is not recovered in season one','Current seasonal operating profit does not exceed the entered startup spending. Assess funding and a longer time horizon before committing.');
    if(typeof score==='number'&&Number.isFinite(score)&&score>=70)return verdict('strong','Promising under assumptions','The market screen is strong, operating profit remains positive across the tested downsides, routes fit the service window, and baseline profit covers startup spending. Validate local demand, costs, competition and entry requirements.');
    return verdict('mixed','Positive scenario; research market fit','The financial tests are positive and baseline profit covers startup spending. The market screen is limited, mixed or unavailable; investigate local demand, competition and entry requirements.');
  }
  function convert(n,from,to,fx){return typeof n==='number'&&Number.isFinite(n)?from===to?n:from==='USD'?n*fx:n/fx:null;}
  function validate(field,value){return Object.hasOwn(bounds,field)&&typeof value==='number'&&Number.isFinite(value)&&value>=bounds[field][0]&&value<=bounds[field][1]&&(!['customers','crew','visits'].includes(field)||Number.isInteger(value));}
  function createInputs(currency){return {...defaults[currency==='CAD'?'CAD':'USD'],visits:20};}
  root.SnowModel={defaults,bounds,calculate,stressTests,businessVerdict,convert,validate,createInputs};
})(typeof window==='undefined'?globalThis:window);
