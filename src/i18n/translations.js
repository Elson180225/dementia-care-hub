import {applyCaregiverDraft} from "./caregiverDraft.js";
import {publicCopy,addMissingCopy} from '../../shared/public-copy.js';
import {inlineCopy} from './inlineCopy.js';
import {addSupplementalCopy} from './supplementalCopy.js';
import {educationCopyMs,educationCopyZh,dcsPublicCopyMs,dcsPublicCopyZh,headerMenuLocales} from './educationCopyLocales.js';
import {educationCopy} from './educationCopy.js';
import {dcsPublicCopy} from '../../shared/dcs-public-copy.js';
export const translations = {
  "en": {
    "header": {
      "topBar": "Dementia & Alzheimer's Information and Support",
      "search": "Search",
      "getSupport": "Get Support",
      "home": "Home",
      "overview": "Overview",
      "menu": {
        "understand": "Understanding Dementia",
        "whatIsDementia": "What is Dementia?",
        "alzheimers": "Alzheimer's Disease",
        "signsChanges": "Signs & Changes",
        "whyChangesMatter": "Why These Changes Matter",
        "medicalAdvice": "When to Seek Medical Advice",
        "healthyAgeing": "Healthy Ageing & Risk Reduction",
        "findHelp": "Find Help & Support",
        "startWhereYouAre": "Start From Where You Are",
        "assessmentHealthcare": "Assessment & Healthcare",
        "supportServices": "Support Services Directory",
        "govtFinancial": "Government & Financial Resources",
        "equipmentPractical": "Equipment & Practical Resources",
        "resourceFinder": "Resource Finder",
        "caregiverSupport": "Caregiver Support",
        "caregiverGuidance": "Caregiver Guidance",
        "caregiverTraining": "Caregiver Training",
        "certVerification": "Certificate Verification",
        "supportGroups": "Support Groups",
        "volunteer": "Volunteer",
        "learnEvents": "Education & Events",
        "onlineEducation": "Online Education",
        "physicalEducation": "Physical Education",
        "events": "Events",
        "certifiedTrainers": "Certified Trainers",
        "upcomingCalendar": "Upcoming Calendar",
        "aboutUs": "About Us",
        "aboutProject": "About the Project",
        "locations": "Where to Find Us",
        "contactUs": "Contact Us",
        "supportProject": "Support the Project"
      },
      "hubTitle": "Dementia Care Connect",
      "hubSubtitle": "Support • Learn • Connect"
    },
    "footer": {
      "eyebrow": "RCBC HOPE CARE",
      "title": "Alzheimer's Care",
      "desc": "Dementia information, practical resources and guidance for people living with dementia, caregivers and families.",
      "initiative": "An initiative of Rotary Club of Bintulu Central (RCBC).",
      "explore": "Explore",
      "about": "About",
      "stayUpdated": "Stay Updated",
      "getUpdated": "Get Updated",
      "stayUpdatedDesc": "Receive updates on webinars, education, training and project activities by email.",
      "rights": "Rotary Club of Bintulu Central (RCBC). All rights reserved.",
      "privacy": "Privacy Policy",
      "terms": "Terms of Use",
      "adminAccess": "Admin access"
    },
    "policies": {
      "eyebrow": "RCBC HOPE CARE · Alzheimer's Care Project",
      "contactLead": "Questions about these policies?",
      "privacy": {
        "title": "Privacy Policy",
        "status": "This Privacy Policy is being prepared with RCBC. It will be completed, approved and published before the website begins collecting personal data from the public.",
        "sections": [
          {
            "heading": "Who is responsible",
            "paragraphs": [
              "Dementia Care Connect is developed under the Alzheimer's Care Project, an initiative of Rotary Club of Bintulu Central (RCBC)."
            ]
          },
          {
            "heading": "What the final policy will cover",
            "paragraphs": [
              "The information collected through website forms and controlled accounts, why it is collected and how it is used.",
              "Who can access the information, which third-party services are involved, and how information is stored, protected, kept and removed.",
              "How to ask for access, correction or withdrawal, and how to unsubscribe from updates."
            ]
          },
          {
            "heading": "Until the policy is published",
            "paragraphs": [
              "Please do not include sensitive personal or medical information in any form on this website."
            ]
          }
        ]
      },
      "terms": {
        "title": "Terms of Use",
        "status": "This is the platform scope and responsibilities statement agreed with RCBC. The complete Terms of Use will be published after legal review.",
        "sections": [
          {
            "heading": "About this platform",
            "paragraphs": [
              "Dementia Care Connect is an information, education and support access platform developed under the RCBC Alzheimer's Care Project. The platform provides access to information, educational resources, training records and relevant community and service directories."
            ]
          },
          {
            "heading": "No endorsement or guarantee",
            "paragraphs": [
              "Inclusion of an individual, organisation, product or service within the platform does not constitute endorsement, recommendation or a guarantee of suitability, quality or performance by RCBC.",
              "Users are encouraged to make informed decisions, conduct appropriate enquiries and independently assess the suitability of any individual, organisation, product or service before entering into any arrangement."
            ]
          },
          {
            "heading": "Independent arrangements",
            "paragraphs": [
              "Any independent commercial transactions, employment arrangements, service agreements or personal relationships established between users and third parties are matters between the respective parties. RCBC does not act as an intermediary, employer, commercial agent or guarantor in such independent arrangements."
            ]
          },
          {
            "heading": "Not an emergency or medical service",
            "paragraphs": [
              "Dementia Care Connect does not provide medical diagnosis, clinical consultation, emergency or crisis support. For a medical emergency in Malaysia, call 999."
            ]
          }
        ]
      }
    },
    "search": {
      "label": "Search",
      "heading": "What are you looking for?",
      "placeholder": "Try “caregiver”, “Alzheimer's” or “events”",
      "clear": "Clear",
      "popular": "Popular searches",
      "results": "results",
      "result": "result",
      "noResults": "No results found",
      "noResultsDesc": "Try searching with a different word, such as “dementia”, “caregiver”, “doctor” or “events”.",
      "tagDementia": "Dementia",
      "tagCaregiver": "Caregiver Support",
      "tagHealthcare": "Healthcare",
      "tagEvents": "Events"
    },
    "home": {
      "eyebrow": "Alzheimer's Care Project by RCBC",
      "title": "Dementia Care Connect",
      "phase": "Phase 2",
      "phaseTheme": "Go Digital",
      "projectTheme": "Understanding the Missing Pieces",
      "description": "Clear information, practical help and learning for people with dementia, their families and carers.",
      "browseTopics": "Browse topics ↓",
      "findYourPath": "Find Your Path",
      "understandButton": "Understanding Dementia",
      "notSureGuide": "Not sure? Answer 4 quick questions",
      "facts": {
        "free": "Free to use",
        "languages": "English, Bahasa Malaysia and 中文",
        "information": "Information only, not medical advice"
      },
      "pathwaysSectionLabel": "What brings you here?",
      "pathwaysHeading": "How can we help?",
      "pathwaysSubheading": "Pick the one that fits you best today.",
      "pathway1": {
        "title": "I want to understand",
        "desc": "What dementia is, early signs and healthy living.",
        "link": "Understanding Dementia"
      },
      "pathway2": {
        "title": "I need help & support",
        "desc": "Next steps, assessments, services and financial help.",
        "link": "Find Help & Support"
      },
      "pathway3": {
        "title": "I am living with dementia or caring for someone",
        "desc": "Practical guidance and support for people living with dementia, carers and families.",
        "link": "Caregiver Support"
      },
      "pathway4": {
        "title": "I want to learn or participate",
        "desc": "Webinars, workshops and events you can join.",
        "link": "Education & Events"
      }
    },
    "understandDementia": {
      "eyebrow": "Understanding Dementia",
      "title": "Understanding Dementia",
      "lead": "Learn about dementia, changes to look out for, and ways to support brain health and wellbeing.",
      "exploreEarly": "Explore early signs",
      "healthyActive": "Healthy living",
      "keyPoints": "Key points",
      "keyPointsList": [
        "Dementia is not a normal part of ageing.",
        "Different conditions can cause dementia symptoms.",
        "A healthcare professional can help assess changes in memory or thinking."
      ],
      "onPage": "On this page",
      "overview": "Overview",
      "earlySigns": "Early signs",
      "faq": "FAQs",
      "basics": "The basics",
      "whatIs": "What is dementia?",
      "overviewIntro": "Dementia describes symptoms that affect memory, thinking, communication and everyday activities.",
      "overviewCards": [
        {
          "title": "Understanding dementia",
          "text": "Dementia is an umbrella term for symptoms caused by conditions affecting the brain."
        },
        {
          "title": "Alzheimer's disease",
          "text": "Alzheimer's disease is one of the most common causes of dementia."
        },
        {
          "title": "Different experiences",
          "text": "Symptoms and progression vary between individuals and types of dementia."
        }
      ],
      "overviewDetails": [
        "Dementia is not a single disease. It describes a group of symptoms that can affect memory, reasoning, language and the ability to manage everyday tasks. Different underlying conditions can cause these changes. A healthcare professional can help investigate persistent concerns.",
        "Alzheimer's disease is a common cause of dementia, but the terms are not interchangeable. It generally develops gradually, and people may experience changes in memory, communication and daily activities over time. Assessment and support can help individuals and families plan for their needs.",
        "Dementia affects people differently. The changes someone experiences, how quickly they develop and the support they need can vary. Listening to the person, respecting their preferences and adapting support to their situation are important."
      ],
      "youngerOnset": "Younger-onset dementia:",
      "youngerText": "Dementia can sometimes affect people under 65.",
      "signsEyebrow": "Recognising changes",
      "signsTitle": "Early signs and changes",
      "signsIntro": "Occasional forgetfulness is common. Persistent changes that interfere with daily life deserve professional assessment.",
      "comparisonLabel": "Comparison of everyday changes and potentially concerning changes",
      "comparisonHead": [
        "Common everyday changes",
        "Changes worth discussing with a professional"
      ],
      "comparison": [
        [
          "Occasionally forgetting a name",
          "Frequently forgetting recently learned information"
        ],
        [
          "Sometimes misplacing belongings",
          "Repeatedly losing items and struggling to retrace steps"
        ],
        [
          "Occasionally needing help with a new task",
          "Difficulty completing familiar everyday tasks"
        ],
        [
          "Occasionally losing track of the day",
          "Frequent confusion about time or place"
        ]
      ],
      "selfAssessmentEyebrow": "Reflection",
      "selfAssessmentTitle": "Notice changes in daily life",
      "selfAssessmentIntro": "These questions are for reflection only. They are not a medical test or diagnosis.",
      "questions": [
        "Have you noticed recurring memory difficulties?",
        "Have familiar tasks become more difficult?",
        "Have you noticed recurring confusion about time or place?",
        "Have communication or word-finding difficulties become more frequent?"
      ],
      "options": [
        "Never",
        "Sometimes",
        "Often"
      ],
      "answered": "answered",
      "viewGuidance": "View guidance",
      "answerAll": "Answer every question to continue.",
      "resultTitle": "General guidance",
      "considerTitle": "Consider seeking advice.",
      "considerText": "If changes are persistent or affecting everyday life, speak with a healthcare professional.",
      "observeTitle": "Pay attention to changes.",
      "observeText": "Consider recording concerns and discussing them with a healthcare professional.",
      "wellbeingTitle": "Keep supporting wellbeing.",
      "wellbeingText": "Healthy routines and social connections can support overall wellbeing. Seek advice about any concerns.",
      "findHelp": "Find healthcare support",
      "healthcareLink": "Healthcare information",
      "startAgain": "Start again",
      "disclaimer": "This questionnaire cannot diagnose or rule out dementia. A qualified healthcare professional can assess symptoms.",
      "livingEyebrow": "Everyday wellbeing",
      "livingTitle": "Healthy and active living",
      "livingIntro": "Healthy routines can support general wellbeing and brain health.",
      "livingCards": [
        {
          "title": "Stay connected",
          "items": [
            "Spend time with friends and family",
            "Join community activities"
          ]
        },
        {
          "title": "Stay active",
          "items": [
            "Choose enjoyable physical activities",
            "Make movement part of daily routines"
          ]
        },
        {
          "title": "Support health",
          "items": [
            "Attend regular health checks",
            "Prioritise sleep and balanced meals"
          ]
        },
        {
          "title": "Keep learning",
          "items": [
            "Explore hobbies",
            "Try activities that stimulate thinking"
          ]
        }
      ],
      "learnTogether": "Learn and connect",
      "learnTogetherText": "Explore education and community activities for people and families.",
      "learnEvents": "Learn and events",
      "riskNote": "Healthy habits support wellbeing but cannot guarantee prevention of dementia.",
      "faqEyebrow": "Common questions",
      "faqTitle": "Frequently asked questions",
      "faqIntro": "Answers to common questions about dementia and support.",
      "faqs": [
        {
          "q": "Is dementia a normal part of ageing?",
          "a": "No. Dementia is not a normal part of ageing, although age is a risk factor."
        },
        {
          "q": "Is dementia the same as Alzheimer's disease?",
          "a": "No. Alzheimer's disease is one cause of dementia; there are others."
        },
        {
          "q": "Can dementia be diagnosed through an online questionnaire?",
          "a": "No. Diagnosis requires assessment by qualified healthcare professionals."
        },
        {
          "q": "What should I do if I notice changes?",
          "a": "Talk with a healthcare professional, especially when changes are persistent or affect daily life."
        },
        {
          "q": "Where can caregivers find help?",
          "a": "Visit the Find Help and Support section for information about available services."
        }
      ],
      "concerned": "Need more support?",
      "visitFindHelp": "Find help and support"
    },
    "learnEvents": {
      "pageInfo": {
        "online-education": {
          "eyebrow": "Online Education",
          "title": "Learn from anywhere, at your own pace.",
          "intro": "RCBC annual webinar series, certified trainer webinars, and a growing archive of recordings, videos and Q&A resources.",
          "imageAlt": "People taking part in an online learning session"
        },
        "physical-education": {
          "eyebrow": "Physical Education",
          "title": "In-person programmes for families and trainers.",
          "intro": "Dementia Care Series (DCS) programmes delivered in person — designed for families, aspiring trainers, and future care workers.",
          "imageAlt": "Community group learning together"
        },
        "events": {
          "eyebrow": "Events",
          "title": "Community gatherings that bring dementia care to life.",
          "intro": "Expos, dialogues, forums and other public events across Bintulu, Kuching and beyond.",
          "imageAlt": "Community members supporting a care initiative"
        },
        "certified-trainers": {
          "eyebrow": "Certified Trainers",
          "title": "Meet the people delivering dementia education.",
          "intro": "A directory of trainers who have completed the DCS-TTT pathway. Each profile shows their certificate reference, location, language and approved activities.",
          "imageAlt": "Trainer supporting a community education session"
        },
        "upcoming-calendar": {
          "eyebrow": "Upcoming Calendar",
          "title": "One calendar for all education and events.",
          "intro": "Search online and physical activities by type, mode, city and language. Click any item to see full details and register.",
          "imageAlt": "Volunteers gathered at a community event"
        }
      },
      "exploreText": "Explore education & events",
      "calendarHint": "Click any event on the calendar to see its details here.",
      "all": "All",
      "allLanguages": "All languages",
      "allCities": "All cities",
      "allTypes": "All types",
      "allModes": "All modes",
      "upcoming": "Upcoming",
      "completed": "Completed",
      "past": "Past",
      "searchPlaceholder": "Search activities...",
      "clearFilters": "Clear filters",
      "resetFilters": "Reset filters",
      "register": "Register",
      "learnMore": "Learn More",
      "details": "Details",
      "closeDetails": "Close Details",
      "activityDetails": "Activity Details",
      "date": "Date",
      "time": "Time",
      "mode": "Mode",
      "city": "City",
      "language": "Language",
      "venue": "Venue",
      "trainers": "Trainers",
      "type": "Type",
      "today": "Today",
      "previousMonth": "Previous month",
      "nextMonth": "Next month",
      "page": "Page",
      "of": "of",
      "previous": "← Previous",
      "next": "Next →",
      "items": "items",
      "item": "item",
      "clickToView": "Click to view details",
      "rcbcLabel": "RCBC annual webinar series",
      "rcbcTitle": "Previous & future public education webinars",
      "rcbcDesc": "The annual RCBC webinar brings dementia education to the public. Recordings from previous years are preserved as learning resources.",
      "ctLabel": "Certified trainer webinars",
      "ctTitle": "DCS-Family webinar series for trainers",
      "ctDesc": "Webinars and learning sessions designed for certified trainers and project contributors.",
      "approvedLabel": "Approved learning resources",
      "approvedTitle": "Archive of recorded talks and learning materials",
      "approvedDesc": "Access recorded webinars, presentation slides and educational resources.",
      "qaLabel": "Webinar Q&A resources",
      "qaTitle": "Grouped questions & answers from past webinars",
      "qaDesc": "Browse compiled Q&A summaries from expert-led public and clinical webinars.",
      "bannerTitle": "Need Immediate Care Advice, Respite or Urgent Contingency Help?",
      "bannerDesc": "Caring for a person living with dementia can be overwhelming. If you need urgent daily advice, temporary care respite, or have an unexpected emergency where you cannot provide care:",
      "adfmHelpline": "ADFM Helpline",
      "findRespite": "Find Respite & Day Care Services →",
      "diagnosticAssess": "Diagnostic & Healthcare Assessment →",
      "showcaseLabel": "Dementia Care Series (DCS)",
      "showcaseTitle": "Choose Your Learning Pathway",
      "showcaseDesc": "Select your role category below to view tailored in-person training curriculum, scheduled dates, and registration details.",
      "jumpTo": "Jump to Section:",
      "yearlyCal": "Yearly Activity Calendar",
      "communityDial": "Community Dialogues",
      "communityEvents": "Community Events & Forums",
      "dialoguesLabel": "RCBC Alzheimer's Dialogue Series",
      "dialoguesTitle": "Conversations with families & the community",
      "eventsFinderLabel": "Community Events Directory",
      "eventsFinderTitle": "Browse Upcoming & Past Gatherings",
      "directoryTitle": "Certified Trainer Directory",
      "directorySub": "Approved facilitators delivering DCS programmes and public sessions across Malaysia.",
      "viewProfile": "View Profile & Activities",
      "verifyCertificate": "Verify Certificate",
      "calendarTitle": "All Education & Events",
      "calendarSub": "Online education, physical programmes and community events — all in one view. Click any event to see details.",
      "noEventsDay": "No activities scheduled for this date.",
      "months": [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December"
      ],
      "days": [
        "Sun",
        "Mon",
        "Tue",
        "Wed",
        "Thu",
        "Fri",
        "Sat"
      ],
      "upcomingEventsTitle": "Upcoming Events & Topics",
      "upcomingEventsDesc": "Future sessions shaped around the questions that matter most to families, caregivers, and trainers.",
      "viewEventDetails": "View Event Details",
      "whoDesignedFor": "Who this is designed for",
      "corePillars": "Core Learning Pillars & Competencies",
      "accreditationMilestones": "Accreditation Pathway Milestones",
      "pressHighlights": "Press & Media Highlights",
      "programDetailsSchedule": "Programme Details & Schedule",
      "nextScheduledDateTime": "Next Scheduled Date & Time",
      "viewInUpcomingCalendar": "View in Upcoming Calendar",
      "viewCertifiedTrainers": "View Certified Trainers Directory",
      "curriculumOverview": "Curriculum Overview",
      "requestFacilitator": "Request Facilitator for Community Session ↗",
      "closeProfile": "Close Profile",
      "registerNow": "Register Now ↗",
      "viewTrainerProfile": "View trainer profile",
      "whatYouWillLearn": "What you will learn",
      "suitableFor": "Suitable for",
      "speakerTrainer": "Speaker / trainer",
      "registrationReceived": "Registration Details Received!",
      "closeWindow": "Close Window",
      "modeLabel": "Mode",
      "sessionsLabel": "Sessions",
      "languageLabel": "Language",
      "locationLabel": "Location",
      "cancel": "Cancel",
      "activityModal": {
        "title": "Activity Details",
        "suitableFor": "Suitable for",
        "dateTime": "Date & time",
        "pastWebinar": "Past webinar",
        "mode": "Mode",
        "location": "Location",
        "language": "Language",
        "speakerTrainer": "Speaker / trainer",
        "viewTrainerProfile": "View trainer profile",
        "whatYouWillLearn": "What you will learn",
        "viewRecording": "View recording",
        "registerNow": "Register now",
        "externalTabNote": "opens external form in a new tab",
        "registrationLinkPending": "Registration link to be added",
        "online": "Online",
        "physical": "Physical",
        "pageOf": "Page {current} of {total}",
        "closeViewer": "Close viewer",
        "prevPage": "Previous page",
        "nextPage": "Next page",
        "noResultsFound": "No matching sessions found",
        "noResultsDesc": "Try searching with different keywords or clearing your active filters.",
        "resetFilters": "Reset filters",
        "searchPlaceholder": "Search by topic or title..."
      },
      "programModal": {
        "fullName": "Full Name *",
        "fullNamePlaceholder": "e.g. Grace Wong",
        "phone": "Phone / WhatsApp Number *",
        "phonePlaceholder": "e.g. +60 12-345 6789",
        "email": "Email Address *",
        "emailPlaceholder": "e.g. grace@example.com",
        "role": "Role / Background",
        "preferredLanguage": "Preferred Language",
        "preferredCity": "Preferred City / Training Venue",
        "notes": "Special Needs, Caregiving Challenges or Questions (Optional)",
        "notesPlaceholder": "Share any specific caregiving difficulties, dietary needs, or accessibility requests...",
        "cancel": "Cancel",
        "submitFamily": "Confirm DCS-Family Registration",
        "submitTtt": "Submit TTT Application",
        "submitWaitlist": "Join Priority Waitlist",
        "scheduledIntake": "Scheduled Intake",
        "locationLabel": "Location",
        "successTitle": "Registration Details Received!",
        "successNote": "Our community training coordinator will contact you via WhatsApp / Phone to confirm session logistics, attendance requirements, and venue directions.",
        "closeWindow": "Close Window",
        "roles": {
          "family": "Family Caregiver / Relative",
          "healthcare": "Healthcare Professional / Nurse",
          "careWorker": "Direct-Care Worker / Attendant",
          "volunteer": "Community Volunteer",
          "other": "Other"
        },
        "languages": {
          "en": "English",
          "ms": "Bahasa Malaysia",
          "sarawak": "Sarawak Malay / Local Dialect",
          "zh": "Mandarin / Dialects"
        }
      },
      "stageSpecs": {
        "title": "Programme Details & Schedule",
        "mode": "Mode",
        "sessions": "Sessions",
        "language": "Language",
        "location": "Location",
        "nextScheduled": "Next Scheduled Date & Time",
        "linkedBadge": "Linked to Upcoming Calendar Activity #{id}",
        "captions": {
          "family": "Delivered in person by RCBC Certified Trainers in small, compassionate cohorts.",
          "ttt": "Training is the programme. Certification is the outcome that empowers Sarawak.",
          "careWorker": "Mastering clinical BPSD protocols, distress communication, and safe handling."
        },
        "accreditationSteps": [
          {
            "title": "Application & Eligibility Review",
            "desc": "Review of healthcare, educator, or senior community leadership background."
          },
          {
            "title": "6 Full-Day Intensive Modules",
            "desc": "Curriculum mastery, facilitation psychology, staging nuances, and governance."
          },
          {
            "title": "Supervised Mock Teaching",
            "desc": "Clinical observation, peer feedback, and rigorous delivery assessment."
          },
          {
            "title": "Accreditation & Profile Listing",
            "desc": "Award of RCBC Certified Trainer credential with public directory listing."
          }
        ]
      },
      "eventsSection": {
        "roadmapLabel": "Annual Activity Roadmap",
        "roadmapHighlights": "Key Roadmap Highlights",
        "clickFullscreen": "Click to View Fullscreen",
        "browseSchedule": "Browse Event Schedule Below",
        "communityOutreach": "Community Outreach",
        "outreachTitle": "Alzheimer’s Care Project: TTT Batch 2 in Sibu",
        "outreachDesc": "Back in May, our Batch 2 TTT in Sibu brought together a group of passionate participants from Kapit, Betong, and Sibu, who dedicated three days to learning, practicing, and preparing to serve their communities.",
        "outreachDate": "16–18 May 2025 · Sibu, Sarawak",
        "photo1Title": "Alzheimer’s Care Project TTT Batch 2 (16/5/25 – 18/5/25)",
        "photo1Desc": "Participants from Kapit, Betong, and Sibu dedicated three days to learning, practicing, and preparing to serve their communities with evidence-based dementia care skills.",
        "photo2Title": "Living Impact & Growing Caregiver Support",
        "photo2Desc": "Although months have passed, the impact, memories, and lessons from Sibu remain very much alive in the way trainers share their knowledge, caregivers feel supported, and communities open their hearts toward dementia care.",
        "viewPhoto": "🔍 View Photo",
        "pillar1Title": "Kapit, Betong & Sibu",
        "pillar1Desc": "Uniting dedicated participants from across divisions who committed three days of intensive learning, roleplays, and community preparation.",
        "pillar2Title": "Enduring Grassroots Support",
        "pillar2Desc": "What was planted in Sibu continues to grow in the way trainers share their knowledge and family caregivers feel genuinely supported.",
        "pillar3Title": "A Living Journey",
        "pillar3Desc": "Batch 2 is not just a past event; it is a living part of our journey shaping what we do today in building a dementia-friendly Sarawak.",
        "finderLabel": "Find & Register",
        "finderTitle": "Explore Community Events & Workshops",
        "finderDesc": "Filter through public dialogues, regional care expos, educational workshops, and forums across Sarawak. Click any card to view details or register externally.",
        "searchPlaceholder": "Search events by title, venue, city, or speaker...",
        "eventsFound": "{count} event{plural} found",
        "filteringBy": "Filtering by: ",
        "resetFilters": "Reset Filters",
        "viewInCalendar": "View in Upcoming Calendar",
        "roadmapSubtitle": "Scheduled phases for community outreach, family workshops, and public education:",
        "sibuBatch2Title": "Alzheimer’s Care Project: TTT Batch 2 in Sibu",
        "sibuBatch2Desc": "Back in May, our Batch 2 TTT in Sibu brought together a group of passionate participants from Kapit, Betong, and Sibu, who dedicated three days to learning, practicing, and preparing to serve their communities.",
        "findRegisterEyebrow": "Find & Register",
        "exploreTitle": "Explore Community Events & Workshops",
        "exploreDesc": "Filter through public dialogues, regional care expos, educational workshops, and forums across Sarawak. Click any card to view details or register externally.",
        "allCities": "All cities",
        "allLanguages": "All languages",
        "all": "All",
        "upcoming": "Upcoming",
        "past": "Past",
        "sessionCompleted": "Session Completed",
        "viewDetails": "View Details",
        "noMatchingEvents": "No matching events found",
        "noMatchingDesc": "We couldn't find any events matching your selected search query or filters.",
        "clearAllFilters": "Clear All Filters",
        "mediaHeadlines": "Sarawak Dementia Care in the Headlines",
        "mediaDesc": "Major regional news articles and press features reporting on the RCBC Hope Care initiative, public dialogues, and train-the-trainer education.",
        "registerGoogleForm": "Register via Google Form ↗"
      },
      "certifiedTrainersSection": {
        "eyebrow": "RCBC & ADFM Certified",
        "heroTitlePrefix": "Meet your",
        "heroTitleEm": "facilitators.",
        "heroSub": "Experienced medical professionals certified under the Dementia Care Series (DCS-TTT) framework — bringing real caregiving knowledge to every session.",
        "statTrainers": "Certified Trainers",
        "statAdvisory": "Advisory Specialists",
        "statSessions": "Sessions Delivered",
        "clinicalFacilitatorsTitle": "Medical Professionals & Clinical Facilitators",
        "clinicalFacilitatorsSub": "Active medical officers and hospital healthcare personnel certified by ADFM to conduct community DCS-Family sessions.",
        "viewAllClinical": "View all clinical trainers →",
        "advisoryTitle": "ADFM QA/QC Advisory Board",
        "advisorySub": "Senior specialists overseeing curriculum fidelity and certification standards.",
        "pathwayTitle": "Your journey as a trainer",
        "pathwaySub": "Five stages from learning to community impact.",
        "pathwaySteps": [
          {
            "num": "01",
            "title": "Learn",
            "subtitle": "Foundations & Clinical Insight",
            "desc": "Build a strong understanding of dementia types, symptom progression, and person-centred care principles guided by ADFM syllabus."
          },
          {
            "num": "02",
            "title": "Prepare",
            "subtitle": "Audience & Curriculum Selection",
            "desc": "Select the appropriate DCS module and tailor slide decks to your local community dialect."
          },
          {
            "num": "03",
            "title": "Deliver",
            "subtitle": "Facilitate with Empathy & Dignity",
            "desc": "Conduct interactive, judgment-free workshops that invite active storytelling and teach practical daily techniques."
          },
          {
            "num": "04",
            "title": "Reflect",
            "subtitle": "Participant Feedback & Assessment",
            "desc": "Collect feedback forms, log attendance with the RCBC committee, and evaluate areas for improvement."
          },
          {
            "num": "05",
            "title": "Connect",
            "subtitle": "Sustained Community Respite",
            "desc": "Link participants with local support groups, memory clinics, and future webinars so no family walks alone."
          }
        ],
        "faqTitle": "Frequently Asked Questions",
        "faqSub": "Common inquiries about certified trainer credentials, session booking, and ADFM accreditation.",
        "faqs": [
          {
            "q": "Can certified trainers adapt materials into local dialects?",
            "a": "Yes. Trainers are encouraged to deliver sessions in local Sarawakian dialects. However, core medical terminology and slide contents must follow the approved RCBC & ADFM framework."
          },
          {
            "q": "How should personal medical or diagnostic questions be handled?",
            "a": "Community education sessions must remain educational, not diagnostic. Trainers guide participants to qualified geriatricians or government clinics for formal assessment."
          },
          {
            "q": "How do I register or announce a new community workshop?",
            "a": "Certified trainers can submit planned session dates via the RCBC Trainer Portal. Once approved, sessions are published on this website's Upcoming Calendar."
          },
          {
            "q": "What are the eligibility requirements for DCS-TTT certification?",
            "a": "Applicants should be healthcare professionals, certified educators, or senior community NGO volunteers with eldercare experience. Applications undergo review by RCBC and ADFM master trainers."
          }
        ],
        "categories": {
          "all": "All Categories",
          "medical": "Medical Professionals & Clinical Facilitators",
          "community": "Healthcare Aides & Community Workers",
          "social": "Social Work & Care Coordinators"
        },
        "searchPlaceholder": "Search trainers by name, role, institution, city, or bio...",
        "facilitatorModal": {
          "baseLocation": "Base Location",
          "languagesSpoken": "Languages Spoken",
          "adfmAccreditation": "ADFM Accreditation",
          "verifiedPill": "Verified Clinical Facilitator",
          "bioScope": "Facilitator Biography & Practice Scope",
          "approvedActivities": "Approved Training Activities",
          "contactHeading": "Contact & Facilitation Inquiries",
          "contactIntro": "To invite this certified facilitator to deliver a DCS-Family cohort, workplace seminar, or community workshop in your division:",
          "requestBtn": "Request Facilitator for Community Session ↗",
          "closeBtn": "Close Profile"
        },
        "scopeBoundaryTitle": "Certification Scope & Boundary",
        "scopeBoundaryDesc": "Certified Trainer status is granted strictly for community dementia education under the RCBC & ADFM DCS-TTT initiative, and should not be construed as a broader clinical endorsement or guarantee.",
        "verifiedProfiles": "Verified Profiles",
        "categoryClinical": "Clinical",
        "categoryAdvisory": "Advisory",
        "faqsTitle": "Frequently asked questions",
        "ctaTitle": "Ready to expand dementia education across Sarawak?",
        "ctaSub": "Join our certified trainer community or explore upcoming events.",
        "ctaLearnBtn": "Learn About DCS-TTT Certification ↗",
        "ctaEventsBtn": "View Community Events",
        "clinicalFrontline": "Clinical Frontline",
        "medicalProfessionals": "Medical Professionals",
        "clinicalFacilitator": "Clinical Facilitator",
        "clinicalGovernance": "Clinical Governance",
        "advisoryBoardBadge": "Advisory Board",
        "noFacilitators": "No facilitators match your criteria",
        "frameworkChip": "ADFM Credentialing",
        "frameworkTitle": "Certification Syllabus & Guidelines",
        "frameworkDesc": "Evidence-based standards governing every certified trainer. Click to view the full guide.",
        "adfmPosterTitle": "ADFM Certified Trainers Poster",
        "clickHighRes": "Click to view high-res guide",
        "facilitatorInfoTitle": "Facilitator Information Guide",
        "clickStandards": "Click to view standards & code",
        "pathwaySectionLabel": "Trainer Pathway",
        "quickAnswersLabel": "Quick Answers"
      },
      "upcomingCalendarSection": {
        "cancelledMsg": "This activity has been cancelled.",
        "completedMsg": "This session has been completed.",
        "linkComingSoon": "Registration link coming soon",
        "opensExternal": "Opens external registration form",
        "moreEventsBadge": "+{count} more",
        "eventCountLabel": "{count} {plural}",
        "cancelled": "This activity has been cancelled.",
        "completed": "This session has been completed.",
        "registerExternal": "Opens external registration form",
        "registerLinkSoon": "Registration link coming soon"
      },
      "listView": "LIST",
      "gridView": "GRID",
      "online": "Online",
      "physical": "Physical",
      "registrationClosed": "Registration closed"
    },
    "caregiverSupport": {
      "eyebrow": "Caregiver Support",
      "title": "Caregiver Support & Practical Guidance",
      "lead": "Practical advice, supportive resources, training opportunities and community connections for family members and caregivers.",
      "caption": "Practical care. Shared understanding. Stronger communities.",
      "actionsGuidance": "Caregiver Guidance",
      "actionsTraining": "Caregiver Training",
      "startingPointKicker": "Find your starting point",
      "startingPointHeading": "What kind of support do you need today?",
      "startingPointSub": "Choose a pathway to learn practical skills, connect with others or give your time to the community.",
      "exploreSection": "Explore section",
      "pathways": [
        {
          "number": "01",
          "title": "Caregiver Guidance",
          "text": "Everyday advice for caring for someone at home.",
          "target": "guidance"
        },
        {
          "number": "02",
          "title": "Caregiver Training",
          "text": "Learn about DCS–Family and the future DCS–Worker pathway.",
          "target": "training"
        },
        {
          "number": "03",
          "title": "Support Groups",
          "text": "Look for reviewed groups by location, language and focus.",
          "target": "support-groups"
        },
        {
          "number": "04",
          "title": "Volunteer",
          "text": "Discover ways to contribute through organisations.",
          "target": "volunteer"
        }
      ],
      "guidanceKicker": "01 / Caregiver Guidance",
      "guidanceTitle": "Practical support for everyday care",
      "guidanceIntro": "Choose a topic to explore ideas you can adapt to the needs, preferences and abilities of the person you support.",
      "guidanceTopics": [
        {
          "id": "home-safety",
          "number": "01",
          "symbol": "⌂",
          "title": "Home Safety Guide",
          "preview": "Make familiar spaces easier and safer to navigate.",
          "intro": "Small changes around the home can make daily life more comfortable and help reduce avoidable hazards.",
          "tips": [
            "Keep walkways well lit and clear of loose rugs, clutter and trailing cables.",
            "Use clear signs or pictures on commonly used doors and cupboards when helpful.",
            "Store medicines, cleaning products and other potentially harmful items securely.",
            "Review changing safety needs with a healthcare professional or occupational therapist."
          ]
        },
        {
          "id": "daily-care",
          "number": "02",
          "symbol": "☀",
          "title": "Daily Care",
          "preview": "Build supportive routines for everyday activities.",
          "intro": "A predictable routine can reduce uncertainty while preserving the person's choices and independence.",
          "tips": [
            "Maintain a familiar daily rhythm for meals, activities and rest.",
            "Break complex activities into manageable steps and allow extra time.",
            "Offer simple choices and encourage the person to do what they comfortably can.",
            "Talk to a professional about new difficulties with eating, movement or personal care."
          ]
        },
        {
          "id": "communication",
          "number": "03",
          "symbol": "“",
          "title": "Communication",
          "preview": "Connect with patience, clarity and respect.",
          "intro": "Communication may change over time. A calm, respectful approach can make conversations easier.",
          "tips": [
            "Get the person's attention, make eye contact if comfortable and speak gently.",
            "Use short, clear sentences and ask one question at a time.",
            "Allow time for a response without rushing or correcting every mistake.",
            "Pay attention to facial expressions, gestures and other non-verbal cues."
          ]
        },
        {
          "id": "behaviour",
          "number": "04",
          "symbol": "↝",
          "title": "Changes in Behaviour",
          "preview": "Respond supportively when needs or behaviours change.",
          "intro": "Behaviour changes can be a way of expressing discomfort, confusion or an unmet need.",
          "tips": [
            "Stay calm and consider possible triggers such as noise, tiredness or discomfort.",
            "Look for patterns and adjust the environment or routine where possible.",
            "Offer reassurance and avoid arguing when someone is distressed.",
            "Seek medical advice for sudden or significant changes in behaviour."
          ]
        },
        {
          "id": "activities",
          "number": "05",
          "symbol": "✦",
          "title": "Activities at Home",
          "preview": "Keep meaningful interests part of the day.",
          "intro": "Enjoyable activities can support connection, confidence and a sense of purpose.",
          "tips": [
            "Choose activities that reflect the person's interests and abilities.",
            "Try familiar music, photos, gardening or simple shared household tasks.",
            "Adapt activities to avoid frustration and focus on enjoyment, not performance.",
            "Include opportunities for rest and social connection."
          ]
        },
        {
          "id": "self-care",
          "number": "06",
          "symbol": "♡",
          "title": "Caregiver Self-Care",
          "preview": "Look after your own wellbeing while providing care.",
          "intro": "Caregivers also need time, understanding and support. Seeking help is part of sustainable care.",
          "tips": [
            "Make room for rest, meals, movement and activities you enjoy.",
            "Share responsibilities with trusted people where possible.",
            "Talk with friends, family or a peer support group about how you're doing.",
            "Ask about respite and professional support when responsibilities become difficult to manage."
          ]
        }
      ],
      "topics": {
        "communication": {
          "title": "Communication & Connection",
          "preview": "Speaking clearly, listening patiently and reassuring connection"
        },
        "routine": {
          "title": "Daily Routine & Meaningful Activities",
          "preview": "Structure, familiarity and encouraging independence"
        },
        "environment": {
          "title": "Safe & Supportive Home Environment",
          "preview": "Lighting, reducing hazards and clear organisation"
        },
        "wellbeing": {
          "title": "Caregiver Wellbeing & Preventing Burnout",
          "preview": "Rest, setting boundaries and accepting help from others"
        }
      },
      "supportGroupsKicker": "02 / Support Groups",
      "supportGroupsTitle": "Connection makes a difference",
      "supportGroupsIntro": "Find organisations and peer groups suited to your location, preferred language and support needs.",
      "trainingKicker": "03 / Training Programmes",
      "trainingTitle": "Dementia Care Training",
      "trainingIntro": "Practical courses and workshops for families, caregivers and volunteers.",
      "volunteerKicker": "04 / Volunteer",
      "volunteerTitle": "Support the Project",
      "volunteerIntro": "Lend your time, skills and compassion to empower families living with dementia.",
      "verificationKicker": "Verification",
      "verificationTitle": "Certificate Verification",
      "verificationIntro": "Verify the authenticity of DCS certificates issued under the project.",
      "verifyCertBtn": "Verify DCS Certificate",
      "searchPlaceholder": "Search organisations by name, city or keyword...",
      "filterCity": "All cities",
      "filterLanguage": "All languages",
      "filterFocus": "All support focuses",
      "clearFilters": "Clear all filters",
      "noGroups": "No support groups match your current filter selections.",
      "careGuideLabel": "CARE GUIDE",
      "startingPointsTitle": "Helpful starting points",
      "guidanceDisclaimer": "Every person is different. Adapt these general tips to their situation, and consult a qualified professional when needed.",
      "crosslinkTitle": "Need professional services or practical equipment?",
      "crosslinkText": "Healthcare assessments, respite care, residential facilities and equipment directories belong in Find Help & Support.",
      "crosslinkBtn": "Find Help & Support",
      "currentProgram": "Current programme",
      "step1": "STEP 01",
      "step2": "STEP 02",
      "dcsFamilyTitle": "DCS–Family",
      "dcsFamilyDesc": "Designed for family members and individuals learning to care for someone in their own family.",
      "dcsFamilyBullets": [
        "Knowledge and practical understanding for family caregiving",
        "Certificate upon completion according to programme requirements",
        "CPD points according to the applicable programme arrangement"
      ],
      "dcsFamilyFootnote": "This is not a professional caregiver qualification.",
      "viewClasses": "View upcoming classes",
      "plannedFuture": "Planned for the future",
      "dcsWorkerTitle": "DCS–Worker",
      "dcsWorkerDesc": "A planned progression for people interested in developing skills to care for others.",
      "dcsWorkerBullets": [
        "DCS–Family completion is the prerequisite",
        "Greater emphasis on practical, hands-on caregiving skills",
        "Certificate and CPD points subject to programme requirements and arrangements"
      ],
      "dcsWorkerFootnote": "DCS–Worker is not yet listed as an available course.",
      "learningPathway": "Learning pathway",
      "futureTag": "(future)",
      "checkCertEyebrow": "Certificate Verification",
      "checkCertTitle": "Check a DCS certificate",
      "checkCertDesc": "The planned verification service will use a participant's name and certificate number. Only limited certificate details will be displayed to protect privacy.",
      "certNotYetAvailable": "Not yet available:",
      "certWarningText": "verification requires a connected, authorised certificate database. Please do not enter personal or certificate details here yet.",
      "plannedFeature": "PLANNED FEATURE",
      "participantName": "Participant name",
      "nameOnCert": "Name on certificate",
      "certNumber": "Certificate number",
      "verificationSoon": "Verification coming soon",
      "certFutureResults": "Future results: masked name (where appropriate), programme, city, year and status.",
      "certDisclaimer": "Certificate verification confirms completion of the stated DCS programme only. It is not professional licensing, an employment endorsement, a guarantee of service quality or a recommendation by RCBC.",
      "findSupportGroup": "Find a support group",
      "searchApproved": "Search the approved group directory.",
      "listingsCount": "listings",
      "cityLocation": "City / location",
      "cityPlaceholder": "e.g. Kuching",
      "allLanguages": "All languages",
      "allFocus": "All focus areas",
      "acceptingVolunteers": "Accepting volunteers only",
      "reviewedListing": "Reviewed listing",
      "emptyComingSoon": "Approved group listings are coming soon",
      "emptyNoMatch": "No groups match these filters",
      "emptyComingSoonDesc": "No organisations have been added to the approved directory yet. This is a live page layout, not a list of invented organisations.",
      "emptyNoMatchDesc": "Try another city, language or focus, or clear your filters.",
      "resetSearch": "Reset search →",
      "partOfGroup": "Are you part of a support group or NGO?",
      "partOfGroupDesc": "Organisations can contact the project team about listing their group. Submissions are reviewed and require admin approval before publication.",
      "contactTeam": "Contact the project team →",
      "groupDisclaimer": "A reviewed listing means basic information has been checked against platform requirements. Listing does not mean RCBC endorses, recommends or guarantees an organisation.",
      "volunteerHeader": "VOLUNTEER WITH AN ORGANISATION",
      "volunteerTypes": [
        {
          "title": "Support groups",
          "description": "Help community groups organise inclusive gatherings and peer support activities."
        },
        {
          "title": "Registered NGOs",
          "description": "Contribute to outreach, educational events and community programmes."
        },
        {
          "title": "Elderly homes & care facilities",
          "description": "Explore opportunities offered directly by facilities that accept volunteers."
        },
        {
          "title": "Other approved organisations",
          "description": "Find community-based activities with organisations accepted by the platform."
        }
      ],
      "volunteerSteps": [
        "Find a relevant organisation or opportunity.",
        "Contact or apply directly to the receiving organisation.",
        "The organisation handles acceptance, role arrangements, orientation and supervision."
      ],
      "findVolunteerGroupsBtn": "Find groups accepting volunteers →",
      "volunteerSmallText": "Facility and service directories remain under",
      "beforeYouVolunteer": "Before you volunteer",
      "volunteerTerms": [
        "Volunteering is primarily unpaid. Personal costs are outside RCBC's responsibility unless separately agreed with the organisation.",
        "The receiving organisation decides on onboarding, orientation, safety requirements and suitability for a role.",
        "When applying, you may be asked for contact details, location, languages, interests, availability, optional experience and a basic declaration of physical suitability for the activity.",
        "RCBC does not employ, assign or pay volunteers through this platform, or arrange private one-to-one caregiving placements."
      ],
      "stillLookingEyebrow": "Still looking for something?",
      "stillLookingTitle": "Support is a shared journey.",
      "stillLookingDesc": "Explore professional services, equipment and additional learning resources, or get in touch with the project team.",
      "findHelpBtn": "Find Help & Support →",
      "contactUsBtn": "Contact Us →",
      "pathwayCards": [
        {
          "number": "01",
          "title": "Caregiver Guidance",
          "text": "Everyday advice for caring for someone at home.",
          "target": "guidance"
        },
        {
          "number": "02",
          "title": "Caregiver Training",
          "text": "Learn about DCS–Family and the future DCS–Worker pathway.",
          "target": "training"
        },
        {
          "number": "03",
          "title": "Support Groups",
          "text": "Look for reviewed groups by location, language and focus.",
          "target": "support-groups"
        },
        {
          "number": "04",
          "title": "Volunteer",
          "text": "Discover ways to contribute through organisations.",
          "target": "volunteer"
        }
      ]
    },
    "aboutProject": {
      "kicker": "ABOUT THE PROJECT",
      "project": "Alzheimer's Care Project by RCBC",
      "theme": "Understanding the Missing Pieces",
      "onPage": "On this page",
      "projectOverview": "Project Overview",
      "ourMission": "Our Mission & Vision",
      "ourJourney": "Our Journey",
      "organiser": "Organiser",
      "strategicPartner": "Strategic Partner",
      "projectAdvisors": "Project Advisors",
      "supportedBy": "Supported By",
      "acknowledgements": "Acknowledgements",
      "dccIs": "Dementia Care Connect is",
      "dccIsNot": "Dementia Care Connect is not",
      "mission": "Mission",
      "vision": "Vision",
      "currentPhase": "Current Phase",
      "overviewIntro": "The Alzheimer's Care Project is a continuing community initiative organised by Rotary Club of Bintulu Central (RCBC). It aims to help people understand dementia, strengthen caregiving knowledge and make reliable help easier to find.",
      "overviewPlatform": "Dementia Care Connect is Phase 2 – Go Digital of the project: a one-stop place to understand, learn, find the right pathway and connect with relevant information, education and support.",
      "isItems": [
        "Information, education, navigation and connection",
        "A guide to next steps and external pathways",
        "A directory to help you find resources"
      ],
      "isNotItems": [
        "Diagnosis, consultation, treatment or medical referral",
        "Appointment booking, or an emergency or dementia hotline",
        "A guarantee or endorsement of external providers"
      ],
      "missionText": "To improve dementia understanding, strengthen caregiving knowledge and human resources, and make reliable information, education and support pathways easier to find and navigate.",
      "visionText": "A more dementia-aware and dementia-inclusive community where individuals and families can understand, prepare, find support and navigate the dementia journey with greater confidence.",
      "journeySteps": [
        {
          "phase": "Phase 1",
          "title": "Awareness, Education & Human Resources",
          "text": "Building public awareness, caregiving knowledge and trained human resources through webinars, DCS–Family, DCS–TTT and related education."
        },
        {
          "phase": "Phase 2",
          "title": "Go Digital: Dementia Care Connect",
          "text": "A one-stop platform to help people understand, learn, navigate resources, find support pathways and connect with relevant information and people.",
          "current": true
        },
        {
          "phase": "Phase 3",
          "title": "Dementia & Alzheimer's Care Centre",
          "text": "The longer-term direction: a dedicated dementia and Alzheimer's care centre."
        }
      ],
      "organiserText": "RCBC organises and coordinates the Alzheimer's Care Project.",
      "partnerText": "ADFM is the project's strategic partner. Where appropriate, ADFM guides RCBC towards relevant dementia information and recognised sources. ADFM carries out its own role and does not manage this platform.",
      "advisorsRole": "Providing professional guidance and helping the project remain aligned with accurate, appropriate and locally relevant dementia information.",
      "supportedText": "Government agencies, institutions and organisations that provide institutional, professional or community support to the project.",
      "supportedPending": "Supporting organisations will be listed here once confirmed by RCBC.",
      "ackIntro": "We thank everyone who has contributed to the project. Each acknowledgement shows who contributed, how, and in which phase or programme.",
      "ackPending": "To be confirmed by RCBC.",
      "visitRotarySite": "Visit the Rotary Club website",
      "advisorLabel": "Project Advisor"
    },
    "welcomeGuide": {
      "title": "Welcome to Dementia Care Connect",
      "intro": "Answer a few quick questions and we will show you where to start.",
      "privacy": "Your answers are kept on this device only.",
      "progress": "Question {current} of {total}",
      "skip": "Skip",
      "back": "Back",
      "close": "Close",
      "reopen": "Help me find where to start",
      "questions": {
        "language": "Which language do you prefer?",
        "who": "Who are you looking for help for?",
        "concern": "What would you like help with?",
        "city": "Which city are you in?"
      },
      "who": {
        "self": "Myself",
        "family": "A family member",
        "carer": "I am a carer",
        "learning": "I am just learning"
      },
      "concern": {
        "changes": "Noticing changes",
        "diagnosed": "Recently diagnosed",
        "service": "Looking for a service",
        "learn": "I want to learn"
      },
      "city": {
        "Bintulu": "Bintulu",
        "Miri": "Miri",
        "Sibu": "Sibu",
        "Kuching": "Kuching",
        "Other": "Other / not sure"
      },
      "anywhere": "your area",
      "resultKicker": "Your next steps",
      "checklistTitle": "Your checklist",
      "print": "Print checklist",
      "startAgain": "Start again",
      "disclaimer": "This guide gives general information only. It is not a diagnosis. Please see a doctor if you are worried.",
      "results": {
        "changes": {
    "title": "Start with: Concerned about changes",
    "text": "Find out which changes are worth checking and how to get an assessment.",
    "button": "Go to assessment and healthcare",
    "steps": {
      "notes": "Write down the changes you have noticed and when they started.",
      "signs": "Read about the early signs of dementia.",
      "talk": "Talk gently with your family member and offer to go to the appointment together.",
      "doctor": "Book a visit with a doctor or clinic in {city}.",
      "bring": "Bring your notes and a list of current medicines to the visit."
    }
        },
        "diagnosed": {
    "title": "Start with: After a diagnosis",
    "text": "Find care, services and support for life after a dementia diagnosis.",
    "button": "Go to care and support",
    "steps": {
      "ask": "Ask the doctor which type of dementia it is and what to expect next.",
      "group": "Find a support group near {city}.",
      "money": "Check the government and financial support you may be able to get.",
      "plan": "Start planning ahead for future care and legal matters.",
      "selfCare": "Look after yourself too. Read the tips for carers."
    }
        },
        "service": {
    "title": "Start with: Find a service",
    "text": "Search clinics, support services, financial help and equipment in Sarawak.",
    "button": "Open the Resource Finder",
    "steps": {
      "need": "Choose what you need: healthcare, support services, financial help or equipment.",
      "place": "Choose {city} as your location, or Anywhere in Sarawak.",
      "call": "Call the service before you visit to check opening hours and fees."
    }
        },
        "learn": {
    "title": "Start with: Learn about dementia",
    "text": "Simple explanations, early signs and free learning sessions.",
    "button": "Start learning",
    "steps": {
      "basics": "Read what dementia is, in simple words.",
      "risk": "Learn the early signs and how to lower the risk.",
      "webinar": "Join a free RCBC webinar or workshop.",
      "updates": "Sign up to Get Updated to hear about new events."
    }
        }
      }
    },
    "findHelp": {
      "kicker": "Find Help & Support",
      "title": "Start from where you are.",
      "subtitle": "Whether you are concerned about changes, supporting someone after a diagnosis, or already know the type of help you need, this section will guide you towards the most relevant next step.",
      "startingPointKicker": "Choose your starting point",
      "startingPointHeading": "What best describes your situation?",
      "startingPointSub": "Select the option that feels closest to what you need today.",
      "card1": {
        "number": "01",
        "title": "I am concerned about changes",
        "text": "You may have noticed changes in memory, thinking, behaviour or daily life and want to understand what to do next.",
        "link": "Go to Assessment & Healthcare →"
      },
      "card2": {
        "number": "02",
        "title": "I / my family member has been diagnosed",
        "text": "Explore the areas that may need attention after diagnosis and move directly to the most relevant support section.",
        "link1": "Understanding the diagnosis",
        "link2": "Healthcare follow-up",
        "link3": "Daily care & caregiver guidance",
        "link4": "External support services",
        "link5": "Government / financial support",
        "link6": "Practical aids / equipment",
        "link7": "Education & learning resources"
      },
      "card3": {
        "number": "03",
        "title": "I already know the type of help I need",
        "text": "Use the Resource Finder to filter available information by need, support type and location.",
        "link": "Open Resource Finder →"
      },
      "areasKicker": "Detailed help areas",
      "areasHeading": "Explore support directly.",
      "areas": [
        {
          "num": "01",
          "title": "Assessment & Healthcare",
          "text": "Preparing for assessment, government and private healthcare pathways, and providers.",
          "to": "/find-help/assessment-healthcare"
        },
        {
          "num": "02",
          "title": "Support Services Directory",
          "text": "Browse relevant verified external services and support providers.",
          "to": "/find-help/support-services"
        },
        {
          "num": "03",
          "title": "Government & Financial Resources",
          "text": "Find official programmes, assistance and financial support information.",
          "to": "/find-help/government-financial"
        },
        {
          "num": "04",
          "title": "Equipment & Practical Resources",
          "text": "Explore practical aids, reminder tools, mobility aids and assistive technology.",
          "to": "/find-help/equipment-practical"
        },
        {
          "num": "05",
          "title": "Resource Finder",
          "text": "Filter available resources by need, support type and location.",
          "to": "/find-help/resource-finder"
        }
      ],
      "boundaryKicker": "Information & Navigation Only",
      "boundaryHeading": "Dementia Care Connect helps you find the next step.",
      "boundaryText": "Dementia Care Connect provides information, navigation and connection to relevant external services. It does not provide appointment booking, medical referral or clinical services."
    },
    "contact": {
      "kicker": "ALZHEIMER'S CARE PROJECT",
      "title": "Contact Us",
      "subtitle": "Project enquiries, community updates and connection with our organisers.",
      "projectContact": "Alzheimer's Care Project",
      "projectContactSub": "Connect with the project team about education, activities, collaboration and website resources.",
      "projectEmail": "Project Email",
      "facebookPage": "Facebook Page",
      "messenger": "Facebook Messenger",
      "whatsapp": "Join Our WhatsApp Community",
      "organiser": "Our Organiser",
      "rcbc": "Rotary Club of Bintulu Central (RCBC)",
      "rcbcSub": "Dementia Care Connect is an initiative of the Alzheimer's Care Project organised by RCBC.",
      "officialEmail": "Official RCBC Email",
      "website": "RCBC Official Website",
      "name": "Your Name",
      "email": "Your Email Address",
      "enquiryType": "Nature of Enquiry",
      "message": "Message",
      "send": "Send Message",
      "success": "Thank you! Your enquiry has been received.",
      "failure": "Something went wrong. Please try again or reach out to us directly.",
      "boundaryTitle": "Our service boundary",
      "boundaryText": "Dementia Care Connect does not provide emergency, medical consultation or crisis support services.",
      "boundaryHelp": "For external services, visit",
      "boundaryEvents": "For event registration, visit the relevant",
      "required": "(required)",
      "sending": "Sending…",
      "retry": "Retry enquiry",
      "privacyNotice": "We use your name, email and message to manage and respond to your enquiry through the project’s administrative workflow. Please do not include sensitive medical details.",
      "facebookUpdates": "Project updates, educational information and activities.",
      "messengerSub": "A general enquiry channel for the project.",
      "whatsappSub": "Receive project updates, educational information and activity announcements.",
      "organiserSub": "For organiser-level enquiries.",
      "rcbcFacebook": "RCBC Facebook Page"
    },
    "statistics": {
      "kicker": "Why Does This Matter?",
      "title": "Dementia in Malaysia",
      "subtitle": "Explore official dementia and ageing statistics for Malaysia and Sarawak.",
      "tabNational": "National",
      "tabMalaysia": "Malaysia",
      "tabState": "State",
      "tabSarawak": "Sarawak",
      "tabComparison": "Comparison",
      "tabDistrict": "By District",
      "keyFigure": "Key figure",
      "source": "Source",
      "dataYear": "Data year",
      "lastReviewed": "Last reviewed",
      "important": "Important:",
      "footerNote": "Data shown are based on official information identified for the project. Figures may be updated when newer official data become available.",
      "learnMore": "What is Dementia?",
      "malaysiaTitle": "of Malaysians aged 60+ identified with probable dementia",
      "malaysiaDesc": "The National Health and Morbidity Survey 2018 estimated that 8.5% of Malaysians aged 60 years and above had probable dementia.",
      "malaysiaHighlight": "Estimated 260,345 people aged 60+",
      "malaysiaChartLabel": "Probable dementia",
      "malaysiaChartRemainder": "Other adults aged 60+",
      "malaysiaNote": "This refers to probable dementia identified through population health survey sampling, not a count of clinically diagnosed dementia cases.",
      "sarawakTitle": "of Sarawak's population was aged 60 years and above in 2025",
      "sarawakDesc": "Sarawak had approximately 333,200 residents aged 60 years and above in 2025, representing 13.2% of the state's population.",
      "sarawakHighlight": "Approximately 333,200 people aged 60+",
      "sarawakChartLabel": "Population aged 60+",
      "sarawakChartRemainder": "Population below 60",
      "sarawakNote": "This is an ageing-population statistic and should not be interpreted as a Sarawak dementia prevalence rate.",
      "districtsTitle": "Sarawak districts with high shares of residents aged 60+",
      "districtsDesc": "Official Sarawak data indicate several districts where older adults make up a significant proportion of the population.",
      "districtsCaption": "Share of district population aged 60 years and above.",
      "districtsNote": "These figures reflect population ageing in specific districts and do not represent dementia rates."
    },
    "assessmentHealthcare": {
      "kicker": "Find Help & Support",
      "title": "Assessment & Healthcare",
      "subtitle": "Guidance on preparing for a medical evaluation, understanding public and private healthcare options, and finding providers.",
      "journeyTitle1": "Prepare",
      "journeyDesc1": "Note the changes you or your family have observed.",
      "journeyTitle2": "Choose a pathway",
      "journeyDesc2": "Understand government and private healthcare options.",
      "journeyTitle3": "Find a provider",
      "journeyDesc3": "Browse hospitals and specialist services in Sarawak.",
      "journeyTitle4": "Continue support",
      "journeyDesc4": "Use other Dementia Care Connect resources after assessment.",
      "prepKicker": "Step-by-Step Preparation",
      "prepHeading": "How to prepare for a memory assessment",
      "prepDesc": "Use this interactive checklist to write down key observations before visiting a doctor or clinic.",
      "progressText": "Preparation checklist",
      "completedSuffix": "complete",
      "items": [
        {
          "id": 1,
          "title": "Changes you have noticed",
          "description": "Write down changes in memory, thinking, behaviour or daily routines."
        },
        {
          "id": 2,
          "title": "When the changes started",
          "description": "Think about approximately when you first noticed the changes."
        },
        {
          "id": 3,
          "title": "How often they happen",
          "description": "Consider whether the changes are occasional, frequent or becoming more noticeable."
        },
        {
          "id": 4,
          "title": "Impact on daily life",
          "description": "Note whether the changes affect work, communication, medication, finances or everyday activities."
        },
        {
          "id": 5,
          "title": "Medication & health information",
          "description": "Prepare a list of current medications and relevant medical conditions."
        },
        {
          "id": 6,
          "title": "Consider bringing someone with you",
          "description": "A family member or trusted person who has noticed the changes may help provide useful information."
        }
      ],
      "pathwaysSectionLabel": "Healthcare pathways",
      "pathwaysHeading": "Healthcare Pathways in Malaysia",
      "pathwaysTitle": "Where can you go for an assessment?",
      "pathwaysDesc": "The exact pathway can depend on your circumstances. Contact the healthcare provider directly to confirm referral and appointment requirements.",
      "govtTab": "Government Pathway",
      "privateTab": "Private Healthcare Pathway",
      "govtIntroSpan": "Government pathway",
      "govtIntroTitle": "Start with the public healthcare system.",
      "govtIntroText": "The exact process should be confirmed with the relevant clinic or hospital before your visit.",
      "govtFlow1Title": "Contact a government clinic",
      "govtFlow1Desc": "Explain the changes or concerns that you have noticed.",
      "govtFlow2Title": "Initial assessment",
      "govtFlow2Desc": "Healthcare staff may assess the concern and determine the next step.",
      "govtFlow3Title": "Hospital or specialist",
      "govtFlow3Desc": "Referral may be made where specialist assessment is appropriate.",
      "govtFlow4Title": "Follow-up",
      "govtFlow4Desc": "Follow-up arrangements depend on the healthcare provider and assessment outcome.",
      "privateIntroSpan": "Private pathway",
      "privateIntroTitle": "Contact a private hospital or relevant specialist.",
      "privateIntroText": "Private providers may have different appointment, referral and consultation requirements.",
      "privateFlow1Title": "Choose a provider",
      "privateFlow1Desc": "Identify a private hospital or suitable specialist service.",
      "privateFlow2Title": "Contact the provider",
      "privateFlow2Desc": "Ask about available specialists, referral requirements and appointment procedures.",
      "privateFlow3Title": "Attend assessment",
      "privateFlow3Desc": "Bring your prepared notes and relevant health information.",
      "directoryEyebrow": "Healthcare providers",
      "directoryTitle": "Hospitals and specialist services in Sarawak.",
      "directoryDesc": "Use the filters to explore government and private providers. Always contact the provider to confirm current service availability.",
      "allLocations": "All locations",
      "govtAndPrivate": "Government & Private",
      "govtOnly": "Government",
      "privateOnly": "Private",
      "providerLabel": "provider",
      "providersLabel": "providers",
      "labelAddress": "Address",
      "labelPhone": "Phone",
      "labelSpecialist": "Specialist field",
      "labelEmail": "Email",
      "labelServices": "Services",
      "notListed": "Not listed",
      "verifiedSource": "✓ Verified source",
      "reviewed": "Reviewed",
      "officialWebsite": "Official website",
      "relatedKicker": "Continue from here",
      "relatedTitle": "Other support you may need.",
      "cardSupportServicesTitle": "Support Services Directory",
      "cardSupportServicesDesc": "Browse community, rehabilitation and other external support services.",
      "cardSupportServicesBtn": "Explore services →",
      "cardGovtFinancialTitle": "Government & Financial",
      "cardGovtFinancialDesc": "Find official programmes and financial support information.",
      "cardGovtFinancialBtn": "Explore resources →",
      "cardEquipmentTitle": "Equipment & Practical Resources",
      "cardEquipmentDesc": "Explore everyday aids and assistive technology.",
      "cardEquipmentBtn": "Explore equipment →",
      "cardResourceFinderTitle": "Resource Finder",
      "cardResourceFinderDesc": "Browse healthcare and care services by type and location.",
      "cardResourceFinderBtn": "Start finder →",
      "boundaryBoxTitle": "Information & Navigation Only",
      "boundaryBoxText": "Dementia Care Connect provides information and navigation to external healthcare services. It does not provide diagnosis, appointment booking, medical referral or clinical care.",
      "boundaryTitle": "Medical Disclaimer",
      "boundaryText": "Dementia Care Connect does not provide medical consultations or direct clinical diagnoses. Information is provided to assist your communication with licensed healthcare professionals.",
      "filterCity": "Filter by city",
      "filterType": "Filter by pathway",
      "all": "All",
      "searchPlaceholder": "Search healthcare providers...",
      "noProviders": "No healthcare providers match your selected filters."
    },
    "supportServicesPage": {
      "kicker": "Find Help & Support",
      "title": "Support Services Directory",
      "subtitle": "Browse available external support services, day care centres and community providers by service type and location.",
      "directoryHeading": "Find the type of support you need.",
      "directorySub": "Search and filter available listings by service type and location.",
      "searchPlaceholder": "Search support services by name, city or service...",
      "filterService": "Service category",
      "filterCity": "Location",
      "allServices": "All service types",
      "allCities": "All locations",
      "reset": "Reset",
      "showing": "Showing",
      "serviceLabel": "service",
      "servicesLabel": "services",
      "labelLocation": "Location",
      "labelSpecialist": "Specialist field",
      "labelPhone": "Phone",
      "labelEmail": "Email",
      "pending": "Pending",
      "verified": "Verified",
      "notApproved": "Not approved",
      "verificationPending": "Verification pending",
      "lastReviewed": "Last reviewed:",
      "recordStatus": "Record status",
      "noResults": "No matching services",
      "emptyDesc": "Try changing your search or filter selection.",
      "clearFilters": "Clear filters",
      "categoriesEyebrow": "Service Categories",
      "categoriesTitle": "What can you find here?",
      "viewServices": "View services →",
      "disclaimerTitle": "Directory Listing Notice",
      "disclaimerText": "Dementia Care Connect provides information and navigation to external providers. Inclusion in this directory does not constitute endorsement, recommendation or guarantee by RCBC.",
      "disclaimerSubText": "Provider information should be verified and periodically reviewed before public publication."
    },
    "governmentFinancialPage": {
      "kicker": "Find Help & Support",
      "title": "Government & Financial Resources",
      "subtitle": "Find information about official government programmes, financial support schemes and other external resources for older persons and caregivers.",
      "boundaryTitle": "Information & Navigation Only",
      "boundaryText": "Dementia Care Connect does not provide government benefits, financial assistance or subsidies. This page helps users find relevant official information and the responsible external agency.",
      "findProgrammesTitle": "Find relevant programmes and information.",
      "findProgrammesSub": "Search by programme, agency or support type.",
      "searchPlaceholder": "Search programmes, agencies or keywords...",
      "filterCategory": "Category",
      "allCategories": "All resource types",
      "reset": "Reset",
      "showing": "Showing",
      "resourceLabel": "resource",
      "resourcesLabel": "resources",
      "responsibleAgency": "Responsible agency",
      "basicEligibility": "Basic eligibility",
      "howToAccess": "How to access",
      "phone": "Phone",
      "email": "Email",
      "officialWebsite": "Official website",
      "visitOfficial": "Visit official source ↗",
      "pending": "Pending",
      "verified": "Verified",
      "notApproved": "Not approved",
      "verificationPending": "Verification pending",
      "reviewed": "Reviewed:",
      "noResults": "No matching resources",
      "emptyDesc": "Try changing the search or category filter.",
      "clearFilters": "Clear filters",
      "howEyebrow": "How This Section Works",
      "howTitle": "Use official information to take the next step.",
      "step1Title": "Find a relevant resource",
      "step1Desc": "Search the available programmes and information based on your needs.",
      "step2Title": "Check basic eligibility",
      "step2Desc": "Review the available eligibility information before continuing.",
      "step3Title": "Continue to the official agency",
      "step3Desc": "Use the official contact details or website for final information, applications and decisions.",
      "noticeTitle": "External Programme Notice",
      "noticeText": "Programme availability, eligibility and application requirements are determined by the responsible government agency or external provider. Dementia Care Connect provides navigation and information only."
    },
    "equipmentPracticalPage": {
      "kicker": "Find Help & Support",
      "title": "Equipment & Practical Resources",
      "subtitle": "Explore practical assistive aids, memory tools, daily living items and mobility equipment designed to promote safety and independence.",
      "heroCards": [
        {
          "id": "daily",
          "number": "01",
          "title": "Daily Living",
          "category": "Daily Living Aids"
        },
        {
          "id": "reminders",
          "number": "02",
          "title": "Reminders",
          "category": "Orientation & Reminders"
        },
        {
          "id": "mobility",
          "number": "03",
          "title": "Mobility",
          "category": "Mobility & Safety Aids"
        }
      ],
      "filterCategory": "Category",
      "allCategories": "All",
      "exploreBtn": "Explore resources",
      "hoverPause": "Hover to pause",
      "needsEyebrow": "Start with the need",
      "needsTitle": "What are you trying to make easier?",
      "needsDesc": "Choose the area that best matches the practical challenge you are looking at.",
      "need1Title": "Everyday tasks",
      "need1Desc": "Practical support for common daily activities and routines.",
      "need1Btn": "View aids →",
      "need2Title": "Remembering medication",
      "need2Desc": "Tools for organising and reminding medication routines.",
      "need2Btn": "View tools →",
      "need3Title": "Time & orientation",
      "need3Desc": "Tools that may help with dates, routines and familiar information.",
      "need3Btn": "View tools →",
      "need4Title": "Moving around",
      "need4Desc": "Practical equipment that may support mobility and movement.",
      "need4Btn": "View aids →",
      "browseCategory": "Browse by category",
      "practicalResources": "Practical resources",
      "homeSafetyNoteTitle": "Looking for home safety guidance?",
      "homeSafetyNoteText": "Home safety guidance belongs under Caregiver Support and is kept separate from this equipment section.",
      "allResources": "All resources",
      "explorePracticalOptions": "Explore practical options",
      "categorySingular": "category",
      "categoryPlural": "categories",
      "examples": "Examples",
      "whereToFind": "Where can I find this?",
      "visitSupplier": "Visit supplier ↗",
      "supplierPending": "Supplier information pending verification",
      "verified": "Verified",
      "verificationPending": "Verification pending",
      "lastReviewed": "Last reviewed:",
      "guidanceEyebrow": "Before choosing equipment",
      "guidanceTitle": "Start with the person, not the product.",
      "guidance1": "Identify the daily difficulty or need first.",
      "guidance2": "Consider whether the person can use the equipment comfortably.",
      "guidance3": "Where appropriate, seek advice from a qualified healthcare professional.",
      "boundaryBoxTitle": "Information & Navigation Only",
      "boundaryBoxText": "Dementia Care Connect provides practical information and links to relevant external resources. It does not prescribe equipment, provide clinical assessment or guarantee third-party products or suppliers.",
      "safetyNoticeTitle": "Practical Safety Reminder",
      "safetyNoticeText": "Before purchasing or installing assistive equipment, consider consulting an occupational therapist or healthcare professional to ensure it matches the person's needs.",
      "noResults": "No equipment aids match your criteria."
    },
    "resourceFinderPage": {
      "kicker": "Find Help & Support",
      "title": "Resource Finder",
      "subtitle": "Find relevant healthcare, support services, government assistance and equipment aids based on your situation.",
      "notSureTitle": "Not sure where",
      "notSureTitleEm": "to start?",
      "notSureDesc": "Answer three simple questions and we will guide you towards the most relevant section or available resource.",
      "startBtn": "Start finding support",
      "step1Progress": "Your need",
      "step2Progress": "Support type",
      "step3Progress": "Location",
      "step1Title": "What do you need help with?",
      "step2Title": "Filter by service type and location",
      "needs": [
        {
          "id": "healthcare",
          "number": "01",
          "title": "Assessment & Healthcare",
          "description": "I am concerned about changes, symptoms or getting an assessment."
        },
        {
          "id": "services",
          "number": "02",
          "title": "Support Services",
          "description": "I am looking for practical or community-based support."
        },
        {
          "id": "financial",
          "number": "03",
          "title": "Government & Financial",
          "description": "I need information about official programmes or financial support."
        },
        {
          "id": "equipment",
          "number": "04",
          "title": "Equipment & Practical Aids",
          "description": "I am looking for equipment, reminders or assistive tools."
        }
      ],
      "selectNeedBtn": "Select",
      "youSelected": "You selected",
      "step2Heading": "What type of support are you looking for?",
      "back": "← Back",
      "finalQuestion": "Final question",
      "step3Heading": "Where are you looking for support?",
      "step3Desc": "Select the closest location. You can also search across Sarawak.",
      "findResourcesBtn": "Find my resources",
      "yourJourney": "Your journey",
      "startAgain": "Start again",
      "yourResults": "Your results",
      "resultsHeading": "Here is where you can go next.",
      "resultsDesc": "These results are based on the choices you made above.",
      "pathwayLabel": "pathway",
      "resourceLabel": "resource",
      "resourcesLabel": "resources",
      "recommendedStep": "Recommended next step",
      "healthcarePathwayTitle": "Assessment & Healthcare",
      "healthcareResultDesc": "Follow the assessment pathway to prepare for an appointment, understand government and private healthcare routes, and find provider information.",
      "viewPathway": "View pathway",
      "verified": "Verified",
      "pendingVerification": "Pending verification",
      "viewDetails": "View details",
      "emptyTitle": "No matching resource is available yet.",
      "emptyDesc": "The directory does not currently contain a matching verified record for this combination.",
      "tryAnotherSearch": "Try another search",
      "systemEyebrow": "One source of information",
      "systemTitle": "Directory in.\nRelevant answers out.",
      "systemDesc": "The Resource Finder does not maintain a separate provider database. It helps users navigate information managed across the relevant support sections.",
      "systemStep1Title": "Admin manages resources",
      "systemStep1Desc": "Records are added, updated and reviewed centrally.",
      "systemStep2Title": "Resource Finder filters them",
      "systemStep2Desc": "User choices determine which information is most relevant.",
      "systemStep3Title": "User reaches the right section",
      "systemStep3Desc": "The user can continue to the relevant verified information or external contact.",
      "boundaryBoxTitle": "Information & Navigation Only",
      "boundaryBoxText": "Dementia Care Connect provides information, navigation and connection to external services. It does not provide appointment booking, medical referral or clinical services.",
      "searchPlaceholder": "Search within results...",
      "allLocations": "All locations",
      "allTypes": "All types",
      "resultsCount": "Matching resources found",
      "noResults": "No resources found matching your selection. Try clearing filters.",
      "resetFilters": "Reset all filters"
    },
    "notFound": {
      "title": "Page not found",
      "desc": "The page you are looking for may have moved or may no longer exist.",
      "returnHome": "Return to homepage"
    },
    "faq": {
      "label": "Frequently Asked Questions",
      "title": "Questions people often ask.",
      "desc": "Find quick answers to common questions about dementia, Alzheimer's disease, support and available resources.",
      "reviewedTitle": "RCBC reviewed FAQs",
      "items": [
        {
          "id": 1,
          "question": "What is dementia?",
          "answer": "Dementia is a general term used to describe conditions that affect memory, thinking, behaviour and a person's ability to carry out everyday activities."
        },
        {
          "id": 2,
          "question": "Is Alzheimer's disease the same as dementia?",
          "answer": "Alzheimer's disease is a specific condition and is the most common cause of dementia. Dementia is the broader term used for a range of conditions that affect cognitive function."
        },
        {
          "id": 3,
          "question": "When should I seek medical advice?",
          "answer": "If you notice persistent changes in memory, thinking, behaviour or daily functioning, consider speaking with a healthcare professional for appropriate assessment and guidance."
        },
        {
          "id": 4,
          "question": "Where can caregivers find support?",
          "answer": "Caregivers can explore the Caregiver Support and Find Help sections for practical guidance, healthcare resources and community support information."
        },
        {
          "id": 5,
          "question": "How can I find upcoming training and events?",
          "answer": "Upcoming Certified Trainer-led events, workshops and educational sessions can be found in the Learn & Events section."
        }
      ]
    },
    "publishedRecords": {
      "title": "RCBC published records",
      "language": "Language",
      "allLanguages": "All languages",
      "visitResource": "Visit resource",
      "sourceReference": "Source reference",
      "phone": "Phone:",
      "email": "Email:",
      "openingHours": "Opening hours:",
      "eligibility": "Eligibility:",
      "fees": "Fees:",
      "acceptingVolunteers": "Accepting volunteers:",
      "source": "Source:",
      "lastReviewed": "Last reviewed:",
      "reviewPending": "Review pending. Confirm current details with the organisation."
    },
    "projectServices": {
      "verifyTitle": "Verify a DCS certificate",
      "unsubscribeTitle": "Unsubscribe from updates",
      "subscribeTitle": "Get Updated",
      "nameOnCertificate": "Name on certificate",
      "name": "Name",
      "certificateRef": "Certificate reference",
      "email": "Email",
      "city": "City",
      "state": "State",
      "preferredLanguage": "Preferred language",
      "langOptions": [
        "English",
        "Bahasa Malaysia",
        "Chinese"
      ],
      "consentInfo": "Receive updates and reminders about upcoming webinars, seminars, education and project activities. RCBC stores your name, email, locality, language and consent for this purpose. Authorised administrators and our email provider process these details. No public account is created. Every reminder includes an unsubscribe link. Contact RCBC through the Contact page for correction or deletion requests.",
      "consentCheckbox": "I agree to receive project updates from RCBC by email.",
      "nameHelp": "Enter your name. Example: Alex Tan.",
      "emailHelp": "Enter the email address where you want to receive updates. Example: name@example.org.",
      "countryHelp": "Enter your country. Example: Malaysia.",
      "stateHelp": "Enter your state, province or region. Example: Sarawak.",
      "cityHelp": "Enter your city or town. Example: Kuching.",
      "consentHelp": "Tick this box if you agree to receive project updates by email.",
      "wait": "Please wait...",
      "verifyBtn": "Verify certificate",
      "unsubscribeBtn": "Confirm unsubscribe",
      "subscribeBtn": "Subscribe",
      "certFound": "Certificate match found.",
      "certNotFound": "No consented certificate match found. Please check details with RCBC.",
      "unsubscribedMsg": "You have been unsubscribed.",
      "saveUnsubscribe": "Save your",
      "unsubscribeLink": "unsubscribe link",
      "manageSubscription": "for managing this subscription.",
      "certOnlyNotice": "Verification confirms completion of the stated programme only."
    }
  },
  "ms": {
    "header": {
      "topBar": "Maklumat dan Sokongan Demensia & Alzheimer",
      "search": "Carian",
      "getSupport": "Dapatkan Bantuan",
      "home": "Laman Utama",
      "overview": "Gambaran Keseluruhan",
      "menu": {
        "understand": "Memahami Demensia",
        "whatIsDementia": "Apakah itu Demensia?",
        "alzheimers": "Penyakit Alzheimer",
        "signsChanges": "Tanda & Perubahan",
        "whyChangesMatter": "Mengapa Perubahan Ini Penting",
        "medicalAdvice": "Bila Perlu Rundingan Perubatan",
        "healthyAgeing": "Penuaan Sihat & Pengurangan Risiko",
        "findHelp": "Cari Bantuan & Sokongan",
        "startWhereYouAre": "Mula Dari Kedudukan Anda",
        "assessmentHealthcare": "Penilaian & Penjagaan Kesihatan",
        "supportServices": "Direktori Perkhidmatan Sokongan",
        "govtFinancial": "Sumber Kerajaan & Kewangan",
        "equipmentPractical": "Peralatan & Sumber Praktikal",
        "resourceFinder": "Pencari Sumber",
        "caregiverSupport": "Sokongan Penjaga",
        "caregiverGuidance": "Panduan Penjaga",
        "caregiverTraining": "Latihan Penjaga",
        "certVerification": "Pengesahan Sijil",
        "supportGroups": "Kumpulan Sokongan",
        "volunteer": "Sukarelawan",
        "learnEvents": "Pembelajaran & Acara",
        "onlineEducation": "Pendidikan Dalam Talian",
        "physicalEducation": "Pendidikan Fizikal",
        "events": "Acara",
        "certifiedTrainers": "Jurulatih Bertauliah",
        "upcomingCalendar": "Kalendar Akan Datang",
        "aboutUs": "Tentang Kami",
        "aboutProject": "Tentang Projek",
        "locations": "Lokasi Kami",
        "contactUs": "Hubungi Kami",
        "supportProject": "Sokong Projek Ini"
      },
      "hubTitle": "Pusat Penjagaan Demensia",
      "hubSubtitle": "Sokongan • Pembelajaran • Perhubungan"
    },
    "footer": {
      "eyebrow": "RCBC HOPE CARE",
      "title": "Penjagaan Alzheimer",
      "desc": "Maklumat demensia, sumber praktikal dan panduan untuk penghidap demensia, penjaga dan keluarga.",
      "initiative": "Satu inisiatif Kelab Rotary Bintulu Central (RCBC).",
      "explore": "Teroka",
      "about": "Tentang",
      "stayUpdated": "Kekal Dimaklumkan",
      "getUpdated": "Dapatkan Maklumat Terkini",
      "stayUpdatedDesc": "Terima maklumat terkini tentang webinar, pendidikan, latihan dan aktiviti projek melalui e-mel.",
      "rights": "Kelab Rotary Bintulu Central (RCBC). Hak cipta terpelihara.",
      "privacy": "Dasar Privasi",
      "terms": "Terma Penggunaan",
      "adminAccess": "Akses pentadbir"
    },
    "search": {
      "label": "Carian",
      "heading": "Apakah yang anda cari?",
      "placeholder": "Cuba “penjaga”, “Alzheimer” atau “acara”",
      "clear": "Padam",
      "popular": "Carian popular",
      "results": "hasil carian",
      "result": "hasil carian",
      "noResults": "Tiada hasil dijumpai",
      "noResultsDesc": "Cuba cari dengan perkataan lain, seperti “demensia”, “penjaga”, “doktor” atau “acara”.",
      "tagDementia": "Demensia",
      "tagCaregiver": "Sokongan Penjaga",
      "tagHealthcare": "Penjagaan Kesihatan",
      "tagEvents": "Acara"
    },
    "home": {
      "eyebrow": "Projek Penjagaan Alzheimer oleh RCBC",
      "title": "Dementia Care Connect",
      "phase": "Fasa 2",
      "phaseTheme": "Ke Arah Digital",
      "projectTheme": "Memahami Bahagian Yang Hilang",
      "description": "Dapatkan maklumat jelas, sokongan praktikal dan sumber pembelajaran untuk individu yang hidup dengan demensia, keluarga, penjaga dan seluruh komuniti.",
      "findPath": "Cari Laluan Anda",
      "understandDementia": "Memahami Demensia",
      "notSure": "Tidak pasti di mana hendak bermula?",
      "tellUs": "Beritahu kami tujuan kehadiran anda →",
      "pathwaysSectionNum": "02",
      "pathwaysSectionLabel": "Apakah Yang Membawa Anda Ke Sini?",
      "pathwaysHeading": "Beritahu kami apa yang anda perlukan.",
      "pathwaysSubheading": "Pilih laluan yang paling tepat menggambarkan tujuan anda melawat Dementia Care Connect.",
      "pathway1": {
        "number": "01",
        "title": "Saya ingin memahami",
        "desc": "Demensia, Alzheimer, tanda-tanda awal, bila perlu bimbang, serta Hidup Sihat & Aktif untuk menyokong kesihatan otak dan kesejahteraan.",
        "link": "Memahami Demensia"
      },
      "pathway2": {
        "number": "02",
        "title": "Saya perlukan bantuan & sokongan",
        "desc": "Langkah seterusnya jika bimbang tentang perubahan atau selepas diagnosis; laluan penilaian perubatan, perkhidmatan sokongan, bantuan kerajaan dan kewangan.",
        "link": "Cari Bantuan & Sokongan"
      },
      "pathway3": {
        "number": "03",
        "title": "Saya menghidap demensia atau sedang menjaga seseorang",
        "desc": "Panduan penjaga, latihan penjaga, kumpulan sokongan dan sumber bantuan penjaga yang berkaitan.",
        "link": "Sokongan Penjaga"
      },
      "pathway4": {
        "number": "04",
        "title": "Saya ingin belajar atau menyertai",
        "desc": "Latihan, webinar, acara komuniti, sumber pembelajaran dan peluang untuk turut serta.",
        "link": "Pendidikan & Acara"
      },
      "pathwaysNote": "Tidak pasti laluan mana yang sesuai untuk anda? Mulakan dengan pilihan yang paling menepati keperluan anda hari ini."
    },
    "understandDementia": {
      "eyebrow": "Memahami Demensia",
      "title": "Memahami Demensia",
      "lead": "Ketahui tentang demensia, perubahan yang perlu diperhatikan, dan cara menyokong kesihatan otak serta kesejahteraan harian.",
      "exploreEarly": "Terokai tanda awal",
      "healthyActive": "Hidup sihat",
      "keyPoints": "Perkara utama",
      "keyPointsList": [
        "Demensia bukan sebahagian daripada proses penuaan yang normal.",
        "Pelbagai keadaan kesihatan berbeza boleh menyebabkan gejala demensia.",
        "Pakar perubatan boleh membantu menilai perubahan daya ingatan atau pemikiran."
      ],
      "onPage": "Pada halaman ini",
      "overview": "Gambaran Keseluruhan",
      "earlySigns": "Tanda-tanda Awal",
      "faq": "Soalan Lazim",
      "basics": "Asas Penting",
      "whatIs": "Apakah itu demensia?",
      "overviewIntro": "Demensia merujuk kepada gejala yang menjejaskan daya ingatan, pemikiran, komunikasi dan aktiviti harian.",
      "overviewCards": [
        {
          "title": "Memahami demensia",
          "text": "Demensia adalah istilah payung bagi gejala yang berpunca daripada keadaan yang menjejaskan otak."
        },
        {
          "title": "Penyakit Alzheimer",
          "text": "Penyakit Alzheimer adalah salah satu punca paling lazim bagi demensia."
        },
        {
          "title": "Pengalaman yang berbeza",
          "text": "Gejala dan perkembangan keadaan berbeza mengikut individu dan jenis demensia."
        }
      ],
      "overviewDetails": [
        "Demensia bukan satu penyakit tunggal. Ia menggambarkan sekumpulan gejala yang mempengaruhi ingatan, penaakulan, pertuturan dan kemampuan mengurus tugas harian. Pelbagai punca kesihatan boleh menyebabkan perubahan ini. Pakar kesihatan boleh membantu memeriksa sebarang kebimbangan berterusan.",
        "Penyakit Alzheimer merupakan punca lazim demensia, namun kedua-dua istilah ini tidak sama. Ia biasanya berkembang secara beransur-ansur, dan seseorang mungkin mengalami perubahan ingatan, komunikasi dan aktiviti harian dari semasa ke semasa.",
        "Demensia memberi kesan yang berbeza kepada setiap individu. Perubahan yang dialami, kepantasan perkembangannya dan sokongan yang diperlukan tidak serupa. Mendengar luahan, menghormati pilihan dan menyesuaikan bantuan adalah amat penting."
      ],
      "youngerOnset": "Demensia permulaan muda:",
      "youngerText": "Demensia kadang-kadang boleh berlaku kepada individu di bawah umur 65 tahun.",
      "signsEyebrow": "Mengenal pasti perubahan",
      "signsTitle": "Tanda-tanda awal & perubahan",
      "signsIntro": "Sekali-sekala terlupa adalah perkara biasa. Namun, perubahan berterusan yang mengganggu kehidupan harian wajar dinilai oleh pakar perubatan.",
      "comparisonLabel": "Perbandingan perubahan harian biasa dan perubahan yang membimbangkan",
      "comparisonHead": [
        "Perubahan harian biasa",
        "Perubahan yang wajar dibincangkan dengan pakar"
      ],
      "comparison": [
        [
          "Sekali-sekala terlupa nama orang",
          "Kerap melupakan maklumat yang baru dipelajari"
        ],
        [
          "Kadang-kadang tersalah letak barang",
          "Kerap kehilangan barang dan sukar mengingati langkah kembali"
        ],
        [
          "Kadang-kadang perlukan bantuan untuk tugas baharu",
          "Sukar menyelesaikan tugas harian yang biasa dilakukan"
        ],
        [
          "Sekali-sekala terlupa hari atau tarikh",
          "Kerap keliru tentang masa, tarikh atau tempat"
        ]
      ],
      "selfAssessmentEyebrow": "Refleksi Diri",
      "selfAssessmentTitle": "Perhatikan perubahan dalam kehidupan harian",
      "selfAssessmentIntro": "Soalan-soalan ini adalah untuk refleksi sahaja dan bukan ujian perubatan atau diagnosis rasmi.",
      "questions": [
        "Pernahkah anda melihat masalah ingatan yang berulang?",
        "Adakah tugas-tugas harian yang biasa menjadi lebih sukar?",
        "Pernahkah berlaku kekeliruan berulang mengenai masa atau tempat?",
        "Adakah kesukaran berkomunikasi atau mencari perkataan semakin kerap berlaku?"
      ],
      "options": [
        "Tidak pernah",
        "Kadang-kadang",
        "Kerap"
      ],
      "answered": "dijawab",
      "viewGuidance": "Lihat panduan",
      "answerAll": "Sila jawab semua soalan untuk meneruskan.",
      "resultTitle": "Panduan umum",
      "considerTitle": "Pertimbangkan untuk mendapatkan nasihat perubatan.",
      "considerText": "Jika perubahan berterusan atau menjejaskan kehidupan harian, berbincanglah dengan pakar perubatan profesional.",
      "observeTitle": "Beri perhatian kepada perubahan.",
      "observeText": "Catat perkara yang membimbangkan dan bincangkannya bersama pengamal perubatan.",
      "wellbeingTitle": "Teruskan menyokong kesejahteraan diri.",
      "wellbeingText": "Rutin yang sihat dan hubungan sosial dapat menyokong kesihatan menyeluruh. Dapatkan nasihat jika ada sebarang kebimbangan.",
      "findHelp": "Cari sokongan kesihatan",
      "healthcareLink": "Maklumat penjagaan kesihatan",
      "startAgain": "Mula semula",
      "disclaimer": "Soal selidik ini tidak boleh mendiagnosis atau menolak demensia. Pakar perubatan bertauliah sahaja boleh menilai gejala.",
      "livingEyebrow": "Kesejahteraan harian",
      "livingTitle": "Gaya hidup sihat dan aktif",
      "livingIntro": "Rutin hidup yang sihat dapat menyokong kesejahteraan umum serta fungsi kesihatan otak.",
      "livingCards": [
        {
          "title": "Kekal berhubung",
          "items": [
            "Luangkan masa bersama keluarga dan rakan",
            "Sertai aktiviti komuniti setempat"
          ]
        },
        {
          "title": "Kekal aktif",
          "items": [
            "Pilih aktiviti fizikal yang digemari",
            "Jadikan pergerakan fizikal sebahagian rutin harian"
          ]
        },
        {
          "title": "Sokong kesihatan",
          "items": [
            "Jalani pemeriksaan kesihatan berkala",
            "Utamakan tidur berkualiti dan pemakanan seimbang"
          ]
        },
        {
          "title": "Terus belajar",
          "items": [
            "Terokai hobi baharu",
            "Lakukan aktiviti yang merangsang daya fikiran"
          ]
        }
      ],
      "learnTogether": "Belajar dan berhubung",
      "learnTogetherText": "Terokai program pendidikan dan aktiviti komuniti untuk individu dan keluarga.",
      "learnEvents": "Pembelajaran dan acara",
      "riskNote": "Amalan gaya hidup sihat menyokong kesejahteraan tetapi tidak menjamin pencegahan mutlak demensia.",
      "faqEyebrow": "Soalan lazim",
      "faqTitle": "Soalan yang sering ditanya",
      "faqIntro": "Jawapan kepada soalan biasa mengenai demensia dan sokongan yang tersedia.",
      "faqs": [
        {
          "q": "Adakah demensia sebahagian daripada proses penuaan normal?",
          "a": "Tidak. Demensia bukan proses penuaan yang normal, walaupun usia adalah salah satu faktor risiko."
        },
        {
          "q": "Adakah demensia sama dengan penyakit Alzheimer?",
          "a": "Tidak. Alzheimer adalah salah satu punca demensia; terdapat juga punca-punca lain."
        },
        {
          "q": "Bolehkah demensia didiagnosis melalui soal selidik dalam talian?",
          "a": "Tidak. Diagnosis memerlukan penilaian klinikal menyeluruh oleh pakar perubatan bertauliah."
        },
        {
          "q": "Apakah yang perlu saya lakukan jika melihat perubahan ini?",
          "a": "Berbincanglah dengan pegawai perubatan, terutamanya jika perubahan berterusan atau mengganggu aktiviti harian."
        },
        {
          "q": "Di manakah penjaga boleh mendapatkan bantuan?",
          "a": "Sila layari bahagian Cari Bantuan & Sokongan untuk mendapatkan maklumat perkhidmatan yang tersedia."
        }
      ],
      "concerned": "Perlukan sokongan lanjut?",
      "visitFindHelp": "Cari bantuan dan sokongan"
    },
    "learnEvents": {
      "pageInfo": {
        "online-education": {
          "eyebrow": "Pendidikan Dalam Talian",
          "title": "Belajar dari mana-mana sahaja, mengikut kelajuan anda.",
          "intro": "Siri webinar tahunan RCBC, webinar jurulatih bertauliah, serta arkib rakaman, video dan sumber Soal Jawab yang sentiasa berkembang.",
          "imageAlt": "Orang ramai menyertai sesi pembelajaran dalam talian"
        },
        "physical-education": {
          "eyebrow": "Pendidikan Fizikal",
          "title": "Program bersemuka untuk keluarga dan bakal jurulatih.",
          "intro": "Program Siri Penjagaan Demensia (DCS) secara bersemuka — direka khas untuk ahli keluarga, bakal jurulatih dan petugas penjagaan masa depan.",
          "imageAlt": "Kumpulan komuniti belajar bersama-sama"
        },
        "events": {
          "eyebrow": "Acara",
          "title": "Perhimpunan komuniti yang mendekatkan penjagaan demensia kepada masyarakat.",
          "intro": "Ekspo, sesi dialog, forum dan acara awam lain di seluruh Bintulu, Kuching dan kawasan sekitarnya.",
          "imageAlt": "Ahli komuniti menyokong inisiatif penjagaan"
        },
        "certified-trainers": {
          "eyebrow": "Jurulatih Bertauliah",
          "title": "Kenali insan yang menyampaikan pendidikan demensia.",
          "intro": "Direktori jurulatih yang telah menamatkan latihan DCS-TTT. Setiap profil memaparkan rujukan sijil, lokasi, bahasa dan aktiviti yang diluluskan.",
          "imageAlt": "Jurulatih mengendalikan sesi pendidikan komuniti"
        },
        "upcoming-calendar": {
          "eyebrow": "Kalendar Akan Datang",
          "title": "Satu kalendar menyeluruh untuk semua aktiviti dan acara.",
          "intro": "Cari aktiviti dalam talian dan fizikal mengikut jenis, mod, bandar dan bahasa. Klik pada mana-mana acara untuk maklumat lanjut dan pendaftaran.",
          "imageAlt": "Sukarelawan berhimpun di acara komuniti"
        }
      },
      "exploreText": "Terokai pendidikan & acara",
      "calendarHint": "Klik mana-mana acara pada kalendar untuk melihat butiran di sini.",
      "all": "Semua",
      "allLanguages": "Semua bahasa",
      "allCities": "Semua bandar",
      "allTypes": "Semua jenis",
      "allModes": "Semua mod",
      "upcoming": "Akan Datang",
      "completed": "Selesai",
      "past": "Lepas",
      "searchPlaceholder": "Cari aktiviti...",
      "clearFilters": "Padam penapis",
      "resetFilters": "Set semula penapis",
      "register": "Daftar",
      "learnMore": "Ketahui Lebih Lanjut",
      "details": "Butiran",
      "closeDetails": "Tutup Butiran",
      "activityDetails": "Butiran Aktiviti",
      "date": "Tarikh",
      "time": "Masa",
      "mode": "Mod",
      "city": "Bandar",
      "language": "Bahasa",
      "venue": "Tempat",
      "trainers": "Jurulatih",
      "type": "Jenis",
      "today": "Hari Ini",
      "previousMonth": "Bulan sebelumnya",
      "nextMonth": "Bulan seterusnya",
      "page": "Halaman",
      "of": "daripada",
      "previous": "← Sebelumnya",
      "next": "Seterusnya →",
      "items": "item",
      "item": "item",
      "clickToView": "Klik untuk melihat butiran",
      "rcbcLabel": "Siri webinar tahunan RCBC",
      "rcbcTitle": "Webinar pendidikan awam lepas & masa hadapan",
      "rcbcDesc": "Webinar tahunan RCBC membawakan pendidikan demensia kepada orang ramai. Rakaman tahun lepas disimpan sebagai sumber pembelajaran.",
      "ctLabel": "Webinar jurulatih bertauliah",
      "ctTitle": "Siri webinar DCS-Family untuk jurulatih",
      "ctDesc": "Webinar dan sesi pembelajaran yang direka khas untuk jurulatih bertauliah dan penyumbang projek.",
      "approvedLabel": "Sumber pembelajaran yang diluluskan",
      "approvedTitle": "Arkib ceramah rakaman dan bahan pembelajaran",
      "approvedDesc": "Akses webinar yang dirakam, slaid pembentangan dan sumber pendidikan.",
      "qaLabel": "Sumber Soal & Jawab Webinar",
      "qaTitle": "Koleksi soalan & jawapan daripada webinar lepas",
      "qaDesc": "Layari ringkasan Soal Jawab yang disusun daripada webinar awam dan klinikal bersama pakar.",
      "bannerTitle": "Perlukan Nasihat Penjagaan Segera, Penjagaan Rehat atau Bantuan Luar Jangkaan?",
      "bannerDesc": "Menjaga insan tersayang dengan demensia boleh menjadi mencabar. Jika anda memerlukan nasihat harian segera, rehat penjagaan sementara, atau menghadapi kecemasan:",
      "adfmHelpline": "Talian Bantuan ADFM",
      "findRespite": "Cari Perkhidmatan Penjagaan Harian & Rehat →",
      "diagnosticAssess": "Penilaian Diagnostik & Penjagaan Kesihatan →",
      "showcaseLabel": "Siri Penjagaan Demensia (DCS)",
      "showcaseTitle": "Pilih Laluan Pembelajaran Anda",
      "showcaseDesc": "Pilih kategori peranan anda di bawah untuk melihat kurikulum latihan bersemuka, tarikh dijadualkan dan butiran pendaftaran.",
      "jumpTo": "Lompat ke Bahagian:",
      "yearlyCal": "Kalendar Aktiviti Tahunan",
      "communityDial": "Dialog Komuniti",
      "communityEvents": "Acara & Forum Komuniti",
      "dialoguesLabel": "Siri Dialog Alzheimer RCBC",
      "dialoguesTitle": "Perbualan bersama keluarga & masyarakat",
      "eventsFinderLabel": "Direktori Acara Komuniti",
      "eventsFinderTitle": "Layari Acara Akan Datang & Lepas",
      "directoryTitle": "Direktori Jurulatih Bertauliah",
      "directorySub": "Fasilitator bertauliah yang menyampaikan program DCS dan sesi awam di seluruh Malaysia.",
      "viewProfile": "Lihat Profil & Aktiviti",
      "verifyCertificate": "Sahkan Sijil",
      "calendarTitle": "Semua Pendidikan & Acara",
      "calendarSub": "Pendidikan dalam talian, program fizikal dan acara komuniti — semua dalam satu paparan. Klik mana-mana acara untuk melihat butiran.",
      "noEventsDay": "Tiada aktiviti dijadualkan untuk tarikh ini.",
      "months": [
        "Januari",
        "Februari",
        "Mac",
        "April",
        "Mei",
        "Jun",
        "Julai",
        "Ogos",
        "September",
        "Oktober",
        "November",
        "Disember"
      ],
      "days": [
        "Ahd",
        "Isn",
        "Sel",
        "Rab",
        "Kha",
        "Jum",
        "Sab"
      ],
      "upcomingEventsTitle": "Acara & Topik Akan Datang",
      "upcomingEventsDesc": "Sesi masa depan yang dibentuk berdasarkan soalan paling penting bagi keluarga, penjaga dan jurulatih.",
      "viewEventDetails": "Lihat Butiran Acara",
      "whoDesignedFor": "Sasaran peserta program ini",
      "corePillars": "Tunjang Pembelajaran & Kompetensi Utama",
      "accreditationMilestones": "Peringkat Laluan Akreditasi",
      "pressHighlights": "Sorotan Media & Akhbar",
      "programDetailsSchedule": "Butiran & Jadual Program",
      "nextScheduledDateTime": "Tarikh & Masa Dijadualkan Seterusnya",
      "viewInUpcomingCalendar": "Lihat dalam Kalendar Akan Datang",
      "viewCertifiedTrainers": "Lihat Direktori Jurulatih Bertauliah",
      "curriculumOverview": "Gambaran Keseluruhan Kurikulum",
      "requestFacilitator": "Mohon Fasilitator untuk Sesi Komuniti ↗",
      "closeProfile": "Tutup Profil",
      "registerNow": "Daftar Sekarang ↗",
      "viewTrainerProfile": "Lihat profil jurulatih",
      "whatYouWillLearn": "Apa yang akan anda pelajari",
      "suitableFor": "Sesuai untuk",
      "speakerTrainer": "Penceramah / jurulatih",
      "registrationReceived": "Butiran Pendaftaran Diterima!",
      "closeWindow": "Tutup Tetingkap",
      "modeLabel": "Mod",
      "sessionsLabel": "Sesi",
      "languageLabel": "Bahasa",
      "locationLabel": "Lokasi",
      "cancel": "Batal",
      "activityModal": {
        "title": "Butiran Aktiviti",
        "suitableFor": "Sesuai untuk",
        "dateTime": "Tarikh & masa",
        "pastWebinar": "Webinar lepas",
        "mode": "Mod",
        "location": "Lokasi",
        "language": "Bahasa",
        "speakerTrainer": "Penceramah / jurulatih",
        "viewTrainerProfile": "Lihat profil jurulatih",
        "whatYouWillLearn": "Apa yang akan anda pelajari",
        "viewRecording": "Tonton rakaman",
        "registerNow": "Daftar sekarang",
        "externalTabNote": "membuka borang luaran dalam tab baharu",
        "registrationLinkPending": "Pautan pendaftaran akan ditambah",
        "online": "Dalam Talian",
        "physical": "Fizikal",
        "pageOf": "Halaman {current} daripada {total}",
        "closeViewer": "Tutup paparan",
        "prevPage": "Halaman sebelumnya",
        "nextPage": "Halaman seterusnya",
        "noResultsFound": "Tiada sesi yang sepadan ditemui",
        "noResultsDesc": "Cuba cari dengan kata kunci lain atau kosongkan penapis aktif anda.",
        "resetFilters": "Set semula penapis",
        "searchPlaceholder": "Cari mengikut topik atau tajuk..."
      },
      "programModal": {
        "fullName": "Nama Penuh *",
        "fullNamePlaceholder": "cth. Grace Wong",
        "phone": "Nombor Telefon / WhatsApp *",
        "phonePlaceholder": "cth. +60 12-345 6789",
        "email": "Alamat E-mel *",
        "emailPlaceholder": "cth. grace@example.com",
        "role": "Peranan / Latar Belakang",
        "preferredLanguage": "Bahasa Pilihan",
        "preferredCity": "Bandar Pilihan / Tempat Latihan",
        "notes": "Keperluan Khas, Cabaran Penjagaan atau Soalan (Pilihan)",
        "notesPlaceholder": "Kongsi sebarang kesulitan penjagaan, keperluan diet, atau permintaan kebolehcapaian...",
        "cancel": "Batal",
        "submitFamily": "Sahkan Pendaftaran DCS-Family",
        "submitTtt": "Hantar Permohonan TTT",
        "submitWaitlist": "Sertai Senarai Menunggu Keutamaan",
        "scheduledIntake": "Kemasukan Dijadualkan",
        "locationLabel": "Lokasi",
        "successTitle": "Butiran Pendaftaran Diterima!",
        "successNote": "Penyelaras latihan komuniti kami akan menghubungi anda melalui WhatsApp / Telefon untuk mengesahkan logistik sesi, keperluan kehadiran, dan panduan arah tempat.",
        "closeWindow": "Tutup Tetingkap",
        "roles": {
          "family": "Penjaga Keluarga / Saudara Mara",
          "healthcare": "Profesional Kesihatan / Jururawat",
          "careWorker": "Pekerja Penjagaan Langsung / Pembantu",
          "volunteer": "Sukarelawan Komuniti",
          "other": "Lain-lain"
        },
        "languages": {
          "en": "English",
          "ms": "Bahasa Malaysia",
          "sarawak": "Bahasa Melayu Sarawak / Dialek Tempatan",
          "zh": "Mandarin / Dialek"
        }
      },
      "stageSpecs": {
        "title": "Butiran & Jadual Program",
        "mode": "Mod",
        "sessions": "Sesi",
        "language": "Bahasa",
        "location": "Lokasi",
        "nextScheduled": "Tarikh & Masa Dijadualkan Seterusnya",
        "linkedBadge": "Dihubungkan ke Aktiviti Kalendar #{id}",
        "captions": {
          "family": "Disampaikan secara bersemuka oleh Jurulatih Bertauliah RCBC dalam kohort kecil dan prihatin.",
          "ttt": "Latihan ialah programnya. Pensijilan ialah hasil yang memperkasakan Sarawak.",
          "careWorker": "Menguasai protokol BPSD klinikal, komunikasi ketidakselesaan, dan pengendalian selamat."
        },
        "accreditationSteps": [
          {
            "title": "Semakan Permohonan & Kelayakan",
            "desc": "Semakan latar belakang penjagaan kesihatan, pendidik, atau kepimpinan komuniti kanan."
          },
          {
            "title": "6 Modul Intensif Sepanjang Hari",
            "desc": "Penguasaan kurikulum, psikologi fasilitasi, nuansa pementasan, dan tadbir urus."
          },
          {
            "title": "Latihan Mengajar Terpimpin",
            "desc": "Pemerhatian klinikal, maklum balas rakan sebaya, dan penilaian penyampaian yang teliti."
          },
          {
            "title": "Akreditasi & Penyenaraian Profil",
            "desc": "Penganugerahan kelayakan Jurulatih Bertauliah RCBC dengan penyenaraian direktori awam."
          }
        ]
      },
      "eventsSection": {
        "roadmapLabel": "Pelan Hala Tuju Aktiviti Tahunan",
        "roadmapHighlights": "Sorotan Utama Pelan Hala Tuju",
        "clickFullscreen": "Klik untuk Paparan Skrin Penuh",
        "browseSchedule": "Lihat Jadual Acara Di Bawah",
        "communityOutreach": "Jangkauan Komuniti",
        "outreachTitle": "Projek Penjagaan Alzheimer: TTT Kohort 2 di Sibu",
        "outreachDesc": "Pada bulan Mei lalu, TTT Kohort 2 kami di Sibu menghimpunkan sekumpulan peserta berdedikasi dari Kapit, Betong, dan Sibu, yang meluangkan tiga hari untuk belajar, berlatih, dan bersedia berkhidmat kepada komuniti mereka.",
        "outreachDate": "16–18 Mei 2025 · Sibu, Sarawak",
        "photo1Title": "Projek Penjagaan Alzheimer TTT Kohort 2 (16/5/25 – 18/5/25)",
        "photo1Desc": "Peserta dari Kapit, Betong, dan Sibu meluangkan masa tiga hari untuk belajar, berlatih, dan bersedia berkhidmat kepada komuniti dengan kemahiran penjagaan demensia berasaskan bukti.",
        "photo2Title": "Impak Berterusan & Sokongan Penjaga yang Berkembang",
        "photo2Desc": "Walaupun berbulan-bulan telah berlalu, impak, kenangan, dan pengajaran dari Sibu kekal hidup dalam cara jurulatih berkongsi pengetahuan, penjaga rasa disokong, dan komuniti membuka hati terhadap penjagaan demensia.",
        "viewPhoto": "🔍 Lihat Foto",
        "pillar1Title": "Kapit, Betong & Sibu",
        "pillar1Desc": "Menyatukan peserta berdedikasi dari pelbagai bahagian yang komited selama tiga hari pembelajaran intensif, lakonan peranan, dan persediaan komuniti.",
        "pillar2Title": "Sokongan Akar Umbi Berterusan",
        "pillar2Desc": "Apa yang disemai di Sibu terus berkembang melalui perkongsian ilmu jurulatih dan sokongan ikhlas yang dirasai oleh penjaga keluarga.",
        "pillar3Title": "Satu Perjalanan Berterusan",
        "pillar3Desc": "Kumpulan 2 bukan sekadar acara masa lalu; ia adalah sebahagian daripada perjalanan hidup kami yang membentuk usaha membina Sarawak mesra demensia hari ini.",
        "finderLabel": "Cari & Daftar",
        "finderTitle": "Terokai Acara & Bengkel Komuniti",
        "finderDesc": "Tapis melalui dialog awam, ekspo penjagaan wilayah, bengkel pendidikan, dan forum di seluruh Sarawak. Klik mana-mana kad untuk melihat butiran atau mendaftar.",
        "searchPlaceholder": "Cari acara mengikut tajuk, tempat, bandar, atau penceramah...",
        "eventsFound": "{count} acara ditemui",
        "filteringBy": "Menapis mengikut: ",
        "resetFilters": "Set Semula Penapis",
        "viewInCalendar": "Lihat dalam Kalendar Akan Datang",
        "roadmapSubtitle": "Fasa berjadual untuk jangkauan komuniti, bengkel keluarga, dan pendidikan awam:",
        "sibuBatch2Title": "Projek Penjagaan Alzheimer: TTT Kumpulan 2 di Sibu",
        "sibuBatch2Desc": "Pada bulan Mei lalu, TTT Kumpulan 2 di Sibu telah menghimpunkan sekumpulan peserta berdedikasi dari Kapit, Betong, dan Sibu, yang meluangkan tiga hari untuk belajar, berlatih, dan bersedia berkhidmat untuk komuniti mereka.",
        "findRegisterEyebrow": "Cari & Daftar",
        "exploreTitle": "Terokai Acara Komuniti & Bengkel",
        "exploreDesc": "Tapis melalui dialog awam, ekspo penjagaan serantau, bengkel pendidikan, dan forum di seluruh Sarawak. Klik mana-mana kad untuk melihat butiran atau mendaftar.",
        "allCities": "Semua bandar",
        "allLanguages": "Semua bahasa",
        "all": "Semua",
        "upcoming": "Akan Datang",
        "past": "Lepas",
        "sessionCompleted": "Sesi Selesai",
        "viewDetails": "Lihat Butiran",
        "noMatchingEvents": "Tiada acara sepadan ditemui",
        "noMatchingDesc": "Kami tidak dapat menemui sebarang acara yang sepadan dengan pertanyaan carian atau penapis yang dipilih.",
        "clearAllFilters": "Kosongkan Semua Penapis",
        "mediaHeadlines": "Penjagaan Demensia Sarawak Dalam Berita Utama",
        "mediaDesc": "Laporan akhbar serantau utama dan liputan media mengenai inisiatif RCBC Hope Care, dialog awam, dan latihan kejurulatihan.",
        "registerGoogleForm": "Daftar melalui Google Form ↗"
      },
      "certifiedTrainersSection": {
        "eyebrow": "Bertauliah RCBC & ADFM",
        "heroTitlePrefix": "Kenali",
        "heroTitleEm": "fasilitator anda.",
        "heroSub": "Pakar perubatan berpengalaman yang diperakui di bawah rangka kerja Dementia Care Series (DCS-TTT) — membawakan pengetahuan penjagaan praktikal ke setiap sesi.",
        "statTrainers": "Jurulatih Bertauliah",
        "statAdvisory": "Pakar Penasihat",
        "statSessions": "Sesi Disampaikan",
        "clinicalFacilitatorsTitle": "Pakar Perubatan & Fasilitator Klinikal",
        "clinicalFacilitatorsSub": "Pegawai perubatan aktif dan kakitangan hospital yang diiktiraf oleh ADFM untuk mengendalikan sesi DCS-Family komuniti.",
        "viewAllClinical": "Lihat semua jurulatih klinikal →",
        "advisoryTitle": "Lembaga Penasihat QA/QC ADFM",
        "advisorySub": "Pakar kanan yang menyelia kesahihan kurikulum dan piawaian pensijilan.",
        "pathwayTitle": "Perjalanan anda sebagai jurulatih",
        "pathwaySub": "Lima peringkat daripada pembelajaran hingga impak komuniti.",
        "pathwaySteps": [
          {
            "num": "01",
            "title": "Pelajari",
            "subtitle": "Asas & Pandangan Klinikal",
            "desc": "Bina pemahaman kukuh mengenai jenis demensia, perkembangan gejala, dan prinsip penjagaan berpusatkan individu yang dipandu oleh sukatan pelajaran ADFM."
          },
          {
            "num": "02",
            "title": "Sediakan",
            "subtitle": "Pemilihan Sasaran & Kurikulum",
            "desc": "Pilih modul DCS yang sesuai dan sesuaikan slaid pembentangan mengikut dialek komuniti setempat anda."
          },
          {
            "num": "03",
            "title": "Sampaikan",
            "subtitle": "Fasilitasi dengan Empati & Maruah",
            "desc": "Kendalikan bengkel interaktif tanpa penghakiman yang menggalakkan penceritaan dan mengajar teknik harian yang praktikal."
          },
          {
            "num": "04",
            "title": "Refleksi",
            "subtitle": "Maklum Balas & Penilaian Peserta",
            "desc": "Kumpulkan borang maklum balas, rekod kehadiran bersama jawatankuasa RCBC, dan nilai bidang yang perlu diperbaiki."
          },
          {
            "num": "05",
            "title": "Hubungkan",
            "subtitle": "Sokongan Komuniti Berterusan",
            "desc": "Hubungkan peserta dengan kumpulan sokongan tempatan, klinik ingatan, dan webinar akan datang supaya tiada keluarga merasa keseorangan."
          }
        ],
        "faqTitle": "Soalan Lazim",
        "faqSub": "Pertanyaan umum mengenai kelayakan jurulatih bertauliah, tempahan sesi, dan akreditasi ADFM.",
        "faqs": [
          {
            "q": "Bolehkah jurulatih bertauliah menyesuaikan bahan ke dalam dialek tempatan?",
            "a": "Ya. Jurulatih digalakkan menyampaikan sesi dalam dialek Sarawak tempatan. Walau bagaimanapun, istilah perubatan teras dan kandungan slaid mestilah mematuhi rangka kerja RCBC & ADFM yang diluluskan."
          },
          {
            "q": "Bagaimanakah soalan perubatan atau diagnosis peribadi harus dikendalikan?",
            "a": "Sesi pendidikan komuniti mestilah kekal berbentuk pendidikan, bukan diagnosis. Jurulatih membimbing peserta kepada pakar geriatrik bertauliah atau klinik kerajaan untuk penilaian rasmi."
          },
          {
            "q": "Bagaimanakah cara untuk mendaftar atau mengumumkan bengkel komuniti baharu?",
            "a": "Jurulatih bertauliah boleh menghantar tarikh sesi yang dirancang melalui Portal Jurulatih RCBC. Selepas diluluskan, sesi akan diterbitkan pada Kalendar Akan Datang di laman web ini."
          },
          {
            "q": "Apakah syarat kelayakan untuk pensijilan DCS-TTT?",
            "a": "Pemohon hendaklah merupakan profesional penjagaan kesihatan, pendidik bertauliah, atau sukarelawan NGO komuniti kanan dengan pengalaman penjagaan warga emas. Permohonan melalui semakan oleh jurulatih pakar RCBC dan ADFM."
          }
        ],
        "categories": {
          "all": "Semua Kategori",
          "medical": "Pakar Perubatan & Fasilitator Klinikal",
          "community": "Pembantu Kesihatan & Pekerja Komuniti",
          "social": "Kerja Sosial & Penyelaras Penjagaan"
        },
        "searchPlaceholder": "Cari jurulatih mengikut nama, peranan, institusi, bandar, atau bio...",
        "facilitatorModal": {
          "baseLocation": "Lokasi Pangkalan",
          "languagesSpoken": "Bahasa Pertuturan",
          "adfmAccreditation": "Akreditasi ADFM",
          "verifiedPill": "Fasilitator Klinikal Disahkan",
          "bioScope": "Biografi Fasilitator & Skop Amalan",
          "approvedActivities": "Aktiviti Latihan yang Diluluskan",
          "contactHeading": "Pertanyaan Hubungan & Fasilitasi",
          "contactIntro": "Untuk menjemput fasilitator bertauliah ini mengendalikan kohort DCS-Family, seminar tempat kerja, atau bengkel komuniti di bahagian anda:",
          "requestBtn": "Mohon Fasilitator untuk Sesi Komuniti ↗",
          "closeBtn": "Tutup Profil"
        },
        "scopeBoundaryTitle": "Skop & Had Pensijilan",
        "scopeBoundaryDesc": "Status Jurulatih Bertauliah diberikan khusus untuk pendidikan demensia komuniti di bawah inisiatif RCBC & ADFM DCS-TTT, dan tidak boleh ditafsirkan sebagai pengesahan atau jaminan klinikal yang lebih luas.",
        "verifiedProfiles": "Profil Disahkan",
        "categoryClinical": "Klinikal",
        "categoryAdvisory": "Penasihat",
        "faqsTitle": "Soalan lazim jurulatih",
        "ctaTitle": "Bersedia untuk meluaskan pendidikan demensia di seluruh Sarawak?",
        "ctaSub": "Sertai komuniti jurulatih bertauliah kami atau terokai acara yang akan datang.",
        "ctaLearnBtn": "Ketahui Tentang Pensijilan DCS-TTT ↗",
        "ctaEventsBtn": "Lihat Acara Komuniti",
        "clinicalFrontline": "Barisan Hadapan Klinikal",
        "medicalProfessionals": "Pakar Perubatan",
        "clinicalFacilitator": "Fasilitator Klinikal",
        "clinicalGovernance": "Tadbir Urus Klinikal",
        "advisoryBoardBadge": "Lembaga Penasihat",
        "noFacilitators": "Tiada fasilitator yang sepadan dengan kriteria anda",
        "frameworkChip": "Kelayakan ADFM",
        "frameworkTitle": "Sukatan Pelajaran & Garis Panduan Pensijilan",
        "frameworkDesc": "Piawaian berasaskan bukti yang mengawal setiap jurulatih bertauliah. Klik untuk melihat panduan penuh.",
        "adfmPosterTitle": "Poster Jurulatih Bertauliah ADFM",
        "clickHighRes": "Klik untuk melihat panduan resolusi tinggi",
        "facilitatorInfoTitle": "Panduan Maklumat Fasilitator",
        "clickStandards": "Klik untuk melihat piawaian & kod",
        "pathwaySectionLabel": "Laluan Jurulatih",
        "quickAnswersLabel": "Jawapan Pantas"
      },
      "upcomingCalendarSection": {
        "cancelledMsg": "Aktiviti ini telah dibatalkan.",
        "completedMsg": "Sesi ini telah selesai.",
        "linkComingSoon": "Pautan pendaftaran akan disediakan tidak lama lagi",
        "opensExternal": "Membuka borang pendaftaran luaran",
        "moreEventsBadge": "+{count} lagi",
        "eventCountLabel": "{count} {plural}",
        "cancelled": "Aktiviti ini telah dibatalkan.",
        "completed": "Sesi ini telah selesai.",
        "registerExternal": "Membuka borang pendaftaran luaran",
        "registerLinkSoon": "Pautan pendaftaran akan disediakan tidak lama lagi"
      },
      "listView": "SENARAI",
      "gridView": "GRID",
      "online": "Dalam Talian",
      "physical": "Fizikal",
      "registrationClosed": "Pendaftaran ditutup"
    },
    "caregiverSupport": {
      "eyebrow": "Sokongan Penjaga",
      "title": "Sokongan Penjaga & Panduan Praktikal",
      "lead": "Nasihat praktikal, sumber sokongan, peluang latihan dan rangkaian komuniti untuk ahli keluarga serta penjaga.",
      "caption": "Penjagaan praktikal. Persefahaman bersama. Komuniti yang lebih teguh.",
      "actionsGuidance": "Panduan Penjaga",
      "actionsTraining": "Latihan Penjaga",
      "startingPointKicker": "Cari titik permulaan anda",
      "startingPointHeading": "Apakah jenis sokongan yang anda perlukan hari ini?",
      "startingPointSub": "Pilih laluan untuk mempelajari kemahiran praktikal, berhubung dengan orang lain atau menyumbangkan masa anda kepada komuniti.",
      "exploreSection": "Terokai bahagian",
      "pathways": [
        {
          "number": "01",
          "title": "Panduan Penjaga",
          "text": "Nasihat harian untuk menjaga seseorang di rumah.",
          "target": "guidance"
        },
        {
          "number": "02",
          "title": "Latihan Penjaga",
          "text": "Ketahui tentang DCS–Family dan laluan masa depan DCS–Worker.",
          "target": "training"
        },
        {
          "number": "03",
          "title": "Kumpulan Sokongan",
          "text": "Cari kumpulan yang disemak mengikut lokasi, bahasa dan tumpuan sokongan.",
          "target": "support-groups"
        },
        {
          "number": "04",
          "title": "Sukarelawan",
          "text": "Terokai cara menyumbang melalui pelbagai organisasi.",
          "target": "volunteer"
        }
      ],
      "guidanceKicker": "01 / Panduan Praktikal",
      "guidanceTitle": "Sokongan praktikal untuk penjagaan harian",
      "guidanceIntro": "Pilih topik untuk meneroka idea yang boleh disesuaikan dengan keperluan, keutamaan dan keupayaan insan yang anda sokong.",
      "guidanceTopics": [
        {
          "id": "home-safety",
          "number": "01",
          "symbol": "⌂",
          "title": "Panduan Keselamatan Rumah",
          "preview": "Jadikan ruang biasa lebih mudah dan selamat untuk dilalui.",
          "intro": "Perubahan kecil di sekitar rumah boleh menjadikan kehidupan harian lebih selesa dan membantu mengurangkan bahaya yang boleh dielakkan.",
          "tips": [
            "Pastikan laluan jalan sentiasa terang dan bebas daripada permaidani longgar, barang bersepah dan kabel berjela.",
            "Gunakan tanda atau gambar yang jelas pada pintu dan almari yang sering digunakan apabila perlu.",
            "Simpan ubat-ubatan, bahan pembersih dan barang lain yang berpotensi membahayakan dengan selamat.",
            "Semak keperluan keselamatan yang berubah bersama pakar penjagaan kesihatan atau juruterapi cara kerja."
          ]
        },
        {
          "id": "daily-care",
          "number": "02",
          "symbol": "☀",
          "title": "Penjagaan Harian",
          "preview": "Bina rutin yang menyokong untuk aktiviti seharian.",
          "intro": "Rutin harian yang teratur dapat mengurangkan ketidaktentuan di samping memelihara pilihan dan kebebasan individu.",
          "tips": [
            "Kekalkan irama harian yang biasa untuk waktu makan, aktiviti dan rehat.",
            "Pecahkan aktiviti yang rumit kepada langkah-langkah yang mudah diurus dan berikan masa tambahan.",
            "Tawarkan pilihan yang mudah dan galakkan individu melakukan apa yang termampu dengan selesa.",
            "Bercakap dengan pakar mengenai kesukaran baharu semasa makan, pergerakan atau penjagaan diri."
          ]
        },
        {
          "id": "communication",
          "number": "03",
          "symbol": "“",
          "title": "Komunikasi",
          "preview": "Berhubung dengan kesabaran, kejelasan dan rasa hormat.",
          "intro": "Corak komunikasi mungkin berubah dari masa ke masa. Pendekatan yang tenang dan penuh hormat memudahkan perbualan.",
          "tips": [
            "Dapatkan perhatian individu, buat kontak mata jika selesa dan bercakap dengan lembut.",
            "Gunakan ayat yang pendek dan jelas serta ajukan satu soalan pada satu masa.",
            "Berikan masa secukupnya untuk maklum balas tanpa tergesa-gesa atau memperbetulkan setiap kesilapan.",
            "Beri perhatian kepada ekspresi wajah, gerak isyarat dan tanda bukan lisan yang lain."
          ]
        },
        {
          "id": "behaviour",
          "number": "04",
          "symbol": "↝",
          "title": "Perubahan Tingkah Laku",
          "preview": "Beri respons secara menyokong apabila keperluan atau tingkah laku berubah.",
          "intro": "Perubahan tingkah laku mungkin salah satu cara untuk menyatakan ketidakselesaan, kekeliruan atau keperluan yang belum dipenuhi.",
          "tips": [
            "Kekal bertenang dan pertimbangkan kemungkinan pencetus seperti bunyi bising, keletihan atau ketidakselesaan.",
            "Perhatikan corak tertentu dan sesuaikan persekitaran atau rutin sebaik mungkin.",
            "Beri ketenangan dan elakkan berhujah apabila seseorang berasa tertekan.",
            "Dapatkan nasihat perubatan untuk perubahan tingkah laku yang mendadak atau ketara."
          ]
        },
        {
          "id": "activities",
          "number": "05",
          "symbol": "✦",
          "title": "Aktiviti di Rumah",
          "preview": "Kekalkan minat yang bermakna sebagai sebahagian daripada aktiviti harian.",
          "intro": "Aktiviti yang menyeronokkan dapat mengekalkan hubungan, keyakinan dan rasa bermatlamat.",
          "tips": [
            "Pilih aktiviti yang mencerminkan minat dan keupayaan semasa individu.",
            "Cuba muzik yang digemari, melihat album foto lama, berkebun atau tugas rumah yang mudah bersama.",
            "Sesuaikan aktiviti untuk mengelakkan kekecewaan dan fokus pada kegembiraan, bukan kesempurnaan.",
            "Sertakan peluang untuk berehat dan hubungan sosial."
          ]
        },
        {
          "id": "self-care",
          "number": "06",
          "symbol": "♡",
          "title": "Penjagaan Kendiri Penjaga",
          "preview": "Jaga kesejahteraan diri anda semasa memberikan penjagaan.",
          "intro": "Penjaga juga memerlukan masa, kefahaman dan sokongan. Mencari bantuan adalah kunci kepada penjagaan yang berterusan.",
          "tips": [
            "Luangkan masa untuk rehat, pemakanan sihat, senaman dan aktiviti yang anda sukai.",
            "Kongsi tanggungjawab dengan orang yang dipercayai jika berkemampuan.",
            "Berbual dengan rakan, keluarga atau kumpulan sokongan rakan sebaya tentang keadaan anda.",
            "Dapatkan maklumat mengenai perkhidmatan rehat sementara (respite) dan sokongan profesional apabila beban terasa sukar."
          ]
        }
      ],
      "topics": {
        "communication": {
          "title": "Komunikasi & Hubungan",
          "preview": "Bercakap dengan jelas, mendengar dengan sabar dan menjalinkan hubungan yang menenangkan"
        },
        "routine": {
          "title": "Rutin Harian & Aktiviti Bermakna",
          "preview": "Struktur, kebiasaan dan menggalakkan kemandirian"
        },
        "environment": {
          "title": "Persekitaran Rumah Selamat & Menyokong",
          "preview": "Pencahayaan, mengurangkan bahaya dan susun atur yang jelas"
        },
        "wellbeing": {
          "title": "Kesejahteraan Penjaga & Mencegah Kelesuan",
          "preview": "Rehat secukupnya, menetapkan batasan dan menerima bantuan daripada orang lain"
        }
      },
      "supportGroupsKicker": "02 / Kumpulan Sokongan",
      "supportGroupsTitle": "Hubungan membawa perbezaan",
      "supportGroupsIntro": "Cari organisasi dan kumpulan rakan sebaya yang sesuai dengan lokasi, pilihan bahasa dan keperluan anda.",
      "trainingKicker": "03 / Program Latihan",
      "trainingTitle": "Latihan Penjagaan Demensia",
      "trainingIntro": "Kursus dan bengkel praktikal untuk keluarga, penjaga dan sukarelawan.",
      "volunteerKicker": "04 / Sukarelawan",
      "volunteerTitle": "Sokong Projek Ini",
      "volunteerIntro": "Sumbangkan masa, kemahiran dan keprihatinan anda untuk memperkasakan keluarga yang hidup dengan demensia.",
      "verificationKicker": "Pengesahan",
      "verificationTitle": "Pengesahan Sijil",
      "verificationIntro": "Sahkan ketulenan sijil DCS yang dikeluarkan di bawah projek ini.",
      "verifyCertBtn": "Sahkan Sijil DCS",
      "searchPlaceholder": "Cari organisasi mengikut nama, bandar atau kata kunci...",
      "filterCity": "Semua bandar",
      "filterLanguage": "Semua bahasa",
      "filterFocus": "Semua tumpuan sokongan",
      "clearFilters": "Padam semua penapis",
      "noGroups": "Tiada kumpulan sokongan yang sepadan dengan pilihan penapis semasa anda.",
      "careGuideLabel": "PANDUAN PENJAGAAN",
      "startingPointsTitle": "Titik permulaan yang membantu",
      "guidanceDisclaimer": "Setiap individu adalah berbeza. Sesuaikan petua umum ini mengikut situasi mereka, dan berundinglah dengan pakar bertauliah apabila perlu.",
      "crosslinkTitle": "Perlukan perkhidmatan profesional atau peralatan praktikal?",
      "crosslinkText": "Penilaian penjagaan kesihatan, penjagaan rehat, kemudahan kediaman dan direktori peralatan tergolong dalam Cari Bantuan & Sokongan.",
      "crosslinkBtn": "Cari Bantuan & Sokongan",
      "currentProgram": "Program semasa",
      "step1": "LANGKAH 01",
      "step2": "LANGKAH 02",
      "dcsFamilyTitle": "DCS–Family",
      "dcsFamilyDesc": "Direka khas untuk ahli keluarga dan individu yang belajar menjaga insan tersayang dalam keluarga sendiri.",
      "dcsFamilyBullets": [
        "Pengetahuan dan kefahaman praktikal untuk penjagaan keluarga",
        "Sijil penyertaan setelah memenuhi syarat program",
        "Mata CPD mengikut aturan program yang berkenaan"
      ],
      "dcsFamilyFootnote": "Ini bukan kelayakan penjaga profesional.",
      "viewClasses": "Lihat kelas akan datang",
      "plannedFuture": "Dirancang untuk masa depan",
      "dcsWorkerTitle": "DCS–Worker",
      "dcsWorkerDesc": "Peningkatan kemahiran untuk individu yang berminat memupuk keupayaan menjaga orang lain.",
      "dcsWorkerBullets": [
        "Penamatan DCS–Family merupakan prasyarat utama",
        "Penekanan lebih tinggi pada kemahiran penjagaan amali dan praktikal",
        "Sijil dan mata CPD tertakluk kepada keperluan serta aturan program"
      ],
      "dcsWorkerFootnote": "DCS–Worker belum lagi disenaraikan sebagai kursus tersedia.",
      "learningPathway": "Laluan pembelajaran",
      "futureTag": "(masa depan)",
      "checkCertEyebrow": "Pengesahan Sijil",
      "checkCertTitle": "Semak sijil DCS",
      "checkCertDesc": "Perkhidmatan pengesahan yang dirancang akan menggunakan nama peserta dan nombor sijil. Hanya butiran sijil yang terhad akan dipaparkan bagi melindungi privasi.",
      "certNotYetAvailable": "Belum tersedia:",
      "certWarningText": "pengesahan memerlukan pangkalan data sijil yang berhubung dan diberi kuasa. Sila jangan masukkan butiran peribadi atau sijil di sini buat masa ini.",
      "plannedFeature": "CIRI DIRANCANG",
      "participantName": "Nama peserta",
      "nameOnCert": "Nama pada sijil",
      "certNumber": "Nombor sijil",
      "verificationSoon": "Pengesahan akan datang tidak lama lagi",
      "certFutureResults": "Hasil masa depan: nama bertopeng (jika berkenaan), program, bandar, tahun dan status.",
      "certDisclaimer": "Pengesahan sijil hanya mengesahkan penamatan program DCS yang dinyatakan. Ia bukan pelesenan profesional, sokongan pekerjaan, jaminan kualiti perkhidmatan atau perakuan rasmi oleh RCBC.",
      "findSupportGroup": "Cari kumpulan sokongan",
      "searchApproved": "Cari dalam direktori kumpulan yang diluluskan.",
      "listingsCount": "senarai",
      "cityLocation": "Bandar / lokasi",
      "cityPlaceholder": "cth. Kuching",
      "allLanguages": "Semua bahasa",
      "allFocus": "Semua fokus sokongan",
      "acceptingVolunteers": "Menerima sukarelawan sahaja",
      "reviewedListing": "Senarai disemak",
      "emptyComingSoon": "Senarai kumpulan yang diluluskan akan datang tidak lama lagi",
      "emptyNoMatch": "Tiada kumpulan yang sepadan dengan penapis ini",
      "emptyComingSoonDesc": "Belum ada organisasi yang dimasukkan ke dalam direktori diluluskan. Ini adalah susun atur sebenar, bukan senarai rekaan.",
      "emptyNoMatchDesc": "Cuba bandar, bahasa atau fokus lain, atau padam penapis anda.",
      "resetSearch": "Set semula carian →",
      "partOfGroup": "Adakah anda sebahagian daripada kumpulan sokongan atau NGO?",
      "partOfGroupDesc": "Organisasi boleh menghubungi pasukan projek mengenai penyenaraian kumpulan mereka. Penghantaran disemak dan memerlukan kelulusan admin sebelum diterbitkan.",
      "contactTeam": "Hubungi pasukan projek →",
      "groupDisclaimer": "Senarai yang disemak bermakna maklumat asas telah diperiksa mengikut keperluan platform. Penyenaraian tidak bermakna RCBC mengendos, mengesyorkan atau menjamin organisasi tersebut.",
      "volunteerHeader": "MENJADI SUKARELAWAN DENGAN ORGANISASI",
      "volunteerTypes": [
        {
          "title": "Kumpulan sokongan",
          "description": "Bantu kumpulan komuniti menganjurkan perhimpunan inklusif dan aktiviti sokongan rakan sebaya."
        },
        {
          "title": "NGO berdaftar",
          "description": "Menyumbang kepada jangkauan luar, acara pendidikan dan program komuniti."
        },
        {
          "title": "Pusat jagaan & rumah warga emas",
          "description": "Terokai peluang yang ditawarkan terus oleh fasiliti yang menerima sukarelawan."
        },
        {
          "title": "Organisasi diluluskan yang lain",
          "description": "Cari aktiviti berasaskan komuniti bersama organisasi yang diterima oleh platform."
        }
      ],
      "volunteerSteps": [
        "Cari organisasi atau peluang sukarelawan yang relevan.",
        "Hubungi atau mohon terus kepada organisasi penerima.",
        "Organisasi akan menguruskan penerimaan, tugasan, taklimat orientasi dan penyeliaan."
      ],
      "findVolunteerGroupsBtn": "Cari kumpulan yang menerima sukarelawan →",
      "volunteerSmallText": "Direktori fasiliti dan perkhidmatan kekal di bawah",
      "beforeYouVolunteer": "Sebelum anda menjadi sukarelawan",
      "volunteerTerms": [
        "Aktiviti sukarelawan pada dasarnya tidak bergaji. Kos peribadi adalah di luar tanggungjawab RCBC melainkan dipersetujui secara berasingan dengan organisasi.",
        "Organisasi penerima menentukan semakan kelayakan, orientasi, keperluan keselamatan dan kesesuaian peranan.",
        "Semasa memohon, anda mungkin diminta maklumat hubungan, lokasi, bahasa, minat, ketersediaan, pengalaman pilihan dan pengisytiharan kesihatan fizikal asas.",
        "RCBC tidak menggaji, menugaskan atau membayar sukarelawan melalui platform ini, atau mengatur penempatan penjagaan satu-ke-satu persendirian."
      ],
      "stillLookingEyebrow": "Masih mencari sesuatu?",
      "stillLookingTitle": "Sokongan adalah perjalanan bersama.",
      "stillLookingDesc": "Terokai perkhidmatan profesional, peralatan dan sumber pembelajaran tambahan, atau hubungi pasukan projek.",
      "findHelpBtn": "Cari Bantuan & Sokongan →",
      "contactUsBtn": "Hubungi Kami →",
      "pathwayCards": [
        {
          "number": "01",
          "title": "Panduan Penjaga",
          "text": "Nasihat harian untuk menjaga seseorang di rumah.",
          "target": "guidance"
        },
        {
          "number": "02",
          "title": "Latihan Penjaga",
          "text": "Ketahui tentang DCS–Family dan laluan DCS–Worker masa hadapan.",
          "target": "training"
        },
        {
          "number": "03",
          "title": "Kumpulan Sokongan",
          "text": "Cari kumpulan yang disemak mengikut lokasi, bahasa dan tumpuan.",
          "target": "support-groups"
        },
        {
          "number": "04",
          "title": "Sukarelawan",
          "text": "Ketahui cara menyumbang melalui organisasi komuniti.",
          "target": "volunteer"
        }
      ]
    },
    "aboutProject": {
      "kicker": "TENTANG PROJEK",
      "project": "Projek Penjagaan Alzheimer oleh RCBC",
      "theme": "Memahami Bahagian Yang Hilang",
      "onPage": "Pada halaman ini",
      "projectOverview": "Gambaran Keseluruhan Projek",
      "ourMission": "Misi & Visi Kami",
      "ourJourney": "Perjalanan Kami",
      "organiser": "Penganjur",
      "strategicPartner": "Rakan Strategik",
      "projectAdvisors": "Penasihat Projek",
      "supportedBy": "Disokong Oleh",
      "acknowledgements": "Penghargaan",
      "dccIs": "Dementia Care Connect ialah",
      "dccIsNot": "Dementia Care Connect bukan",
      "mission": "Misi",
      "vision": "Visi",
      "currentPhase": "Fasa Semasa",
      "overviewIntro": "Projek Penjagaan Alzheimer ialah inisiatif komuniti berterusan yang dianjurkan oleh Kelab Rotary Bintulu Central (RCBC). Ia bertujuan membantu masyarakat memahami demensia, memperkukuh pengetahuan penjagaan dan memudahkan pencarian bantuan yang boleh dipercayai.",
      "overviewPlatform": "Dementia Care Connect ialah Fasa 2 – Ke Arah Digital bagi projek ini: hab sehenti untuk memahami, belajar, mencari laluan yang tepat dan berhubung dengan maklumat, pendidikan serta sokongan yang relevan.",
      "isItems": [
        "Maklumat, pendidikan, navigasi dan perhubungan",
        "Panduan langkah seterusnya dan laluan luaran",
        "Direktori untuk membantu anda mencari sumber"
      ],
      "isNotItems": [
        "Diagnosis, konsultasi, rawatan atau rujukan perubatan klinikal",
        "Tempahan janji temu, atau talian kecemasan/hotline demensia",
        "Jaminan atau pengesyoran ke atas pembekal luaran"
      ],
      "missionText": "Meningkatkan pemahaman demensia, memperkukuh pengetahuan penjagaan dan modal insan, serta menjadikan maklumat, pendidikan dan laluan sokongan yang boleh dipercayai lebih mudah dicari dan dilayari.",
      "visionText": "Komuniti yang lebih peka dan inklusif terhadap demensia di mana individu dan keluarga dapat memahami, bersedia, mencari sokongan serta mengharungi perjalanan demensia dengan penuh keyakinan.",
      "journeySteps": [
        {
          "phase": "Fasa 1",
          "title": "Kesedaran, Pendidikan & Modal Insan",
          "text": "Membina kesedaran awam, pengetahuan penjagaan dan modal insan terlatih melalui webinar, DCS–Family, DCS–TTT dan program berkaitan."
        },
        {
          "phase": "Fasa 2",
          "title": "Ke Arah Digital: Dementia Care Connect",
          "text": "Platform sehenti untuk membantu masyarakat memahami, belajar, menavigasi sumber, mencari laluan sokongan dan berhubung dengan pihak yang berkaitan.",
          "current": true
        },
        {
          "phase": "Fasa 3",
          "title": "Pusat Penjagaan Demensia & Alzheimer",
          "text": "Hala tuju jangka panjang: sebuah pusat penjagaan khusus untuk demensia dan Alzheimer."
        }
      ],
      "organiserText": "RCBC menganjurkan dan menyelaras Projek Penjagaan Alzheimer.",
      "partnerText": "ADFM ialah rakan strategik projek ini. Di mana bersesuaian, ADFM membimbing RCBC ke arah maklumat demensia yang tepat dan sumber yang diiktiraf. ADFM menjalankan peranannya sendiri dan tidak mengurus platform ini.",
      "advisorsRole": "Memberikan bimbingan profesional dan membantu projek kekal selaras dengan maklumat demensia yang tepat, bersesuaian dan relevan dengan keadaan tempatan.",
      "supportedText": "Agensi kerajaan, institusi dan organisasi yang memberikan sokongan institusi, profesional atau komuniti kepada projek ini.",
      "supportedPending": "Organisasi yang menyokong akan disenaraikan di sini sebaik sahaja disahkan oleh RCBC.",
      "ackIntro": "Kami merakamkan penghargaan kepada semua pihak yang telah menyumbang kepada projek ini. Setiap penghargaan memaparkan penyumbang, bentuk sumbangan dan fasa atau program berkenaan.",
      "ackPending": "Akan disahkan oleh RCBC.",
      "visitRotarySite": "Layari laman web Kelab Rotary",
      "advisorLabel": "Penasihat Projek"
    },
    "findHelp": {
      "kicker": "Cari Bantuan & Sokongan",
      "title": "Mula dari kedudukan anda.",
      "subtitle": "Sama ada anda bimbang tentang perubahan, menyokong seseorang selepas diagnosis, atau sudah tahu jenis bantuan yang diperlukan, bahagian ini akan membimbing anda ke langkah seterusnya yang paling relevan.",
      "startingPointKicker": "Pilih titik permulaan anda",
      "startingPointHeading": "Apakah yang paling tepat menggambarkan situasi anda?",
      "startingPointSub": "Pilih pilihan yang paling menepati apa yang anda perlukan hari ini.",
      "card1": {
        "number": "01",
        "title": "Saya bimbang tentang perubahan",
        "text": "Anda mungkin menyedari perubahan ingatan, pemikiran, tingkah laku atau kehidupan harian dan ingin tahu langkah seterusnya.",
        "link": "Pergi ke Penilaian & Penjagaan Kesihatan →"
      },
      "card2": {
        "number": "02",
        "title": "Saya / ahli keluarga telah didiagnosis",
        "text": "Terokai bidang yang memerlukan perhatian selepas diagnosis dan terus ke bahagian sokongan yang paling berkaitan.",
        "link1": "Memahami diagnosis",
        "link2": "Susulan perubatan",
        "link3": "Penjagaan harian & panduan penjaga",
        "link4": "Perkhidmatan sokongan luaran",
        "link5": "Bantuan kerajaan / kewangan",
        "link6": "Alat bantuan praktikal / peralatan",
        "link7": "Pendidikan & sumber pembelajaran"
      },
      "card3": {
        "number": "03",
        "title": "Saya sudah tahu jenis bantuan yang saya perlukan",
        "text": "Gunakan Pencari Sumber untuk menapis maklumat yang ada mengikut keperluan, jenis sokongan dan lokasi.",
        "link": "Buka Pencari Sumber →"
      },
      "areasKicker": "Bidang bantuan terperinci",
      "areasHeading": "Terokai sokongan secara terus.",
      "areas": [
        {
          "num": "01",
          "title": "Penilaian & Penjagaan Kesihatan",
          "text": "Persediaan untuk penilaian, laluan kesihatan kerajaan dan swasta, serta pembekal perkhidmatan.",
          "to": "/find-help/assessment-healthcare"
        },
        {
          "num": "02",
          "title": "Direktori Perkhidmatan Sokongan",
          "text": "Layari perkhidmatan luar dan pembekal sokongan yang disahkan dan berkaitan.",
          "to": "/find-help/support-services"
        },
        {
          "num": "03",
          "title": "Sumber Kerajaan & Kewangan",
          "text": "Dapatkan maklumat program rasmi, bantuan kebajikan dan sokongan kewangan.",
          "to": "/find-help/government-financial"
        },
        {
          "num": "04",
          "title": "Peralatan & Sumber Praktikal",
          "text": "Terokai alat bantuan praktikal, peringatan harian, alat mobiliti dan teknologi bantuan.",
          "to": "/find-help/equipment-practical"
        },
        {
          "num": "05",
          "title": "Pencari Sumber",
          "text": "Tapis sumber yang tersedia mengikut keperluan, jenis sokongan dan lokasi.",
          "to": "/find-help/resource-finder"
        }
      ],
      "boundaryKicker": "Maklumat & Panduan Sahaja",
      "boundaryHeading": "Dementia Care Connect membantu anda mencari langkah seterusnya.",
      "boundaryText": "Dementia Care Connect menyediakan maklumat, navigasi dan hubungan kepada perkhidmatan luar yang berkaitan. Ia tidak menyediakan tempahan temujanji, rujukan perubatan atau perkhidmatan klinikal secara langsung."
    },
    "contact": {
      "kicker": "PROJEK PENJAGAAN ALZHEIMER",
      "title": "Hubungi Kami",
      "subtitle": "Pertanyaan projek, perkembangan komuniti dan perhubungan bersama pihak penganjur.",
      "projectContact": "Projek Penjagaan Alzheimer",
      "projectContactSub": "Hubungi pasukan projek mengenai pendidikan, aktiviti, kerjasama dan sumber laman web.",
      "projectEmail": "Emel Projek",
      "facebookPage": "Halaman Facebook",
      "messenger": "Facebook Messenger",
      "whatsapp": "Sertai Komuniti WhatsApp Kami",
      "organiser": "Penganjur Kami",
      "rcbc": "Kelab Rotary Bintulu Central (RCBC)",
      "rcbcSub": "Dementia Care Connect adalah inisiatif di bawah Projek Penjagaan Alzheimer yang dianjurkan oleh RCBC.",
      "officialEmail": "Emel Rasmi RCBC",
      "website": "Laman Web Rasmi RCBC",
      "name": "Nama Anda",
      "email": "Alamat Emel Anda",
      "enquiryType": "Tujuan Pertanyaan",
      "message": "Mesej",
      "send": "Hantar Mesej",
      "success": "Terima kasih! Pertanyaan anda telah berjaya diterima.",
      "failure": "Ralat telah berlaku. Sila cuba lagi atau hubungi kami secara terus.",
      "boundaryTitle": "Had perkhidmatan kami",
      "boundaryText": "Dementia Care Connect tidak menyediakan perkhidmatan kecemasan, perundingan perubatan atau sokongan krisis.",
      "boundaryHelp": "Untuk perkhidmatan luaran, layari",
      "boundaryEvents": "Untuk pendaftaran acara, layari",
      "required": "(diperlukan)",
      "sending": "Menghantar…",
      "retry": "Cuba semula pertanyaan",
      "privacyNotice": "Kami menggunakan nama, e-mel dan mesej anda untuk mengurus dan membalas pertanyaan anda. Sila jangan sertakan butiran perubatan yang sensitif.",
      "facebookUpdates": "Perkembangan projek, maklumat pendidikan dan aktiviti.",
      "messengerSub": "Saluran pertanyaan am untuk projek.",
      "whatsappSub": "Terima perkembangan projek, maklumat pendidikan dan pengumuman aktiviti.",
      "organiserSub": "Untuk pertanyaan peringkat penganjur.",
      "rcbcFacebook": "Halaman Facebook RCBC"
    },
    "statistics": {
      "kicker": "Mengapa Ini Penting?",
      "title": "Demensia di Malaysia",
      "subtitle": "Terokai statistik rasmi demensia dan penuaan untuk Malaysia dan Sarawak.",
      "tabNational": "Kebangsaan",
      "tabMalaysia": "Malaysia",
      "tabState": "Negeri",
      "tabSarawak": "Sarawak",
      "tabComparison": "Perbandingan",
      "tabDistrict": "Mengikut Daerah",
      "keyFigure": "Angka utama",
      "source": "Sumber",
      "dataYear": "Tahun data",
      "lastReviewed": "Semakan terakhir",
      "important": "Penting:",
      "footerNote": "Data yang dipaparkan adalah berdasarkan maklumat rasmi yang dikenal pasti untuk projek ini. Angka akan dikemas kini apabila data rasmi terkini diperoleh.",
      "learnMore": "Apakah itu Demensia?",
      "malaysiaTitle": "daripada rakyat Malaysia berumur 60+ dikesan berkemungkinan mengalami demensia",
      "malaysiaDesc": "Tinjauan Kesihatan dan Morbiditi Kebangsaan (NHMS) 2018 menganggarkan 8.5% rakyat Malaysia berumur 60 tahun ke atas berkemungkinan mengalami demensia.",
      "malaysiaHighlight": "Dianggarkan 260,345 orang berumur 60+",
      "malaysiaChartLabel": "Kemungkinan demensia",
      "malaysiaChartRemainder": "Warga emas lain berumur 60+",
      "malaysiaNote": "Ini merujuk kepada kemungkinan demensia melalui tinjauan kesihatan populasi, bukan bilangan kes yang didiagnosis secara klinikal.",
      "sarawakTitle": "daripada populasi Sarawak berumur 60 tahun ke atas pada tahun 2025",
      "sarawakDesc": "Sarawak mempunyai kira-kira 333,200 penduduk berumur 60 tahun ke atas pada tahun 2025, mewakili 13.2% daripada populasi negeri.",
      "sarawakHighlight": "Kira-kira 333,200 orang berumur 60+",
      "sarawakChartLabel": "Populasi berumur 60+",
      "sarawakChartRemainder": "Populasi bawah 60",
      "sarawakNote": "Ini adalah statistik penuaan penduduk dan tidak boleh ditafsirkan sebagai kadar kelaziman demensia di Sarawak.",
      "districtsTitle": "Daerah di Sarawak dengan perkadaran tinggi warga emas berumur 60+",
      "districtsDesc": "Data rasmi Sarawak menunjukkan beberapa daerah di mana warga emas membentuk sebahagian besar penduduk.",
      "districtsCaption": "Peratusan populasi daerah berumur 60 tahun dan ke atas.",
      "districtsNote": "Angka ini mencerminkan penuaan populasi di daerah tertentu dan tidak mewakili kadar demensia."
    },
    "assessmentHealthcare": {
      "kicker": "Cari Bantuan & Sokongan",
      "title": "Penilaian & Penjagaan Kesihatan",
      "subtitle": "Panduan membuat persediaan untuk penilaian perubatan, memahami pilihan kesihatan awam dan swasta, serta mencari penyedia perkhidmatan.",
      "journeyTitle1": "Sediakan",
      "journeyDesc1": "Catatkan perubahan yang anda atau keluarga anda perhatikan.",
      "journeyTitle2": "Pilih laluan",
      "journeyDesc2": "Fahami pilihan penjagaan kesihatan kerajaan dan swasta.",
      "journeyTitle3": "Cari penyedia",
      "journeyDesc3": "Layari hospital dan perkhidmatan pakar di Sarawak.",
      "journeyTitle4": "Teruskan sokongan",
      "journeyDesc4": "Gunakan sumber Dementia Care Connect yang lain selepas penilaian.",
      "prepKicker": "Persediaan Langkah Demi Langkah",
      "prepHeading": "Cara membuat persediaan untuk penilaian memori",
      "prepDesc": "Gunakan senarai semak interaktif ini untuk mencatat pemerhatian penting sebelum berjumpa doktor atau klinik.",
      "progressText": "Kemajuan senarai semak",
      "completedSuffix": "selesai",
      "items": [
        {
          "id": 1,
          "title": "Perubahan yang anda perhatikan",
          "description": "Catatkan perubahan ingatan, pemikiran, tingkah laku atau rutin harian."
        },
        {
          "id": 2,
          "title": "Bila perubahan bermula",
          "description": "Fikirkan kira-kira bila anda mula menyedari perubahan tersebut."
        },
        {
          "id": 3,
          "title": "Kekerapan ia berlaku",
          "description": "Pertimbangkan sama ada perubahan berlaku sekali-sekala, kerap atau semakin ketara."
        },
        {
          "id": 4,
          "title": "Kesan terhadap kehidupan harian",
          "description": "Perhatikan sama ada perubahan menjejaskan kerja, komunikasi, ubat, kewangan atau aktiviti harian."
        },
        {
          "id": 5,
          "title": "Maklumat ubat & kesihatan",
          "description": "Sediakan senarai ubat semasa dan keadaan perubatan yang berkaitan."
        },
        {
          "id": 6,
          "title": "Pertimbangkan untuk membawa seseorang bersama",
          "description": "Ahli keluarga atau orang yang dipercayai boleh membantu memberikan maklumat berguna."
        }
      ],
      "pathwaysSectionLabel": "Laluan penjagaan kesihatan",
      "pathwaysHeading": "Laluan Penjagaan Kesihatan di Malaysia",
      "pathwaysTitle": "Di manakah anda boleh pergi untuk penilaian?",
      "pathwaysDesc": "Laluan tepat bergantung pada situasi anda. Hubungi penyedia penjagaan kesihatan secara terus untuk mengesahkan keperluan rujukan dan temu janji.",
      "govtTab": "Laluan Kerajaan",
      "privateTab": "Laluan Kesihatan Swasta",
      "govtIntroSpan": "Laluan kerajaan",
      "govtIntroTitle": "Mulakan dengan sistem penjagaan kesihatan awam.",
      "govtIntroText": "Proses sebenar perlu disahkan dengan klinik atau hospital berkaitan sebelum lawatan anda.",
      "govtFlow1Title": "Hubungi klinik kerajaan",
      "govtFlow1Desc": "Terangkan perubahan atau kebimbangan yang anda perhatikan.",
      "govtFlow2Title": "Penilaian awal",
      "govtFlow2Desc": "Kakitangan kesihatan akan menilai kebimbangan dan menentukan langkah seterusnya.",
      "govtFlow3Title": "Hospital atau pakar",
      "govtFlow3Desc": "Rujukan boleh dibuat sekiranya penilaian pakar diperlukan.",
      "govtFlow4Title": "Tindakan susulan",
      "govtFlow4Desc": "Susunan tindakan susulan bergantung pada penyedia kesihatan dan hasil penilaian.",
      "privateIntroSpan": "Laluan swasta",
      "privateIntroTitle": "Hubungi hospital swasta atau pakar yang berkaitan.",
      "privateIntroText": "Penyedia swasta mungkin mempunyai prosedur temu janji, rujukan dan konsultasi yang berbeza.",
      "privateFlow1Title": "Pilih penyedia",
      "privateFlow1Desc": "Kenal pasti hospital swasta atau perkhidmatan pakar yang sesuai.",
      "privateFlow2Title": "Hubungi penyedia",
      "privateFlow2Desc": "Tanya mengenai pakar yang tersedia, keperluan rujukan dan prosedur temu janji.",
      "privateFlow3Title": "Hadir penilaian",
      "privateFlow3Desc": "Bawa nota catatan anda dan maklumat kesihatan yang berkaitan.",
      "directoryEyebrow": "Penyedia perkhidmatan kesihatan",
      "directoryTitle": "Hospital dan perkhidmatan pakar di Sarawak.",
      "directoryDesc": "Gunakan penapis untuk meneroka penyedia kerajaan dan swasta. Sentiasa hubungi penyedia untuk mengesahkan ketersediaan perkhidmatan semasa.",
      "allLocations": "Semua lokasi",
      "govtAndPrivate": "Kerajaan & Swasta",
      "govtOnly": "Kerajaan",
      "privateOnly": "Swasta",
      "providerLabel": "penyedia",
      "providersLabel": "penyedia",
      "labelAddress": "Alamat",
      "labelPhone": "Telefon",
      "labelSpecialist": "Bidang kepakaran",
      "labelEmail": "E-mel",
      "labelServices": "Perkhidmatan",
      "notListed": "Tidak tersenarai",
      "verifiedSource": "✓ Sumber disahkan",
      "reviewed": "Disemak",
      "officialWebsite": "Laman web rasmi",
      "relatedKicker": "Teruskan dari sini",
      "relatedTitle": "Sokongan lain yang mungkin anda perlukan.",
      "cardSupportServicesTitle": "Direktori Perkhidmatan Sokongan",
      "cardSupportServicesDesc": "Layari perkhidmatan komuniti, pemulihan dan sokongan luaran yang lain.",
      "cardSupportServicesBtn": "Terokai perkhidmatan →",
      "cardGovtFinancialTitle": "Kerajaan & Kewangan",
      "cardGovtFinancialDesc": "Dapatkan maklumat program rasmi dan bantuan kewangan.",
      "cardGovtFinancialBtn": "Terokai sumber →",
      "cardEquipmentTitle": "Peralatan & Sumber Praktikal",
      "cardEquipmentDesc": "Terokai alat bantuan harian dan teknologi bantuan.",
      "cardEquipmentBtn": "Terokai peralatan →",
      "cardResourceFinderTitle": "Pencari Sumber",
      "cardResourceFinderDesc": "Tidak pasti apa yang anda perlukan? Gunakan Pencari Sumber berpandu.",
      "cardResourceFinderBtn": "Mulakan pencari →",
      "boundaryBoxTitle": "Maklumat & Navigasi Sahaja",
      "boundaryBoxText": "Dementia Care Connect menyediakan maklumat dan navigasi ke perkhidmatan penjagaan kesihatan luaran. Ia tidak menyediakan diagnosis, tempahan temu janji, rujukan perubatan atau rawatan klinikal.",
      "boundaryTitle": "Penafian Perubatan",
      "boundaryText": "Dementia Care Connect tidak menyediakan konsultasi perubatan atau diagnosis klinikal secara langsung. Maklumat disediakan untuk membantu komunikasi anda dengan pakar perubatan berlesen.",
      "filterCity": "Tapis mengikut bandar",
      "filterType": "Tapis mengikut laluan",
      "all": "Semua",
      "searchPlaceholder": "Cari penyedia perkhidmatan kesihatan...",
      "noProviders": "Tiada penyedia perkhidmatan kesihatan yang sepadan dengan penapis anda."
    },
    "supportServicesPage": {
      "kicker": "Cari Bantuan & Sokongan",
      "title": "Direktori Perkhidmatan Sokongan",
      "subtitle": "Layari perkhidmatan sokongan luaran yang tersedia, pusat jagaan harian dan penyedia komuniti mengikut jenis perkhidmatan dan lokasi.",
      "directoryHeading": "Cari jenis sokongan yang anda perlukan.",
      "directorySub": "Cari dan tapis senarai yang tersedia mengikut jenis perkhidmatan dan lokasi.",
      "searchPlaceholder": "Cari perkhidmatan sokongan mengikut nama, bandar atau perkhidmatan...",
      "filterService": "Kategori perkhidmatan",
      "filterCity": "Lokasi",
      "allServices": "Semua jenis perkhidmatan",
      "allCities": "Semua lokasi",
      "reset": "Set semula",
      "showing": "Menunjukkan",
      "serviceLabel": "perkhidmatan",
      "servicesLabel": "perkhidmatan",
      "labelLocation": "Lokasi",
      "labelSpecialist": "Bidang kepakaran",
      "labelPhone": "Telefon",
      "labelEmail": "E-mel",
      "pending": "Belum selesai",
      "verified": "Disahkan",
      "notApproved": "Tidak diluluskan",
      "verificationPending": "Pengesahan belum selesai",
      "lastReviewed": "Terakhir disemak:",
      "recordStatus": "Status rekod",
      "noResults": "Tiada perkhidmatan yang sepadan",
      "emptyDesc": "Cuba tukar carian atau pilihan penapis anda.",
      "clearFilters": "Kosongkan penapis",
      "categoriesEyebrow": "Kategori Perkhidmatan",
      "categoriesTitle": "Apakah yang boleh anda temui di sini?",
      "viewServices": "Lihat perkhidmatan →",
      "disclaimerTitle": "Notis Penyenaraian Direktori",
      "disclaimerText": "Dementia Care Connect menyediakan maklumat dan navigasi kepada penyedia luaran. Kemasukan dalam direktori ini bukan pengesahan, cadangan atau jaminan oleh RCBC.",
      "disclaimerSubText": "Maklumat penyedia perlu disahkan dan disemak secara berkala sebelum penerbitan awam."
    },
    "governmentFinancialPage": {
      "kicker": "Cari Bantuan & Sokongan",
      "title": "Sumber Kerajaan & Kewangan",
      "subtitle": "Dapatkan maklumat mengenai program rasmi kerajaan, skim bantuan kewangan dan sumber luaran lain untuk warga emas dan penjaga.",
      "boundaryTitle": "Maklumat & Navigasi Sahaja",
      "boundaryText": "Dementia Care Connect tidak menyediakan faedah kerajaan, bantuan kewangan atau subsidi. Laman ini membantu pengguna mencari maklumat rasmi yang berkaitan dan agensi luaran yang bertanggungjawab.",
      "findProgrammesTitle": "Cari program dan maklumat yang relevan.",
      "findProgrammesSub": "Cari mengikut program, agensi atau jenis sokongan.",
      "searchPlaceholder": "Cari program, agensi atau kata kunci...",
      "filterCategory": "Kategori",
      "allCategories": "Semua jenis sumber",
      "reset": "Set semula",
      "showing": "Menunjukkan",
      "resourceLabel": "sumber",
      "resourcesLabel": "sumber",
      "responsibleAgency": "Agensi bertanggungjawab",
      "basicEligibility": "Kelayakan asas",
      "howToAccess": "Cara memohon / mengakses",
      "phone": "Telefon",
      "email": "E-mel",
      "officialWebsite": "Laman web rasmi",
      "visitOfficial": "Lawati sumber rasmi ↗",
      "pending": "Belum selesai",
      "verified": "Disahkan",
      "notApproved": "Tidak diluluskan",
      "verificationPending": "Pengesahan belum selesai",
      "reviewed": "Disemak:",
      "noResults": "Tiada sumber yang sepadan",
      "emptyDesc": "Cuba tukar carian atau penapis kategori.",
      "clearFilters": "Kosongkan penapis",
      "howEyebrow": "Bagaimana Bahagian Ini Berfungsi",
      "howTitle": "Gunakan maklumat rasmi untuk mengambil langkah seterusnya.",
      "step1Title": "Cari sumber yang relevan",
      "step1Desc": "Cari program dan maklumat yang tersedia berdasarkan keperluan anda.",
      "step2Title": "Semak kelayakan asas",
      "step2Desc": "Semak maklumat kelayakan yang tersedia sebelum meneruskan.",
      "step3Title": "Teruskan ke agensi rasmi",
      "step3Desc": "Gunakan butiran hubungan atau laman web rasmi untuk maklumat muktamad, permohonan dan keputusan.",
      "noticeTitle": "Notis Program Luaran",
      "noticeText": "Ketersediaan program, kelayakan dan keperluan permohonan ditentukan oleh agensi kerajaan atau penyedia luaran yang bertanggungjawab. Dementia Care Connect menyediakan navigasi dan maklumat sahaja."
    },
    "equipmentPracticalPage": {
      "kicker": "Cari Bantuan & Sokongan",
      "title": "Peralatan & Sumber Praktikal",
      "subtitle": "Terokai alat bantuan praktikal, alat ingatan, barangan kehidupan harian dan peralatan mobiliti yang direka untuk memupuk keselamatan dan kemandirian.",
      "heroCards": [
        {
          "id": "daily",
          "number": "01",
          "title": "Kehidupan Harian",
          "category": "Daily Living Aids"
        },
        {
          "id": "reminders",
          "number": "02",
          "title": "Peringatan",
          "category": "Orientation & Reminders"
        },
        {
          "id": "mobility",
          "number": "03",
          "title": "Mobiliti",
          "category": "Mobility & Safety Aids"
        }
      ],
      "filterCategory": "Kategori",
      "allCategories": "Semua",
      "exploreBtn": "Terokai sumber",
      "hoverPause": "Arahkan kursor untuk jeda",
      "needsEyebrow": "Mulakan dengan keperluan",
      "needsTitle": "Apakah yang anda ingin permudahkan?",
      "needsDesc": "Pilih kawasan yang paling sepadan dengan cabaran praktikal yang sedang anda hadapi.",
      "need1Title": "Tugasan harian",
      "need1Desc": "Sokongan praktikal untuk aktiviti dan rutin harian biasa.",
      "need1Btn": "Lihat alat bantuan →",
      "need2Title": "Mengingati ubat",
      "need2Desc": "Alat untuk menyusun dan mengingatkan rutin ubat-ubatan.",
      "need2Btn": "Lihat alat →",
      "need3Title": "Masa & orientasi",
      "need3Desc": "Alat yang boleh membantu dengan tarikh, rutin dan maklumat biasa.",
      "need3Btn": "Lihat alat →",
      "need4Title": "Bergerak di sekitar",
      "need4Desc": "Peralatan praktikal yang boleh menyokong mobiliti dan pergerakan.",
      "need4Btn": "Lihat alat bantuan →",
      "browseCategory": "Layari mengikut kategori",
      "practicalResources": "Sumber praktikal",
      "homeSafetyNoteTitle": "Mencari panduan keselamatan rumah?",
      "homeSafetyNoteText": "Panduan keselamatan rumah berada di bawah Sokongan Penjaga dan dipisahkan daripada bahagian peralatan ini.",
      "allResources": "Semua sumber",
      "explorePracticalOptions": "Terokai pilihan praktikal",
      "categorySingular": "kategori",
      "categoryPlural": "kategori",
      "examples": "Contoh",
      "whereToFind": "Di manakah saya boleh mendapatkan ini?",
      "visitSupplier": "Lawati pembekal ↗",
      "supplierPending": "Maklumat pembekal menunggu pengesahan",
      "verified": "Disahkan",
      "verificationPending": "Pengesahan belum selesai",
      "lastReviewed": "Terakhir disemak:",
      "guidanceEyebrow": "Sebelum memilih peralatan",
      "guidanceTitle": "Mulakan dengan orangnya, bukan produknya.",
      "guidance1": "Kenal pasti kesukaran atau keperluan harian terlebih dahulu.",
      "guidance2": "Pertimbangkan sama ada individu tersebut boleh menggunakan peralatan dengan selesa.",
      "guidance3": "Jika sesuai, dapatkan nasihat daripada profesional penjagaan kesihatan yang berkelayakan.",
      "boundaryBoxTitle": "Maklumat & Navigasi Sahaja",
      "boundaryBoxText": "Dementia Care Connect menyediakan maklumat praktikal dan pautan ke sumber luaran yang berkaitan. Ia tidak mempreskripsikan peralatan, menyediakan penilaian klinikal atau menjamin produk atau pembekal pihak ketiga.",
      "safetyNoticeTitle": "Peringatan Keselamatan Praktikal",
      "safetyNoticeText": "Sebelum membeli atau memasang peralatan bantuan, pertimbangkan untuk berunding dengan juruterapi cara kerja atau pakar perubatan bagi memastikan ia sesuai dengan keperluan individu.",
      "noResults": "Tiada alat bantuan peralatan yang sepadan dengan kriteria anda."
    },
    "resourceFinderPage": {
      "kicker": "Cari Bantuan & Sokongan",
      "title": "Pencari Sumber",
      "subtitle": "Cari penjagaan kesihatan, perkhidmatan sokongan, bantuan kerajaan dan peralatan bantuan yang relevan berdasarkan situasi anda.",
      "notSureTitle": "Tidak pasti di mana",
      "notSureTitleEm": "untuk bermula?",
      "notSureDesc": "Jawab tiga soalan mudah dan kami akan membimbing anda ke bahagian yang paling relevan atau sumber yang tersedia.",
      "startBtn": "Mula mencari sokongan",
      "step1Progress": "Keperluan anda",
      "step2Progress": "Jenis sokongan",
      "step3Progress": "Lokasi",
      "step1Title": "Apakah bantuan yang anda perlukan?",
      "step2Title": "Tapis mengikut jenis perkhidmatan dan lokasi",
      "needs": [
        {
          "id": "healthcare",
          "number": "01",
          "title": "Penilaian & Penjagaan Kesihatan",
          "description": "Saya bimbang tentang perubahan ingatan, gejala atau ingin mendapatkan penilaian."
        },
        {
          "id": "services",
          "number": "02",
          "title": "Perkhidmatan Sokongan",
          "description": "Saya mencari sokongan praktikal atau berasaskan komuniti."
        },
        {
          "id": "financial",
          "number": "03",
          "title": "Kerajaan & Kewangan",
          "description": "Saya memerlukan maklumat mengenai program rasmi atau bantuan kewangan."
        },
        {
          "id": "equipment",
          "number": "04",
          "title": "Peralatan & Alat Bantuan Praktikal",
          "description": "Saya mencari peralatan, peringatan atau alat bantuan sokongan."
        }
      ],
      "selectNeedBtn": "Pilih",
      "youSelected": "Anda memilih",
      "step2Heading": "Apakah jenis sokongan yang anda cari?",
      "back": "← Kembali",
      "finalQuestion": "Soalan terakhir",
      "step3Heading": "Di manakah anda mencari sokongan?",
      "step3Desc": "Pilih lokasi yang paling dekat. Anda juga boleh mencari di seluruh Sarawak.",
      "findResourcesBtn": "Cari sumber saya",
      "yourJourney": "Perjalanan anda",
      "startAgain": "Mula semula",
      "yourResults": "Hasil carian anda",
      "resultsHeading": "Inilah laluan yang boleh anda tuju seterusnya.",
      "resultsDesc": "Hasil ini berdasarkan pilihan yang anda buat di atas.",
      "pathwayLabel": "laluan",
      "resourceLabel": "sumber",
      "resourcesLabel": "sumber",
      "recommendedStep": "Langkah seterusnya yang disyorkan",
      "healthcarePathwayTitle": "Penilaian & Penjagaan Kesihatan",
      "healthcareResultDesc": "Ikuti laluan penilaian untuk bersedia menghadiri temu janji, fahami laluan penjagaan kesihatan kerajaan dan swasta, serta cari maklumat penyedia.",
      "viewPathway": "Lihat laluan",
      "verified": "Disahkan",
      "pendingVerification": "Menunggu pengesahan",
      "viewDetails": "Lihat butiran",
      "emptyTitle": "Tiada sumber sepadan yang tersedia lagi.",
      "emptyDesc": "Direktori pada masa ini tidak mengandungi rekod disahkan yang sepadan untuk gabungan ini.",
      "tryAnotherSearch": "Cuba carian lain",
      "systemEyebrow": "Satu sumber maklumat",
      "systemTitle": "Direktori masuk.\nJawapan relevan keluar.",
      "systemDesc": "Pencari Sumber tidak menyimpan pangkalan data penyedia yang berasingan. Ia membantu pengguna menavigasi maklumat yang diuruskan merentas bahagian sokongan yang berkaitan.",
      "systemStep1Title": "Pentadbir menguruskan sumber",
      "systemStep1Desc": "Rekod ditambah, dikemas kini dan disemak secara berpusat.",
      "systemStep2Title": "Pencari Sumber menapisnya",
      "systemStep2Desc": "Pilihan pengguna menentukan maklumat mana yang paling relevan.",
      "systemStep3Title": "Pengguna mencapai bahagian yang betul",
      "systemStep3Desc": "Pengguna boleh meneruskan ke maklumat disahkan yang berkaitan atau kenalan luaran.",
      "boundaryBoxTitle": "Maklumat & Navigasi Sahaja",
      "boundaryBoxText": "Dementia Care Connect menyediakan maklumat, navigasi dan sambungan ke perkhidmatan luaran. Ia tidak menyediakan tempahan temu janji, rujukan perubatan atau perkhidmatan klinikal.",
      "searchPlaceholder": "Cari dalam hasil carian...",
      "allLocations": "Semua lokasi",
      "allTypes": "Semua jenis",
      "resultsCount": "Sumber sepadan dijumpai",
      "noResults": "Tiada sumber dijumpai yang sepadan dengan pilihan anda. Cuba kosongkan penapis.",
      "resetFilters": "Set semula semua penapis"
    },
    "notFound": {
      "title": "Halaman tidak dijumpai",
      "desc": "Halaman yang anda cari mungkin telah berpindah atau tidak wujud lagi.",
      "returnHome": "Kembali ke laman utama"
    },
    "faq": {
      "label": "Soalan Lazim",
      "title": "Soalan yang sering ditanya.",
      "desc": "Dapatkan jawapan pantas bagi soalan lazim mengenai demensia, penyakit Alzheimer, sokongan dan sumber yang tersedia.",
      "reviewedTitle": "Soalan lazim disemak oleh RCBC",
      "items": [
        {
          "id": 1,
          "question": "Apakah itu demensia?",
          "answer": "Demensia ialah istilah umum yang digunakan untuk menggambarkan keadaan yang menjejaskan ingatan, pemikiran, tingkah laku dan keupayaan seseorang untuk menjalankan aktiviti harian."
        },
        {
          "id": 2,
          "question": "Adakah penyakit Alzheimer sama dengan demensia?",
          "answer": "Penyakit Alzheimer adalah keadaan khusus dan merupakan punca paling biasa bagi demensia. Demensia adalah istilah yang lebih luas untuk pelbagai keadaan yang menjejaskan fungsi kognitif."
        },
        {
          "id": 3,
          "question": "Bilakah saya perlu mendapatkan nasihat perubatan?",
          "answer": "Jika anda melihat perubahan berterusan dalam ingatan, pemikiran, tingkah laku atau fungsi harian, pertimbangkan untuk bercakap dengan pakar kesihatan untuk penilaian dan bimbingan yang sewajarnya."
        },
        {
          "id": 4,
          "question": "Di manakah penjaga boleh mendapatkan sokongan?",
          "answer": "Penjaga boleh meneroka bahagian Sokongan Penjaga dan Cari Bantuan untuk panduan praktikal, sumber penjagaan kesihatan dan maklumat sokongan komuniti."
        },
        {
          "id": 5,
          "question": "Bagaimanakah saya boleh mencari latihan dan acara yang akan datang?",
          "answer": "Acara, bengkel dan sesi pendidikan yang diketuai oleh Jurulatih Bertauliah boleh didapati di bahagian Pembelajaran & Acara."
        }
      ]
    },
    "publishedRecords": {
      "title": "Rekod diterbitkan RCBC",
      "language": "Bahasa",
      "allLanguages": "Semua bahasa",
      "visitResource": "Layari sumber",
      "sourceReference": "Rujukan sumber",
      "phone": "Telefon:",
      "email": "E-mel:",
      "openingHours": "Waktu operasi:",
      "eligibility": "Kelayakan:",
      "fees": "Yuran:",
      "acceptingVolunteers": "Menerima sukarelawan:",
      "source": "Sumber:",
      "lastReviewed": "Terakhir disemak:",
      "reviewPending": "Semakan belum selesai. Sahkan butiran semasa dengan organisasi berkenaan."
    },
    "projectServices": {
      "verifyTitle": "Sahkan sijil DCS",
      "unsubscribeTitle": "Batal langganan kemas kini",
      "subscribeTitle": "Dapatkan Kemas Kini",
      "nameOnCertificate": "Nama pada sijil",
      "name": "Nama",
      "certificateRef": "Rujukan sijil",
      "email": "E-mel",
      "city": "Bandar",
      "state": "Negeri",
      "preferredLanguage": "Bahasa pilihan",
      "langOptions": [
        "English",
        "Bahasa Malaysia",
        "Chinese"
      ],
      "consentInfo": "Terima kemas kini dan peringatan mengenai webinar, seminar, pendidikan dan aktiviti projek yang akan datang. RCBC menyimpan nama, e-mel, kawasan, bahasa dan persetujuan anda untuk tujuan ini. Tiada akaun awam dicipta. Setiap peringatan mengandungi pautan berhenti melanggan. Hubungi RCBC melalui halaman Hubungi untuk pembetulan atau pemadaman.",
      "consentCheckbox": "Saya bersetuju menerima kemas kini projek daripada RCBC melalui e-mel.",
      "nameHelp": "Masukkan nama anda. Contoh: Alex Tan.",
      "emailHelp": "Masukkan alamat e-mel untuk menerima kemas kini. Contoh: name@example.org.",
      "countryHelp": "Masukkan negara anda. Contoh: Malaysia.",
      "stateHelp": "Masukkan negeri, wilayah atau rantau anda. Contoh: Sarawak.",
      "cityHelp": "Masukkan bandar atau pekan anda. Contoh: Kuching.",
      "consentHelp": "Tandakan kotak ini jika anda bersetuju untuk menerima kemas kini projek melalui e-mel.",
      "wait": "Sila tunggu...",
      "verifyBtn": "Sahkan sijil",
      "unsubscribeBtn": "Sahkan batal langganan",
      "subscribeBtn": "Langgan",
      "certFound": "Sijil yang sepadan ditemui.",
      "certNotFound": "Tiada padanan sijil dipersetujui ditemui. Sila semak butiran dengan RCBC.",
      "unsubscribedMsg": "Anda telah berhenti melanggan.",
      "saveUnsubscribe": "Simpan",
      "unsubscribeLink": "pautan berhenti melanggan",
      "manageSubscription": "anda untuk mengurus langganan ini.",
      "certScopeNotice": "Pengesahan hanya mengesahkan penyiapan program yang dinyatakan."
    }
  },
  "zh": {
    "header": {
      "topBar": "失智症与阿尔茨海默病资讯与关怀支持",
      "search": "搜索",
      "getSupport": "获取支持",
      "home": "首页",
      "overview": "概览",
      "menu": {
        "understand": "认识失智症",
        "whatIsDementia": "什么是失智症？",
        "alzheimers": "阿尔茨海默病",
        "signsChanges": "早期征兆与变化",
        "whyChangesMatter": "为何这些变化至关重要",
        "medicalAdvice": "何时寻求医疗建议",
        "healthyAgeing": "健康老龄化与降低风险",
        "findHelp": "寻求帮助与支持",
        "startWhereYouAre": "从您目前的状况开始",
        "assessmentHealthcare": "评估与医疗关怀",
        "supportServices": "支持服务名录",
        "govtFinancial": "政府与财务援助资源",
        "equipmentPractical": "辅助器材与实用资源",
        "resourceFinder": "资源查找器",
        "caregiverSupport": "照护者支持",
        "caregiverGuidance": "照护者指南",
        "caregiverTraining": "照护者培训",
        "certVerification": "证书核验",
        "supportGroups": "互助小组",
        "volunteer": "志愿参与",
        "learnEvents": "学习与活动",
        "onlineEducation": "线上教育",
        "physicalEducation": "线下课程",
        "events": "社区活动",
        "certifiedTrainers": "认证培训师",
        "upcomingCalendar": "近期日程日历",
        "aboutUs": "关于我们",
        "aboutProject": "关于本项目",
        "locations": "服务据点",
        "contactUs": "联系我们",
        "supportProject": "支持本项目"
      },
      "hubTitle": "失智症关怀中心",
      "hubSubtitle": "支持 • 学习 • 联结"
    },
    "footer": {
      "eyebrow": "RCBC HOPE CARE",
      "title": "阿尔茨海默病照护",
      "desc": "为失智症患者、照护者及家庭提供失智症资讯、实用资源与指引。",
      "initiative": "民都鲁中区扶轮社（RCBC）发起的项目。",
      "explore": "浏览",
      "about": "关于",
      "stayUpdated": "保持关注",
      "getUpdated": "获取最新消息",
      "stayUpdatedDesc": "通过电子邮件接收网络研讨会、教育、培训及项目活动的最新消息。",
      "rights": "民都鲁中区扶轮社（RCBC）。版权所有。",
      "privacy": "隐私政策",
      "terms": "使用条款",
      "adminAccess": "管理员登录"
    },
    "search": {
      "label": "搜索",
      "heading": "您在寻找什么？",
      "placeholder": "尝试输入“照护者”、“阿尔茨海默病”或“活动”",
      "clear": "清除",
      "popular": "热门搜索",
      "results": "条结果",
      "result": "条结果",
      "noResults": "未找到相关结果",
      "noResultsDesc": "尝试使用其他关键词搜索，例如“失智症”、“照护”、“医生”或“活动”。",
      "tagDementia": "失智症",
      "tagCaregiver": "照护者支持",
      "tagHealthcare": "医疗资源",
      "tagEvents": "活动与讲座"
    },
    "home": {
      "eyebrow": "民都鲁中央扶轮社 (RCBC) 阿尔茨海默病关爱项目",
      "title": "失智关怀连线",
      "phase": "第二阶段",
      "phaseTheme": "迈向数字化",
      "projectTheme": "读懂失落的记忆碎片",
      "description": "为失智症患者、家庭、照护者及广大社区提供清晰的资讯、切实的关怀支持与学习资源。",
      "findPath": "探索您的途径",
      "understandDementia": "认识失智症",
      "notSure": "不确定从哪里开始？",
      "tellUs": "告诉我们您的来访需求 →",
      "pathwaysSectionNum": "02",
      "pathwaysSectionLabel": "您的需求是什么？",
      "pathwaysHeading": "告诉我们您的所需。",
      "pathwaysSubheading": "选择最符合您今天访问失智关怀连线目的的途径。",
      "pathway1": {
        "number": "01",
        "title": "我想了解失智症",
        "desc": "认识失智症、阿尔茨海默病、早期迹象、何时需要警惕，以及通过健康活跃的生活方式维护大脑健康。",
        "link": "认识失智症"
      },
      "pathway2": {
        "number": "02",
        "title": "我需要寻求帮助与支持",
        "desc": "察觉变化或确诊后的应对步骤；医疗评估通道、支持服务名录、政府及财务援助以及实用照护器材。",
        "link": "寻求帮助与支持"
      },
      "pathway3": {
        "number": "03",
        "title": "我是失智症患者或正在照顾他人",
        "desc": "照护者实用指引、照护技能培训、同伴互助支持小组及相关照护资源。",
        "link": "照护者支持"
      },
      "pathway4": {
        "number": "04",
        "title": "我想参与学习或社区活动",
        "desc": "专业培训、线上研讨会、社区线下活动、学习资料库及参与渠道。",
        "link": "学习与活动"
      },
      "pathwaysNote": "不确定哪条途径最适合您？从最贴近您当下需求的选项开始即可。"
    },
    "understandDementia": {
      "eyebrow": "认识失智症",
      "title": "认识失智症",
      "lead": "了解失智症、留心早期变化，并掌握促进大脑健康与生活福祉的方法。",
      "exploreEarly": "探索早期迹象",
      "healthyActive": "健康生活",
      "keyPoints": "核心要点",
      "keyPointsList": [
        "失智症并不是正常衰老的一部分。",
        "多种不同的脑部病变都可能引发失智症状。",
        "专业医疗人员能够帮助评估记忆力或思维能力的改变。"
      ],
      "onPage": "本页导航",
      "overview": "概述",
      "earlySigns": "早期征兆",
      "faq": "常见疑问",
      "basics": "基础知识",
      "whatIs": "什么是失智症？",
      "overviewIntro": "失智症用于描述影响记忆、思考、言语沟通和日常活动能力的一系列症状。",
      "overviewCards": [
        {
          "title": "认识失智症",
          "text": "失智症是一个总称，指因各种脑部病变引起的一组症状统称。"
        },
        {
          "title": "阿尔茨海默病",
          "text": "阿尔茨海默病是导致失智症最常见的一种病因。"
        },
        {
          "title": "因人而异的表现",
          "text": "每个人的症状特点和病程发展速度各不相同。"
        }
      ],
      "overviewDetails": [
        "失智症并非单一疾病。它描述了一组影响记忆力、逻辑推理、语言理解以及处理日常事务能力的症状。多种潜在病因都可能导致这些改变。若有持续担忧，医疗专业人员可协助查明原因。",
        "阿尔茨海默病是导致失智症的常见病因，但这两种称谓不可混为一谈。它通常呈渐进式发展，随时间推移可能逐渐影响记忆、沟通及自理能力。及早评估有助于个人与家庭提早规划。",
        "失智症对每个人的影响各不相同。变化的类型、发展节奏和所需的支持各异。倾听当事人的心声、尊重其个人意愿，并量身调整照护方式至关重要。"
      ],
      "youngerOnset": "早发型失智症：",
      "youngerText": "失智症有时也会影响65岁以下的人群。",
      "signsEyebrow": "辨识改变",
      "signsTitle": "早期迹象与日常变化",
      "signsIntro": "偶尔忘事很常见。但如果变化持续存在并开始干扰日常生活，就应当接受专业医学评估。",
      "comparisonLabel": "日常正常遗忘与值得关注的异常变化对比",
      "comparisonHead": [
        "常见的日常健忘",
        "值得与专业医生沟通的变化"
      ],
      "comparison": [
        [
          "偶尔一时想不起名字",
          "频繁忘记刚得知的新信息"
        ],
        [
          "有时放错随身物品",
          "反复丢失物品且无法循原路回想找回"
        ],
        [
          "偶尔在新事务上需要指引",
          "难以完成多年熟悉的日常事务"
        ],
        [
          "偶尔记不清今天是星期几",
          "经常对时间、日期或所在地点感到困惑"
        ]
      ],
      "selfAssessmentEyebrow": "自我反思",
      "selfAssessmentTitle": "留意日常生活中的微小变化",
      "selfAssessmentIntro": "以下问题仅供自我反思参考，不可作为医学测试或临床诊断依据。",
      "questions": [
        "您是否注意到反复出现的记忆力困难？",
        "原本熟悉的事情做起来是否变得明显吃力？",
        "您是否常对时间、日期或身处的地点感到迷茫？",
        "日常沟通中找词困难或表达卡顿的情况是否更加频繁？"
      ],
      "options": [
        "从未",
        "有时",
        "经常"
      ],
      "answered": "已回答",
      "viewGuidance": "查看指引建议",
      "answerAll": "请回答所有问题以继续。",
      "resultTitle": "综合建议",
      "considerTitle": "建议咨询医生。",
      "considerText": "若这些改变持续发生或已影响到正常生活，请尽早与专业医疗人员交流。",
      "observeTitle": "多加留意日常变化。",
      "observeText": "建议记录所担忧的具体情况，并在就医时与医生沟通。",
      "wellbeingTitle": "继续保持健康生活。",
      "wellbeingText": "规律的作息与积极的社交联系有助于保持身心健康。若有任何疑虑，随时咨询专业医生。",
      "findHelp": "查找医疗支持",
      "healthcareLink": "医疗资源信息",
      "startAgain": "重新测评",
      "disclaimer": "本问卷不能用于诊断或排除失智症。只有具备资质的专业医护人员才能对症状做出准确评估。",
      "livingEyebrow": "身心福祉",
      "livingTitle": "健康活力生活",
      "livingIntro": "健康的生活习惯能够有力支持整体身心福祉与脑健康。",
      "livingCards": [
        {
          "title": "保持社交联结",
          "items": [
            "多与亲朋好友相聚交谈",
            "参与邻里与社区集体活动"
          ]
        },
        {
          "title": "保持身体活力",
          "items": [
            "选择自己喜爱的适度运动",
            "将肢体活动融入每天日常"
          ]
        },
        {
          "title": "呵护身体健康",
          "items": [
            "定期进行全面健康体检",
            "保障充足睡眠与营养均衡饮食"
          ]
        },
        {
          "title": "坚持活到老学到老",
          "items": [
            "发展新的兴趣爱好",
            "尝试启发大脑思维的益智活动"
          ]
        }
      ],
      "learnTogether": "携手学习与交流",
      "learnTogetherText": "探索适合个人与家庭参与的健康教育与社区活动。",
      "learnEvents": "学习与活动",
      "riskNote": "健康的生活习惯对身心大有裨益，但并不能绝对百分之百杜绝失智症的发生。",
      "faqEyebrow": "热点答疑",
      "faqTitle": "常见疑问解答",
      "faqIntro": "关于失智症与关爱支持的常见问题解答。",
      "faqs": [
        {
          "q": "失智症是衰老的正常自然过程吗？",
          "a": "不是。虽然年龄增长是风险因素之一，但失智症绝对不是正常衰老的必然结果。"
        },
        {
          "q": "失智症和阿尔茨海默病是一回事吗？",
          "a": "不同。阿尔茨海默病是导致失智症最主要的病因之一，此外还有血管性失智症等其他类型。"
        },
        {
          "q": "在线问卷能够确诊失智症吗？",
          "a": "不能。确诊需要合资格的专科医生进行全面的医学与认知临床评估。"
        },
        {
          "q": "如果发现异常变化，我该怎么做？",
          "a": "请尽快咨询医生，尤其是当这些变化持续存在或开始影响日常自理能力时。"
        },
        {
          "q": "照护者可以在哪里获取帮助？",
          "a": "请浏览“寻求帮助与支持”板块，了解社区提供的多项资源与服务项目。"
        }
      ],
      "concerned": "需要更多协助？",
      "visitFindHelp": "获取帮助与支持"
    },
    "learnEvents": {
      "pageInfo": {
        "online-education": {
          "eyebrow": "线上教育",
          "title": "随时随地，循序渐进地学习。",
          "intro": "RCBC 年度网络研讨会系列、认证培训师线上讲座，以及不断丰富的录像、视频与问答知识库资源。",
          "imageAlt": "公众参与在线学习研讨会"
        },
        "physical-education": {
          "eyebrow": "线下培训课程",
          "title": "面向家庭与培训师的面对面实体课程。",
          "intro": "面对面开展的失智症照护系列（DCS）课程——专为家庭照护者、准培训师及未来护理人员量身打造。",
          "imageAlt": "社区成员共同参与实体学习"
        },
        "events": {
          "eyebrow": "社区活动",
          "title": "让失智关怀走进社区的线下聚会与活动。",
          "intro": "在民都鲁、古晋及更广泛地区举办的博览会、座谈交流、公众论坛及各类社区活动。",
          "imageAlt": "社区成员携手支持失智关怀活动"
        },
        "certified-trainers": {
          "eyebrow": "认证培训师",
          "title": "走近传递失智症专业教育的讲师队伍。",
          "intro": "已完成 DCS-TTT 导师培训的认证讲师名录。个人主页展示其证书编号、服务地区、语言及所授课程活动。",
          "imageAlt": "讲师主持社区教育讲座"
        },
        "upcoming-calendar": {
          "eyebrow": "近期日程日历",
          "title": "汇聚所有教育课程与活动的综合日历。",
          "intro": "按类型、形式（线上/线下）、城市与语言检索活动。点击任一日程即可查看完整详情并报名。",
          "imageAlt": "志愿者集聚社区活动现场"
        }
      },
      "exploreText": "探索教育课程与活动",
      "calendarHint": "点击日历上的任一活动，在此处查看完整详情。",
      "all": "全部",
      "allLanguages": "所有语言",
      "allCities": "所有城市",
      "allTypes": "所有类型",
      "allModes": "所有模式",
      "upcoming": "近期活动",
      "completed": "已结束",
      "past": "往期",
      "searchPlaceholder": "搜索活动与课程...",
      "clearFilters": "清空筛选",
      "resetFilters": "重置筛选条件",
      "register": "立即报名",
      "learnMore": "了解详情",
      "details": "查看详情",
      "closeDetails": "关闭详情",
      "activityDetails": "活动详情",
      "date": "日期",
      "time": "时间",
      "mode": "形式",
      "city": "城市",
      "language": "语言",
      "venue": "地点",
      "trainers": "讲师",
      "type": "类型",
      "today": "今天",
      "previousMonth": "上个月",
      "nextMonth": "下个月",
      "page": "第",
      "of": "页，共",
      "previous": "← 上一页",
      "next": "下一页 →",
      "items": "项",
      "item": "项",
      "clickToView": "点击查看详情",
      "rcbcLabel": "RCBC 年度网络研讨会系列",
      "rcbcTitle": "往期与未来公众教育研讨会",
      "rcbcDesc": "RCBC 年度系列线上研讨会向社会公众普及失智症认知。往期录像均妥善归档作为公益学习资源。",
      "ctLabel": "认证培训师线上讲座",
      "ctTitle": "DCS-Family 培训师研讨系列",
      "ctDesc": "专为认证讲师及项目推进贡献者设立的研讨会与技能精进课程。",
      "approvedLabel": "经审核的学习资源",
      "approvedTitle": "精选讲座录像与课件资料库",
      "approvedDesc": "随时浏览往期研讨会录像、教学幻灯片与专题教育资料。",
      "qaLabel": "研讨会问答知识库",
      "qaTitle": "往期研讨会精选热点问答汇总",
      "qaDesc": "查阅由专科医学专家主持的公众及临床讲座问答合集精华。",
      "bannerTitle": "需要紧急照护建议、日间暂托或突发应急援助？",
      "bannerDesc": "独自照护失智症患者有时会令人倍感压力。如果您需要紧急日常照护指导、临时看护喘息支持，或突发无法继续照料的情况：",
      "adfmHelpline": "ADFM 关爱热线",
      "findRespite": "查找暂托与日间照料服务 →",
      "diagnosticAssess": "医疗诊断与认知评估 →",
      "showcaseLabel": "失智症照护系列课程 (DCS)",
      "showcaseTitle": "选择适合您的赋能学习途径",
      "showcaseDesc": "在下方选择您的角色类别，查看量身定制的面授培训课程大纲、排期时间与报名指南。",
      "lookingAhead": "展望未来",
      "upcomingEventsTitle": "近期活动与课程主题",
      "upcomingEventsDesc": "紧扣家庭、照护者与培训师最关切问题而设立的未来课程。",
      "whoDesignedFor": "适合谁参与",
      "corePillars": "核心学习支柱与专业能力",
      "accreditationMilestones": "认证培训师进阶里程碑",
      "programDetailsSchedule": "课程详情与排期日程",
      "nextScheduledDateTime": "下期排期日期与时间",
      "viewInUpcomingCalendar": "在近期日程日历中查看",
      "viewCertifiedTrainers": "查看认证培训师名录",
      "curriculumOverview": "课程大纲概览",
      "requestFacilitator": "申请培训师开展社区讲座 ↗",
      "closeProfile": "关闭个人档案",
      "registerNow": "立即报名 ↗",
      "viewTrainerProfile": "查看讲师主页",
      "whatYouWillLearn": "您将学到什么",
      "suitableFor": "适合对象",
      "speakerTrainer": "讲师 / 培训师",
      "registrationReceived": "已收到报名信息！",
      "closeWindow": "关闭窗口",
      "jumpTo": "快捷跳转至板块：",
      "yearlyCal": "年度活动日程表",
      "communityDial": "社区对话座谈",
      "communityEvents": "社区活动与论坛",
      "dialoguesLabel": "RCBC 阿尔茨海默病座谈系列",
      "dialoguesTitle": "与家庭及社区并肩交流倾听",
      "eventsFinderLabel": "社区活动名录",
      "eventsFinderTitle": "浏览近期与往期社区集会",
      "directoryTitle": "认证讲师名录",
      "directorySub": "在马来西亚全境开展 DCS 课程与公众普及讲座的认证导师队伍。",
      "viewProfile": "查看讲师主页与课程",
      "verifyCertificate": "核验讲师证书",
      "calendarTitle": "全部课程与活动日程",
      "calendarSub": "线上讲座、实体课程与社区集会——一站式日历全览。点击任一活动即可查看详情并报名。",
      "noEventsDay": "该日期暂未安排任何活动日程。",
      "months": [
        "一月",
        "二月",
        "三月",
        "四月",
        "五月",
        "六月",
        "七月",
        "八月",
        "九月",
        "十月",
        "十一月",
        "十二月"
      ],
      "days": [
        "日",
        "一",
        "二",
        "三",
        "四",
        "五",
        "六"
      ],
      "viewEventDetails": "查看活动详情",
      "pressHighlights": "新闻媒体报道",
      "modeLabel": "形式",
      "sessionsLabel": "课时",
      "languageLabel": "语言",
      "locationLabel": "地点",
      "cancel": "取消",
      "activityModal": {
        "title": "活动与课程详情",
        "suitableFor": "适合对象",
        "dateTime": "日期与时间",
        "pastWebinar": "往期讲座",
        "mode": "授课形式",
        "location": "地点",
        "language": "语言",
        "speakerTrainer": "讲师 / 培训师",
        "viewTrainerProfile": "查看讲师主页",
        "whatYouWillLearn": "您将学到什么",
        "viewRecording": "观看录播回放",
        "registerNow": "立即报名",
        "externalTabNote": "在新标签页打开外部报名表格",
        "registrationLinkPending": "报名链接即将上线",
        "online": "线上",
        "physical": "实体",
        "pageOf": "第 {current} 页，共 {total} 页",
        "closeViewer": "关闭图集查看器",
        "prevPage": "上一页",
        "nextPage": "下一页",
        "noResultsFound": "未找到匹配的课程活动",
        "noResultsDesc": "请尝试使用其他关键词搜索，或清除当前筛选条件。",
        "resetFilters": "重置筛选",
        "searchPlaceholder": "按主题或标题搜索..."
      },
      "programModal": {
        "fullName": "姓名 *",
        "fullNamePlaceholder": "例如：黄丽华",
        "phone": "电话 / WhatsApp 号码 *",
        "phonePlaceholder": "例如：+60 12-345 6789",
        "email": "电子邮箱 *",
        "emailPlaceholder": "例： pengguna@contoh.com",
        "role": "身份 / 背景",
        "preferredLanguage": "首选语言",
        "preferredCity": "首选城市 / 培训地点",
        "notes": "特殊需求、照护困难或咨询问题（选填）",
        "notesPlaceholder": "请分享您在照护中遇到的具体困难、饮食需求或无障碍协助请求...",
        "cancel": "取消",
        "submitFamily": "确认报名 DCS-Family 课程",
        "submitTtt": "提交 TTT 培训师申请",
        "submitWaitlist": "加入候补优先名单",
        "scheduledIntake": "开课期次",
        "locationLabel": "培训地点",
        "successTitle": "已收到您的报名信息！",
        "successNote": "我们的社区培训协调员将通过 WhatsApp 或电话与您取得联系，确认课程安排、出席要求及场馆路线。",
        "closeWindow": "关闭窗口",
        "roles": {
          "family": "家庭照护者 / 家属",
          "healthcare": "医护专业人员 / 护士",
          "careWorker": "一线照护人员 / 护理助理",
          "volunteer": "社区志愿者",
          "other": "其他背景"
        },
        "languages": {
          "en": "English",
          "ms": "Bahasa Malaysia",
          "sarawak": "砂拉越马来语 / 本地方言",
          "zh": "中文 / 方言"
        }
      },
      "stageSpecs": {
        "title": "课程详情与排期日程",
        "mode": "形式",
        "sessions": "课时",
        "language": "语言",
        "location": "地点",
        "nextScheduled": "下期排期日期与时间",
        "linkedBadge": "已关联至近期日历活动 #{id}",
        "captions": {
          "family": "由 RCBC 认证培训师面对面小班授课，充满温情与关怀。",
          "ttt": "培训是赋能的途径，认证是造福砂拉越的成果。",
          "careWorker": "掌握临床 BPSD 处理规范、困扰情绪沟通及安全照护技巧。"
        },
        "accreditationSteps": [
          {
            "title": "申请与资质审核",
            "desc": "审核医疗护理、专业教育或资深社区骨干背景。"
          },
          {
            "title": "6天全日制强化核心模块",
            "desc": "深入掌握教材大纲、辅导引导心理学、分期照护要点与执业规范。"
          },
          {
            "title": "导师督导模拟实操试讲",
            "desc": "专家现场督导、同侪实战反馈与严谨的授课表达综合考核。"
          },
          {
            "title": "官方认证与名录公示",
            "desc": "正式授予 RCBC 认证培训师专业资质并在官方专区进行信息收录与公示。"
          }
        ]
      },
      "eventsSection": {
        "roadmapLabel": "年度活动路线图",
        "roadmapHighlights": "核心里程碑与阶段重点",
        "clickFullscreen": "点击查看高清大图",
        "browseSchedule": "浏览下方活动日程安排",
        "communityOutreach": "社区基层外展",
        "outreachTitle": "阿尔茨海默病关怀项目：诗巫第2期 TTT 培训",
        "outreachDesc": "今年五月，我们在诗巫举办的第2期 TTT 培训汇聚了来自加帛、木中和诗巫的各界学员，他们全心投入为期三天的学习、实操与社区服务准备。",
        "outreachDate": "2025年5月16日–18日 · 砂拉越诗巫",
        "photo1Title": "阿尔茨海默病关怀项目 TTT 第2期培训（16/5/25 – 18/5/25）",
        "photo1Desc": "来自加帛、木中和诗巫的学员通过为期三天的系统学习与实操，准备以循证失智照护技能深入基层服务社区。",
        "photo2Title": "持续赋能与深化的照护者支持",
        "photo2Desc": "尽管数月已过，诗巫之行的触动与收获仍在延续——讲师们持续传授知识，照护者获得切实的支撑，整个社区正逐渐敞开怀抱接纳认知症关怀。",
        "viewPhoto": "🔍 查看照片",
        "pillar1Title": "跨省同心：加帛、木中与诗巫",
        "pillar1Desc": "汇集砂拉越各省区骨干学员，三日全程全情投入专业课程、角色扮演互动与基层推广实训。",
        "pillar2Title": "根深叶茂的基层长效关爱",
        "pillar2Desc": "诗巫种下的关怀种子持续生根发芽，培训师热情传递科学护理知识，家庭照护者获得坚实陪伴。",
        "pillar3Title": "生生不息的守护征程",
        "pillar3Desc": "第2期不仅是一次活动，更是我们守护失智家庭长路上的里程碑，持续激励我们携手共建失智友好型社会。",
        "finderLabel": "查找与报名",
        "finderTitle": "探索社区活动与实务工作坊",
        "finderDesc": "筛选全砂拉越的公众对话、区域照护博览、科普工作坊与专题论坛。点击任一卡片即可查看详情或跳转报名。",
        "searchPlaceholder": "按活动名称、场地、城市或主讲人搜索...",
        "eventsFound": "共找到 {count} 场活动",
        "filteringBy": "当前筛选条件：",
        "resetFilters": "重置筛选条件",
        "viewInCalendar": "在近期日程日历中查看",
        "roadmapSubtitle": "社区外展、家庭照护工作坊及公众科普宣教分期规划：",
        "sibuBatch2Title": "阿尔茨海默关怀项目：诗巫第2期培训师实战营 (TTT)",
        "sibuBatch2Desc": "回望五月，我们在诗巫举办的第2期培训师实战营汇聚了来自加帛 (Kapit)、木中 (Betong) 与诗巫 (Sibu) 的热忱学员，他们历经三天沉浸式学习、模拟演练与社区赋能准备。",
        "findRegisterEyebrow": "查找与报名",
        "exploreTitle": "探索社区科普讲座与赋能工作坊",
        "exploreDesc": "筛选遍及砂拉越的公众对话、区域照护博览会、专业培训营与交流论坛。点击卡片可查看课程详情或在线报名。",
        "allCities": "所有城市",
        "allLanguages": "所有语言",
        "all": "全部",
        "upcoming": "近期活动",
        "past": "往期活动",
        "sessionCompleted": "课程已圆满结束",
        "viewDetails": "查看活动详情",
        "noMatchingEvents": "未找到符合条件的活动",
        "noMatchingDesc": "很抱歉，未能检索到符合您当前筛选条件或关键词的活动安排。",
        "clearAllFilters": "清空所有筛选条件",
        "mediaHeadlines": "各大主流媒体深度报道",
        "mediaDesc": "马来西亚各大主要报刊及新闻媒体对扶轮 HopeCare 项目、社区对话会与培训师认证营的权威专题报道。",
        "registerGoogleForm": "通过 Google Form 在线报名 ↗"
      },
      "certifiedTrainersSection": {
        "eyebrow": "RCBC 与 ADFM 联合认证",
        "heroTitlePrefix": "认识您的",
        "heroTitleEm": "专业培训师团队",
        "heroSub": "经失智症关怀系列 (DCS-TTT) 严格认证的资深医护与社区教育导师——将科学实用的护理知识融入每一次互动教学中。",
        "statTrainers": "认证培训师",
        "statAdvisory": "专科顾问导师",
        "statSessions": "已交付场次",
        "clinicalFacilitatorsTitle": "医护专业人员与临床讲师",
        "clinicalFacilitatorsSub": "由 ADFM 权威认证的现职医官与医院医护骨干，面向社区开展 DCS-Family 课程。",
        "viewAllClinical": "查看全部临床讲师 →",
        "advisoryTitle": "ADFM 质控与学术顾问委员会",
        "advisorySub": "资深老年医学专科顾问指导，确保教学大纲严谨性与认证标准规范。",
        "pathwayTitle": "培训师五阶进阶通道",
        "pathwaySub": "从系统掌握医学前沿到深入社区赋能失智家庭的五个核心阶梯：",
        "pathwaySteps": [
          {
            "num": "01",
            "title": "博学笃行",
            "subtitle": "医学基石与病理洞察",
            "desc": "在 ADFM 权威大纲指导下，系统掌握失智各类型病理发展、临床分期及以人为本的照护核心原则。"
          },
          {
            "num": "02",
            "title": "审时度势",
            "subtitle": "受众画像与教案本土化",
            "desc": "精准匹配 DCS 适用模块，结合砂拉越各省区本土语言文化和方言定制通俗易懂的授课演示课件。"
          },
          {
            "num": "03",
            "title": "同理赋能",
            "subtitle": "倾听对话与尊严互动",
            "desc": "营造无评判、充满接纳的温暖课堂氛围，引导家庭照护者倾诉心声，亲手演练居家护理实操技巧。"
          },
          {
            "num": "04",
            "title": "复盘沉淀",
            "subtitle": "学员反馈与成效质控",
            "desc": "细致收集参会评估表，向 RCBC 项目组报备课时，持续复盘提升沟通与辅导表现。"
          },
          {
            "num": "05",
            "title": "长效链接",
            "subtitle": "社区互助与资源引流",
            "desc": "为学员精准对接当地就医通道、家属互助社群与后续讲座，确保漫长照护路上没有家庭孤独前行。"
          }
        ],
        "faqTitle": "常见问题解答",
        "faqSub": "关于认证培训师资质、课程预约及 ADFM 认证标准的常见咨询。",
        "faqs": [
          {
            "q": "认证培训师可以使用本地本土方言进行授课吗？",
            "a": "非常鼓励！培训师可以使用砂拉越马来语、伊班语或当地华语方言授课，但核心医学概念与幻灯片大纲须严格遵循 RCBC 与 ADFM 审核批准的标准体系。"
          },
          {
            "q": "如果学员现场询问个人疾病诊断或用药调整，该如何应对？",
            "a": "社区科普培训必须明确恪守教育属性而非门诊诊断。培训师应专业引导家属前往政府综合诊所或专科老年医学门诊进行规范检查。"
          },
          {
            "q": "培训师如何报备并在本平台发布新的线下工作坊？",
            "a": "持证培训师可登录 RCBC 培训师专区提交计划开展的课程信息，经项目组核准后将自动同步公示在本站“近期日程日历”中。"
          },
          {
            "q": "申请参加 DCS-TTT 培训师实战营需要具备哪些资质？",
            "a": "申请人通常需具备医疗护理从业背景、认证教育工作者或具有长者照护实操经验的资深社区 NGO 骨干，并通过 RCBC 与 ADFM 导师评审委员会的严格遴选。"
          }
        ],
        "categories": {
          "all": "全部类别",
          "medical": "医护专业人员与临床讲师",
          "community": "医疗助理与社区工作者",
          "social": "社工与照护协调员"
        },
        "searchPlaceholder": "按讲师姓名、职务、机构、城市或简介搜索...",
        "facilitatorModal": {
          "baseLocation": "常驻地点",
          "languagesSpoken": "服务语言",
          "adfmAccreditation": "ADFM 认证资质",
          "verifiedPill": "官方认证临床讲师",
          "bioScope": "讲师简介与专业领域",
          "approvedActivities": "已获准讲授课程",
          "contactHeading": "讲师预约与联络咨询",
          "contactIntro": "若您希望邀请该认证讲师前往您所在的省份开展 DCS-Family 课程、企业关怀讲座或社区工作坊：",
          "requestBtn": "申请讲师开展社区讲座 ↗",
          "closeBtn": "关闭个人档案"
        },
        "scopeBoundaryTitle": "认证资质与服务界限声明",
        "scopeBoundaryDesc": "“认证培训师”资质系依据 RCBC 与 ADFM DCS-TTT 社区赋能项目专属授予，仅用于开展基层失智健康科普与照护培训，不构成临床医疗诊断背书或诊疗担保。",
        "verifiedProfiles": "官方认证名录",
        "categoryClinical": "临床医护",
        "categoryAdvisory": "学术顾问",
        "faqsTitle": "培训师常见问答",
        "ctaTitle": "准备好在砂拉越普及失智关怀知识了吗？",
        "ctaSub": "加入我们充满使命感的认证培训师大家庭，或探索最新社区活动日程。",
        "ctaLearnBtn": "了解 DCS-TTT 培训师认证 ↗",
        "ctaEventsBtn": "浏览社区活动日程",
        "clinicalFrontline": "临床一线导师团队",
        "medicalProfessionals": "专科医护人员名录",
        "clinicalFacilitator": "临床认证讲师",
        "clinicalGovernance": "临床质控与学术指导",
        "advisoryBoardBadge": "顾问专家委员会",
        "noFacilitators": "未找到符合您筛选条件的培训导师",
        "frameworkChip": "ADFM 专业资质认证大纲",
        "frameworkTitle": "认证大纲规范与教学指引",
        "frameworkDesc": "严格遵循循证医学规范的认证导师执业守则。点击查看官方指引原件。",
        "adfmPosterTitle": "ADFM 认证培训师官方图鉴",
        "clickHighRes": "点击查看高清大纲与名册图集",
        "facilitatorInfoTitle": "培训师资质准则与执业守则",
        "clickStandards": "点击查阅规范指引与守则标准",
        "pathwaySectionLabel": "培训师五阶进阶通道",
        "quickAnswersLabel": "常见问答与答疑"
      },
      "upcomingCalendarSection": {
        "cancelledMsg": "该活动已取消。",
        "completedMsg": "本次活动已圆满结束。",
        "linkComingSoon": "报名链接即将开放",
        "opensExternal": "打开外部报名表单",
        "moreEventsBadge": "还有 +{count} 场",
        "eventCountLabel": "{count} 场活动",
        "cancelled": "该项活动已取消。",
        "completed": "该期课程活动已圆满结束。",
        "registerExternal": "在新标签页打开外部报名表格",
        "registerLinkSoon": "报名通道即将开放"
      },
      "listView": "列表视图",
      "gridView": "网格视图",
      "online": "线上",
      "physical": "实体",
      "registrationClosed": "报名已截止"
    },
    "caregiverSupport": {
      "eyebrow": "照护者支持",
      "title": "照护者支持与实用指引",
      "lead": "为家庭成员和照护者提供切实可行的建议、多维支持资源、培训机会及同伴社区联结。",
      "caption": "切实照护 • 相互理解 • 共筑更有韧性的社区。",
      "actionsGuidance": "照护者指南",
      "actionsTraining": "照护者培训",
      "startingPointKicker": "选择您的出发点",
      "startingPointHeading": "您今天需要哪种类型的关怀支持？",
      "startingPointSub": "选择一条适宜的途径，学习实用照护技巧、结识同行者，或为社区奉献力量。",
      "exploreSection": "探索本板块",
      "pathways": [
        {
          "number": "01",
          "title": "照护者指南",
          "text": "居家照护失智症亲人的日常实用建议。",
          "target": "guidance"
        },
        {
          "number": "02",
          "title": "照护技能培训",
          "text": "了解 DCS–Family 家庭课程与未来的 DCS–Worker 照护员培训。",
          "target": "training"
        },
        {
          "number": "03",
          "title": "同伴互助小组",
          "text": "按地区、语言和支持重点查找经审核的互助团体。",
          "target": "support-groups"
        },
        {
          "number": "04",
          "title": "志愿参与",
          "text": "发现通过各类公益机构贡献力量的途径。",
          "target": "volunteer"
        }
      ],
      "guidanceKicker": "01 / 实用指引",
      "guidanceTitle": "日常照料与切实支持",
      "guidanceIntro": "选择一个核心主题，了解可根据长辈个性喜好和身体状况灵活变通的照护建议。",
      "guidanceTopics": [
        {
          "id": "home-safety",
          "number": "01",
          "symbol": "⌂",
          "title": "居家安全指南",
          "preview": "让熟悉的生活空间更易走动且更安全。",
          "intro": "对居家环境进行细致调整，能让日常生活更加从容，并有效减少潜在意外危险。",
          "tips": [
            "保持走道光线明亮充足，移走易滑地毯、杂物与拖拽电线。",
            "在常用门和储物柜上张贴清晰易辨的文字标识或示意图。",
            "将药品、清洁溶剂及其他危险物品妥善存放在安全位置。",
            "定期与医生或职业治疗师讨论长者随着病程变化的安全需求。"
          ]
        },
        {
          "id": "daily-care",
          "number": "02",
          "symbol": "☀",
          "title": "日常照料",
          "preview": "为日常生活活动建立规律温和的作息支撑。",
          "intro": "规律可循的生活节律能够减轻长者的不安与焦虑，同时尽量维护其自主选择与独立能力。",
          "tips": [
            "在就餐、活动和休息时间上维持稳定熟悉的日常节奏。",
            "将繁琐的日常事务拆解为清晰的步骤，并预留充裕时间。",
            "提供简单明确的选择，鼓励长者做他们力所能及的事情。",
            "若在进食、吞咽、走动或个人卫生方面出现新困难，应向专业人员咨询。"
          ]
        },
        {
          "id": "communication",
          "number": "03",
          "symbol": "“",
          "title": "沟通技巧",
          "preview": "以耐心、清晰和尊重的态度保持温情连接。",
          "intro": "随着病情变化沟通方式可能会有所不同。平心静气的态度能让交流更加顺畅自然。",
          "tips": [
            "先引起对方注意，在舒适的前提下保持眼神接触，语调温和。",
            "使用简短清晰的句子，一次只提一个问题，避免信息过载。",
            "留出足够的理解和回应时间，不催促进度，不频频纠错。",
            "多留意面部神情、肢体手势和其他非语言情绪信号。"
          ]
        },
        {
          "id": "behaviour",
          "number": "04",
          "symbol": "↝",
          "title": "应对行为改变",
          "preview": "当长者的需要或情绪发生变化时，给予支持与理解。",
          "intro": "行为上的改变往往是长者表达身体不适、困惑不安或未被满足需求的一种方式。",
          "tips": [
            "保持冷静，排查噪音、过度疲劳、身体疼痛或环境不适等潜在诱因。",
            "寻找诱发规律，在可能的情况下适度调整居家环境或日程安排。",
            "在长者情绪焦虑或困惑时给予安抚，切忌与对方争辩。",
            "若行为发生突发性或剧烈变化，应尽快寻求专业医疗评估。"
          ]
        },
        {
          "id": "activities",
          "number": "05",
          "symbol": "✦",
          "title": "居家活动",
          "preview": "让有意义的兴趣爱好继续融入长者的日常生活。",
          "intro": "愉悦温馨的日常互动能够维系情感纽带，提升长者的自信心与价值感。",
          "tips": [
            "挑选契合长者过往兴趣和目前能力的活动内容。",
            "播放熟悉怀旧的音乐、翻阅老照片、打理花草或分担简单家务。",
            "适度简化活动形式，重在过程中的快乐与陪伴，而非完成质量。",
            "合理穿插休息放松时间，避免精力耗尽。"
          ]
        },
        {
          "id": "self-care",
          "number": "06",
          "symbol": "♡",
          "title": "照护者自我关怀",
          "preview": "在悉心照护他人的同时，也请呵护好自己的身心健康。",
          "intro": "照护者同样需要被理解、休息和关爱。主动寻求支持是长期可持续关怀的基石。",
          "tips": [
            "为规律饮食、充足睡眠、身体活动和个人喜好留出专属时间。",
            "尽可能与值得信赖的家人、朋友分担具体的照护事务。",
            "与朋友、家人或照护者互助群倾诉心声，排解身心压力。",
            "当照护负担过重时，及时了解并寻求喘息服务或专业支持。"
          ]
        }
      ],
      "topics": {
        "communication": {
          "title": "温暖沟通与情感联结",
          "preview": "吐字清晰、耐心倾听并给予安抚与安全感"
        },
        "routine": {
          "title": "生活作息与充实活动",
          "preview": "规律作息、熟悉的环境与鼓励长辈保持自理能力"
        },
        "environment": {
          "title": "安全便利的居家环境",
          "preview": "充足照明、排查摔倒隐患与井然有序的物品归置"
        },
        "wellbeing": {
          "title": "照护者身心关爱与防倦怠",
          "preview": "适当休息、树立边界并欣然接纳外界的援手"
        }
      },
      "supportGroupsKicker": "02 / 互助小组",
      "supportGroupsTitle": "同伴互助带来温暖改变",
      "supportGroupsIntro": "寻找契合您的地理位置、语言习惯和具体支持需求的公益组织及互助小组。",
      "trainingKicker": "03 / 培训课程",
      "trainingTitle": "失智症照护赋能培训",
      "trainingIntro": "为家庭照护者、准护理员及社区志愿者设立的实用技能课程与工作坊。",
      "volunteerKicker": "04 / 志愿参与",
      "volunteerTitle": "支持本项目",
      "volunteerIntro": "奉献您的时间、专业技能与仁爱之心，赋能失智症家庭，温暖同行。",
      "verificationKicker": "证书核验",
      "verificationTitle": "DCS 证书真伪核验",
      "verificationIntro": "查验本项目与 ADFM 联合签发的失智症照护证书真实性。",
      "verifyCertBtn": "核验 DCS 证书",
      "searchPlaceholder": "按机构名称、城市或关键词搜索...",
      "filterCity": "所有城市",
      "filterLanguage": "所有语言",
      "filterFocus": "所有支持重点",
      "clearFilters": "清除全部筛选",
      "noGroups": "暂无符合当前筛选条件的互助组织。",
      "careGuideLabel": "照护指南",
      "startingPointsTitle": "实用的切入点",
      "guidanceDisclaimer": "因人而异。请根据长者的实际情况调整这些通用建议，必要时咨询合格专业人员。",
      "crosslinkTitle": "需要专业服务或实用辅具？",
      "crosslinkText": "医疗评估、暂托照护、安老机构及器材辅具名录均收录在“寻求帮助与支持”板块。",
      "crosslinkBtn": "前往寻求帮助与支持",
      "currentProgram": "当前开展课程",
      "step1": "第 01 步",
      "step2": "第 02 步",
      "dcsFamilyTitle": "DCS–Family",
      "dcsFamilyDesc": "专为照料自家亲属的家庭成员及个人量身设计。",
      "dcsFamilyBullets": [
        "家庭照护的实用认知与照护技能",
        "按课程要求修毕颁发结业证书",
        "依据相关课程安排提供持续专业发展 (CPD) 学分"
      ],
      "dcsFamilyFootnote": "此课程不属于专业护工执业资格。",
      "viewClasses": "查看近期开课日程",
      "plannedFuture": "未来规划课程",
      "dcsWorkerTitle": "DCS–Worker",
      "dcsWorkerDesc": "为有志于发展专业照料他人技能的人士设立的进阶课程。",
      "dcsWorkerBullets": [
        "须先完成 DCS–Family 课程",
        "更加着重于实际动手的照护实操技能",
        "按课程要求及安排颁发证书与 CPD 学分"
      ],
      "dcsWorkerFootnote": "DCS–Worker 目前尚未正式列为开放报名课程。",
      "learningPathway": "学习途径",
      "futureTag": "(未来规划)",
      "checkCertEyebrow": "证书核验",
      "checkCertTitle": "核验 DCS 证书",
      "checkCertDesc": "规划中的核验系统将通过学员姓名与证书编号进行查验。为保护隐私，仅展示受限的关键证书详情。",
      "certNotYetAvailable": "功能准备中：",
      "certWarningText": "证书核验需要连接已授权的官方证书数据库。目前请勿在此输入个人或证书信息。",
      "plannedFeature": "规划中的功能",
      "participantName": "学员姓名",
      "nameOnCert": "证书上的姓名",
      "certNumber": "证书编号",
      "verificationSoon": "核验系统即将上线",
      "certFutureResults": "未来展示结果：脱敏姓名（视情况）、课程名称、所在城市、年份及状态。",
      "certDisclaimer": "证书核验仅用于确认其是否完成所载明的 DCS 培训课程，不代表专业执业许可、雇佣背书、服务质量保证或 RCBC 的排他推荐。",
      "findSupportGroup": "查找互助小组",
      "searchApproved": "检索经审核的互助组织名录。",
      "listingsCount": "个机构",
      "cityLocation": "城市 / 地区",
      "cityPlaceholder": "例如：古晋",
      "allLanguages": "所有语言",
      "allFocus": "所有关注领域",
      "acceptingVolunteers": "仅显示招募志愿者的机构",
      "reviewedListing": "经审核的机构",
      "emptyComingSoon": "经审核的互助机构名录即将上线",
      "emptyNoMatch": "未找到符合这些筛选条件的互助组织",
      "emptyComingSoonDesc": "经审核名录目前正在整理录入中。此处为真实名录展示版面，绝非虚构编造的信息。",
      "emptyNoMatchDesc": "尝试选择其他城市、语言或关注重点，或清除筛选条件。",
      "resetSearch": "重置搜索 →",
      "partOfGroup": "您是互助小组或非政府组织成员吗？",
      "partOfGroupDesc": "各类组织可联系项目组申请收录。所有提交信息均需经过审核并获得管理员批准后方可发布。",
      "contactTeam": "联系项目组 →",
      "groupDisclaimer": "经审核名录表明其基本信息已符合平台收录标准。列入名录并不代表 RCBC 对该机构进行背书、推荐或担保。",
      "volunteerHeader": "加入组织开展志愿服务",
      "volunteerTypes": [
        {
          "title": "同伴互助小组",
          "description": "协助社区互助小组组织温馨包容的聚会与情感交流活动。"
        },
        {
          "title": "注册非政府组织 (NGO)",
          "description": "参与科普宣传、教育讲座以及全社区范围的关爱倡议。"
        },
        {
          "title": "安老院与日间关怀中心",
          "description": "参与直接招募社区志愿者的机构所提供的陪伴与支持项目。"
        },
        {
          "title": "其他经审核的公益伙伴",
          "description": "与经失智关怀连线平台核实的社区机构携手开展公益行动。"
        }
      ],
      "volunteerSteps": [
        "寻找感兴趣的合作机构或志愿服务项目。",
        "直接联系接纳志愿者的机构或提交志愿意向申请。",
        "由受援机构统一负责志愿者面试筛选、服务安排、岗前培训与日常督导。"
      ],
      "findVolunteerGroupsBtn": "查找招募志愿者的机构 →",
      "volunteerSmallText": "机构与专业服务名录收录在",
      "beforeYouVolunteer": "志愿参与须知",
      "volunteerTerms": [
        "志愿服务属于无偿公益性质。除与具体机构另有约定外，个人开支由本人自行承担，RCBC 不承担相关费用。",
        "接收机构独立负责志愿者的背景审核、上岗培训、安全规程及岗位适任性评估。",
        "在申请时，您可能需要提供联系方式、常住区域、掌握语言、兴趣特长、可服务时段及基本身体状况声明。",
        "RCBC 不通过本平台直接聘用、指派或支付志愿者报酬，亦不提供私人一对一住家护工撮合服务。"
      ],
      "stillLookingEyebrow": "还在寻找其他资讯？",
      "stillLookingTitle": "关爱支持是携手同行的旅程。",
      "stillLookingDesc": "探索专业服务、实用器材及更多学习资源，或随时与项目团队取得联系。",
      "findHelpBtn": "前往寻求帮助与支持 →",
      "contactUsBtn": "联系我们 →",
      "pathwayCards": [
        {
          "number": "01",
          "title": "照护者实用指南",
          "text": "为居家照护失智长者提供切实可行的日常建议与应对策略。",
          "target": "guidance"
        },
        {
          "number": "02",
          "title": "照护者专业培训",
          "text": "了解 DCS–Family 亲友培训课程及未来的 DCS–Worker 照护员赋能通道。",
          "target": "training"
        },
        {
          "number": "03",
          "title": "互助与支持小组",
          "text": "按地区、语言和关怀方向查找经过审核的社区支持小组。",
          "target": "support-groups"
        },
        {
          "number": "04",
          "title": "志愿服务与参与",
          "text": "探索通过社区慈善组织与伙伴机构参与关怀行动的方式。",
          "target": "volunteer"
        }
      ]
    },
    "aboutProject": {
      "kicker": "关于本项目",
      "project": "民都鲁中央扶轮社 (RCBC) 阿尔茨海默病关爱项目",
      "theme": "读懂失落的记忆碎片",
      "onPage": "本页导航",
      "projectOverview": "项目概览",
      "ourMission": "使命与愿景",
      "ourJourney": "发展历程",
      "organiser": "主办单位",
      "strategicPartner": "战略合作伙伴",
      "projectAdvisors": "专家顾问",
      "supportedBy": "特别支持机构",
      "acknowledgements": "特别鸣谢",
      "dccIs": "失智关怀连线是",
      "dccIsNot": "失智关怀连线不是",
      "mission": "使命",
      "vision": "愿景",
      "currentPhase": "当前阶段",
      "overviewIntro": "阿尔茨海默病关爱计划是由民都鲁中央扶轮社 (RCBC) 主办的一项持续性社区关怀倡议。旨在帮助公众加深对失智症的认识，增强照护知识，并让可靠的关爱支持更加容易获得。",
      "overviewPlatform": "失智关怀连线是本项目的第二阶段（迈向数字化）：一个帮助公众了解、学习、找准方向并连接相关资讯、教育和多维支持的一站式平台。",
      "isItems": [
        "资讯整合、公众教育、路径指引与连接平台",
        "后续应对步骤与外部通道指引",
        "帮助您快速定位资源的分类名录"
      ],
      "isNotItems": [
        "临床诊断、专科咨询、医疗方案或医疗转诊",
        "就医预约挂号平台，亦非紧急急救热线",
        "对外部第三方的绝对担保或排他性推荐"
      ],
      "missionText": "提高公众对失智症的理解，充实照护知识与专业人才储备，让可靠的资讯、健康教育和支持途径更容易被发现与获取。",
      "visionText": "建设一个更具失智包容性与关爱情怀的社区，让长者与家庭都能满怀信心地理解、做好准备、获得支持并从容应对失智旅程。",
      "journeySteps": [
        {
          "phase": "第一阶段",
          "title": "公众认知、健康教育与人才储备",
          "text": "通过网络研讨会、DCS–Family、DCS–TTT 及相关教育培训，提升公众认知与照护专业技能。"
        },
        {
          "phase": "第二阶段",
          "title": "迈向数字化：失智关怀连线",
          "text": "一站式数字化平台，帮助公众理解认知障碍、学习照护、查找资源与支持通道，并连接相关组织与人士。",
          "current": true
        },
        {
          "phase": "第三阶段",
          "title": "失智症与阿尔茨海默病日间关爱中心",
          "text": "长远发展方向：建立专属的失智症与阿尔茨海默病关爱中心。"
        }
      ],
      "organiserText": "RCBC 负责组织和协调阿尔茨海默病关爱计划的各项工作。",
      "partnerText": "ADFM 是本项目的战略合作伙伴。ADFM 指导 RCBC 获取权威适宜的失智症资讯与公认专业资源。ADFM 履行自身职责，并不负责管理本网站平台。",
      "advisorsRole": "提供专业医疗与学术指导，协助本项目始终紧密贴合准确、严谨且切合本地实际的失智关怀专业资讯。",
      "supportedText": "为本项目提供机构支持、专业指导或社区协作的政府机构、学术团体及各类组织。",
      "supportedPending": "特别支持机构将在获得 RCBC 正式确认后在此公布。",
      "ackIntro": "我们衷心感谢每一位为本项目贡献力量的伙伴。鸣谢名录列明了各位贡献者在各个阶段或课程中所付出的支持。",
      "ackPending": "待 RCBC 正式确认。",
      "visitRotarySite": "访问扶轮社官方网站",
      "advisorLabel": "项目专家顾问"
    },
    "findHelp": {
      "kicker": "寻求帮助与支持",
      "title": "从您目前的状况开始。",
      "subtitle": "无论您是察觉到身心变化、正在陪伴确诊亲友，还是已经明确了解所需的支持类型，本板块都将指引您迈出最切合实际的下一步。",
      "startingPointKicker": "选择您的出发点",
      "startingPointHeading": "哪种描述最符合您当下的情况？",
      "startingPointSub": "选择最贴近您当下需求的选项。",
      "card1": {
        "number": "01",
        "title": "我对近期的身心变化感到担忧",
        "text": "您可能察觉到了记忆、思维、行为或日常生活的变化，希望了解接下来的应对途径。",
        "link": "前往评估与医疗关怀 →"
      },
      "card2": {
        "number": "02",
        "title": "我或我的家人已被诊断确诊",
        "text": "探索确诊后需要关注的各项领域，并直接前往最相关的支持板块。",
        "link1": "读懂诊断结果",
        "link2": "后续医疗随访",
        "link3": "日常照料与照护指南",
        "link4": "外部支持服务",
        "link5": "政府与财务援助",
        "link6": "实用辅具与器材",
        "link7": "教育与学习资源"
      },
      "card3": {
        "number": "03",
        "title": "我已知晓所需的具体帮助类型",
        "text": "使用“资源查找器”，按需求、支持类型和所在地区快速筛选可用资讯。",
        "link": "打开资源查找器 →"
      },
      "areasKicker": "细分支持领域",
      "areasHeading": "直接探索多维支持。",
      "areas": [
        {
          "num": "01",
          "title": "评估与医疗关怀",
          "text": "就医评估准备、公立与私立就医途径及医疗服务机构。",
          "to": "/find-help/assessment-healthcare"
        },
        {
          "num": "02",
          "title": "支持服务名录",
          "text": "浏览经核实的相关外部专业机构与社区支持服务。",
          "to": "/find-help/support-services"
        },
        {
          "num": "03",
          "title": "政府与财务援助资源",
          "text": "查询官方救助计划、补贴政策与财务援助信息。",
          "to": "/find-help/government-financial"
        },
        {
          "num": "04",
          "title": "辅助器材与实用资源",
          "text": "探索日常生活辅具、提醒工具、行动辅助器具及无障碍科技。",
          "to": "/find-help/equipment-practical"
        },
        {
          "num": "05",
          "title": "资源查找器",
          "text": "根据照护需求、服务类型和地理位置灵活筛选所有资源。",
          "to": "/find-help/resource-finder"
        }
      ],
      "boundaryKicker": "仅提供资讯与导航服务",
      "boundaryHeading": "失智关怀连线助您探寻下一步指引。",
      "boundaryText": "失智关怀连线致力于提供相关外部服务的资讯整理、路径指引与信息联结。平台本身不提供就诊预约挂号、医疗转诊或临床诊疗服务。"
    },
    "contact": {
      "kicker": "阿尔茨海默病关爱计划",
      "title": "联系我们",
      "subtitle": "项目咨询、社区动态与主办方沟通渠道。",
      "projectContact": "阿尔茨海默病关爱计划",
      "projectContactSub": "就教育培训、社区活动、公益合作及平台资源与项目组联系。",
      "projectEmail": "项目官方邮箱",
      "facebookPage": "Facebook 官方主页",
      "messenger": "Facebook Messenger",
      "whatsapp": "加入 WhatsApp 关怀社群",
      "organiser": "主办单位",
      "rcbc": "民都鲁中央扶轮社 (RCBC)",
      "rcbcSub": "失智关怀中心是由 RCBC 主办的阿尔茨海默病关爱计划的核心数字化成果。",
      "officialEmail": "RCBC 官方邮箱",
      "website": "RCBC 官方网站",
      "name": "您的姓名",
      "email": "您的电子邮箱",
      "enquiryType": "咨询性质类别",
      "message": "留言内容",
      "send": "提交留言",
      "success": "感谢您的来信！我们已收到您的留言。",
      "failure": "提交过程中遇到问题，请重试或通过官方邮箱直接联系我们。",
      "boundaryTitle": "我们的服务范围界限",
      "boundaryText": "失智症关怀中心不提供紧急救援、临床医疗诊断或危机干预服务。",
      "boundaryHelp": "如需寻求外部专业机构，请访问",
      "boundaryEvents": "如需报名活动，请前往相关的",
      "required": "(必填)",
      "sending": "正在发送…",
      "retry": "重试提交",
      "privacyNotice": "我们将使用您的姓名、邮箱与留言内容跟进回复您的咨询。请勿在留言中透露个人敏感医疗隐私。",
      "facebookUpdates": "项目最新动态、失智健康科普与活动公告。",
      "messengerSub": "本项目的日常咨询沟通渠道。",
      "whatsappSub": "及时获取项目动态、教育资讯与活动通知。",
      "organiserSub": "用于主办方级别的官方联络咨询。",
      "rcbcFacebook": "RCBC 官方 Facebook 主页"
    },
    "statistics": {
      "kicker": "为什么这很重要？",
      "title": "马来西亚的认知障碍症状况",
      "subtitle": "探索马来西亚与砂拉越关于认知障碍症及人口老龄化的官方权威数据统计。",
      "tabNational": "全国",
      "tabMalaysia": "马来西亚",
      "tabState": "全州",
      "tabSarawak": "砂拉越",
      "tabComparison": "地区对比",
      "tabDistrict": "按县区划分",
      "keyFigure": "核心数据",
      "source": "数据来源",
      "dataYear": "统计年份",
      "lastReviewed": "最后审核",
      "important": "重要说明：",
      "footerNote": "所展示数据均基于为本项目确定的官方权威信息。当有更新的官方数据公布时，数据将适时更新。",
      "learnMore": "什么是失智症？",
      "malaysiaTitle": "的 60 岁及以上马来西亚长者经调查呈认知障碍症疑似比例",
      "malaysiaDesc": "2018 年国家健康与发病率调查 (NHMS) 估计，马来西亚 60 岁及以上人口中有 8.5% 存在疑似失智症。",
      "malaysiaHighlight": "估计 260,345 名 60 岁及以上长者",
      "malaysiaChartLabel": "疑似失智症",
      "malaysiaChartRemainder": "其他 60 岁以上长者",
      "malaysiaNote": "这是通过人群健康调查得出的疑似失智比例，并非经过临床正式确诊的病例总数。",
      "sarawakTitle": "的砂拉越总人口在 2025 年已达 60 岁及以上",
      "sarawakDesc": "2025 年砂拉越约有 333,200 名 60 岁及以上居民，占全州总人口的 13.2%。",
      "sarawakHighlight": "约 333,200 名 60 岁及以上人口",
      "sarawakChartLabel": "60 岁及以上人口",
      "sarawakChartRemainder": "60 岁以下人口",
      "sarawakNote": "此项属于人口老龄化统计指标，不应被解读为砂拉越的失智症患病率。",
      "districtsTitle": "砂拉越 60 岁及以上老年人口占比较高的县区",
      "districtsDesc": "砂拉越官方数据表明，部分地区的长者占该区人口比重十分显著。",
      "districtsCaption": "各县区 60 岁及以上人口占该区总人口比例。",
      "districtsNote": "这些数字反映了特定县区的人口老龄化现状，并不代表失智症患病率。"
    },
    "assessmentHealthcare": {
      "kicker": "寻求帮助与支持",
      "title": "评估与医疗关怀",
      "subtitle": "指导您如何为医学评估做好准备、了解公共与私立医疗选择，并查找相关医疗机构。",
      "journeyTitle1": "提前准备",
      "journeyDesc1": "梳理记录您或家人察觉到的日常记忆与身心变化。",
      "journeyTitle2": "选择就医路径",
      "journeyDesc2": "了解公立政府与私立专科医疗体系的就诊流程。",
      "journeyTitle3": "查找医疗机构",
      "journeyDesc3": "浏览砂拉越各区域的公立医院与专科医疗服务。",
      "journeyTitle4": "持续跟进关怀",
      "journeyDesc4": "评估完成后，结合平台其他资源获取持续照护支持。",
      "prepKicker": "步骤指引与准备",
      "prepHeading": "就诊前如何做好认知记忆评估准备",
      "prepDesc": "在前往诊所或医院就医前，使用这份互动清单梳理记录关键的日常观察。",
      "progressText": "准备清单完成度",
      "completedSuffix": "已完成",
      "items": [
        {
          "id": 1,
          "title": "您注意到的行为变化",
          "description": "记录长辈在记忆力、思维、性格情绪或日常起居方面的显著改变。"
        },
        {
          "id": 2,
          "title": "症状大约何时初次显现",
          "description": "回想并记录大约是在什么时间点最先察觉到这些异常。"
        },
        {
          "id": 3,
          "title": "发生的频率高低",
          "description": "评估这些状况是偶尔出现、频繁发生还是呈现进行性加重。"
        },
        {
          "id": 4,
          "title": "对日常生活的实际影响",
          "description": "观察是否影响到长辈的日常起居、沟通、按时服药、财务处理或出行安全。"
        },
        {
          "id": 5,
          "title": "服药清单与既往健康病历",
          "description": "整理长辈目前服用的所有药物清单以及既往慢性病健康状况。"
        },
        {
          "id": 6,
          "title": "建议由熟悉情况的亲友陪同就医",
          "description": "熟悉长辈生活细节的家人或同住者能向医生提供极具价值的客观观察。"
        }
      ],
      "pathwaysSectionLabel": "医疗就诊途径",
      "pathwaysHeading": "马来西亚就医诊断主要路径",
      "pathwaysTitle": "您可以前往何处进行记忆与认知评估？",
      "pathwaysDesc": "具体路径取决于您的实际情况。前往就诊前，请务必直接联系相关医疗机构确认转诊信要求及预约挂号流程。",
      "govtTab": "政府公立医疗体系路径",
      "privateTab": "私立专科医疗路径",
      "govtIntroSpan": "政府公立路径",
      "govtIntroTitle": "从公共医疗体系开始就诊。",
      "govtIntroText": "前往就医前，建议先向相关政府综合诊所或医院核实具体门诊流程。",
      "govtFlow1Title": "前往政府诊所 (Klinik Kesihatan)",
      "govtFlow1Desc": "向医护人员说明观察到的记忆变化与健康担忧。",
      "govtFlow2Title": "初步健康评估",
      "govtFlow2Desc": "门诊医护人员将进行初步认知评估，并确定是否需要转介。",
      "govtFlow3Title": "转介至专科医院",
      "govtFlow3Desc": "在适宜情况下出具转诊信，转介至老年医学科或脑神经专科。",
      "govtFlow4Title": "专科随访与照护",
      "govtFlow4Desc": "依据评估确诊结果，制定后续门诊随访与照料方案。",
      "privateIntroSpan": "私立专科路径",
      "privateIntroTitle": "直接联系私立专科医院或相关专科医生。",
      "privateIntroText": "各私立医疗机构在专家预约、转诊要求及看诊流程上各有不同。",
      "privateFlow1Title": "选择适宜机构",
      "privateFlow1Desc": "了解并物色适宜的私立医院或相关专科专家门诊。",
      "privateFlow2Title": "联系预约挂号",
      "privateFlow2Desc": "致电咨询专科排班、是否需要引荐信及预约看诊须知。",
      "privateFlow3Title": "按期前往看诊",
      "privateFlow3Desc": "携带整理好的日常观察清单和长辈日常用药及病历。",
      "directoryEyebrow": "医疗服务机构名录",
      "directoryTitle": "砂拉越医院与专科医疗服务。",
      "directoryDesc": "使用筛选器探索公立与私立医疗资源。请务必提前联系院方核实最新服务开放状态。",
      "allLocations": "全部地区",
      "govtAndPrivate": "公立与私立全部",
      "govtOnly": "公立政府机构",
      "privateOnly": "私立医疗机构",
      "providerLabel": "家机构",
      "providersLabel": "家机构",
      "labelAddress": "机构地址",
      "labelPhone": "联系电话",
      "labelSpecialist": "专业科室",
      "labelEmail": "电子邮箱",
      "labelServices": "医疗服务",
      "notListed": "暂未列出",
      "verifiedSource": "✓ 经核实信息源",
      "reviewed": "审核日期：",
      "officialWebsite": "官方网站",
      "relatedKicker": "继续探索",
      "relatedTitle": "您可能需要的其他关怀支持。",
      "cardSupportServicesTitle": "支持服务名录",
      "cardSupportServicesDesc": "浏览社区日间中心、康复护理等外部支持服务。",
      "cardSupportServicesBtn": "探索支持服务 →",
      "cardGovtFinancialTitle": "政府与财务援助",
      "cardGovtFinancialDesc": "查找官方政策援助与家庭经济扶持信息。",
      "cardGovtFinancialBtn": "探索援助资源 →",
      "cardEquipmentTitle": "辅助器材与实用资源",
      "cardEquipmentDesc": "探索日常生活辅具与适老辅助科技产品。",
      "cardEquipmentBtn": "探索辅具器材 →",
      "cardResourceFinderTitle": "资源查找器",
      "cardResourceFinderDesc": "不确定具体需要什么？使用情境导向的资源查找器。",
      "cardResourceFinderBtn": "启动查找器 →",
      "boundaryBoxTitle": "仅提供资讯与导航服务",
      "boundaryBoxText": "失智关怀连线提供外部医疗机构的信息整合与指引，本身不提供疾病诊断、挂号预约、医疗转诊或临床诊疗服务。",
      "boundaryTitle": "医疗声明",
      "boundaryText": "失智关怀连线不提供医疗面诊或直接临床确诊。本页信息仅供协助您更高效地与执业专业医护人员沟通交流。",
      "filterCity": "按城市筛选",
      "filterType": "按医疗路径筛选",
      "all": "全部",
      "searchPlaceholder": "搜索医疗机构或专科...",
      "noProviders": "未找到符合筛选条件的医疗机构。"
    },
    "supportServicesPage": {
      "kicker": "寻求帮助与支持",
      "title": "支持服务名录",
      "subtitle": "按服务类别与地理区域，浏览经核实的日间照料中心、上门护理及社区支持服务机构。",
      "directoryHeading": "查找您所需的支持服务。",
      "directorySub": "按服务类别与地理区域，搜索并筛选经核实的机构。",
      "searchPlaceholder": "按机构名称、城市或服务搜索...",
      "filterService": "服务类别",
      "filterCity": "所在区域",
      "allServices": "所有服务类型",
      "allCities": "所有地区",
      "reset": "重置",
      "showing": "正在显示",
      "serviceLabel": "项服务",
      "servicesLabel": "项服务",
      "labelLocation": "所在地址",
      "labelSpecialist": "专长领域",
      "labelPhone": "联系电话",
      "labelEmail": "电子邮箱",
      "pending": "待定",
      "verified": "已审核",
      "notApproved": "未通过",
      "verificationPending": "待审核核验",
      "lastReviewed": "最近审核：",
      "recordStatus": "记录状态",
      "noResults": "未找到匹配服务",
      "emptyDesc": "尝试更换关键词或清除部分筛选条件。",
      "clearFilters": "清空筛选",
      "categoriesEyebrow": "服务细分类别",
      "categoriesTitle": "您能在这里找到哪些支持？",
      "viewServices": "查看相关服务 →",
      "disclaimerTitle": "名录刊登免责声明",
      "disclaimerText": "失智关怀连线提供外部专业服务的导航与信息整理。名录收录不构成 RCBC 对任何第三方的背书、特别推荐或质量担保。",
      "disclaimerSubText": "机构信息在公开发布前应进行核验并定期开展更新复核。"
    },
    "governmentFinancialPage": {
      "kicker": "寻求帮助与支持",
      "title": "政府与财务援助资源",
      "subtitle": "了解官方政府关怀计划、经济援助申请渠道以及针对长者和照护家庭的相关政策资讯。",
      "boundaryTitle": "仅提供资讯与导航服务",
      "boundaryText": "失智关怀连线本身不发放政府救济福利、财务津贴或援助资金。本页旨在帮助公众理清官方政策并找到负责审核的具体主管政府部门。",
      "findProgrammesTitle": "查找相关扶助政策与官方信息。",
      "findProgrammesSub": "按救助项目、主管机构或扶助类型检索。",
      "searchPlaceholder": "搜索援助计划、负责机构或关键词...",
      "filterCategory": "援助类别",
      "allCategories": "全部资源类别",
      "reset": "重置",
      "showing": "正在显示",
      "resourceLabel": "项资源",
      "resourcesLabel": "项资源",
      "responsibleAgency": "主管政府机构",
      "basicEligibility": "基本申请资格",
      "howToAccess": "申请途径与办理方式",
      "phone": "咨询电话",
      "email": "官方邮箱",
      "officialWebsite": "官方网站",
      "visitOfficial": "访问官方网站 ↗",
      "pending": "待定",
      "verified": "已审核",
      "notApproved": "未通过",
      "verificationPending": "待审核核验",
      "reviewed": "最近审核：",
      "noResults": "未找到匹配的政府资源",
      "emptyDesc": "尝试更换检索关键词或类别筛选。",
      "clearFilters": "清空筛选",
      "howEyebrow": "本板块运作指引",
      "howTitle": "依据官方政策信息，明确下一步申请流程。",
      "step1Title": "定位适宜政策",
      "step1Desc": "根据长者家庭的实际需求，查找适用的扶持计划。",
      "step2Title": "核对准入资格",
      "step2Desc": "在着手申请前，逐条对照官方公布的基本资助条件。",
      "step3Title": "联系官方主管机构",
      "step3Desc": "通过官方公布的电话或网站获取最终政策文件并递交申请。",
      "noticeTitle": "外部政策免责提醒",
      "noticeText": "援助计划的开放名额、申请门槛及终审决策均由负责的主管政府部门或法定外部机构裁定。失智关怀连线仅提供信息指引与办事导航。"
    },
    "equipmentPracticalPage": {
      "kicker": "寻求帮助与支持",
      "title": "辅助器材与实用资源",
      "subtitle": "探索旨在提升安全性、减轻照护负担的实用生活辅具、记忆提示工具及适老化安全设备。",
      "heroCards": [
        {
          "id": "daily",
          "number": "01",
          "title": "日常生活",
          "category": "Daily Living Aids"
        },
        {
          "id": "reminders",
          "number": "02",
          "title": "记忆提醒",
          "category": "Orientation & Reminders"
        },
        {
          "id": "mobility",
          "number": "03",
          "title": "行动辅具",
          "category": "Mobility & Safety Aids"
        }
      ],
      "filterCategory": "类别",
      "allCategories": "全部类别",
      "exploreBtn": "探索实用资源",
      "hoverPause": "悬停暂停轮播",
      "needsEyebrow": "从实际痛点出发",
      "needsTitle": "您希望在日常生活中改善什么？",
      "needsDesc": "选择最贴近您当下所面临日常挑战的生活领域。",
      "need1Title": "日常起居活动",
      "need1Desc": "为穿衣、用餐等常见起居习惯提供省力实用的支持。",
      "need1Btn": "查看生活辅具 →",
      "need2Title": "按时按量服药",
      "need2Desc": "用于分类整理和规律提醒日常服药的实用工具。",
      "need2Btn": "查看服药用具 →",
      "need3Title": "时间与环境定向",
      "need3Desc": "帮助长者辨识日期时间、理清日程作息的提示工具。",
      "need3Btn": "查看定向用具 →",
      "need4Title": "走动与安全出行",
      "need4Desc": "增强平衡感、辅助居家及户外安全移动的辅具设施。",
      "need4Btn": "查看行动辅具 →",
      "browseCategory": "按分类浏览",
      "practicalResources": "实用辅具器材",
      "homeSafetyNoteTitle": "寻找居家安全改造建议？",
      "homeSafetyNoteText": "居家安全改造指南收录在“照护者支持”板块，与本辅具器材名录相互独立。",
      "allResources": "全部辅具资源",
      "explorePracticalOptions": "探索实用辅具方案",
      "categorySingular": "个类别",
      "categoryPlural": "个类别",
      "examples": "常见辅具举例",
      "whereToFind": "在哪里可以购买或租赁？",
      "visitSupplier": "访问供应商网站 ↗",
      "supplierPending": "供应商信息正在核实中",
      "verified": "已审核",
      "verificationPending": "待审核核验",
      "lastReviewed": "最近审核：",
      "guidanceEyebrow": "选购辅具前的重要原则",
      "guidanceTitle": "以长者本身为中心，而非以产品为中心。",
      "guidance1": "首先精准识别日常起居中遇到的具体困难与实际需求。",
      "guidance2": "充分考量长者本人是否能够安全、舒适且无抗拒感地使用该辅具。",
      "guidance3": "在适宜情况下，务必向合格的职业治疗师或理疗师寻求专业评估建议。",
      "boundaryBoxTitle": "仅提供资讯与导航服务",
      "boundaryBoxText": "失智关怀连线提供实用辅具信息整理与正规渠道指引。平台不直接处方器材、不开展临床功能评定，亦不为第三方商品或厂商作任何绝对担保。",
      "safetyNoticeTitle": "实用安全提示",
      "safetyNoticeText": "在选购或安装相关适老辅具之前，建议咨询职业治疗师或专业医护人员，以确保器材符合使用者的实际身体情况与功能需求。",
      "noResults": "未找到符合条件的辅具器材。"
    },
    "resourceFinderPage": {
      "kicker": "寻求帮助与支持",
      "title": "资源查找器",
      "subtitle": "根据您的具体情况，快速定位医疗评估、照护支持、政府援助与辅具资源。",
      "notSureTitle": "不确定从哪里",
      "notSureTitleEm": "开始？",
      "notSureDesc": "只需回答三个简单问题，我们将为您指引最适宜的内容板块或可用资源。",
      "startBtn": "开始寻找支持",
      "step1Progress": "核心需求",
      "step2Progress": "支持类型",
      "step3Progress": "所在地区",
      "step1Title": "1. 您目前最需要哪一方面的支持？",
      "step2Title": "2. 按服务类型和所在城市筛选",
      "needs": [
        {
          "id": "healthcare",
          "number": "01",
          "title": "评估与医疗关怀",
          "description": "我担心长辈的记忆变化、出现相关症状或希望能做个医学评估。"
        },
        {
          "id": "services",
          "number": "02",
          "title": "社区支持服务",
          "description": "我正在寻找喘息照护、日间中心或社区专业照料支持。"
        },
        {
          "id": "financial",
          "number": "03",
          "title": "政府与财务援助",
          "description": "我需要了解针对长者及照护家庭的官方扶持计划或财务补助。"
        },
        {
          "id": "equipment",
          "number": "04",
          "title": "辅助器材与工具",
          "description": "我正在寻找居家安全设施、防走失提醒或日常生活便利辅具。"
        }
      ],
      "selectNeedBtn": "选择",
      "youSelected": "您已选择",
      "step2Heading": "您正在寻找哪种类型的支持？",
      "back": "← 返回上一步",
      "finalQuestion": "最后一个问题",
      "step3Heading": "您希望在哪个地区寻找支持？",
      "step3Desc": "选择距离最近的地点，或选择在全砂拉越范围内检索。",
      "findResourcesBtn": "检索匹配资源",
      "yourJourney": "您的探索路径",
      "startAgain": "重新开始",
      "yourResults": "为您找到的结果",
      "resultsHeading": "以下是建议您前往的下一步。",
      "resultsDesc": "这些匹配结果基于您在上文中的选择。",
      "pathwayLabel": "条指引途径",
      "resourceLabel": "项资源",
      "resourcesLabel": "项资源",
      "recommendedStep": "推荐的应对步骤",
      "healthcarePathwayTitle": "评估与医疗关怀",
      "healthcareResultDesc": "遵循就诊指引做好问诊准备，了解公立与私立就医通道，并获取权威专科机构名录。",
      "viewPathway": "查看就医路径",
      "verified": "已审核",
      "pendingVerification": "待审核核验",
      "viewDetails": "查看详情",
      "emptyTitle": "暂无符合条件的收录资源。",
      "emptyDesc": "名录中目前尚未收录与该组合完全吻合的已审核记录。",
      "tryAnotherSearch": "尝试其他搜索条件",
      "systemEyebrow": "统一权威的信息来源",
      "systemTitle": "名录统一纳管，\n精准呈现匹配结果。",
      "systemDesc": "资源查找器不维护单独的机构数据库，而是直接帮助公众高效检索各个板块经审核的权威资讯。",
      "systemStep1Title": "管理员统一录入维护",
      "systemStep1Desc": "集中添加、更新和审核各项服务与机构档案。",
      "systemStep2Title": "查找器智能过滤",
      "systemStep2Desc": "根据来访者的具体需求，精准呈现最为契合的信息。",
      "systemStep3Title": "用户抵达准确板块",
      "systemStep3Desc": "直接跳转至权威审核信息或联系外部专业机构。",
      "boundaryBoxTitle": "仅提供资讯与导航服务",
      "boundaryBoxText": "失智关怀连线提供外部服务的资讯整理与办事指引。平台不提供预约挂号、医疗转诊或临床诊疗服务。",
      "searchPlaceholder": "在结果中搜索...",
      "allLocations": "全部地区",
      "allTypes": "全部类型",
      "resultsCount": "项匹配资源",
      "noResults": "未找到完全匹配的资源，请尝试清除部分筛选条件。",
      "resetFilters": "重置所有筛选"
    },
    "notFound": {
      "title": "页面未找到",
      "desc": "您访问的页面可能已移动或不再存在。",
      "returnHome": "返回首页"
    },
    "faq": {
      "label": "常见问题解答",
      "title": "大家经常询问的问题",
      "desc": "快速了解关于失智症、阿尔茨海默病、照护支持与可用资源的常见问题解答。",
      "reviewedTitle": "RCBC 审核常见问题",
      "items": [
        {
          "id": 1,
          "question": "什么是失智症？",
          "answer": "失智症是一个综合性术语，用于描述影响记忆力、思考判断、日常行为及日常生活独立能力的各类脑部认知障碍综合征。"
        },
        {
          "id": 2,
          "question": "阿尔茨海默病和失智症是一回事吗？",
          "answer": "阿尔茨海默病是导致失智症最常见的一种具体疾病类型。失智症是一个更广泛的总称，涵盖了所有导致进行性认知衰退的病因。"
        },
        {
          "id": 3,
          "question": "什么时候应该寻求专业医疗建议？",
          "answer": "如果您发现亲友出现持续性的记忆力衰退、思维混乱、性格行为改变或日常自理困难，建议及时咨询专科医生进行专业评估与指导。"
        },
        {
          "id": 4,
          "question": "家属照护者可以在哪里获取帮助与支持？",
          "answer": "照护者可以查阅本站的“照护者支持”和“寻找帮助”专区，获取实用居家照护技巧、医疗资源目录及社区互助团体信息。"
        },
        {
          "id": 5,
          "question": "如何了解即将开展的培训与线下活动？",
          "answer": "由认证培训师带领的社区工作坊、线上科普讲座及各项赋能培训活动均可在“学习与活动”专区中查看详情与报名安排。"
        }
      ]
    },
    "publishedRecords": {
      "title": "RCBC 官方发布记录",
      "language": "语言",
      "allLanguages": "所有语言",
      "visitResource": "访问资源",
      "sourceReference": "来源参考",
      "phone": "电话：",
      "email": "邮箱：",
      "openingHours": "开放时间：",
      "eligibility": "资格要求：",
      "fees": "收费：",
      "acceptingVolunteers": "招募志愿者：",
      "source": "来源：",
      "lastReviewed": "最近审核：",
      "reviewPending": "审核处理中。请直接与相关机构核实最新详情。"
    },
    "projectServices": {
      "verifyTitle": "验证 DCS 结业证书",
      "unsubscribeTitle": "取消订阅项目动态",
      "subscribeTitle": "获取最新动态",
      "nameOnCertificate": "证书姓名",
      "name": "姓名",
      "certificateRef": "证书编号",
      "email": "电子邮箱",
      "city": "城市",
      "state": "州属",
      "preferredLanguage": "首选语言",
      "langOptions": [
        "English",
        "Bahasa Malaysia",
        "Chinese"
      ],
      "consentInfo": "接收有关即将举行的研讨会、线上讲座、教育培训与社区活动的提醒与更新。RCBC 严格存储您的姓名、邮箱、地区、语言偏好和授权。系统不会创建公开账户，每封提醒均包含退订链接。如需更正或删除信息，请通过“联系我们”页面联络 RCBC。",
      "consentCheckbox": "我同意通过电子邮件接收来自 RCBC 的项目最新动态与通知。",
      "nameHelp": "请输入您的姓名。例如：Alex Tan。",
      "emailHelp": "请输入用于接收项目动态的电子邮件地址。例如： name@example.org。",
      "countryHelp": "请输入您所在的国家。例如：马来西亚。",
      "stateHelp": "请输入您所在的州、省或地区。例如：砂拉越。",
      "cityHelp": "请输入您所在的城市或城镇。例如：古晋。",
      "consentHelp": "如果您同意通过电子邮件接收项目动态，请勾选此框。",
      "wait": "请稍候...",
      "verifyBtn": "验证证书",
      "unsubscribeBtn": "确认取消订阅",
      "subscribeBtn": "立即订阅",
      "certFound": "已找到匹配的证书记录。",
      "certNotFound": "未找到已授权匹配的证书记录。请与 RCBC 核实详情。",
      "unsubscribedMsg": "您已成功取消订阅。",
      "saveUnsubscribe": "请妥善保存您的",
      "unsubscribeLink": "退订管理链接",
      "manageSubscription": "以便随时管理您的订阅状态。",
      "certScopeNotice": "此验证仅用于确认持证人已完成所述培训课程。"
    }
  }
};

