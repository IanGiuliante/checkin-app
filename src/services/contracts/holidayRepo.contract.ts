import type { Holiday } from '../../domain/models';

export interface HolidayRepo {
  listByCompany(companyId: string): Promise<Holiday[]>;
  upsert(companyId: string, holiday: Holiday): Promise<Holiday>;
  remove(companyId: string, holidayId: string): Promise<void>;
}
