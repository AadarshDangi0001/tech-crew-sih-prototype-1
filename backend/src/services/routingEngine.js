// Simple placeholder routing engine.
// In a real system this could use ML / rules based on polygons, departments coverage, etc.

const RULES = [
  { category: 'road', department: 'Public Works' },
  { category: 'sanitation', department: 'Sanitation' },
  { category: 'streetlight', department: 'Electrical' },
  { category: 'water', department: 'Water Supply' }
];

export function autoAssignDepartment(category) {
  const match = RULES.find(r => r.category === category);
  return match ? match.department : 'General';
}
