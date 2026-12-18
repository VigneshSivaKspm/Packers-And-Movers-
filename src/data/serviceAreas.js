export const SERVICE_LOCATIONS = [
  { id: 'hyderabad', name: 'Hyderabad', state: 'Telangana', x: 240, y: 76, featured: true },
  { id: 'bengaluru', name: 'Bengaluru', state: 'Karnataka', x: 190, y: 215, featured: true },
  { id: 'chennai', name: 'Chennai', state: 'Tamil Nadu', x: 318, y: 230, featured: true },
  { id: 'salem', name: 'Salem', state: 'Tamil Nadu', x: 235, y: 288, featured: false },
  { id: 'erode', name: 'Erode', state: 'Tamil Nadu', x: 205, y: 312, featured: false },
  { id: 'tiruppur', name: 'Tiruppur', state: 'Tamil Nadu', x: 185, y: 328, featured: false },
  { id: 'coimbatore', name: 'Coimbatore', state: 'Tamil Nadu', x: 158, y: 342, featured: true },
  { id: 'trichy', name: 'Trichy', state: 'Tamil Nadu', x: 256, y: 336, featured: false },
  { id: 'madurai', name: 'Madurai', state: 'Tamil Nadu', x: 222, y: 392, featured: false },
  { id: 'kochi', name: 'Kochi', state: 'Kerala', x: 118, y: 388, featured: true },
];

export const RELOCATION_CORRIDORS = [
  {
    id: 'chennai-coimbatore',
    label: 'Chennai to Coimbatore',
    from: 'chennai',
    to: 'coimbatore',
    note: 'Illustrative intercity household & apartment relocation corridor across Tamil Nadu.',
  },
  {
    id: 'coimbatore-bengaluru',
    label: 'Coimbatore to Bengaluru',
    from: 'coimbatore',
    to: 'bengaluru',
    note: 'Illustrative cross-state residential and professional relocation corridor.',
  },
  {
    id: 'erode-chennai',
    label: 'Erode to Chennai',
    from: 'erode',
    to: 'chennai',
    note: 'Illustrative family and student relocation route connecting western and coastal Tamil Nadu.',
  },
  {
    id: 'salem-bengaluru',
    label: 'Salem to Bengaluru',
    from: 'salem',
    to: 'bengaluru',
    note: 'Illustrative regional relocation route for working professionals and households.',
  },
  {
    id: 'regional-tn',
    label: 'Regional Tamil Nadu Relocation Concepts',
    from: 'trichy',
    to: 'madurai',
    note: 'Illustrative intra-state moving concepts across Trichy, Madurai, Tiruppur, Salem and Chennai.',
  },
];
