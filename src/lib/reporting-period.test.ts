import { describe, expect, it } from 'vitest';
import { getReportingPeriod } from './reporting-period';

describe('scorecard reporting period', () => {
  it('uses the current calendar quarter, including Q4 in December 2026', () => {
    expect(getReportingPeriod(new Date(2026, 11, 17)).quarter).toBe(4);
    expect(getReportingPeriod(new Date(2026, 3, 1)).quarter).toBe(2);
  });

  it('uses the current calendar year for overall performance', () => {
    expect(getReportingPeriod(new Date(2026, 11, 17)).year).toBe(2026);
    expect(getReportingPeriod(new Date(2027, 0, 1)).year).toBe(2027);
  });

  it('reports November in December and handles the previous year in January', () => {
    expect(getReportingPeriod(new Date(2026, 11, 17)).reportingMonth).toBe('November');
    const january = getReportingPeriod(new Date(2027, 0, 1));
    expect(january.reportingMonth).toBe('December');
    expect(january.reportingYear).toBe(2026);
  });
});