export function pm25Level(v) {
  if (v <= 15) return 'good';
  if (v <= 35) return 'moderate';
  if (v <= 75) return 'bad';
  return 'danger';
}

export function advice(level) {
  return {
    good: 'Воздух чистый: можно гулять и проветривать.',
    moderate: 'Гулять можно, но людям с чувствительным дыханием лучше недолго.',
    bad: 'Прогулки сократите, с ребёнком лучше остаться дома. Проветривайте коротко.',
    danger: 'Лучше не выходить без необходимости, окна держите закрытыми.',
  }[level];
}