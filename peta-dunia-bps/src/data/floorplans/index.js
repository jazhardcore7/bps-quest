// Registry of unit office floor plans keyed by unitId
import { BIRO_SDM_PLAN } from './biro-sdm.js';

export const FLOOR_PLANS = {
  [BIRO_SDM_PLAN.unitId]: BIRO_SDM_PLAN
};

export function getFloorPlan(unitId) {
  if (!unitId) return null;
  return FLOOR_PLANS[unitId] || null;
}

export function hasFloorPlan(unitId) {
  return Boolean(unitId && Object.prototype.hasOwnProperty.call(FLOOR_PLANS, unitId));
}
