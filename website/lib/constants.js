export const COMPANIES = ['Rural Transit', 'Super Five']
export const FEE = 50
export const NO_CARD = 'NO CARD DETECTED'
export const VERSION = 'Beta version 0.6.9'
export const COMPANY_COLORS = { 'Rural Transit': '#ee0000', 'Super Five': '#1b1b1b' }
export const AUTH_KEY = 'bus-alley-signed-in'

// Redux menu ids (unchanged) mapped to ?view= slugs
export const VIEWS = [
  { id: '1', slug: 'cards', label: 'RFID Card Settings' },
  { id: '2', slug: 'analytics', label: 'Data Analytics' },
  { id: '3', slug: 'departures', label: 'Departed Bus' },
  { id: '4', slug: 'revenue', label: 'Compute Revenue' },
  { id: '5', slug: 'billing', label: 'Billing Statements' },
]

export const COMPANY_BILLING = {
  'Rural Transit': {
    lines: ['Bulua, Cagayan de Oro City', 'Misamis Oriental', '9000'],
    phone: '251-8965-200',
  },
  'Super Five': {
    lines: ['67V6+275, Iligan City', 'Lanao del Norte', '9200'],
    phone: '251-8965-200',
  },
}
