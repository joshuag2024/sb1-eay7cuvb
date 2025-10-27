import { PublicRecordsService } from './publicRecordsService';
import type { PublicRecord, PropertyProfile, DataSource } from '../../types/publicRecords';

interface AttomDataResponse {
  property: {
    address: {
      line1: string;
      line2?: string;
      locality: string;
      countrySubd: string;
      postal1: string;
    };
    lot: {
      lotSize1?: number;
    };
    building: {
      size: {
        bldgSize?: number;
      };
      rooms: {
        beds?: number;
        baths?: number;
      };
      construction: {
        yearBuilt?: number;
      };
    };
    assessment: {
      assessed: {
        assdTtlValue?: number;
      };
      market: {
        mktTtlValue?: number;
      };
    };
  };
  deed: {
    deedType: string;
    recordingDate: string;
    saleAmt?: number;
    grantor?: string;
    grantee?: string;
  };
  mortgage?: {
    lenderName?: string;
    loanAmt?: number;
    interestRate?: number;
    loanType?: string;
  };
}

export class DataIngestionService {
  private static readonly BATCH_SIZE = 100;
  private static readonly RATE_LIMIT_DELAY = 1000; // 1 second between API calls

  // Main ingestion orchestrator
  static async runDataSync(dataSourceId: string): Promise<void> {
    try {
      console.log(`Starting data sync for source: ${dataSourceId}`);
      
      // Create sync log entry
      const syncLog = await this.createSyncLog(dataSourceId);
      
      try {
        // Get data source configuration
        const dataSource = await this.getDataSource(dataSourceId);
        if (!dataSource || !dataSource.isActive) {
          throw new Error('Data source not found or inactive');
        }

        // Process each county
        let totalProcessed = 0;
        let totalCreated = 0;
        let totalUpdated = 0;
        let totalErrors = 0;

        for (const county of dataSource.countiesCovered) {
          try {
            const result = await this.processCountyData(dataSource, county);
            totalProcessed += result.processed;
            totalCreated += result.created;
            totalUpdated += result.updated;
            totalErrors += result.errors;
          } catch (error) {
            console.error(`Error processing county ${county}:`, error);
            totalErrors++;
          }
        }

        // Update sync log with completion
        await this.completeSyncLog(syncLog.id, {
          recordsProcessed: totalProcessed,
          recordsCreated: totalCreated,
          recordsUpdated: totalUpdated,
          errorsCount: totalErrors,
          status: totalErrors > 0 ? 'completed' : 'completed'
        });

        console.log(`Data sync completed. Processed: ${totalProcessed}, Created: ${totalCreated}, Updated: ${totalUpdated}, Errors: ${totalErrors}`);

      } catch (error) {
        // Update sync log with failure
        await this.completeSyncLog(syncLog.id, {
          status: 'failed',
          errorDetails: { error: error instanceof Error ? error.message : 'Unknown error' }
        });
        throw error;
      }

    } catch (error) {
      console.error('Data sync failed:', error);
      throw error;
    }
  }

  // Process data for a specific county
  private static async processCountyData(dataSource: DataSource, county: string): Promise<{
    processed: number;
    created: number;
    updated: number;
    errors: number;
  }> {
    let processed = 0;
    let created = 0;
    let updated = 0;
    let errors = 0;

    try {
      // Fetch data from external API (example with ATTOM Data)
      const records = await this.fetchCountyRecords(dataSource, county);
      
      // Process records in batches
      for (let i = 0; i < records.length; i += this.BATCH_SIZE) {
        const batch = records.slice(i, i + this.BATCH_SIZE);
        
        try {
          const result = await this.processBatch(batch, dataSource.id);
          processed += result.processed;
          created += result.created;
          updated += result.updated;
          errors += result.errors;
        } catch (error) {
          console.error('Batch processing error:', error);
          errors += batch.length;
        }

        // Rate limiting
        await this.delay(this.RATE_LIMIT_DELAY);
      }

    } catch (error) {
      console.error(`Error fetching data for county ${county}:`, error);
      errors++;
    }

    return { processed, created, updated, errors };
  }

  // Fetch records from external API
  private static async fetchCountyRecords(dataSource: DataSource, county: string): Promise<AttomDataResponse[]> {
    // This is a mock implementation - replace with actual API calls
    // Example for ATTOM Data API
    
    const mockData: AttomDataResponse[] = [
      {
        property: {
          address: {
            line1: '123 Main St',
            locality: 'Austin',
            countrySubd: 'TX',
            postal1: '78701'
          },
          lot: { lotSize1: 7500 },
          building: {
            size: { bldgSize: 2400 },
            rooms: { beds: 4, baths: 3 },
            construction: { yearBuilt: 1995 }
          },
          assessment: {
            assessed: { assdTtlValue: 450000 },
            market: { mktTtlValue: 520000 }
          }
        },
        deed: {
          deedType: 'foreclosure',
          recordingDate: '2024-01-15',
          saleAmt: 380000,
          grantor: 'Bank of America',
          grantee: 'REO Holdings LLC'
        },
        mortgage: {
          lenderName: 'Wells Fargo',
          loanAmt: 320000,
          interestRate: 6.5,
          loanType: 'conventional'
        }
      }
    ];

    // Simulate API delay
    await this.delay(500);
    
    return mockData;
  }

