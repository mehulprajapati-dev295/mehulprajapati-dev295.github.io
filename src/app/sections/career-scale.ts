import { Job } from '../data/portfolio';

const toMonths = (yearMonth: string) => {
  const [year, month] = yearMonth.split('-').map(Number);
  return year * 12 + month - 1;
};

/** Length in words, e.g. 47 months is "3 yrs 11 mos". */
export function formatMonths(months: number): string {
  const years = Math.floor(months / 12);
  const rest = months % 12;
  return [years && `${years} yr${years > 1 ? 's' : ''}`, rest && `${rest} mo${rest > 1 ? 's' : ''}`]
    .filter(Boolean)
    .join(' ');
}

/** Places each job on a bar running from the first job's start to now, in percent. */
export function careerScale(jobs: Job[], now: Date) {
  const current = now.getFullYear() * 12 + now.getMonth();
  const spans = jobs.map((job) => {
    const start = toMonths(job.start);
    // Both the first and last month count as worked.
    const end = (job.end ? toMonths(job.end) : Math.max(current, start)) + 1;
    return { job, start, end };
  });
  const first = Math.min(...spans.map((span) => span.start));
  const last = Math.max(...spans.map((span) => span.end));
  const percent = (months: number) => (months / (last - first)) * 100;

  const years: { year: number; left: number }[] = [];
  for (let month = Math.ceil(first / 12) * 12; month < last; month += 12) {
    years.push({ year: month / 12, left: percent(month - first) });
  }
  return {
    years,
    jobs: spans.map(({ job, start, end }) => ({
      ...job,
      duration: formatMonths(end - start),
      left: percent(start - first),
      width: percent(end - start),
    })),
  };
}
