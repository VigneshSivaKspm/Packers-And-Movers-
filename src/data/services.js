export const MOVE_CATEGORIES = [
  'Home Relocation',
  'Office Relocation',
  'Furniture Transportation',
  'Vehicle Transportation',
  'Storage Requirements',
];

export const MOVE_TYPES = [
  'Local Shifting',
  'Intercity Relocation',
  'Long-Distance Relocation',
];

export const PROPERTY_SIZES = [
  'Studio or Single Room',
  '1 BHK',
  '2 BHK',
  '3 BHK',
  'Villa or Larger Home',
  'Commercial Workspace',
];

export const SERVICES = [
  {
    id: 'household-relocation',
    title: 'Household Relocation',
    category: 'Home Relocation',
    tier: 'featured-home',
    shortSummary:
      'Illustrative residential moving services for families, individuals and households relocating to new homes.',
    description:
      'Thoughtfully organised residential relocation concepts built around room-by-room packing, furniture preparation, coordinated transport and destination placement.',
    highlights: [
      'Household packing concepts',
      'Furniture preparation',
      'Organised loading',
      'Transportation coordination',
      'Unloading and placement concepts',
    ],
    image: '/images/service-household.webp',
    alt: 'Organised modern Indian home living room with sealed cartons, wrapped dining chairs and uniformed movers',
  },
  {
    id: 'office-corporate-shifting',
    title: 'Office and Corporate Shifting',
    category: 'Office Relocation',
    tier: 'featured-office',
    shortSummary:
      'Commercial relocation concepts for office workspaces and business equipment.',
    description:
      'Structured commercial relocation planning covering workstations, labelled document archives, padded IT equipment sleeves and department-wise setup.',
    highlights: [
      'Office furniture',
      'Document organisation',
      'Computer and equipment preparation',
      'Workspace relocation',
      'Coordinated unpacking concepts',
    ],
    image: '/images/service-office.webp',
    alt: 'Bright office workspace prepared for relocation with labelled cartons, padded computer monitors and wrapped chairs',
  },
  {
    id: 'local-home-shifting',
    title: 'Local Home Shifting',
    category: 'Home Relocation',
    tier: 'core',
    shortSummary:
      'Relocation concepts for moves within the same city or nearby residential areas.',
    description:
      'Designed around short-distance residential moves where clear access planning, compact scheduling and careful handling keep moving day calm.',
    highlights: [
      'Apartment relocation',
      'Individual home shifting',
      'Compact household moves',
      'Local transportation coordination',
    ],
    image: '/images/service-local.webp',
    alt: 'Two uniformed movers carefully carrying sealed moving cartons along a bright apartment entrance',
  },
  {
    id: 'intercity-relocation',
    title: 'Intercity Relocation',
    category: 'Home Relocation',
    tier: 'core',
    shortSummary:
      'Illustrative long-distance household movement between different cities.',
    description:
      'Comprehensive preparation concepts for cross-city household moves, emphasising multi-layer wrapping, box categorisation and destination coordination.',
    highlights: [
      'Shipment preparation',
      'Transport coordination',
      'Packing considerations',
      'Destination-side moving arrangements',
    ],
    image: '/images/service-intercity.webp',
    alt: 'Clean closed-body moving vehicle parked outside a leafy apartment driveway with crew loading cartons',
  },
  {
    id: 'professional-packing',
    title: 'Professional Packing Services',
    category: 'Home Relocation',
    tier: 'core',
    shortSummary:
      'Show how household and commercial belongings may be prepared using suitable packing materials.',
    description:
      'Room-wise preparation using clean corrugated cartons, kraft sheets, cushioning layers and systematic carton labelling to simplify unpacking.',
    highlights: [
      'Corrugated carton selection',
      'Surface wrapping layers',
      'Clear room-wise labelling',
      'Material suitability review',
    ],
    image: '/images/service-packing.webp',
    alt: 'Trained packer wrapping a wooden side table with corrugated protective sheet and stretch wrap',
  },
  {
    id: 'furniture-transportation',
    title: 'Furniture Transportation',
    category: 'Furniture Transportation',
    tier: 'core',
    shortSummary:
      'Illustrate appropriate preparation and transportation concepts for residential and office furniture.',
    description:
      'Quilted padding, corner guards and careful two-person carrying practices suited for wooden, upholstered and modular furnishings.',
    highlights: [
      'Sofas & armchairs',
      'Beds & wardrobes',
      'Dining furniture',
      'Office furniture',
    ],
    image: '/images/service-furniture.webp',
    alt: 'Two movers using quilted moving blankets to protect and carry a modern wooden sofa',
  },
  {
    id: 'vehicle-relocation',
    title: 'Vehicle Relocation',
    category: 'Vehicle Transportation',
    tier: 'specialised',
    shortSummary:
      'Illustrative transportation concepts for suitable personal passenger vehicles and two-wheelers.',
    description:
      'Conceptual loading and carrier-coordination workflows for cars and two-wheelers, subject to vehicle condition, documentation and real provider verification.',
    highlights: [
      'Car transportation concepts',
      'Two-wheeler transportation concepts',
      'Appropriate vehicle-loading arrangements',
    ],
    image: '/images/service-vehicle.webp',
    alt: 'Enclosed vehicle carrier ramp with a passenger car secured by wheel chocks and straps in daylight',
    note: 'Subject to carrier availability, vehicle condition and transport documentation.',
  },
  {
    id: 'loading-unloading',
    title: 'Loading and Unloading',
    category: 'Home Relocation',
    tier: 'specialised',
    shortSummary:
      'Show professionally organised movement of suitable packed belongings between properties and transport vehicles.',
    description:
      'Balanced weight distribution, rubber-wheeled trolley usage and clear corridor planning help protect both belongings and residential interiors.',
    highlights: [
      'Ergonomic carton handling',
      'Protected doorway & lift transit',
      'Balanced vehicle stacking',
    ],
    image: '/images/service-loading.webp',
    alt: 'Uniformed crew using a clean hand trolley to load uniform corrugated boxes onto a padded moving van',
  },
  {
    id: 'unpacking-placement',
    title: 'Unpacking and Placement',
    category: 'Home Relocation',
    tier: 'specialised',
    shortSummary:
      'Demonstrate the conceptual placement of belongings and organisation after arriving at a destination.',
    description:
      'Settling into a new home feels easier when furniture is positioned room-by-room and priority kitchen or bedroom cartons are opened first.',
    highlights: [
      'Room-by-room box placement',
      'Furniture positioning concepts',
      'Packing-material tidy-up',
    ],
    image: '/images/service-unpacking.webp',
    alt: 'Couple happily unpacking ceramic tableware and books from open cartons in a sunlit new home',
  },
  {
    id: 'storage-warehousing',
    title: 'Storage and Warehousing',
    category: 'Storage Requirements',
    tier: 'specialised',
    shortSummary:
      'Illustrative short-term and longer-term storage concepts for suitable packed belongings.',
    description:
      'Conceptual transitional storage options for families and offices between lease dates or home renovations, depending on verified facility suitability.',
    highlights: [
      'Short-term holding concepts',
      'Palletised carton arrangement',
      'Wrapped furniture storage',
    ],
    image: '/images/service-storage.webp',
    alt: 'Clean well-lit indoor storage space with neat palletised moving cartons and blanket-wrapped furniture',
    note: 'Illustrative storage concept; facility ownership and conditions are not claimed.',
  },
  {
    id: 'fragile-item-packing',
    title: 'Fragile Item Packing',
    category: 'Home Relocation',
    tier: 'specialised',
    shortSummary:
      'Show appropriate professional preparation concepts for delicate household and decorative items.',
    description:
      'Multi-layered cushioning, cell dividers and careful carton marking designed around glassware, ceramics, mirrors, framed art and home electronics.',
    highlights: [
      'Glassware & tableware',
      'Decorative items',
      'Electronics & framed artwork',
      'Delicate household belongings',
    ],
    image: '/images/service-fragile.webp',
    alt: 'Hands carefully wrapping crystal glassware and framed artwork in bubble cushioning on a wooden table',
  },
  {
    id: 'student-small-load',
    title: 'Student and Small-Load Relocation',
    category: 'Home Relocation',
    tier: 'specialised',
    shortSummary:
      'Relocation concepts intended for smaller belongings and compact household requirements.',
    description:
      'Streamlined packing and compact transport concepts tailored for hostel moves, studio apartments and early-career relocations.',
    highlights: [
      'Books & study essentials',
      'Compact personal cartons',
      'Single-room furniture items',
    ],
    image: '/images/service-student.webp',
    alt: 'Student packing books, desk lamp and folded clothing into neat corrugated boxes in a sunlit studio',
  },
];

