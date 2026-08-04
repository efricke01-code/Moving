import type { ForgottenTask } from '../types';

type SeedTask = Pick<ForgottenTask, 'title' | 'category'>;

export const defaultForgottenTasks: SeedTask[] = [
  // Mail & Address
  { title: 'Submit USPS change-of-address form', category: 'Mail & Address' },
  { title: 'Update address with employer / payroll', category: 'Mail & Address' },
  { title: 'Update address on driver\'s license / state ID', category: 'Mail & Address' },
  { title: 'Update address with banks and credit cards', category: 'Mail & Address' },
  { title: 'Update address with subscriptions (streaming, magazines, Amazon)', category: 'Mail & Address' },
  { title: 'Notify friends & family of new address', category: 'Mail & Address' },

  // Utilities & Services
  { title: 'Schedule utility shutoff at old place (electric, gas, water)', category: 'Utilities & Services' },
  { title: 'Schedule utility setup at new place', category: 'Utilities & Services' },
  { title: 'Transfer or cancel internet / cable service', category: 'Utilities & Services' },
  { title: 'Update address with trash / recycling service', category: 'Utilities & Services' },
  { title: 'Set up or transfer renters/homeowners insurance', category: 'Utilities & Services' },

  // Government & Legal
  { title: 'Update voter registration', category: 'Government & Legal' },
  { title: 'Update vehicle registration & DMV address', category: 'Government & Legal' },
  { title: 'Update auto insurance policy address', category: 'Government & Legal' },
  { title: 'File IRS address change (Form 8822 if needed)', category: 'Government & Legal' },

  // Finance & Billing
  { title: 'Update address with employer for W-2 / tax forms', category: 'Finance & Billing' },
  { title: 'Update billing address on loans / mortgage', category: 'Finance & Billing' },
  { title: 'Cancel or transfer gym membership', category: 'Finance & Billing' },

  // Health & Records
  { title: 'Transfer medical / dental / vet records', category: 'Health & Records' },
  { title: 'Find new doctors, dentist, and pharmacy near new place', category: 'Health & Records' },
  { title: 'Refill prescriptions before the move', category: 'Health & Records' },

  // Home & Landlord
  { title: 'Schedule final walk-through with landlord', category: 'Home & Landlord' },
  { title: 'Request security deposit return / provide forwarding address', category: 'Home & Landlord' },
  { title: 'Take photos of old place condition before leaving', category: 'Home & Landlord' },
  { title: 'Return keys, garage remotes, and mailbox keys', category: 'Home & Landlord' },
  { title: 'Confirm move-in date and key pickup at new place', category: 'Home & Landlord' },
  { title: 'Do a final walk-through of the new place before signing', category: 'Home & Landlord' },

  // Household & Misc
  { title: 'Measure doorways/stairwells for furniture at new place', category: 'Household & Misc' },
  { title: 'Set aside an "essentials" box for the first night', category: 'Household & Misc' },
  { title: 'Back up important documents and photos', category: 'Household & Misc' },
  { title: 'Update address with schools / kids\' activities', category: 'Household & Misc' },
  { title: 'Arrange childcare or pet care for moving day', category: 'Household & Misc' },
];
