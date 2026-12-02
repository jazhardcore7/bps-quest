// Registry of unit office floor plans keyed by unitId
import { BIRO_SDM_PLAN } from './biro-sdm.js';
import { DIR_SISTEM_INFORMASI_PLAN } from './dir-sistem-informasi.js';
import { BIRO_PERENCANAAN_PLAN } from './biro-perencanaan-kerja-sama.js';

export const FLOOR_PLANS = {
  [BIRO_SDM_PLAN.unitId]: BIRO_SDM_PLAN,
  [DIR_SISTEM_INFORMASI_PLAN.unitId]: DIR_SISTEM_INFORMASI_PLAN,
  [BIRO_PERENCANAAN_PLAN.unitId]: BIRO_PERENCANAAN_PLAN
};

export function getFloorPlan(unitId) {
  if (!unitId) return null;
  return FLOOR_PLANS[unitId] || null;
}

export function hasFloorPlan(unitId) {
  return Boolean(unitId && Object.prototype.hasOwnProperty.call(FLOOR_PLANS, unitId));
}
