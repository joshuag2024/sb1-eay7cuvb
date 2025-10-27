export const APP_NAME = 'KingdomTap';

export const USER_ROLES = {
  INVESTOR: 'investor',
  LENDER: 'lender',
  BROKER: 'broker',
  WHOLESALER: 'wholesaler'
} as const;

export const PROPERTY_TYPES = [
  'Single Family',
  'Multi Family',
  'Commercial',
  'Land'
] as const;

export const DEAL_STATUS = {
  ACTIVE: 'active',
  PENDING: 'pending',
  SOLD: 'sold',
  ARCHIVED: 'archived'
} as const;

export const DEFAULT_AVATAR = 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e';