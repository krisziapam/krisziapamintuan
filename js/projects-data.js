/* Project content. Each entry feeds the cards, filters, technology table and detail page. */
window.PROJECTS = [
 {
  "id": "etala-fire-rescue",
  "name": "eTala Fire & Rescue",
  "subtitle": "Incident reporting and operations monitoring prototype",
  "type": "Web application prototype",
  "category": "Business operations and incident management",
  "status": "Prototype",
  "featured": true,
  "tags": [
   "php",
   "mysql"
  ],
  "summary": "A web application prototype that shows a centralized approach to incident reporting, operational monitoring, resource tracking and administrative information. Incident records, dashboards, reports and a contact directory sit in one interface.",
  "purpose": "To explore how incident records, day-to-day operations, equipment and vehicle tracking, and an emergency directory could work together in a single web application.",
  "role": "I designed and developed this prototype myself, including the PHP back end, the MySQL database, the pages and the JavaScript that updates them.",
  "notice": "Demonstration prototype only. Not intended for actual emergency reporting or dispatch. It is not an official application of any fire department, barangay, government agency or rescue organization.",
  "featureGroups": [
   {
    "title": "Operations dashboard",
    "items": [
     "Incident summary indicators, with ongoing and completed incident counts and a monthly summary",
     "Indicators for available vehicles, low stock and pending equipment requests",
     "Incident activity calendar, incident trend chart and incident-type charts",
     "Recent incident reports",
     "Local weather and a seven-day forecast, credited to Open-Meteo in the interface"
    ]
   },
   {
    "title": "Today and live operations",
    "items": [
     "New incident entry control",
     "Current-day incidents and ongoing incidents from earlier dates, with status indicators",
     "Operational information that refreshes periodically",
     "Recent activity feed with filtering, including incident completion and handover activity"
    ]
   },
   {
    "title": "Incident reporting",
    "items": [
     "Report listing with search and filters, incident identifiers, classifications and status",
     "Pagination with a configurable number of records per page",
     "Controls to view and print a report",
     "CSV and XML export controls"
    ]
   },
   {
    "title": "Emergency directory",
    "items": [
     "Categorized contact listings, including an emergency hotline directory and a hospital directory",
     "Form for adding and managing directory entries, with an option for responder visibility",
     "All records in the demonstration are fictional"
    ]
   }
  ],
  "featureNote": "The interface also shows navigation for inventory, user management, profile and notifications. These are listed as visible navigation only; I do not claim every module has been tested. The data refreshes periodically; it is not a WebSocket-based live system.",
  "stack": {
   "Front-end": [
    "HTML5",
    "CSS3",
    "JavaScript"
   ],
   "Back-end": [
    "PHP"
   ],
   "Database": [
    "MySQL"
   ],
   "Development tools": [
    "VS Code",
    "XAMPP"
   ],
   "Demonstration hosting": [
    "InfinityFree"
   ]
  },
  "matrix": {
   "frontend": [
    "HTML5",
    "CSS3",
    "JavaScript"
   ],
   "backend": [
    "PHP"
   ],
   "database": [
    "MySQL"
   ],
   "environment": [
    "VS Code",
    "XAMPP"
   ],
   "hosting": [
    "InfinityFree (demonstration)"
   ]
  },
  "gallery": [
   {
    "src": "images/projects/etala-dashboard.webp",
    "alt": "eTala operations dashboard with summary cards for reports today, ongoing and completed incidents, monthly counts, available vehicles, low stock and pending equipment requests.",
    "caption": "Operations dashboard: incident, vehicle and stock indicators."
   },
   {
    "src": "images/projects/etala-live-operations.webp",
    "alt": "eTala Today page with a New Incident button, a note that data refreshes every 15 seconds, summary cards for incidents filed today, all ongoing, from earlier dates and updates today, and a Filed today section.",
    "caption": "Today and live operations, refreshed every 15 seconds."
   },
   {
    "src": "images/projects/etala-incident-reports.webp",
    "alt": "eTala All reports page with search and print sections, CSV and XML export controls and a report table. Incident numbers, dates, addresses and staff names are masked with gray bars.",
    "caption": "Incident reports with export controls. Identifying columns are masked."
   },
   {
    "src": "images/projects/etala-emergency-directory.webp",
    "alt": "eTala Emergency Directory with a form to add a directory entry, a Visible to Responders option and a list of fictional emergency hotline entries.",
    "caption": "Emergency directory with fictional demonstration contacts."
   }
  ],
  "deployment": "The demonstration is hosted on InfinityFree. GitHub Pages cannot run PHP, so the prototype is hosted separately from this portfolio.",
  "repo": null,
  "demo": "https://etala-fire-rescue.ifree.page/index.php",
  "demoLabel": "View Prototype",
  "demoNote": "Opens the prototype's login page. Authenticated access is not publicly provided.",
  "imageNote": "Sanitized screenshots. Account names, the agency emblem, place names, incident details and staff names are removed or masked."
 },
 {
  "id": "pdts",
  "name": "PUP Document Tracking System (PDTS)",
  "subtitle": "Web application prototype for routing and monitoring internal documents",
  "type": "Team project",
  "status": "In development",
  "featured": true,
  "tags": [
   "java",
   "postgresql",
   "mysql"
  ],
  "summary": "A team-built web application for managing, securing and monitoring internal document routing at the PUP Open University System registrar. Staff log submissions, update their status and send email notifications to applicants.",
  "purpose": "Registrar offices handle many documents from many applicants. This system gives staff one place to record each submission, follow its history and notify the applicant.",
  "role": "Full-stack development contributor. I worked on coding, maintenance, database integration, testing and deployment as part of the team.",
  "features": [
   "Secure login and account creation for registrar staff",
   "Dashboard with applicant and submission counts and recent submissions",
   "Document submissions list with search and status filters, and a status update for each document",
   "Applicant pre-registration and tracking lookup",
   "Email notifications with automation rules, templates and test sending through the Resend API",
   "Reports and filters, audit logs and system settings"
  ],
  "stack": {
   "Languages": [
    "Java",
    "HTML",
    "CSS",
    "JavaScript"
   ],
   "Framework": [
    "Spring Boot"
   ],
   "Database": [
    "Supabase (PostgreSQL)",
    "MySQL"
   ],
   "Services": [
    "Resend API (email)"
   ],
   "Hosting": [
    "Render"
   ]
  },
  "matrix": {
   "frontend": [
    "HTML",
    "CSS",
    "JavaScript"
   ],
   "backend": [
    "Java",
    "Spring Boot",
    "Resend API"
   ],
   "database": [
    "Supabase (PostgreSQL)",
    "MySQL"
   ],
   "environment": [],
   "hosting": [
    "Render"
   ]
  },
  "testing": "Testing was part of my contribution to the team.",
  "deployment": "The team deployed the application on Render. Development is still ongoing.",
  "gallery": [
   {
    "src": "images/projects/pdts-1.jpg",
    "alt": "PDTS registrar dashboard with applicant counts, recent document submissions and upcoming deadlines"
   },
   {
    "src": "images/projects/pdts-2.jpg",
    "alt": "PDTS document submissions table with search, status filters and a status menu for each row",
    "caption": "Student names are blurred for privacy."
   },
   {
    "src": "images/projects/pdts-3.jpg",
    "alt": "PDTS email notifications page with automation rules for registration and document events"
   }
  ],
  "repo": null,
  "demo": null
 },
 {
  "id": "pupass",
  "name": "PUPass",
  "subtitle": "Student Appointment and Queue Management System",
  "type": "Academic prototype",
  "status": "Prototype",
  "featured": true,
  "tags": [
   "firebase"
  ],
  "summary": "A web-based prototype for booking student appointments and managing office queues at PUP. Students book a slot and follow their queue number, and administrators manage the queue.",
  "purpose": "Students often wait in long lines at school offices. The project explores booking a time slot ahead and showing the live queue position instead.",
  "role": "Web developer and project contributor.",
  "features": [
   "Student and admin entry points",
   "Appointment booking for offices such as Registrar, Cashier, Library, Guidance, Student Affairs and Scholarship",
   "Student queue monitor with queue number, position and estimated wait",
   "Admin dashboard with counts for waiting, serving and completed appointments",
   "Admin filters by office, date, queue view and search by student ID, name or queue number",
   "Feedback form, technical error reports and a dark mode switch",
   "Firebase for sign-in and real-time data"
  ],
  "stack": {
   "Languages": [
    "HTML5",
    "CSS3",
    "JavaScript"
   ],
   "Framework": [
    "Bootstrap"
   ],
   "Database": [
    "Firebase"
   ],
   "Development tools": [
    "Git",
    "GitHub"
   ],
   "Hosting": [
    "GitHub Pages"
   ]
  },
  "matrix": {
   "frontend": [
    "HTML5",
    "CSS3",
    "JavaScript",
    "Bootstrap"
   ],
   "backend": [
    "Firebase (authentication)"
   ],
   "database": [
    "Firebase (real-time data)"
   ],
   "environment": [
    "Git",
    "GitHub"
   ],
   "hosting": [
    "GitHub Pages"
   ]
  },
  "deployment": "Version control with Git and GitHub, and deployment on GitHub Pages.",
  "gallery": [
   {
    "src": "images/projects/pupass-1.jpg",
    "alt": "PUPass student home screen with services and a live office queue monitor"
   },
   {
    "src": "images/projects/pupass-2.jpg",
    "alt": "PUPass start screen with Continue as Student and Continue as Admin"
   },
   {
    "src": "images/projects/pupass-3.jpg",
    "alt": "PUPass admin dashboard with appointment counts and queue filters"
   }
  ],
  "repo": null,
  "demo": null
 },
 {
  "id": "pdts-v2",
  "name": "PDTS v2",
  "subtitle": "Document Tracking and Submission System",
  "type": "Academic prototype",
  "status": "Prototype",
  "tags": [
   "react",
   "postgresql"
  ],
  "summary": "A student system proposal that helps registrar staff at the PUP Open University System record document submissions, check requirements and keep audit records. Applicants can look up the status of their documents with a tracking number.",
  "purpose": "Registrar staff need to know which requirements a student has already submitted and which are still missing, and students need a way to check their status without calling the office.",
  "role": "Student web developer. I built the prototype as a responsive web application.",
  "features": [
   "Purpose-based requirement checklists, for example admission or graduation",
   "Student information form with delivery method and remarks, plus an email to the student after saving",
   "Public tracking page where a tracking number shows status by submission, with student details hidden",
   "Role-based access for Registrar Officers and Head Admins",
   "Audit logs and admin settings",
   "Server connection settings for running the app on a local network"
  ],
  "stack": {
   "Languages": [
    "TypeScript",
    "JavaScript"
   ],
   "Frontend": [
    "React",
    "Tailwind CSS"
   ],
   "Backend": [
    "Node.js",
    "Express"
   ],
   "Database": [
    "PostgreSQL"
   ]
  },
  "matrix": {
   "frontend": [
    "React",
    "TypeScript",
    "Tailwind CSS"
   ],
   "backend": [
    "Node.js",
    "Express"
   ],
   "database": [
    "PostgreSQL"
   ],
   "environment": [],
   "hosting": []
  },
  "gallery": [
   {
    "src": "images/projects/pdts-v2-1.jpg",
    "alt": "PDTS v2 registrar screen for quick admission document entry with a requirements checklist"
   },
   {
    "src": "images/projects/pdts-v2-3.jpg",
    "alt": "PDTS v2 tracking page showing document status for each submission batch"
   },
   {
    "src": "images/projects/pdts-v2-2.jpg",
    "alt": "PDTS v2 mobile sign-in screen for registrar staff"
   },
   {
    "src": "images/projects/pdts-v2-4.jpg",
    "alt": "PDTS v2 document entry form and checklist on a phone"
   }
  ],
  "repo": null,
  "demo": null
 },
 {
  "id": "trustcart",
  "name": "TrustCart",
  "subtitle": "E-commerce marketplace web application",
  "type": "Team prototype",
  "status": "Prototype",
  "tags": [
   "postgresql"
  ],
  "summary": "An e-commerce marketplace prototype built around trust, transparency and buyer protection, with separate buyer, seller and admin workflows.",
  "purpose": "Online buyers often cannot tell which sellers to trust. TrustCart is designed around seller trust and buyer protection.",
  "role": "Web developer and project contributor on a development team. I worked on coding, maintenance and technical implementation, and helped with troubleshooting, testing and features for the buyer, seller and admin workflows.",
  "features": [
   "Buyer, seller and admin workflows",
   "Database functionality built on PostgreSQL and Supabase",
   "Application deployed on Render"
  ],
  "stack": {
   "Languages": [
    "JavaScript"
   ],
   "Database": [
    "PostgreSQL",
    "Supabase"
   ],
   "Hosting": [
    "Render"
   ]
  },
  "matrix": {
   "frontend": [
    "JavaScript"
   ],
   "backend": [],
   "database": [
    "PostgreSQL",
    "Supabase"
   ],
   "environment": [],
   "hosting": [
    "Render"
   ]
  },
  "testing": "I helped with troubleshooting, system maintenance and testing.",
  "deployment": "Deployed on Render.",
  "imageNote": "The images below are overview graphics for the prototype, not screenshots of the running application, and they show sample figures.",
  "gallery": [
   {
    "src": "images/projects/trustcart-1.jpg",
    "alt": "TrustCart prototype overview graphic showing the buyer, seller and admin sides",
    "caption": "Overview graphic for the prototype. It is not a screenshot of the running application and uses sample figures."
   },
   {
    "src": "images/projects/trustcart-2.jpg",
    "alt": "TrustCart buyer side overview graphic",
    "caption": "Overview graphic for the prototype. It is not a screenshot of the running application and uses sample figures."
   },
   {
    "src": "images/projects/trustcart-3.jpg",
    "alt": "TrustCart seller side overview graphic",
    "caption": "Overview graphic for the prototype. It is not a screenshot of the running application and uses sample figures."
   },
   {
    "src": "images/projects/trustcart-4.jpg",
    "alt": "TrustCart admin side overview graphic",
    "caption": "Overview graphic for the prototype. It is not a screenshot of the running application and uses sample figures."
   }
  ],
  "repo": null,
  "demo": null
 },
 {
  "id": "aralloop-campus",
  "name": "AralLoop Campus",
  "subtitle": "Student productivity and collaboration web app",
  "type": "Academic prototype",
  "status": "Prototype",
  "tags": [
   "javascript"
  ],
  "summary": "A mobile-friendly web app that brings study planning, flashcards, quizzes, focus sessions and group project tools into one place for students.",
  "purpose": "Students keep their schedules, reviewers and group work in different apps. This prototype puts them in one organized workflow.",
  "role": "Web developer (student prototype). I focused on responsive design, easy navigation, rule-based study recommendations and an organized workflow for students and group projects.",
  "features": [
   "Academic planning and study prioritization",
   "Reviewers, flashcards and quizzes",
   "Focus sessions and scheduling",
   "Project management for group work",
   "Study mind maps and a coding workspace",
   "Works as a Progressive Web App using local storage"
  ],
  "stack": {
   "Languages": [
    "HTML",
    "CSS",
    "JavaScript"
   ],
   "Type": [
    "Progressive Web App"
   ],
   "Storage": [
    "Browser local storage"
   ]
  },
  "matrix": {
   "frontend": [
    "HTML",
    "CSS",
    "JavaScript",
    "PWA"
   ],
   "backend": [],
   "database": [
    "Browser local storage"
   ],
   "environment": [],
   "hosting": []
  },
  "imageNote": "The image below is an overview graphic for the prototype, not a screenshot of the running application.",
  "gallery": [
   {
    "src": "images/projects/aralloop-1.jpg",
    "alt": "AralLoop Campus overview graphic with a laptop showing the dashboard, study planner, mind map, coding workspace and project board",
    "caption": "Overview graphic for the prototype. It is not a screenshot of the running application."
   }
  ],
  "repo": null,
  "demo": null
 }
];

