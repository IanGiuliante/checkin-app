import { authRepo } from './authRepo';
import { companyRepo } from './companyRepo';
import { branchRepo } from './branchRepo';
import { employeeRepo } from './employeeRepo';
import { punchRepo } from './punchRepo';
import { holidayRepo } from './holidayRepo';
import { storageRepo } from './storageRepo';
import { invitationRepo } from './invitationRepo';
import { systemRepo } from './systemRepo';
import type { BackendServices } from '../../contracts';

export const firebaseServices: BackendServices = {
  authRepo,
  companyRepo,
  branchRepo,
  employeeRepo,
  punchRepo,
  holidayRepo,
  storageRepo,
  invitationRepo,
  systemRepo,
};

export {
  authRepo,
  companyRepo,
  branchRepo,
  employeeRepo,
  punchRepo,
  holidayRepo,
  storageRepo,
  invitationRepo,
  systemRepo,
};