// Plain-language copy for the project and contact refresh.
const pageRefresh = {
 en: { about: { projectOverview: 'About the project', ourMission: 'What we aim to do', peoplePartners: 'People & partners', acknowledgements: 'Our thanks', nextSteps: 'Explore more', findSupport: 'Find support', exploreEvents: 'Explore events', contactUs: 'Contact us', currentPhase: 'Current phase', overviewIntro: "Dementia Care Connect helps families understand dementia, learn caregiving skills and find support. It is part of the Alzheimer's Care Project by Rotary Club of Bintulu Central (RCBC).", overviewPlatform: 'This website is the digital phase of the project, bringing information, learning opportunities and support pathways together.', missionText: 'Help our community understand dementia, build caregiving skills and find reliable support.', visionText: 'A community where people living with dementia and their families feel informed, included and supported.' }, contact: { formTitle: 'Send us a message', enquiryType: 'What is your message about?', send: 'Send message', boundaryTitle: 'Before you send a message', boundaryText: 'Use this form for project questions. We cannot provide medical advice or emergency help.', privacyNotice: 'We use your details to reply to your message. Please do not include sensitive medical information.' } },
 ms: { about: { projectOverview: 'Tentang projek', ourMission: 'Matlamat kami', peoplePartners: 'Pasukan & rakan kongsi', acknowledgements: 'Penghargaan', nextSteps: 'Terokai lagi', findSupport: 'Cari sokongan', exploreEvents: 'Lihat acara', contactUs: 'Hubungi kami', currentPhase: 'Fasa semasa', overviewIntro: 'Dementia Care Connect membantu keluarga memahami demensia, mempelajari kemahiran penjagaan dan mencari sokongan. Ia sebahagian daripada Projek Penjagaan Alzheimer oleh Kelab Rotary Bintulu Central (RCBC).', overviewPlatform: 'Laman ini ialah fasa digital projek yang menghimpunkan maklumat, peluang pembelajaran dan saluran sokongan.', missionText: 'Membantu komuniti memahami demensia, membina kemahiran penjagaan dan mencari sokongan yang boleh dipercayai.', visionText: 'Komuniti yang memastikan individu dengan demensia dan keluarga mereka mendapat maklumat, diterima dan disokong.' }, contact: { formTitle: 'Hantar mesej kepada kami', enquiryType: 'Apakah perkara yang ingin anda tanyakan?', send: 'Hantar mesej', boundaryTitle: 'Sebelum menghantar mesej', boundaryText: 'Gunakan borang ini untuk pertanyaan projek. Kami tidak menyediakan nasihat perubatan atau bantuan kecemasan.', privacyNotice: 'Kami menggunakan maklumat anda untuk membalas mesej. Jangan sertakan maklumat perubatan sensitif.' } },
 zh: { about: { projectOverview: '关于项目', ourMission: '我们的目标', peoplePartners: '团队与合作伙伴', acknowledgements: '鸣谢', nextSteps: '了解更多', findSupport: '寻找支持', exploreEvents: '查看活动', contactUs: '联系我们', currentPhase: '当前阶段', overviewIntro: 'Dementia Care Connect 帮助家庭了解失智症、学习照护技能并寻找支持。平台属于民都鲁中央扶轮社（RCBC）的阿尔茨海默症关怀项目。', overviewPlatform: '本网站是项目的数码阶段，汇集资讯、学习机会与支持渠道。', missionText: '帮助社区了解失智症、提升照护技能并寻找可靠支持。', visionText: '让失智症人士及家属获得资讯、融入社区并得到支持。' }, contact: { formTitle: '给我们留言', enquiryType: '您想咨询什么？', send: '发送留言', boundaryTitle: '发送留言前', boundaryText: '此表格用于项目咨询。我们不提供医疗建议或紧急援助。', privacyNotice: '我们使用您的资料回复留言。请勿填写敏感医疗信息。' } }
};
for (const [language, copy] of Object.entries(pageRefresh)) {
 Object.assign(translations[language].aboutProject, copy.about);
 Object.assign(translations[language].contact, copy.contact);
}

