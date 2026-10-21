import { describe, it, expect } from 'vitest';
import { pm25Level, advice } from './air';

describe('pm25Level', () => {
  it('8 -> good', () => expect(pm25Level(8)).toBe('good'));
  it('15 -> good (граница)', () => expect(pm25Level(15)).toBe('good'));
  it('20 -> moderate', () => expect(pm25Level(20)).toBe('moderate'));
  it('60 -> bad', () => expect(pm25Level(60)).toBe('bad'));
  it('120 -> danger', () => expect(pm25Level(120)).toBe('danger'));
});
describe('advice', () => {
  it('для danger есть текст', () => expect(advice('danger')).toMatch(/не выходить/i));
});