import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  setDoc,
} from 'firebase/firestore';
import { firebaseDb } from './firebaseApp';
import { mapHoliday } from './mappers';
import type { HolidayRepo } from '../../contracts';
import type { Holiday } from '../../../domain/models';

export const holidayRepo: HolidayRepo = {
  async listByCompany(companyId) {
    const snap = await getDocs(
      collection(firebaseDb, 'companies', companyId, 'holidays')
    );
    return snap.docs
      .map((d) => mapHoliday(d.id, d.data()))
      .filter((h): h is Holiday => h !== null)
      .sort((a, b) => a.date.localeCompare(b.date));
  },

  async upsert(companyId, holidayDTO) {
    const id = holidayDTO.date || holidayDTO.id;
    const payload: Holiday = {
      id,
      companyId,
      date: id,
      name: holidayDTO.name.trim(),
    };
    await setDoc(doc(firebaseDb, 'companies', companyId, 'holidays', id), payload);
    return payload;
  },

  async remove(companyId, holidayId) {
    await deleteDoc(doc(firebaseDb, 'companies', companyId, 'holidays', holidayId));
  },
};