Object.assign(translations.en.contact, { pendingDetails: 'Official contact details will be published once confirmed. Please use the enquiry form for now.' });
Object.assign(translations.ms.contact, { pendingDetails: 'Maklumat hubungan rasmi akan dipaparkan selepas disahkan. Sila gunakan borang pertanyaan buat masa ini.' });
Object.assign(translations.zh.contact, { pendingDetails: '官方联系方式将在确认后公布。目前请使用咨询表格。' });
// Translation-ready wording used by Find Help & Support.
// These are catalogue suggestions, not publicly approved translations.
const findHelpCopy = {
 en: {
  shortA: ['Concerned about changes?', 'For yourself or someone you support.'],
  shortB: ['Already diagnosed?', 'Find care, services and support for yourself or someone else.'],
  peerSupport: 'Peer / community support → Support Groups',
  planningLink: 'Planning Ahead → Advance Planning',
  planningEyebrow: 'Planning Ahead',
  planningTitle: 'Advance Planning',
  planningText: 'Planning ahead can help individuals and families think about future care, preferences and important decisions early. Detailed guidance will be added after professional review.',
 },
 ms: {
  shortA: ['Bimbang tentang perubahan?', 'Untuk diri sendiri atau seseorang yang anda sokong.'],
  shortB: ['Sudah didiagnosis?', 'Cari penjagaan, perkhidmatan dan sokongan untuk diri sendiri atau orang lain.'],
  peerSupport: 'Sokongan rakan sebaya / komuniti → Kumpulan Sokongan',
  planningLink: 'Merancang Masa Hadapan → Perancangan Awal',
  planningEyebrow: 'Merancang Masa Hadapan',
  planningTitle: 'Perancangan Awal',
  planningText: 'Merancang lebih awal dapat membantu individu dan keluarga mempertimbangkan penjagaan masa depan, pilihan peribadi dan keputusan penting. Panduan terperinci akan ditambah selepas semakan profesional.',
 },
 zh: {
  shortA: ['担心近期的变化吗？', '无论是您自己还是您所照顾的人。'],
  shortB: ['已经确诊了吗？', '为自己或他人寻找照护、服务和支持。'],
  peerSupport: '同伴／社区支持 → 支持小组',
  planningLink: '提前规划 → 预先规划',
  planningEyebrow: '提前规划',
  planningTitle: '预先规划',
  planningText: '提前规划可以帮助个人和家庭尽早思考未来的照护安排、个人意愿和重要决定。详细指南将在专业审核后补充。',
 },
};
for (const [language, copy] of Object.entries(findHelpCopy)) {
 const section = translations[language].findHelp;
 Object.assign(section.card1, {shortTitle: copy.shortA[0], shortText: copy.shortA[1]});
 Object.assign(section.card2, {
  shortTitle: copy.shortB[0], shortText: copy.shortB[1],
  peerSupport: copy.peerSupport, planningLink: copy.planningLink,
 });
 Object.assign(section, {
  planningEyebrow: copy.planningEyebrow,
  planningTitle: copy.planningTitle,
  planningText: copy.planningText,
 });
}

