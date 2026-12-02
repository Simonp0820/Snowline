(function(root){
  'use strict';
  // Screening assumptions, not an empirically validated model of business success.
  const householdAnchors=[[0,0],[1000,25],[5000,50],[20000,75],[50000,100]];
  const valid=n=>typeof n==='number'&&Number.isFinite(n)&&n>=0;
  const rounded=n=>Math.round(n*10)/10;
  function validateWeight(snowWeight){
    if(!Number.isInteger(snowWeight)||snowWeight<0||snowWeight>100)throw new RangeError('Snowfall weight must be an integer from 0 to 100.');
  }
  function householdScore(count){
    if(!valid(count))return null;
    for(let i=1;i<householdAnchors.length;i++){
      const [high,highScore]=householdAnchors[i], [low,lowScore]=householdAnchors[i-1];
      if(count<=high)return lowScore+(count-low)/(high-low)*(highScore-lowScore);
    }
    return 100;
  }
  function snowfallScore(cm){return valid(cm)?Math.min(cm/150,1)*100:null;}
  function total(snow,households,snowWeight){
    const snowPart=snowfallScore(snow),householdPart=householdScore(households);
    if(snowPart===null||householdPart===null)return null;
    if(households===0)return 0;
    const sum=snowWeight/100*snowPart+(100-snowWeight)/100*householdPart;
    return Math.round(snow<25?Math.min(sum,39):sum);
  }
  function rate(m,snowWeight=60){
    validateWeight(snowWeight);
    const householdWeight=100-snowWeight;
    const snow=m?.snow?.value,households=m?.households?.value;
    const snowPart=snowfallScore(snow),householdPart=householdScore(households);
    const score=total(snow,households,snowWeight),reasons=[],cautions=[];
    if(snowPart===null){
      reasons.push('A qualifying annual snowfall value is needed to rate this market.');
      cautions.push('Annual snowfall is unavailable; missing snowfall is not zero snowfall.');
    }else if(snow<25){
      reasons.push('Less than 25 cm of annual station snowfall limits the overall rating to 39.');
    }else if(snow>=150){
      reasons.push('Snowfall reaches the full screening allowance at 150 cm; heavier snow earns no extra points.');
    }else{
      reasons.push('Annual station snowfall contributes '+rounded(snowWeight/100*snowPart)+' of '+snowWeight+' possible points.');
    }
    if(householdPart===null){
      reasons.push('A household count is needed to rate this market.');
      cautions.push('The household base is unavailable.');
    }else if(households===0){
      reasons.push('No occupied households are reported for this area, so its residential opportunity rating is 0.');
    }else if(households>=50000){
      reasons.push('The household base reaches the full screening allowance at 50,000 households.');
    }else{
      reasons.push('The household base contributes '+rounded(householdWeight/100*householdPart)+' of '+householdWeight+' possible points.');
    }
    const quality=m?.snow?.quality;
    if(['P','C','D'].includes(quality))cautions.push('The matched snowfall station has a limited or provisional record (quality '+quality+').');
    else if(!['A','B','S'].includes(quality))cautions.push('The matched station record quality is not established.');
    const distance=m?.snow?.distance;
    if(!valid(distance))cautions.push('The distance to the snowfall station is unavailable.');
    else if(distance>25)cautions.push('The matched snowfall station is more than 25 km from the area reference point.');
    const years=m?.snow?.years;
    if(valid(years)&&years<20)cautions.push('The snowfall record has fewer than 20 contributing years.');
    const moe=m?.households?.moe;
    if(valid(moe)&&valid(households)&&(households>0?moe/households>=.2:moe>0))cautions.push('The household estimate has a margin of error of at least 20% of its reported count.');
    if(m?.type==='county')cautions.push('County totals cover a broad area; identify a compact service route inside it.');
    let householdRange=null;
    if(score!==null&&valid(moe)){
      const householdsMin=Math.max(0,households-moe),householdsMax=households+moe;
      householdRange={min:total(snow,householdsMin,snowWeight),max:total(snow,householdsMax,snowWeight),householdsMin,householdsMax,note:'Sensitivity to the household margin of error only; not a confidence interval for opportunity. Snowfall and business uncertainty are not included.'};
    }
    const tone=score===null?'unknown':score>=70?'strong':score>=40?'mixed':'limited';
    const labels={unknown:'Not rated yet',strong:'Strong initial potential',mixed:'Mixed initial potential',limited:'Limited initial potential'};
    return {marketId:m?.id??null,name:m?.name??'',score,label:labels[tone],tone,
      components:{snow:{score:snowPart===null?null:rounded(snowPart),points:snowPart===null?null:rounded(snowWeight/100*snowPart),maxPoints:snowWeight},households:{score:householdPart===null?null:rounded(householdPart),points:householdPart===null?null:rounded(householdWeight/100*householdPart),maxPoints:householdWeight}},
      reasons,cautions,evidenceLabel:cautions.length?'Limited evidence':'Standard source coverage',householdRange};
  }
  function compare(a,b,snowWeight=60){
    const ratings=[rate(a,snowWeight),rate(b,snowWeight)],base={kind:'missing',winnerId:null,gap:null,message:'Choose two markets with snowfall and household data to compare ratings.',ratings};
    if(!a||!b)return {...base,kind:a||b?'single':'missing',message:a||b?'Choose another market to compare its opportunity rating.':base.message};
    const [first,second]=ratings;
    if(first.score===null||second.score===null)return {...base,message:'One or both markets need snowfall or household data before their ratings can be compared.'};
    const gap=Math.abs(first.score-second.score);
    if((a.type==='county')!==(b.type==='county'))return {...base,kind:'geography',gap,message:'These markets use different geographic levels. Compare two local areas or two counties before choosing a higher rating.'};
    const firstRange=first.householdRange??{min:first.score,max:first.score},secondRange=second.householdRange??{min:second.score,max:second.score};
    const overlap=firstRange.min<=secondRange.max&&secondRange.min<=firstRange.max;
    if(gap<5||overlap)return {...base,kind:'similar',gap,message:gap<5?'Similar initial potential: the ratings differ by fewer than five points.':'No clear lead: the household-estimate sensitivity ranges overlap.'};
    const winner=first.score>second.score?first:second;
    return {...base,kind:'lead',winnerId:winner.marketId,gap,message:winner.name+' has the higher initial screening rating. Validate local demand, competition and route costs before deciding.'};
  }
  function sensitivity(a,b){
    const rows=[40,50,60,80].map(snowWeight=>{
      const comparison=compare(a,b,snowWeight),[left,right]=comparison.ratings;
      return {snowWeight,householdWeight:100-snowWeight,leftScore:left.score,rightScore:right.score,leftLabel:left.label,rightLabel:right.label,comparison};
    });
    const leaders=new Set(rows.filter(r=>r.comparison.kind==='lead').map(r=>r.comparison.winnerId));
    const stableLeader=rows.every(r=>r.comparison.kind==='lead')&&leaders.size===1;
    let summary;
    if(!a||!b)summary='Choose two markets to test how rating weights affect the comparison.';
    else if(rows.some(r=>r.comparison.kind==='missing'))summary='One or both markets lack snowfall or household data. Changing weights cannot replace missing evidence.';
    else if(rows.some(r=>r.comparison.kind==='geography'))summary='The selected markets use different geographic levels. The scores are shown for transparency, but no leading market is identified.';
    else if(stableLeader){
      const winner=rows[0].comparison.ratings.find(r=>r.marketId===rows[0].comparison.winnerId);
      summary=winner.name+' retains a clear screening lead under all four tested weight choices.';
      if(a.households.value>=50000&&b.households.value>=50000)summary+=' Both markets reach the household cap, so this lead comes entirely from matched-station snowfall.';
    }else if(leaders.size>1)summary='The leading market changes when the weights change. The screening recommendation is sensitive to the weighting choice.';
    else if(leaders.size===1)summary='A clear screening lead appears under some weights, while other weights give no clear lead. The comparison depends on the weighting choice.';
    else summary='No clear screening lead appears under any of the four tested weight choices.';
    if(a&&b&&!rows.some(r=>r.leftScore===null||r.rightScore===null)){
      const changed=[];
      if(new Set(rows.map(r=>r.leftLabel)).size>1)changed.push(a.name);
      if(new Set(rows.map(r=>r.rightLabel)).size>1)changed.push(b.name);
      if(changed.length)summary+=' The potential category also changes for '+changed.join(' and ')+'.';
    }
    summary+=' This checks weights only, not all uncertainty. The five-point comparison rule is not a statistical significance test.';
    return {rows,stableLeader,summary};
  }
  root.SnowOpportunity={rate,compare,sensitivity};
})(typeof window==='undefined'?globalThis:window);
