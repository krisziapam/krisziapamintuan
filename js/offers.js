/*
  Single source for service packages, Hire Me options and additional services.
  Services, Hire Me, Home and the inquiry forms all read from here, so a price
  or inclusion only needs to change in one place. All amounts are starting prices in USD.
*/
window.OFFERS = {
  packages: [
    {
      id: 'website-essentials',
      name: 'Website Essentials',
      price: 750,
      unit: 'per project',
      audience: 'For professionals, small businesses and organizations setting up an online presence.',
      includes: [
        'Up to three agreed informational pages',
        'Custom responsive website design',
        'HTML5, CSS3 and JavaScript',
        'Mobile, tablet and desktop compatibility',
        'Contact form integration',
        'Basic on-page SEO',
        'Basic accessibility assessment and improvements',
        'Performance optimization',
        'Functional testing',
        'Deployment assistance',
        'Source code handover',
        'Two consolidated revision rounds',
        'Fourteen days of post-launch defect support'
      ],
      excludes: 'Complex backend development, custom databases, user accounts, advanced integrations, e-commerce checkout, hosting, domains, paid services and content writing, unless separately agreed.',
      cta: 'Discuss Your Project'
    },
    {
      id: 'business-professional',
      name: 'Business Professional',
      price: 1500,
      unit: 'per project',
      audience: 'For businesses that need a more comprehensive, customized website.',
      includes: [
        'Up to six agreed informational pages',
        'Everything applicable from Website Essentials',
        'Customized responsive UI/UX design',
        'Basic PHP functionality where specifically agreed',
        'Light, Dark and System themes',
        'Contact and inquiry forms',
        'Enhanced on-page SEO',
        'Accessibility assessment and improvements',
        'Functional and cross-browser testing',
        'Three consolidated revision rounds in total',
        'Source code handover',
        'Basic technical documentation',
        'Thirty days of post-launch defect support'
      ],
      excludes: 'Simple integrations are included only when defined in the quotation. Complex databases, advanced backend functionality, custom accounts and advanced integrations need separate scoping.',
      cta: 'Discuss Your Project'
    },
    {
      id: 'custom-business-solutions',
      name: 'Custom Business Solutions',
      price: 3500,
      unit: 'per project',
      audience: 'For custom web applications, internal systems, database-driven solutions and digital workflows.',
      includes: [
        'Business requirements analysis',
        'Technical requirements documentation',
        'Custom frontend development',
        'JavaScript functionality',
        'PHP backend development',
        'MySQL database design and integration',
        'User authentication',
        'Role-based access control',
        'Administrative dashboards',
        'Custom forms',
        'Business workflow automation',
        'Basic reporting',
        'API integration',
        'Security-conscious development',
        'Functional and regression testing',
        'Technical documentation',
        'Deployment assistance',
        'Source code handover',
        'Thirty days of post-launch defect support'
      ],
      includesLabel: 'Possible inclusions, depending on the agreed scope',
      excludes: 'The starting price does not cover every feature listed. Final pricing depends on complexity, integrations, security requirements, data sensitivity, testing, agreed deliverables and specialist involvement.',
      cta: 'Request a Custom Proposal'
    }
  ],

  hire: [
    {
      id: 'part-time',
      name: 'Part-Time Engagement',
      price: 1200,
      unit: 'per month',
      hours: '20 hours per week',
      points: [
        'Dedicated working schedule',
        'Mutually agreed responsibilities',
        'Regular professional communication',
        'Ongoing collaboration',
        'Long-term professional engagement'
      ]
    },
    {
      id: 'full-time',
      name: 'Full-Time Engagement',
      price: 2000,
      unit: 'per month',
      hours: '40 hours per week',
      points: [
        'Dedicated professional commitment',
        'Integration with your business operations',
        'Mutually agreed responsibilities',
        'Long-term collaboration',
        'Employment or contractual arrangement'
      ]
    }
  ],

  additional: [
    ['Landing page development', '$350'],
    ['Website redesign', '$750'],
    ['Additional website page', '$150'],
    ['Mobile responsiveness improvements', '$250'],
    ['Light and dark mode implementation', '$250'],
    ['Website health assessment', '$150'],
    ['Detailed website improvement audit', '$350'],
    ['Basic accessibility assessment', '$350'],
    ['Website performance optimization', '$300'],
    ['Contact form integration', '$150'],
    ['Basic API integration', '$350'],
    ['Database design', '$400'],
    ['Website migration assistance', '$250'],
    ['Shopify store setup', '$750'],
    ['WordPress or Wix customization', '$350'],
    ['Technical documentation', '$250'],
    ['Website QA and functional testing', '$300'],
    ['Business process assessment', '$350'],
    ['Business research and vendor sourcing', '$350'],
    ['Website maintenance', '$99/month for eligible existing clients; external websites from $149/month']
  ],

  process: [
    ['Free Consultation', 'Discuss your business, goals and requirements.'],
    ['Proposal & Concept', 'Receive a proposal and preliminary direction where appropriate.'],
    ['Design & Development', 'Planning and implementation begin after agreement and deposit.'],
    ['Testing & Review', 'Review and validate the website before launch.'],
    ['Launch & Handover', 'Receive your website and agreed documentation.'],
    ['Ongoing Support', 'Choose optional maintenance or on-demand assistance.']
  ]
};

/* Services offered in the discovery inquiry form (value, label). */
window.OFFERS.inquiryServices = [
  ['website-essentials', 'Website Essentials'],
  ['business-professional', 'Business Professional'],
  ['custom-business-solutions', 'Custom Business Solutions'],
  ['website-redesign', 'Website redesign'],
  ['website-maintenance', 'Website maintenance'],
  ['ecommerce-support', 'E-commerce support'],
  ['business-research', 'Business research'],
  ['technical-support', 'Technical support'],
  ['testing-accessibility', 'Website testing and accessibility'],
  ['other', 'Other / not sure yet']
];
