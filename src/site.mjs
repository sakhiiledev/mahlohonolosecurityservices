// Company facts used across the site. Change them here once and rebuild.
// Moving to a custom domain: change `url`, add the domain in Vercel, redeploy.
export const site = {
  url: 'https://mahlohonolosecurityservices.vercel.app',
  name: 'Mahlohonolo Security Services',
  legalName: 'Mahlohonolo Security Services CC',
  slogan: 'Guard. Protect. Secure.',
  email: 'mahlohonoloss@outlook.com',
  phones: [
    { label: '067 880 8072', tel: '+27678808072' },
    { label: '082 539 2327', tel: '+27825392327' },
  ],
  whatsapp: { label: '079 781 7414', id: '27797817414' },
  psira: '4768238',
  companyReg: '2001/018685/23',
  profile: '/downloads/mahlohonolo-company-profile.pdf',
};

export const branches = [
  {
    id: 'pretoria',
    city: 'Pretoria',
    province: 'Gauteng',
    lines: ['First floor, Office 112', 'Old Poyntons Building', 'Corner Church and Bosman streets'],
    street: 'First floor, Office 112, Old Poyntons Building, corner Church and Bosman streets',
    // Church Street West is now WF Nkomo Street, which is the name Google Maps uses.
    map: 'Poyntons Building, 179 WF Nkomo Street, Pretoria Central',
  },
  {
    id: 'mokopane',
    city: 'Mokopane',
    province: 'Limpopo',
    lines: ['10 Thabo Mbeki Drive'],
    street: '10 Thabo Mbeki Drive',
    map: '10 Thabo Mbeki Drive, Mokopane, Limpopo',
  },
  {
    id: 'polokwane',
    city: 'Polokwane',
    province: 'Limpopo',
    lines: ['15 Ntsu Street', 'Southern Gate'],
    street: '15 Ntsu Street, Southern Gate',
    map: '15 Ntsu Street, Polokwane, South Africa',
  },
];

// Names and guarding types come from the company profile. Contract values and contacts stay private.
export const clients = [
  { name: 'Letlhabile Mall', image: 'client-letlhabile-mall', work: 'Armed and unarmed guarding, Brits' },
  { name: 'IPHC', image: 'client-iphc', work: 'Armed and unarmed guarding' },
  { name: 'Midas', image: 'client-midas', work: 'Unarmed guarding, Mamelodi' },
  { name: 'UBS Consulting', image: 'client-ubs-consulting', work: 'Armed and unarmed guarding' },
];
