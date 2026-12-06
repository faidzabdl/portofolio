/* =============================================================
   CERTIFICATES
   =============================================================
   Empty by default. The Skills page automatically shows a
   "Coming soon" empty state whenever this array is empty, and
   switches to the certificates carousel the moment it has at
   least one entry -- no other code needs to change.

   FIELD REFERENCE
   ---------------
   id             unique string, used as the React key
   title          certificate name
   issuer         who issued it, e.g. 'Dicoding', 'Google', your campus
   date           e.g. '2026' or 'March 2026'
   image          path to the certificate image in `public/certificates/`
   credentialUrl  verification / credential link -- leave '' or omit it
                  to hide the "View credential" button automatically

   EXAMPLE (copy this shape once you have a real certificate):
   {
     id: 'example-cert',
     title: 'Certificate Name',
     issuer: 'Issuing Organization',
     date: '2026',
     image: '/certificates/example-cert.png',
     credentialUrl: 'https://example.com/verify/xxxx',
   },
   ============================================================= */

export const certificates = [
  {
     id: 'IoT',
     title: 'Kidi IoT Case Study: Smart Home',
     issuer: 'Antares Telkom Indonesia',
     date: '2025',
     image: '/sertifikat_iot.jpg',
   },
   {
     id: 'hacktiv 1',
     title: 'Introduction to Artificial Intelligence',
     issuer: 'IBM SkillsBuild',
     date: '2026',
     image: '/1.webp',
   },
   {
     id: 'hacktiv 2',
     title: 'IBM Granite Models for Software Development',
     issuer: 'IBM SkillsBuild',
     date: '2026',
     image: '/2.webp',
   },
   {
     id: 'hacktiv 3',
     title: 'Intelligent by Design: Build an AI Agent',
     issuer: 'IBM SkillsBuild',
     date: '2026',
     image: '/3.webp',
   },
   {
     id: 'IBM',
     title: 'Certificate of Accomplishment',
     issuer: 'IBM SkillsBuild',
     date: '2026',
     image: '/serti_ibm.webp',
   },
   {
     id: 'hackathon hacktiv',
     title: 'IBM SkillsBuild Hackathon 2026',
     issuer: 'IBM SkillsBuild',
     date: '2026',
     image: '/serti_hackathon_ibm.webp',
   },
   {
     id: 'kartika',
     title: 'sertifikat kartika',
     issuer: 'Codepolitan',
     date: '2026',
     image: '/serti_kartika.webp',
   },
   {
     id: 'huawei',
     title: 'overview of AI',
     issuer: 'Huawei',
     date: '2026',
     image: '/serti_huawei.webp',
   },
]
