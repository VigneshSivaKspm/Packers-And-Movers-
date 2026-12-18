export const PLANNER_OPTIONS = {
  relocationTypes: ['Home', 'Office', 'Student', 'Furniture', 'Vehicle'],
  distances: ['Local', 'Intercity', 'Long Distance'],
  preferredServices: [
    'Packing Only',
    'Transportation Concept',
    'Packing and Transportation',
    'Full Relocation Concept',
    'Storage Concept',
  ],
  moveScales: ['Small Move', 'Medium Move', 'Large Move'],
};

export function generateIllustrativePlan({
  relocationType,
  distance,
  preferredService,
  moveScale,
}) {
  let conceptTitle = `${relocationType} ${distance} Relocation Concept`;
  let summary = '';
  const preparationSteps = [];

  if (relocationType === 'Home' && distance === 'Local' && moveScale === 'Medium Move') {
    conceptTitle = 'Household Packing and Local Relocation Concepts';
    summary =
      'Well-suited for a local apartment or family home shift where room-wise carton sorting, furniture wrapping and same-city transport coordination work together smoothly.';
  } else if (relocationType === 'Office' && (distance === 'Intercity' || distance === 'Long Distance')) {
    conceptTitle = 'Commercial Packing and Office Relocation Planning';
    summary =
      'Structured around department-level crate labelling, protective sleeves for monitors and electronics, and coordinated commercial arrival sequencing.';
  } else if (relocationType === 'Student' && moveScale === 'Small Move') {
    conceptTitle = 'Small-Load Relocation Concept';
    summary =
      'A compact, straightforward moving plan focused on study materials, clothing cartons, personal electronics and minimal furniture.';
  } else if (relocationType === 'Vehicle') {
    conceptTitle = `${distance} Vehicle Relocation Concept`;
    summary =
      'Demonstrates conceptual carrier coordination for cars or two-wheelers alongside documentation review and loading-bay verification.';
  } else if (relocationType === 'Furniture') {
    conceptTitle = 'Dedicated Furniture Preparation & Transit Concept';
    summary =
      'Focused on quilted furniture covers, corner protection, careful dismantling considerations and upright load placement.';
  } else {
    conceptTitle = `${relocationType} Relocation — ${preferredService}`;
    summary = `An illustrative ${distance.toLowerCase()} planning outline tailored for a ${moveScale.toLowerCase()} requirement focusing on ${preferredService.toLowerCase()}.`;
  }

  // Preparation considerations
  if (preferredService === 'Packing Only') {
    preparationSteps.push('Group fragile, kitchen and wardrobe belongings separately before packing begins.');
    preparationSteps.push('Review protective material quantities based on furniture surfaces and glassware.');
  } else if (preferredService === 'Storage Concept') {
    preparationSteps.push('Label sealed cartons clearly by room and priority for easy retrieval.');
    preparationSteps.push('Discuss facility access hours, permitted items and holding duration with a real provider.');
  } else {
    preparationSteps.push('Confirm doorway, elevator and parking access at both origin and destination properties.');
    preparationSteps.push('Keep essential personal documents, medications and valuables with you personally.');
  }

  if (distance === 'Intercity' || distance === 'Long Distance') {
    preparationSteps.push('Plan multi-layer corrugated wrapping and moisture-conscious sealing for longer transit.');
  } else {
    preparationSteps.push('Coordinate same-day arrival slots and basic furniture placement preferences.');
  }

  if (moveScale === 'Large Move') {
    preparationSteps.push('Schedule an in-person or video assessment to map room-by-room volume and crew sizing.');
  } else {
    preparationSteps.push('Prepare a simple personal checklist of cartons and key items before moving day.');
  }

  return {
    conceptTitle,
    summary,
    badges: [relocationType, distance, preferredService, moveScale],
    preparationSteps,
  };
}
