export type DocumentType = 
  | 'deed'
  | 'mortgage'
  | 'foreclosure'
  | 'pre_foreclosure'
  | 'nod'
  | 'reo'
  | 'tax_lien'
  | 'trust_transfer'
  | 'assignment'
  | 'release'
  | 'heloc'
  | 'refinance'
  | 'lis_pendens';

export type PropertyType = 
  | 'single_family'
  | 'multi_family'
  | 'commercial'
  | 'industrial'
  | 'land'
  | 'condo'
  | 'townhouse';

export type AlertStatus = 'pending' | 'sent' | 'read' | 'dismissed';

export interface PropertyProfile {
  id: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  county: string;
  parcelNumber?: string;
  propertyType?: PropertyType;
  bedrooms?: number;
  bathrooms?: number;
  squareFeet?: number;
  lotSize?: number;
  yearBuilt?: number;
  assessedValue?: number;
  marketValue?: number;
  coordinates?: [number, number];
  createdAt: Date;
  updatedAt: Date;
}

export interface PublicRecord {
  id: string;
  propertyId: string;
  property?: PropertyProfile;
  documentType: DocumentType;
  documentNumber?: string;
  recordingDate: Date;
  effectiveDate?: Date;
  grantorName?: string;
  granteeName?: string;
  lenderName?: string;
  loanAmount?: number;
  saleAmount?: number;
  interestRate?: number;
  loanTermMonths?: number;
  documentUrl?: string;
  rawData?: Record<string, any>;
  dataSourceId?: string;
  isDistressed: boolean;
  riskScore?: number;
  opportunityScore?: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserAlert {
  id: string;
  userId: string;
  name: string;
  counties: string[];
  zipCodes?: string[];
  documentTypes?: DocumentType[];
  propertyTypes?: PropertyType[];
  minLoanAmount?: number;
  maxLoanAmount?: number;
  minSaleAmount?: number;
  maxSaleAmount?: number;
  minRiskScore?: number;
  keywords?: string[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface RecordAlert {
  id: string;
  userId: string;
  userAlertId: string;
  publicRecordId: string;
  publicRecord?: PublicRecord;
  status: AlertStatus;
  sentAt?: Date;
  readAt?: Date;
  dismissedAt?: Date;
  createdAt: Date;
}

export interface DataSource {
  id: string;
  name: string;
  apiEndpoint?: string;
  countiesCovered: string[];
  syncFrequency: string;
  lastSyncAt?: Date;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface SyncLog {
  id: string;
  dataSourceId: string;
  syncStartedAt: Date;
  syncCompletedAt?: Date;
  recordsProcessed: number;
  recordsCreated: number;
  recordsUpdated: number;
  errorsCount: number;
  errorDetails?: Record<string, any>;
  status: 'running' | 'completed' | 'failed';
  createdAt: Date;
}

export interface PublicRecordFilters {
  counties?: string[];
  documentTypes?: DocumentType[];
  propertyTypes?: PropertyType[];
  dateRange?: {
    start: Date;
    end: Date;
  };
  amountRange?: {
    min: number;
    max: number;
  };
  riskScoreMin?: number;
  opportunityScoreMin?: number;
  isDistressed?: boolean;
  keywords?: string;
}

export interface PublicRecordSearchParams {
  query?: string;
  filters?: PublicRecordFilters;
  sortBy?: 'recording_date' | 'loan_amount' | 'sale_amount' | 'risk_score' | 'opportunity_score';
  sortOrder?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}