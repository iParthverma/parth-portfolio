// Replace these sample details with your own. Image paths point to public/images.
const publicAsset = (path) => `${import.meta.env.BASE_URL}${path}`;

export const profile = {
 name: 'Parth Verma', fullName: 'Parth Verma', email: 'connectparthverma@gmail.com', hero: publicAsset('images/hero-clean.jpg'), portrait: publicAsset('images/parth-portrait.png'),
 about: '" I turn complex business challenges into meaningful products, actionable insights, and growth opportunities. With over 3 years of experience across Product Management, Fintech, and Revenue Operations, I bring together strategic thinking, data, and technology to build solutions that make a real impact. I believe great products don\'t just solve problems, they create possibilities. "',
 impactMetrics: [
  {value:'$1.5M+',label:'Tracked pipeline reported',context:'Pipeline and KPI dashboards supported leadership decisions.',source:'RapidDev',experienceId:'rapiddev'},
  {value:'~40%',label:'Manual effort reduced (est.)',context:'Estimated 150+ hours saved monthly through reporting automation.',source:'RapidDev',experienceId:'rapiddev'},
  {value:'25%',label:'Revenue uplift',context:'Contributed across fintech product lines within 6 months.',source:'IIFL Finance',experienceId:'iifl'},
  {value:'50%',label:'Operational efficiency',context:'Improved by streamlining workflows and tool integrations.',source:'Builder.ai',experienceId:'builder-ai'},
  {value:'35%',label:'Shorter reporting cycles',context:'Reduced reporting time with real-time Salesforce dashboards.',source:'Builder.ai',experienceId:'builder-ai'},
  {value:'40%',label:'Partner time-to-productivity',context:'Improved through enablement and training programs.',source:'Builder.ai',experienceId:'builder-ai'},
  {value:'20+',label:'Stakeholders engaged',context:'Through client workshops and business-user training.',source:'IIFL Finance',experienceId:'iifl'},
  {value:'300+',label:'Users validated',context:'Web apps built during an 11-week full-stack program.',source:'ShapeAI',experienceId:'shapeai'}
 ],
 roles: [
  {label:'Business Analysis',lines:['Business','Analysis']},
  {label:'Data Analysis & Insights',lines:['Data Analysis','& Insights']},
  {label:'KPI & MIS Reporting',lines:['KPI & MIS','Reporting']},
  {label:'Product Management & Go-to-Market',lines:['Product Management','& Go-to-Market']},
  {label:'Revenue & Operations Management',lines:['Revenue & Operations','Management']},
  {label:'Fintech & Payments Operations',lines:['Fintech & Payments','Operations']},
  {label:'Process Automation & Enablement',lines:['Process Automation','& Enablement']},
  {label:'Web Development',lines:['Web','Development']}
 ],
 socials: [{label:'LinkedIn',icon:'in',url:'https://www.linkedin.com/in/connectparth/'},{label:'Instagram',icon:'',url:'https://www.instagram.com/_iparthverma?cnvx=MWlqejQwZWp0ajR4ag=='},{label:'GitHub',icon:'',url:'https://github.com/iParthverma'},{label:'Topmate',icon:'',url:'https://topmate.io/connectparth'}],
 experience: [
  {
   id:'rapiddev',logo:publicAsset('images/rapiddev-experience-logo.png'),logoAlt:'RapidDev logo and Clutch 100 Fastest Growth 2024 badge',logoWidth:1024,logoHeight:661,title:'Revenue and Growth Operations Manager',company:'RapidDev',location:'Boston, US (Remote)',
   start:'Jan 2026',startDate:'2026-01',end:'Oct 2026',endDate:'2026-10',
   highlights:[
    'Ran weekly-to-quarterly business reviews, preparing pipeline and KPI reports and AI-driven dashboards that supported leadership decisions on $1.5M+ in tracked pipeline.',
    'Standardized reporting templates, metric definitions, and process documentation so KPIs were reported consistently across Sales and Marketing.',
    'Launched and executed multiple marketing campaigns that attracted new deals for the business.',
    'Automated recurring reporting workflows with Zapier and AI tools, reducing manual effort by ~40% (est. 150+ hrs/month).',
    'Maintained data accuracy across Salesforce, analytics, and financial reporting systems, catching gaps and inconsistencies before they reached leadership.',
    'Coordinated cross-functional and regional stakeholders across time zones to align on reporting priorities and process changes.'
   ],
   skills:['Revenue Operations','KPI & Pipeline Reporting','Salesforce','Zapier','AI Workflows','Process Documentation','Stakeholder Management']
  },
  {
   id:'iifl',logo:publicAsset('images/iifl-finance-logo.png'),logoAlt:'IIFL Finance logo',logoWidth:912,logoHeight:411,title:'Product and Portfolio Manager',company:'IIFL Finance',location:'Gurugram, India',
   start:'Jul 2025',startDate:'2025-07',end:'Jan 2026',endDate:'2026-01',
   highlights:[
    'Owned go-to-market planning and business case development for fintech product lines, contributing to a 25% revenue uplift within 6 months.',
    'Managed payment-related product features, including digital receivables and collections workflows, and aligned reporting with core payments data.',
    'Led cross-functional teams of 4–5 across Engineering, Design, Operations, Sales, and Marketing to take product solutions from definition to delivery on time and within scope.',
    'Ran client workshops and business user training sessions for 20+ stakeholders to drive product adoption.'
   ],
   skills:['Fintech Product Management','Go-to-Market Planning','Business Case Development','Digital Payments','Cross-Functional Delivery','Client Workshops']
  },
  {
   id:'builder-ai',logo:publicAsset('images/builderai-logo.png'),logoAlt:'Builder.ai logo',logoWidth:1464,logoHeight:768,title:'Partner Operations and Enablement Executive',company:'Builder.ai',location:'Gurugram, India',
   start:'Nov 2022',startDate:'2022-11',end:'May 2025',endDate:'2025-05',
   highlights:[
    'Analyzed pipeline and lead data to identify data quality issues and implemented fraud detection controls that contributed to a 20% revenue uplift.',
    'Built real-time Salesforce dashboards for C-suite leadership, reducing reporting cycle time by 35%.',
    'Streamlined cross-functional workflows and third-party tool integrations across global regions, improving operational efficiency by 50%.',
    'Led enablement and training programs for sales and operations teams of 15–20 across regions, improving new partner time-to-productivity by 40%.'
   ],
   skills:['Pipeline Analysis','Salesforce Dashboards','Fraud Detection Controls','Workflow Improvement','Tool Integrations','Partner Enablement']
  },
  {
   id:'shapeai',mark:'SA',title:'Web Developer',company:'ShapeAI',location:'New Delhi, India',
   start:'Jul 2021',startDate:'2021-07',end:'Oct 2021',endDate:'2021-10',
   highlights:['Completed an 11-week full-stack program (HTML, CSS, JavaScript, React.js, Node.js); built web apps validated by 300+ users.'],
   skills:['HTML','CSS','JavaScript','React.js','Node.js']
  }
 ],
 skillGroups: [
  {
   category:'Product Management',
   skills:['Product Delivery','Go-to-Market Planning','Business Case Development','Product Adoption','Payment Product Features','Cross-Functional Delivery','Stakeholder Management','Client Workshops']
  },
  {
   category:'Product & Business Analytics',
   skills:['KPI Definitions & Tracking','Metric Definitions','KPI & MIS Reporting','Pipeline & KPI Reporting','Forecasting Support','Business Review Reporting','Executive Reporting']
  },
  {
   category:'Analytics Tools',
   skills:['SQL','MySQL','Power BI','Tableau','Excel (Advanced)','Salesforce Dashboards','AI-Driven Dashboards']
  },
  {
   category:'Fintech & Payments',
   skills:['Fintech','Digital Payments','Receivables & Collections Workflows','Reporting Alignment with Payments Data','Fraud Detection Controls']
  },
  {
   category:'Process & Automation',
   skills:['Workflow Streamlining','Process Improvement','Process Documentation','Zapier','Generative AI Workflows','Salesforce','HubSpot','Copper CRM']
  }
 ]
};