addMissingCopy(translations.en,publicCopy);

// Register JSX labels under stable translation-review keys instead of leaving
// their text hardcoded in components. Published wording still needs approval.
for (const [key, [en, ms, zh]] of Object.entries(inlineCopy)) {
  for (const [lang, value] of [['en', en], ['ms', ms], ['zh', zh]]) {
    if (!translations[lang].inlineCopy) translations[lang].inlineCopy = {};
    translations[lang].inlineCopy[key] = value;
  }
}
addSupplementalCopy(translations);

const draftTwoForms = {
  "contact": {
    "enquiryType": "What is your enquiry about?",
    "enquiryOptions": [
      "General Enquiry",
      "Education & Training",
      "Events & Participation",
      "Collaboration & Partnership",
      "Volunteering & Project Support",
      "Website & Resource Feedback"
    ],
    "selectEnquiryType": "Select enquiry type",
    "boundaryTitle": "Before You Send a Message",
    "enquiryScope": "This form is for enquiries related to the Alzheimer’s Care Project.",
    "boundaryHelp": "For healthcare and care services, please visit",
    "boundaryEvents": "For course and event registration, please visit",
    "boundaryText": "Dementia Care Connect does not provide medical consultation, emergency or crisis support services. For a medical emergency in Malaysia, please call 999.",
    "privacyNotice": "Your contact details will be used to respond to your enquiry. Please avoid including sensitive personal or medical information.",
    "success": "Thank you for contacting the Alzheimer’s Care Project. Your message has been received. Our project team will respond as soon as possible.",
    "failure": "Your message could not be sent. Your details are still in the form. Please try again.",
    "messageHelp": "Please briefly describe your enquiry.",
    "messageLimit": "Maximum 2,000 characters.",
    "stayConnected": "Stay Connected",
    "projectContactSub": "Connect with our project team and stay informed about our education, activities and community initiatives.",
    "facebookPage": "Follow Our Facebook Page",
    "projectEmailPurpose": "For project enquiries, collaboration and information requests.",
    "rcbcFacebookPurpose": "Learn more about RCBC and its community service initiatives.",
    "channelPending": "The official link will be published once confirmed."
  },
  "projectServices": {
    "country": "Country",
    "city": "City / Town",
    "state": "State / Province / Region",
    "languageNotice": "English is the primary language of communication for the Alzheimer’s Care Project. Individual events and activities may be conducted in other languages, as indicated in their respective announcements.",
    "consentInfo": "Your information will be used by the RCBC Alzheimer’s Care Project team to manage your subscription and send updates on webinars, education, training and project activities via email. You may unsubscribe at any time.",
    "privacyIntro": "For further information on how your personal data is collected, used and managed, please refer to our",
    "privacyPolicy": "Privacy Policy",
    "consentCheckbox": "I agree to receive project updates from Dementia Care Connect / Alzheimer’s Care Project by RCBC via email.",
    "requiredFields": "* Required fields",
    "subscribedMsg": "Thank you for subscribing. You are now subscribed to Dementia Care Connect updates.",
    "subscribedDetail": "We look forward to keeping you informed about upcoming webinars, education, training and project activities.",
    "existingMsg": "If you already subscribe, you’re all set. If you previously unsubscribed, check your email for a link to subscribe again.",
    "unsubscribedMsg": "You have successfully unsubscribed and will no longer receive project subscription updates from Dementia Care Connect.",
    "returnHome": "Return to Home",
    "subscribeAgain": "Subscribe again",
    "renewTitle": "Subscribe again to Get Updated",
    "renewBtn": "Confirm resubscription",
    "renewNotice": "Confirm that you agree to receive project updates from Dementia Care Connect / Alzheimer’s Care Project by RCBC via email."
  },
  "directory": {
    "intro": "Search published healthcare, care services, products and information.",
    "category": "Resource category",
    "type": "Type of support",
    "location": "Location",
    "allCategories": "All Resources",
    "allTypes": "All Types",
    "allLocations": "All Locations",
    "groupType": "Group type",
    "allGroups": "All group types",
    "governmentGroup": "Government-led",
    "privateGroup": "NGO / private",
    "communityGroup": "Community-led",
    "website": "Website",
    "hours": "Opening hours",
    "eligibility": "Eligibility",
    "fees": "Fees",
    "volunteerDetails": "Volunteer details",
    "volunteers": "Accepting volunteers only",
    "reset": "Reset filters",
    "loading": "Loading directory listings…",
    "error": "Directory listings could not be loaded.",
    "retry": "Try again",
    "empty": "No matching resources found. Try a nearby location or adjust your filters.",
    "details": "Service details",
    "groupIntro": "Find a support group and contact it directly for participation arrangements.",
    "healthcare": "Healthcare & Care Services",
    "products": "Products & Practical Aids",
    "information": "Information & Resources"
  }
};
for (const [section, copy] of Object.entries(draftTwoForms)) {
  Object.assign(translations.en[section] ??= {}, copy);
}


