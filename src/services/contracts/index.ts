import type { AuthRepo } from './authRepo.contract';
import type { BranchRepo } from './branchRepo.contract';
import type { CompanyRepo } from './companyRepo.contract';
import type { EmployeeRepo } from './employeeRepo.contract';
import type { HolidayRepo } from './holidayRepo.contract';
import type { InvitationRepo } from './invitationRepo.contract';
import type { PunchRepo } from './punchRepo.contract';
import type { StorageRepo } from './storageRepo.contract';
import type { SystemRepo } from './systemRepo.contract';

export type { AuthRepo, CreateManagedUserParams } from './authRepo.contract';
export type { CompanyRepo, CompanyUsageCounts } from './companyRepo.contract';
export type { BranchRepo } from './branchRepo.contract';
export type { EmployeeRepo, BulkPayrollRuleUpdate } from './employeeRepo.contract';
export type {
  PunchRepo,
  PunchRangeFilters,
  PendingAlertsFilters,
  CreatePunchOptions,
} from './punchRepo.contract';
export type { HolidayRepo } from './holidayRepo.contract';
export type { StorageRepo } from './storageRepo.contract';
export type {
  InvitationRepo,
  CompleteOnboardingParams,
  CompleteOnboardingResult,
} from './invitationRepo.contract';
export type {
  SystemRepo,
  SystemHealthCheck,
  GlobalBranchTerminal,
} from './systemRepo.contract';

export interface BackendServices {
  authRepo: AuthRepo;
  companyRepo: CompanyRepo;
  branchRepo: BranchRepo;
  employeeRepo: EmployeeRepo;
  punchRepo: PunchRepo;
  holidayRepo: HolidayRepo;
  storageRepo: StorageRepo;
  invitationRepo: InvitationRepo;
  systemRepo: SystemRepo;
}
