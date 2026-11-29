// Hospital photos from Wikimedia Commons (CC BY-SA). Keep the credit with each photo.
import sarawakGeneralHospitalPhoto from "../assets/providers/sarawak-general-hospital.jpg";
import hospitalSibuPhoto from "../assets/providers/hospital-sibu.jpg";

const healthcareProviders = [
  {
    id: "health-001",

    name: "Sarawak General Hospital",

    image: sarawakGeneralHospitalPhoto,

    imageAlt: "Front gate and main buildings of Sarawak General Hospital, Kuching",

    imageCredit: "Photo: Kok Sen Wai, CC BY-SA 3.0, via Wikimedia Commons",

    imageCreditUrl: "https://commons.wikimedia.org/wiki/File:27_August_2011_Sarawak_General_Hospital.jpg",

    type: "Government Hospital",

    city: "Kuching",

    state: "Sarawak",

    address: "Jalan Hospital, 93586 Kuching, Sarawak",

    phone: "+60 82-276666",

    email: "sgh@moh.gov.my",

    website: "https://jknsarawak.moh.gov.my/hus/",

    services: [
      "General Medicine",
      "Specialist Medical Services",
      "Neurology",
      "Geriatric Services",
      "Mental Health Support",
    ],

    specialistField:
      "Government Specialist Healthcare",

    pathway: "government",

    description:
      "Public tertiary hospital in Kuching providing specialist healthcare services.",

    verificationStatus: "verified",

    status: "published",

    lastReviewed: "2026-10-07",
  },

  {
    id: "health-002",

    name: "Hospital Sentosa Kuching",

    type: "Government Psychiatric Hospital",

    city: "Kuching",

    state: "Sarawak",

    address:
      "Kota Sentosa, Jalan Penrissen, 93250 Kuching, Sarawak",

    phone: "082-612321",

    alternativePhones: [
      "082-612132",
      "082-610252",
      "082-612898",
    ],

    email: "hospitalsentosa@moh.gov.my",

    website: "https://jknsarawak.moh.gov.my/hsk/",

    services: [
      "Psychiatry",
      "Mental Health",
      "Specialist Mental Health Services",
    ],

    specialistField:
      "Psychiatry & Mental Health",

    pathway: "government",

    description:
      "Government psychiatric hospital serving Kuching and the wider Sarawak community.",

    verificationStatus: "verified",

    status: "published",

    lastReviewed: "2026-10-07",
  },

  {
    id: "health-003",

    name: "Normah Medical Specialist Centre",

    type: "Private Specialist Hospital",

    city: "Kuching",

    state: "Sarawak",

    address:
      "Lot 937, Section 30 KTLD, Jalan Datuk Patinggi Haji Abdul Rahman Yakub, Petra Jaya, 93050 Kuching, Sarawak",

    phone: "+60 82-440055",

    emergencyPhone: "+60 82-311999",

    email: "inquiry@normah.com",

    website: "https://www.normah.com.my/",

    services: [
      "Neurology",
      "Specialist Consultation",
      "Health Assessment",
      "Allied Health",
    ],

    specialistField:
      "Neurology & Specialist Medicine",

    pathway: "private",

    description:
      "Private specialist medical centre in Kuching offering a range of specialist services including neurology.",

    verificationStatus: "verified",

    status: "published",

    lastReviewed: "2026-10-07",
  },

  {
    id: "health-004",

    name: "Hospital Sibu",

    image: hospitalSibuPhoto,

    imageAlt: "Main building of Hospital Sibu seen across the front lawn",

    imageCredit: "Photo: Cerevisae, CC BY-SA 4.0, via Wikimedia Commons",

    imageCreditUrl: "https://commons.wikimedia.org/wiki/File:Front_view_of_Sibu_Hospital_main_building.jpg",

    type: "Government Hospital",

    city: "Sibu",

    state: "Sarawak",

    address:
      "Batu 5 1/2, Jalan Ulu Oya, 96000 Sibu, Sarawak",

    phone: "084-343333",

    alternativePhones: [
      "084-238888",
    ],

    email: "hsibu@moh.gov.my",

    website:
      "https://jknsarawak.moh.gov.my/hsibu/",

    services: [
      "General Medicine",
      "Psychiatry",
      "Mental Health",
      "Specialist Services",
    ],

    specialistField:
      "Government Specialist Healthcare",

    pathway: "government",

    description:
      "Government hospital providing specialist and general healthcare services for the Sibu area.",

    verificationStatus: "verified",

    status: "published",

    lastReviewed: "2026-10-07",
  },

  {
    id: "health-005",

    name: "Hospital Miri",

    type: "Government Hospital",

    city: "Miri",

    state: "Sarawak",

    address:
      "Jalan Cahaya, 98000 Miri, Sarawak",

    phone: "+60 85-460600",

    alternativePhones: [
      "+60 85-329200",
    ],

    email: "hospitalmiri@moh.gov.my",

    website:
      "https://jknsarawak.moh.gov.my/hmiri/",

    services: [
      "General Medicine",
      "Psychiatry & Mental Health",
      "Rehabilitation",
      "Physiotherapy",
      "Occupational Therapy",
    ],

    specialistField:
      "Mental Health & Rehabilitation",

    pathway: "government",

    description:
      "Government hospital in northern Sarawak with mental health, rehabilitation, physiotherapy and occupational therapy services.",

    verificationStatus: "verified",

    status: "published",

    lastReviewed: "2026-10-07",
  },
];

export default healthcareProviders;