Object.assign(translations.en.directory ??= {}, {
  emptyTitle: "No matching resources found",
  emptyGuidance: "Try a nearby location or adjust your filters.",
  changeLocation: "Change Location",
  reset: "Reset Filters",
});

Object.assign(translations.ms.directory ??= {}, {
  emptyTitle: "Tiada sumber yang sepadan ditemui",
  emptyGuidance: "Cuba lokasi berdekatan atau laraskan penapis anda.",
  changeLocation: "Tukar Lokasi",
  reset: "Tetapkan Semula Penapis",
});

Object.assign(translations.zh.directory ??= {}, {
  emptyTitle: "未找到匹配的资源",
  emptyGuidance: "请尝试附近的地点或调整筛选条件。",
  changeLocation: "更改地点",
  reset: "重置筛选条件",
});
translations.ms.contact.enquiryOptions = [
  'Pertanyaan Umum',
  'Pendidikan dan Latihan',
  'Acara dan Penyertaan',
  'Kerjasama dan Perkongsian',
  'Kesukarelawanan dan Sokongan Projek',
  'Maklum Balas Laman Web dan Sumber',
];
translations.zh.contact.enquiryOptions = [
  '一般咨询',
  '教育与培训',
  '活动与参与',
  '合作与伙伴关系',
  '志愿服务与项目支持',
  '网站与资源反馈',
];