export function matchDiscoveryServices(category, moveType, propertySize) {
  const matched = SERVICES.filter((svc) => {
    if (category === 'Home Relocation') {
      if (propertySize === 'Studio or Single Room') {
        return [
          'student-small-load',
          'local-home-shifting',
          'professional-packing',
          'unpacking-placement',
        ].includes(svc.id);
      }
      if (moveType === 'Intercity Relocation' || moveType === 'Long-Distance Relocation') {
        return [
          'household-relocation',
          'intercity-relocation',
          'professional-packing',
          'fragile-item-packing',
        ].includes(svc.id);
      }
      return [
        'household-relocation',
        'local-home-shifting',
        'professional-packing',
        'loading-unloading',
      ].includes(svc.id);
    }

    if (category === 'Office Relocation') {
      return [
        'office-corporate-shifting',
        'professional-packing',
        'loading-unloading',
        'storage-warehousing',
      ].includes(svc.id);
    }

    if (category === 'Furniture Transportation') {
      return [
        'furniture-transportation',
        'professional-packing',
        'loading-unloading',
        'unpacking-placement',
      ].includes(svc.id);
    }

    if (category === 'Vehicle Transportation') {
      return [
        'vehicle-relocation',
        'intercity-relocation',
        'household-relocation',
      ].includes(svc.id);
    }

    if (category === 'Storage Requirements') {
      return [
        'storage-warehousing',
        'professional-packing',
        'furniture-transportation',
        'loading-unloading',
      ].includes(svc.id);
    }

    return true;
  });

  return matched.slice(0, 4);
}
