// State and UT codes for Indian companies.
// Source: MCA India — Registrar of Companies jurisdiction list.
// Ref: https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/roc.html

export interface StateRecord {
  name: string;
  roc: string;
}

export const STATE_CODES: Record<string, StateRecord> = {
  AN: { name: 'Andaman & Nicobar Islands', roc: 'ROC Kolkata' },
  AP: { name: 'Andhra Pradesh',            roc: 'ROC Vijayawada' },
  AR: { name: 'Arunachal Pradesh',         roc: 'ROC Shillong' },
  AS: { name: 'Assam',                     roc: 'ROC Guwahati' },
  BR: { name: 'Bihar',                     roc: 'ROC Patna' },
  CH: { name: 'Chandigarh',               roc: 'ROC Chandigarh' },
  CT: { name: 'Chhattisgarh',             roc: 'ROC Bilaspur' },
  DD: { name: 'Daman & Diu',              roc: 'ROC Ahmedabad' },
  DL: { name: 'Delhi',                    roc: 'ROC Delhi' },
  DN: { name: 'Dadra & Nagar Haveli',     roc: 'ROC Ahmedabad' },
  GA: { name: 'Goa',                      roc: 'ROC Goa' },
  GJ: { name: 'Gujarat',                  roc: 'ROC Ahmedabad' },
  HP: { name: 'Himachal Pradesh',         roc: 'ROC Chandigarh' },
  HR: { name: 'Haryana',                  roc: 'ROC Delhi / Gurgaon' },
  JH: { name: 'Jharkhand',               roc: 'ROC Ranchi' },
  JK: { name: 'Jammu & Kashmir',         roc: 'ROC Jammu' },
  KA: { name: 'Karnataka',               roc: 'ROC Bangalore' },
  KL: { name: 'Kerala',                  roc: 'ROC Ernakulam' },
  LA: { name: 'Ladakh',                  roc: 'ROC Jammu' },
  LD: { name: 'Lakshadweep',             roc: 'ROC Ernakulam' },
  MH: { name: 'Maharashtra',             roc: 'ROC Mumbai / Pune' },
  ML: { name: 'Meghalaya',               roc: 'ROC Shillong' },
  MN: { name: 'Manipur',                 roc: 'ROC Shillong' },
  MP: { name: 'Madhya Pradesh',          roc: 'ROC Gwalior' },
  MZ: { name: 'Mizoram',                 roc: 'ROC Shillong' },
  NL: { name: 'Nagaland',                roc: 'ROC Shillong' },
  OR: { name: 'Odisha',                  roc: 'ROC Cuttack' },
  PB: { name: 'Punjab',                  roc: 'ROC Chandigarh' },
  PY: { name: 'Puducherry',              roc: 'ROC Chennai' },
  RJ: { name: 'Rajasthan',              roc: 'ROC Jaipur' },
  SK: { name: 'Sikkim',                  roc: 'ROC Kolkata' },
  TG: { name: 'Telangana',              roc: 'ROC Hyderabad' },
  TN: { name: 'Tamil Nadu',             roc: 'ROC Chennai / Coimbatore' },
  TR: { name: 'Tripura',                roc: 'ROC Shillong' },
  UP: { name: 'Uttar Pradesh',          roc: 'ROC Kanpur' },
  UT: { name: 'Uttarakhand',            roc: 'ROC Dehradun' },
  WB: { name: 'West Bengal',            roc: 'ROC Kolkata' },
};