applyCaregiverDraft(translations);

Object.assign(translations.en.inlineCopy, educationCopy, dcsPublicCopy);
Object.assign(translations.ms.inlineCopy, educationCopyMs, dcsPublicCopyMs);
Object.assign(translations.zh.inlineCopy, educationCopyZh, dcsPublicCopyZh);
translations.en.header.menu.dcsTrainingCertification = educationCopy.educationRegistryLink;
translations.ms.header.menu.dcsTrainingCertification = headerMenuLocales.ms.dcsTrainingCertification;
translations.zh.header.menu.dcsTrainingCertification = headerMenuLocales.zh.dcsTrainingCertification;

addMissingCopy(translations.ms, translations.en);
addMissingCopy(translations.zh, translations.en);
addSupplementalCopy(translations);

// Shorter, plain-language section text (Sprint 3 client feedback: "less wordy").
// Each entry is [English, Bahasa Malaysia, Chinese]. Malay and Chinese still need
// RCBC approval in Admin > Translations before they show on the public site.
const conciseCopy = {
  'footer/desc': [
    'Dementia information, resources and support for people with dementia, carers and families.',
    'Maklumat, sumber dan sokongan demensia untuk penghidap demensia, penjaga dan keluarga.',
    '为失智症患者、照护者和家人提供失智症信息、资源与支持。',
  ],
  'understandDementia/healthyIntro': [
    'Explore four topics and selected RCBC webinars (pending RCBC approval). General education only, not medical advice.',
    'Terokai empat topik dan webinar RCBC terpilih (menunggu kelulusan RCBC). Pendidikan umum sahaja, bukan nasihat perubatan.',
    '浏览四个主题和精选的 RCBC 网络研讨会（待 RCBC 批准）。仅供一般教育，并非医疗建议。',
  ],
  'learnEvents/pageInfo/online-education/intro': [
    'Yearly RCBC webinars, trainer webinars and recorded talks you can watch anytime.',
    'Webinar tahunan RCBC, webinar jurulatih dan rakaman ceramah yang boleh ditonton bila-bila masa.',
    'RCBC 年度网络研讨会、培训师研讨会，以及可随时观看的讲座录像。',
  ],
  'learnEvents/pageInfo/physical-education/intro': [
    'In-person Dementia Care Series (DCS) courses for families, future trainers and care workers.',
    'Kursus Dementia Care Series (DCS) secara bersemuka untuk keluarga, bakal jurulatih dan pekerja penjagaan.',
    '面向家庭、未来培训师和护理人员的线下失智症护理系列（DCS）课程。',
  ],
  'learnEvents/pageInfo/certified-trainers/intro': [
    'Trainers who completed DCS-TTT, with their certificate, location and language.',
    'Jurulatih yang telah menamatkan DCS-TTT, berserta sijil, lokasi dan bahasa mereka.',
    '已完成 DCS-TTT 的培训师，附有证书、所在地和语言信息。',
  ],
  'learnEvents/pageInfo/upcoming-calendar/intro': [
    'Find online and in-person activities by type, city and language. Click one to see details and register.',
    'Cari aktiviti dalam talian dan bersemuka mengikut jenis, bandar dan bahasa. Klik untuk butiran dan pendaftaran.',
    '按类型、城市和语言查找线上及线下活动。点击即可查看详情并报名。',
  ],
  'learnEvents/rcbcDesc': [
    'A yearly public webinar on dementia. Past recordings stay available to watch.',
    'Webinar awam tahunan tentang demensia. Rakaman lepas masih boleh ditonton.',
    '每年一次的失智症公开网络研讨会，往年录像仍可观看。',
  ],
  'learnEvents/showcaseDesc': [
    'Choose your role to see courses, dates and how to register.',
    'Pilih peranan anda untuk melihat kursus, tarikh dan cara mendaftar.',
    '选择您的身份，查看课程、日期和报名方式。',
  ],
  'learnEvents/eventsSection/outreachDesc': [
    'In May, Batch 2 trainers from Kapit, Betong and Sibu spent three days learning to serve their communities.',
    'Pada bulan Mei, jurulatih Kumpulan 2 dari Kapit, Betong dan Sibu menghabiskan tiga hari belajar untuk berkhidmat kepada komuniti mereka.',
    '五月，来自加帛、木中和诗巫的第二批培训学员用三天时间学习如何服务社区。',
  ],
  'learnEvents/eventsSection/sibuBatch2Desc': [
    'In May, Batch 2 trainers from Kapit, Betong and Sibu spent three days learning to serve their communities.',
    'Pada bulan Mei, jurulatih Kumpulan 2 dari Kapit, Betong dan Sibu menghabiskan tiga hari belajar untuk berkhidmat kepada komuniti mereka.',
    '五月，来自加帛、木中和诗巫的第二批培训学员用三天时间学习如何服务社区。',
  ],
  'learnEvents/eventsSection/photo1Desc': [
    'Trainers from Kapit, Betong and Sibu spent three days building dementia care skills.',
    'Jurulatih dari Kapit, Betong dan Sibu menghabiskan tiga hari membina kemahiran penjagaan demensia.',
    '来自加帛、木中和诗巫的培训学员用三天时间提升失智症护理技能。',
  ],
  'learnEvents/eventsSection/photo2Desc': [
    'Months later, the Sibu training still shapes how trainers teach and how carers feel supported.',
    'Beberapa bulan kemudian, latihan di Sibu masih membentuk cara jurulatih mengajar dan cara penjaga disokong.',
    '数月过去，诗巫的培训仍在影响培训师的教学方式和照护者获得的支持。',
  ],
  'learnEvents/eventsSection/pillar1Desc': [
    'Participants from across divisions spent three days learning and role-playing together.',
    'Peserta dari pelbagai bahagian menghabiskan tiga hari belajar dan menjalankan lakonan peranan bersama.',
    '来自各省的学员用三天时间一起学习和进行角色扮演。',
  ],
  'learnEvents/eventsSection/pillar2Desc': [
    'What started in Sibu lives on in how trainers teach and carers feel supported.',
    'Apa yang dimulakan di Sibu terus dirasai melalui cara jurulatih mengajar dan cara penjaga disokong.',
    '在诗巫播下的种子，延续在培训师的教学和照护者获得的支持中。',
  ],
  'learnEvents/eventsSection/pillar3Desc': [
    'Batch 2 still shapes our work towards a dementia-friendly Sarawak.',
    'Kumpulan 2 terus membentuk usaha kami ke arah Sarawak yang mesra demensia.',
    '第二批培训持续推动我们建设失智症友善的砂拉越。',
  ],
  'learnEvents/eventsSection/finderDesc': [
    'Browse talks, expos, workshops and forums across Sarawak. Click a card for details.',
    'Lihat ceramah, ekspo, bengkel dan forum di seluruh Sarawak. Klik kad untuk butiran.',
    '浏览砂拉越各地的讲座、展览、工作坊和论坛。点击卡片查看详情。',
  ],
  'learnEvents/eventsSection/exploreDesc': [
    'Browse talks, expos, workshops and forums across Sarawak. Click a card for details.',
    'Lihat ceramah, ekspo, bengkel dan forum di seluruh Sarawak. Klik kad untuk butiran.',
    '浏览砂拉越各地的讲座、展览、工作坊和论坛。点击卡片查看详情。',
  ],
  'learnEvents/eventsSection/mediaDesc': [
    'News stories about RCBC Hope Care, public dialogues and trainer education.',
    'Berita tentang RCBC Hope Care, dialog awam dan pendidikan jurulatih.',
    '关于 RCBC Hope Care、公众对话和培训师教育的新闻报道。',
  ],
  'learnEvents/certifiedTrainersSection/heroSub': [
    'Health professionals certified under DCS-TTT, bringing real care experience to every session.',
    'Profesional kesihatan yang diperakui di bawah DCS-TTT, membawa pengalaman penjagaan sebenar ke setiap sesi.',
    '获 DCS-TTT 认证的医疗专业人员，为每堂课带来真实的护理经验。',
  ],
  'learnEvents/certifiedTrainersSection/clinicalFacilitatorsSub': [
    'Doctors and hospital staff certified by ADFM to run DCS-Family sessions.',
    'Doktor dan kakitangan hospital yang diperakui oleh ADFM untuk mengendalikan sesi DCS-Family.',
    '获 ADFM 认证、可主持 DCS-Family 课程的医生和医院人员。',
  ],
  'learnEvents/certifiedTrainersSection/pathwaySteps/0/desc': [
    'Learn the types of dementia, how it progresses and person-centred care (ADFM syllabus).',
    'Pelajari jenis demensia, perkembangannya dan penjagaan berpusatkan individu (sukatan pelajaran ADFM).',
    '学习失智症的类型、病程发展和以人为本的护理（ADFM 课程大纲）。',
  ],
  'learnEvents/certifiedTrainersSection/pathwaySteps/2/desc': [
    'Run friendly, hands-on workshops that teach practical daily skills.',
    'Kendalikan bengkel mesra dan praktikal yang mengajar kemahiran harian.',
    '主持亲切、实用的工作坊，传授日常照护技巧。',
  ],
  'caregiverSupport/lead': [
    'Practical tips, resources, training and community support for families and carers.',
    'Tip praktikal, sumber, latihan dan sokongan komuniti untuk keluarga dan penjaga.',
    '为家人和照护者提供实用建议、资源、培训和社区支持。',
  ],
  'caregiverSupport/guidanceIntro': [
    'Pick a topic for ideas you can adapt to the person you support.',
    'Pilih topik untuk idea yang boleh disesuaikan dengan orang yang anda jaga.',
    '选择一个主题，获取可根据被照护者情况调整的建议。',
  ],
  'caregiverSupport/guidanceDisclaimer': [
    'Everyone is different. Adapt these tips, and ask a professional when needed.',
    'Setiap orang berbeza. Sesuaikan tip ini dan dapatkan nasihat profesional jika perlu.',
    '每个人情况不同。请灵活运用这些建议，必要时咨询专业人士。',
  ],
  'caregiverSupport/crosslinkText': [
    'Looking for assessments, respite care, care homes or equipment? See Find Help & Support.',
    'Mencari penilaian, penjagaan rehat, pusat jagaan atau peralatan? Lihat Cari Bantuan & Sokongan.',
    '需要评估、暂托护理、护理院或辅助器材？请前往「寻求帮助与支持」。',
  ],
  'caregiverSupport/stillLookingDesc': [
    'See services, equipment and learning resources, or contact the project team.',
    'Lihat perkhidmatan, peralatan dan sumber pembelajaran, atau hubungi pasukan projek.',
    '查看服务、器材和学习资源，或联系项目团队。',
  ],
  'caregiverSupport/partOfGroupDesc': [
    'Run a group? Contact the project team to be listed. Listings are reviewed before they go live.',
    'Mengendalikan kumpulan? Hubungi pasukan projek untuk disenaraikan. Senarai disemak sebelum dipaparkan.',
    '您负责管理支持小组吗？请联系项目团队申请列入。所有名单在发布前都会经过审核。',
  ],
  'caregiverSupport/emptyComingSoonDesc': [
    'No organisations are listed yet. Reviewed groups will appear here.',
    'Belum ada organisasi disenaraikan. Kumpulan yang telah disemak akan dipaparkan di sini.',
    '目前尚无机构列入。经审核的小组将在此显示。',
  ],
  'aboutProject/overviewPlatform': [
    "This website is the project's digital phase: information, learning and support in one place.",
    'Laman web ini ialah fasa digital projek: maklumat, pembelajaran dan sokongan di satu tempat.',
    '本网站是项目的数字化阶段：信息、学习与支持，一站汇集。',
  ],
  'aboutProject/journeySteps/0/text': [
    'Raising awareness and training carers and trainers through webinars, DCS–Family and DCS–TTT.',
    'Meningkatkan kesedaran serta melatih penjaga dan jurulatih melalui webinar, DCS–Family dan DCS–TTT.',
    '通过网络研讨会、DCS–Family 和 DCS–TTT 提高公众认识，培训照护者和培训师。',
  ],
  'aboutProject/journeySteps/1/text': [
    'One place to understand dementia, learn, and find support and the right people.',
    'Satu tempat untuk memahami demensia, belajar, serta mencari sokongan dan orang yang tepat.',
    '一站式了解失智症、学习知识，并找到支持和合适的人。',
  ],
  'aboutProject/advisorsRole': [
    "Guiding the project so its dementia information stays accurate and locally relevant.",
    'Membimbing projek supaya maklumat demensia kekal tepat dan relevan dengan keperluan setempat.',
    '指导项目，确保失智症信息准确且贴近本地需要。',
  ],
  'aboutProject/supportedText': [
    'Agencies and organisations that support the project.',
    'Agensi dan organisasi yang menyokong projek ini.',
    '支持本项目的机构与组织。',
  ],
  'aboutProject/ackIntro': [
    'Thank you to everyone who has helped. Each entry shows who helped, how and when.',
    'Terima kasih kepada semua yang telah membantu. Setiap entri menunjukkan siapa, bagaimana dan bila.',
    '感谢所有提供帮助的人。每条记录都列明了贡献者、贡献方式和时间。',
  ],
  'findHelp/subtitle': [
    'Worried about changes, caring after a diagnosis, or already know what you need? Start here.',
    'Bimbang tentang perubahan, menjaga selepas diagnosis, atau sudah tahu apa yang diperlukan? Mulakan di sini.',
    '担心出现变化、确诊后需要照顾，或已清楚需要什么帮助？从这里开始。',
  ],
  'findHelp/card1/text': [
    'Noticed changes in memory, thinking or daily life? Find out what to do next.',
    'Perasan perubahan dalam ingatan, pemikiran atau kehidupan harian? Ketahui langkah seterusnya.',
    '发现记忆、思维或日常生活有变化？了解下一步该怎么做。',
  ],
  'findHelp/card2/text': [
    'See what may need attention after a diagnosis and go straight to the right support.',
    'Lihat perkara yang mungkin perlu diberi perhatian selepas diagnosis dan terus ke sokongan yang sesuai.',
    '了解确诊后需要关注的事项，直接前往合适的支持。',
  ],
  'findHelp/planningText': [
    'Planning early helps families think about future care and key decisions. More guidance will follow after professional review.',
    'Merancang awal membantu keluarga memikirkan penjagaan masa depan dan keputusan penting. Panduan lanjut akan menyusul selepas semakan profesional.',
    '尽早规划有助家庭思考未来的照护安排和重要决定。更多指南将在专业审核后提供。',
  ],
  'statistics/footerNote': [
    'Figures come from official sources and will be updated when new data is released.',
    'Angka diambil daripada sumber rasmi dan akan dikemas kini apabila data baharu dikeluarkan.',
    '数据来自官方来源，并会在新数据发布后更新。',
  ],
  'statistics/districtsDesc': [
    'In several Sarawak districts, older adults make up a large share of the population.',
    'Di beberapa daerah di Sarawak, warga emas merupakan sebahagian besar penduduk.',
    '在砂拉越的多个县，长者占人口的很大比例。',
  ],
  'assessmentHealthcare/subtitle': [
    'How to prepare for an assessment, your public and private options, and where to go.',
    'Cara bersedia untuk penilaian, pilihan awam dan swasta, serta ke mana hendak pergi.',
    '如何准备评估、了解公立与私立选择，以及该去哪里就诊。',
  ],
  'assessmentHealthcare/pathwaysDesc': [
    'Pathways can differ. Check referral and appointment needs with the provider.',
    'Laluan boleh berbeza. Semak keperluan rujukan dan temu janji dengan penyedia.',
    '就医途径可能不同。请向医疗机构确认转介和预约要求。',
  ],
  'assessmentHealthcare/directoryDesc': [
    'Filter government and private providers. Call ahead to confirm services.',
    'Tapis penyedia kerajaan dan swasta. Hubungi dahulu untuk mengesahkan perkhidmatan.',
    '筛选公立和私立医疗机构。请先致电确认服务后再前往。',
  ],
  'supportServicesPage/subtitle': [
    'Find support services, day care and community providers by type and location.',
    'Cari perkhidmatan sokongan, jagaan harian dan penyedia komuniti mengikut jenis dan lokasi.',
    '按类型和地点查找支持服务、日间护理和社区服务机构。',
  ],
  'governmentFinancialPage/subtitle': [
    'Official government programmes and financial help for older people and carers.',
    'Program kerajaan rasmi dan bantuan kewangan untuk warga emas dan penjaga.',
    '面向长者和照护者的官方政府计划与经济援助。',
  ],
  'equipmentPracticalPage/subtitle': [
    'Aids, memory tools and mobility equipment that support safety and independence.',
    'Alat bantuan, alat bantu ingatan dan peralatan mobiliti yang menyokong keselamatan dan kehidupan berdikari.',
    '有助安全与自理的辅助用品、记忆工具和行动器材。',
  ],
  'resourceFinderPage/healthcareResultDesc': [
    'Prepare for an appointment, compare public and private routes, and find providers.',
    'Bersedia untuk temu janji, bandingkan laluan awam dan swasta, dan cari penyedia.',
    '准备就诊、比较公立与私立途径，并查找医疗机构。',
  ],
  'projectServices/getUpdatedIntro': [
    'Get email updates on webinars, training and project news.',
    'Terima kemas kini e-mel tentang webinar, latihan dan berita projek.',
    '通过电子邮件获取网络研讨会、培训和项目动态。',
  ],
};

