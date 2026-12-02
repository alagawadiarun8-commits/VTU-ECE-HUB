import { SUBJECTS } from './subjectsMeta.ts';
import { MODULES_CORE_1 } from './modulesCore1.ts';
import { MODULES_CORE_2 } from './modulesCore2.ts';
import { MODULES_ELECTIVES } from './modulesElectives.ts';
import { MODULES_BESK508 } from './modulesBesk508.ts';
import { MODULES_LAB } from './modulesLab.ts';
import type { ModuleData, Subject } from '../types/curriculum.ts';

export const ALL_MODULES: ModuleData[] = [
  ...MODULES_CORE_1,
  ...MODULES_CORE_2,
  ...MODULES_ELECTIVES,
  ...MODULES_BESK508,
  ...MODULES_LAB,
];

export { SUBJECTS };

export function getSubjectByCode(code: string): Subject | undefined {
  return SUBJECTS.find((s) => s.code.toUpperCase() === code.toUpperCase());
}

export function getModulesForSubject(code: string): ModuleData[] {
  return ALL_MODULES.filter(
    (m) => m.subjectCode.toUpperCase() === code.toUpperCase()
  ).sort((a, b) => a.moduleNumber - b.moduleNumber);
}

export function getModuleByCodeAndNumber(
  code: string,
  moduleNumber: number
): ModuleData | undefined {
  return ALL_MODULES.find(
    (m) =>
      m.subjectCode.toUpperCase() === code.toUpperCase() &&
      m.moduleNumber === moduleNumber
  );
}
