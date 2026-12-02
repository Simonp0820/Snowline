(function(root){
  'use strict';
  const finite=n=>typeof n==='number'&&Number.isFinite(n)&&n>=0;
  const count=n=>new Intl.NumberFormat('en-CA',{maximumFractionDigits:0}).format(n);
  function create(m,input){
    if(!m)return null;
    const households=m.households?.value,population=m.population?.value,snow=m.snow?.value;
    const income=m.income?.value,ownership=m.ownership?.value;
    const available={population:finite(population),households:finite(households),snow:finite(snow),income:finite(income),ownership:finite(ownership)};
    const rating=root.SnowOpportunity.rate(m),finance=root.SnowModel.calculate(input,input.visits);
    const insights=[];
    if(available.households)insights.push(households===0?'This census area reports zero occupied households. Investigate whether its boundaries suit a residential service market.':`${count(households)} reported households describe the size of this census area. Renters and apartments are included, so this is not a count of snow-removal customers.`);
    else insights.push('The household count is unavailable. Do not treat it as zero or infer a customer base from population alone.');
    if(available.snow){
      if(m.snow.trace&&snow===0)insights.push('The station reports positive snowfall rounded to zero. This is not a verified zero-snow market.');
      else if(snow===0)insights.push('The matched station reports an annual snowfall normal of zero. Investigate local elevation and conditions before planning seasonal snow contracts.');
      else insights.push(`The matched station records ${new Intl.NumberFormat('en-CA',{maximumFractionDigits:1}).format(snow)} cm of annual snowfall for 1991–2020. This establishes historical snow context; it does not predict service visits or future snowfall.`);
    }else insights.push('No qualifying annual snowfall station is matched within 50 km. The market can still be researched; missing station coverage does not mean it never snows.');
    if(available.ownership)insights.push('The ownership figure is a share of occupied households, not the share of people who own homes or a count of detached properties.');
    if(m.type==='county')insights.push('This is a county or equivalent. Choose a compact service area inside it; its totals overlap local places and should not be added to them.');
    const targetShare=available.households&&households>0?input.customers/households*100:null;
    const gaps=[];
    if(!available.snow)gaps.push('Find a locally representative snowfall record.');
    if(!available.households)gaps.push('Confirm the residential household base.');
    if(!available.ownership)gaps.push('Research detached-home and ownership mix.');
    if(!available.income)gaps.push('Research household affordability using a clearly dated local source.');
    gaps.push('Measure willingness to pay, comparable provider capacity and practical route times.');
    return {id:m.id,available,evidenceCount:Object.values(available).filter(Boolean).length,rating,finance,targetShare,insights,gaps,ownerHouseholds:m.country==='US'&&finite(m.ownerHouseholds)?m.ownerHouseholds:null};
  }
  root.SnowProfiles={create};
})(typeof window==='undefined'?globalThis:window);