  // Process a batch of records
  private static async processBatch(records: AttomDataResponse[], dataSourceId: string): Promise<{
    processed: number;
    created: number;
    updated: number;
    errors: number;
  }> {
    let processed = 0;
    let created = 0;
    let updated = 0;
    let errors = 0;

    for (const record of records) {
      try {
        // Create or update property profile
        const propertyData = this.mapToPropertyProfile(record);
        const property = await PublicRecordsService.upsertPropertyProfile(propertyData);

        // Create public record
        const publicRecordData = this.mapToPublicRecord(record, property.id, dataSourceId);
        await PublicRecordsService.bulkInsertRecords([publicRecordData]);

        created++;
        processed++;
      } catch (error) {
        console.error('Error processing record:', error);
        errors++;
        processed++;
      }
    }

    return { processed, created, updated, errors };
  }

  // Map external data to PropertyProfile
  private static mapToPropertyProfile(data: AttomDataResponse): Omit<PropertyProfile, 'id' | 'createdAt' | 'updatedAt'> {
    return {
      address: data.property.address.line1,
      city: data.property.address.locality,
      state: data.property.address.countrySubd,
      zipCode: data.property.address.postal1,
      county: 'Travis', // This should come from the API or be mapped
      parcelNumber: undefined, // Should come from API
      propertyType: 'single_family', // Should be mapped from API data
      bedrooms: data.property.building.rooms.beds,
      bathrooms: data.property.building.rooms.baths,
      squareFeet: data.property.building.size.bldgSize,
      lotSize: data.property.lot.lotSize1,
      yearBuilt: data.property.building.construction.yearBuilt,
      assessedValue: data.property.assessment.assessed.assdTtlValue,
      marketValue: data.property.assessment.market.mktTtlValue
    };
  }

  // Map external data to PublicRecord
  private static mapToPublicRecord(data: AttomDataResponse, propertyId: string, dataSourceId: string): Omit<PublicRecord, 'id' | 'createdAt' | 'updatedAt'> {
    return {
      propertyId,
      documentType: this.mapDocumentType(data.deed.deedType),
      documentNumber: undefined, // Should come from API
      recordingDate: new Date(data.deed.recordingDate),
      effectiveDate: undefined,
      grantorName: data.deed.grantor,
      granteeName: data.deed.grantee,
      lenderName: data.mortgage?.lenderName,
      loanAmount: data.mortgage?.loanAmt,
      saleAmount: data.deed.saleAmt,
      interestRate: data.mortgage?.interestRate,
      loanTermMonths: undefined,
      documentUrl: undefined,
      rawData: data,
      dataSourceId,
      isDistressed: this.isDistressedDocument(data.deed.deedType),
      riskScore: undefined, // Will be calculated by trigger
      opportunityScore: undefined // Will be calculated by trigger
    };
  }

  // Map external document types to our enum
  private static mapDocumentType(externalType: string): any {
    const typeMap: Record<string, any> = {
      'foreclosure': 'foreclosure',
      'pre-foreclosure': 'pre_foreclosure',
      'deed': 'deed',
      'mortgage': 'mortgage',
      'tax_lien': 'tax_lien',
      'nod': 'nod',
      'reo': 'reo',
      'lis_pendens': 'lis_pendens'
    };

    return typeMap[externalType.toLowerCase()] || 'deed';
  }

  // Determine if document indicates distress
  private static isDistressedDocument(documentType: string): boolean {
    const distressedTypes = ['foreclosure', 'pre-foreclosure', 'nod', 'tax_lien', 'lis_pendens'];
    return distressedTypes.includes(documentType.toLowerCase());
  }

  // Helper methods for sync logging
  private static async createSyncLog(dataSourceId: string): Promise<any> {
    // Mock implementation - replace with actual Supabase call
    return {
      id: 'mock-sync-log-id',
      dataSourceId,
      syncStartedAt: new Date(),
      status: 'running'
    };
  }

  private static async completeSyncLog(syncLogId: string, updates: any): Promise<void> {
    // Mock implementation - replace with actual Supabase call
    console.log('Sync log completed:', syncLogId, updates);
  }

  private static async getDataSource(dataSourceId: string): Promise<DataSource | null> {
    // Mock implementation - replace with actual Supabase call
    return {
      id: dataSourceId,
      name: 'ATTOM Data',
      apiEndpoint: 'https://api.attomdata.com',
      countiesCovered: ['Travis', 'Harris', 'Dallas'],
      syncFrequency: '1 day',
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  private static delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // Schedule recurring syncs
  static async scheduleRecurringSync(dataSourceId: string, frequency: string): Promise<void> {
    // This would integrate with a job scheduler like pg_cron or external service
    console.log(`Scheduling recurring sync for ${dataSourceId} every ${frequency}`);
    
    // For now, we'll use a simple interval (in production, use proper job scheduling)
    const intervalMs = this.parseFrequencyToMs(frequency);
    
    setInterval(async () => {
      try {
        await this.runDataSync(dataSourceId);
      } catch (error) {
        console.error('Scheduled sync failed:', error);
      }
    }, intervalMs);
  }

  private static parseFrequencyToMs(frequency: string): number {
    // Parse frequency strings like "1 day", "6 hours", etc.
    const [amount, unit] = frequency.split(' ');
    const num = parseInt(amount);
    
    switch (unit) {
      case 'minute':
      case 'minutes':
        return num * 60 * 1000;
      case 'hour':
      case 'hours':
        return num * 60 * 60 * 1000;
      case 'day':
      case 'days':
        return num * 24 * 60 * 60 * 1000;
      default:
        return 24 * 60 * 60 * 1000; // Default to 1 day
    }
  }
}