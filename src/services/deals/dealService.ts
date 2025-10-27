import { UnifiedService } from '../unified/unifiedService';
import type { Deal, DealFormData } from '../../types/deal';

export class DealService {
  static async publishDeal(dealData: DealFormData): Promise<Deal> {
    return await UnifiedService.createDeal(dealData);
  }

  static async getDeals() {
    return await UnifiedService.getDeals();
  }
}