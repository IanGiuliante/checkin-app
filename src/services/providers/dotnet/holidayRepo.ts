import { apiRequest } from './apiClient';
import type { HolidayRepo } from '../../contracts';
import type { Holiday } from '../../../domain/models';

export const holidayRepo: HolidayRepo = {
  // GET /api/v1/companies/{companyId}/holidays -> Holiday[]
  async listByCompany(companyId) {
    return apiRequest<Holiday[]>(`/companies/${companyId}/holidays`);
  },

  // PUT /api/v1/companies/{companyId}/holidays/{date} -> Holiday
  async upsert(companyId, holidayDTO) {
    const id = holidayDTO.date || holidayDTO.id;
    return apiRequest<Holiday>(`/companies/${companyId}/holidays/${id}`, {
      method: 'PUT',
      body: holidayDTO,
    });
  },

  // DELETE /api/v1/companies/{companyId}/holidays/{holidayId} -> 204
  async remove(companyId, holidayId) {
    await apiRequest<void>(`/companies/${companyId}/holidays/${holidayId}`, {
      method: 'DELETE',
    });
  },
};
