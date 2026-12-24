import { JOBS } from '../data/portfolio';
import { careerScale, formatMonths } from './career-scale';

describe('careerScale', () => {
  const scale = careerScale(JOBS, new Date(2026, 11, 25));

  it('counts the first and last month of each job', () => {
    expect(scale.jobs.map((job) => job.duration)).toEqual(['10 mos', '3 mos', '3 yrs 11 mos']);
  });

  it('fills the bar with no gaps or overlaps', () => {
    const [current, middle, first] = scale.jobs;
    expect(first.left).toBe(0);
    expect(middle.left).toBeCloseTo(first.width);
    expect(current.left).toBeCloseTo(first.width + middle.width);
    expect(current.left + current.width).toBeCloseTo(100);
  });

  it('marks each January', () => {
    expect(scale.years.map((tick) => tick.year)).toEqual([2022, 2023, 2024, 2025, 2026]);
  });

  it('writes singular and whole-year lengths', () => {
    expect(formatMonths(1)).toBe('1 mo');
    expect(formatMonths(12)).toBe('1 yr');
    expect(formatMonths(25)).toBe('2 yrs 1 mo');
  });
});
