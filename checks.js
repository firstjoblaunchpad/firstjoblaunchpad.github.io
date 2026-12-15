var QCHECKS = {
  "Retail & fast food": {
    0: {steps:[
      {r:/(my name is|(i'?m|i am)\s+(a|an)?\s*([a-z0-9]+[,.\s]+){0,3}(student|senior|freshman|grad|high school|college|years? old))/i, n:"said who you are"},
      {r:/(school|class|stud(y|ies)|work(ed)?|job|volunteer|intern)/i, n:"tied it to work or school"},
      {r:/(this (job|store|restaurant|role|team)|here|retail|food|customer)/i, n:"connected it to this job"}
    ]},
    1: {money:true, steps:[
      {r:/(people|customer|team|fast|busy|food|service|energy)/i, n:"gave a reason beyond the paycheck"}
    ]},
    2: {steps:[
      {r:/(sorry|apolog)/i, n:"apologized first"},
      {r:/(listen|ask(ed)?|check|receipt|look(ed)? into|found out|what happened)/i, n:"got the facts"},
      {r:/(fix|remake|remade|replace|refund|correct|new one|make it right)/i, n:"fixed it"},
      {r:/(manager|supervisor|escalate|loop(ed)? in|tell my)/i, n:"looped in a manager if it needed more"}
    ]},
    3: {steps:[
      {r:/(priorit|one (thing|at a time)|first|focus|order)/i, n:"picked what comes first"},
      {r:/(calm|breath|steady|pressure|didn'?t panic)/i, n:"stayed calm"},
      {r:/(help|ask(ed)? (for|my)|team|coworker|call(ed)? (for|over))/i, n:"asked for backup"}
    ]},
    4: {steps:[
      {r:/(talk(ed)?|spoke|asked them|told them|conversation|pull(ed)? (them|aside))/i, n:"talked it out directly"},
      {r:/(listen|their side|understand|where they)/i, n:"heard their side"},
      {r:/(work(ed)?|team|finished|solved|resolved|got along|it worked)/i, n:"ended on how it worked out"}
    ]},
    5: {steps:[
      {r:/(speak|say something|told (them|my)|stop)/i, n:"spoke up in the moment"},
      {r:/(report|told (my )?(manager|supervisor)|let (my|them|the) (manager|supervisor)|bring it to)/i, n:"reported it"},
      {r:/(safe(ty)?|hurt|injur|danger|accident|some(one|body) (could|might|would) get)/i, n:"said why safety comes first"}
    ]}
  },
  "Warehouse & stocking": {
    0: {steps:[
      {r:/(my name is|(i'?m|i am)\s+(a|an)?\s*([a-z0-9]+[,.\s]+){0,3}(student|senior|freshman|grad|high school|college|years? old))/i, n:"said who you are"},
      {r:/(school|class|stud(y|ies)|work(ed)?|job|volunteer|intern)/i, n:"tied it to work or school"},
      {r:/(this (job|role|kind of work)|here|warehouse|physical|hands)/i, n:"connected it to this job"}
    ]},
    1: {money:true, steps:[
      {r:/(physical|steady|active|hands|work|outdoor|moving)/i, n:"named the real work"}
    ]},
    2: {steps:[
      {r:/(priorit|first|biggest|most important|order)/i, n:"sorted by what matters most"},
      {r:/(ask(ed)?|help|manager|lead|team|tell)/i, n:"asked for help"},
      {r:/(faster|pace|speed|hustle|move|keep (up|going))/i, n:"picked up the pace"}
    ]},
    3: {steps:[
      {r:/(lift|legs|knees|bend|technique|posture|straight)/i, n:"lifted the right way"},
      {r:/(clear|path|look|aware|space|around|walkway)/i, n:"kept the floor clear"},
      {r:/(gloves|equipment|safe(ty)?|rule|gear)/i, n:"followed the safety rules"}
    ]},
    4: {steps:[
      {r:/(routine|system|count|goal|music|pace|target|timer)/i, n:"had a way to stay steady"},
      {r:/(finish(ed)?|done|complete|consistent|kept|quality)/i, n:"finished clean"}
    ]},
    5: {steps:[
      {r:/(report|tell|flag|manager|supervisor)/i, n:"reported it"},
      {r:/(clean|mark|cone|sign|block|wipe|mop|clear)/i, n:"made the area safe"},
      {r:/(product|stock|inventory|damage|customer)/i, n:"protected the product"}
    ]}
  },
  "Airport & airline": {
    0: {steps:[
      {r:/(my name is|(i'?m|i am)\s+(a|an)?\s*([a-z0-9]+[,.\s]+){0,3}(student|senior|freshman|grad|high school|college|years? old))/i, n:"said who you are"},
      {r:/(school|class|stud(y|ies)|work(ed)?|job|volunteer|intern)/i, n:"tied it to work or school"},
      {r:/(this (job|role)|here|airport|travel|airline|people)/i, n:"connected it to this job"}
    ]},
    1: {money:true, steps:[
      {r:/(travel|airport|planes|people|international|energy|busy|flying)/i, n:"named what draws you"}
    ]},
    2: {steps:[
      {r:/(sorry|apolog)/i, n:"apologized first"},
      {r:/(listen|calm|understand|what happened|explain|hear)/i, n:"stayed calm and heard them out"},
      {r:/(rebook|option|gate|agent|information|help them|next flight|find out|update)/i, n:"offered real help"},
      {r:/(manager|supervisor|escalate|coworker|colleague)/i, n:"looped in backup if needed"}
    ]},
    3: {steps:[
      {r:/(patien|slow|calm|simple)/i, n:"stayed patient"},
      {r:/(point|gestur|map|write|phone|translat|show|draw)/i, n:"found a way to communicate"},
      {r:/(smile|kind|respect|warm|help)/i, n:"kept it warm"}
    ]},
    4: {steps:[
      {r:/(rules|follow|badge|id|check|policy)/i, n:"followed the rules"},
      {r:/(report|say something|tell|flag|alert)/i, n:"would report anything off"}
    ]},
    5: {steps:[
      {r:/(early|buffer|alarm|route|plan|schedule|leave)/i, n:"builds in a buffer"},
      {r:/(never late|always|every shift|reliab|on time)/i, n:"made reliability the standard"}
    ]}
  },
  "Office & admin": {
    0: {steps:[
      {r:/(my name is|(i'?m|i am)\s+(a|an)?\s*([a-z0-9]+[,.\s]+){0,3}(student|senior|freshman|grad|high school|college|years? old))/i, n:"said who you are"},
      {r:/(school|class|stud(y|ies)|work(ed)?|job|volunteer|intern)/i, n:"tied it to work or school"},
      {r:/(this (job|role)|here|office|admin|organiz)/i, n:"connected it to this job"}
    ]},
    1: {money:true, steps:[
      {r:/(organiz|detail|structure|process|order|plan|system)/i, n:"named the organized work"}
    ]},
    2: {steps:[
      {r:/(priorit|first|urgent|important|deadline)/i, n:"sorted by urgency"},
      {r:/(ask(ed)?|manager|confirm|check with)/i, n:"confirmed priorities"},
      {r:/(list|plan|calendar|block|schedule|write)/i, n:"made a plan"}
    ]},
    3: {steps:[
      {r:/(double.?check|review|proof|read (it )?(back|over|again)|checklist|check (my|the) work)/i, n:"checks work twice"},
      {r:/(quiet|focus|fresh|break|slow|careful)/i, n:"works carefully"}
    ]},
    4: {steps:[
      {r:/(clarif|question|ask|confirm|make sure)/i, n:"asked what they needed"},
      {r:/(step|here's how|simply|explain|walk|guide)/i, n:"explained it step by step"}
    ]},
    5: {steps:[
      {r:/(tutorial|video|guide|practice|train|ask|documentation|youtube)/i, n:"had a way to learn fast"},
      {r:/(used|built|finish|completed|productive|got (it|up) to speed)/i, n:"showed the result"}
    ]}
  },
  "Security (entry level)": {
    0: {steps:[
      {r:/(my name is|(i'?m|i am)\s+(a|an)?\s*([a-z0-9]+[,.\s]+){0,3}(student|senior|freshman|grad|high school|college|years? old))/i, n:"said who you are"},
      {r:/(school|class|stud(y|ies)|work(ed)?|job|volunteer|intern)/i, n:"tied it to work or school"},
      {r:/(this (job|role)|here|security|guard|safe)/i, n:"connected it to this job"}
    ]},
    1: {money:true, steps:[
      {r:/(safe|protect|responsib|calm|alert|watch)/i, n:"named the responsibility"}
    ]},
    2: {steps:[
      {r:/(no,|refus|can'?t (do|let)|den(y|ied)|turn(ed)? away|against (the )?(rule|policy))/i, n:"held the rule"},
      {r:/(polite|calm|respect|explain|sorry)/i, n:"stayed courteous"},
      {r:/(supervisor|manager|report|call|let (them|my) know)/i, n:"looped in the right person"}
    ]},
    3: {steps:[
      {r:/(observe|watch|not(e|ed)|describe|detail|look)/i, n:"observed details"},
      {r:/(report|call|notify|radio|supervisor|tell)/i, n:"reported it"},
      {r:/(calm|confront|distance|approach|didn'?t|not)/i, n:"stayed safe, no heroics"}
    ]},
    4: {steps:[
      {r:/(walk|move|round|patrol|stretch|water|coffee|cold|fresh)/i, n:"had honest stay-alert tactics"},
      {r:/(check|log|logbook|inspect|scan|monitor)/i, n:"stayed on the rounds"}
    ]},
    5: {steps:[
      {r:/(calm|listen|sorry|understand|hear)/i, n:"stayed calm and heard them"},
      {r:/(policy|rule|can'?t|must|require|list(ed)?)/i, n:"held the policy"},
      {r:/(help|option|alternat|direct|point|instead)/i, n:"offered what they can do"}
    ]}
  }
};