function setCopyAtPath(tree, path, value) {
  const keys = path.split('/');
  let node = tree;
  for (const key of keys.slice(0, -1)) {
    node = Array.isArray(node)
      ? node.find((item) => item?.id === key) ?? node[Number(key)]
      : node?.[key];
    if (!node) return false;
  }
  const last = keys[keys.length - 1];
  if (typeof node[last] !== 'string') return false;
  node[last] = value;
  return true;
}

for (const [path, values] of Object.entries(conciseCopy)) {
  ['en', 'ms', 'zh'].forEach((language, index) => {
    setCopyAtPath(translations[language], path, values[index]);
  });
}

// Trainer Portal pointers: footer link and the box on Certified Trainers / DCS-TTT.
// Malay and Chinese still need RCBC approval in Admin > Translations.
const trainerPortalCopy = {
  en: { trainerAccess: 'Trainer Portal', callout: { title: 'Completed DCS-TTT?', text: 'Certified trainers can sign in to the Trainer Portal, or apply for access with the invitation code from RCBC.', signIn: 'Sign in', apply: 'Apply for access' } },
  ms: { trainerAccess: 'Portal Jurulatih', callout: { title: 'Sudah menamatkan DCS-TTT?', text: 'Jurulatih yang diperakui boleh log masuk ke Portal Jurulatih, atau memohon akses dengan kod jemputan daripada RCBC.', signIn: 'Log masuk', apply: 'Mohon akses' } },
  zh: { trainerAccess: '培训师门户', callout: { title: '已完成 DCS-TTT？', text: '获认证的培训师可登录培训师门户，或使用 RCBC 提供的邀请码申请访问权限。', signIn: '登录', apply: '申请访问' } },
};
for (const [language, copy] of Object.entries(trainerPortalCopy)) {
  translations[language].footer.trainerAccess = copy.trainerAccess;
  translations[language].trainerPortalCallout = copy.callout;
}
