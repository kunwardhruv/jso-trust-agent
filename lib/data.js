export const AGENCIES = [
  { id: 'AGY-001', name: 'TechHire UK', specialty: 'Software Engineering · Cloud · DevOps', location: 'London', score: 93, placement: 89, rating: 4.8, placements: 47, complaints: 0, badge: 'TOP PERFORMER', color: '#00e5aa' },
  { id: 'AGY-002', name: 'Nexus Talent', specialty: 'Data Science · ML · AI',              location: 'Manchester', score: 81, placement: 74, rating: 4.4, placements: 29, complaints: 1, badge: 'VERIFIED',      color: '#4f8ef7' },
  { id: 'AGY-003', name: 'CodePath Recruit', specialty: 'Frontend · Mobile · Startups',   location: 'Remote/UK',  score: 67, placement: 58, rating: 3.9, placements: 18, complaints: 3, badge: 'AVERAGE',       color: '#fbbf24' },
  { id: 'AGY-004', name: 'QuantumJobs', specialty: 'Embedded · Hardware · STEM',          location: 'Edinburgh',  score: 34, placement: 21, rating: 2.1, placements: 4,  complaints: 7, badge: '⚠ CAUTION',    color: '#f87171' },
]

export const TRIGGER_PRESETS = [
  { label: 'Positive Review', type: 'REVIEW_SUBMITTED', rating: 5, reviewText: 'TechHire UK placed me in a senior cloud role within 3 weeks. The consultant understood my STEM background deeply, communicated proactively throughout, and negotiated a 12% salary uplift. Best recruitment agency experience I have had.' },
  { label: 'Negative Review', type: 'REVIEW_SUBMITTED', rating: 1, reviewText: 'Never heard back after submitting my CV. No follow-up, no communication, no placement. Complete waste of time for a STEM graduate.' },
  { label: 'Complaint Filed', type: 'COMPLAINT_FILED',  rating: 2, reviewText: 'Agency made promises about a role that did not exist. I attended a fake interview and was later told the position was filled months ago.' },
  { label: 'Suspicious Review', type: 'REVIEW_SUBMITTED', rating: 5, reviewText: 'Amazing agency. Best agency. Best best best. Five stars five stars. Amazing amazing amazing. Top top top.' },
]
