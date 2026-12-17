export function getReportingPeriod(now = new Date()) {
  const year = now.getFullYear();
  const quarter = Math.floor(now.getMonth() / 3) + 1;
  const previousMonth = new Date(year, now.getMonth() - 1, 1);

  return {
    year,
    quarter,
    reportingMonth: previousMonth.toLocaleDateString('en-GB', { month: 'long' }),
    reportingYear: previousMonth.getFullYear(),
  };
}