/* Case study context, design approach and documented result. */
window.PROJECTS.forEach(function (project) {
  var caseStudies = {
  "etala-fire-rescue": {
    "challenge": "Incident reports, operational status, resource information and emergency contacts can be difficult to review when they are recorded separately. The prototype explores a centralized interface, rather than an operational dispatch service.",
    "approach": "I organized the workflow around an incident dashboard, report management, an operational activity view and a categorized directory, with PHP and MySQL supporting the records. The interface refreshes periodically and includes report search, filtering and export controls.",
    "outcome": "The result is a browsable, hosted demonstration with fictional records and screenshots showing the core interface. Operational performance, dispatch suitability and production security have not been independently validated."
  },
  "pdts": {
    "challenge": "Registrar staff need to track many document submissions, know their current status and communicate updates to applicants. The project explores consolidating those tasks in one system.",
    "approach": "The team developed a staff dashboard, searchable submission records, status updates, applicant tracking and automated email notifications. My contributions covered development, database integration, maintenance, testing and deployment.",
    "outcome": "The team deployed the application on Render; development is ongoing. The portfolio demonstrates the implemented workflows, not measured improvements in processing time or adoption."
  },
  "pupass": {
    "challenge": "Students may need to wait at campus offices without knowing when they will be served. The prototype explores advance booking and a clearer queue view.",
    "approach": "The design separates student and administrator interfaces. Students can book appointments and see queue information, while staff can manage appointments by office, date and status. Firebase supports sign-in and real-time data.",
    "outcome": "A GitHub Pages prototype demonstrates appointment booking and queue-management concepts. No verified live-office deployment, wait-time reduction or adoption data is claimed."
  },
  "pdts-v2": {
    "challenge": "Registrar staff need a way to see missing requirements for a submission while applicants need an accessible way to check progress. Public status tracking should avoid exposing personal records.",
    "approach": "I built a responsive prototype around purpose-based checklists, tracking numbers, staff roles and audit records. The public tracking view is designed to show submission status without displaying student details.",
    "outcome": "The prototype demonstrates an alternative document intake and tracking workflow. Production deployment, security verification and measured operational outcomes are not documented here."
  },
  "trustcart": {
    "challenge": "Online buyers may find it difficult to assess seller trust and navigate disputes or purchases with confidence. The team explored separate buyer, seller and admin workflows.",
    "approach": "The team used PostgreSQL and Supabase for database functionality and organized the prototype around separate marketplace roles. I contributed coding, maintenance, troubleshooting and testing across these workflows.",
    "outcome": "The team deployed a prototype on Render. The demonstration illustrates the marketplace concept; no verified transaction volume, fraud reduction or commercial client outcomes are claimed."
  },
  "aralloop-campus": {
    "challenge": "Students often organize schedules, reviewers, focus sessions and group projects across different applications. This prototype explores bringing those tasks into one place.",
    "approach": "I focused on a mobile-friendly workflow with planning, rule-based study recommendations, flashcards, quizzes, focus sessions and group-project tools. The PWA uses local storage; the workflow is demonstrated in the portfolio.",
    "outcome": "The result is an academic prototype illustrating organized study and project workflows. No measured academic performance improvement or production usage is claimed."
  }
};
  project.caseStudy = caseStudies[project.id];
});
