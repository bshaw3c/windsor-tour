const floors = [
  { id: 'first', label: 'First floor', crop: [76, 18, 752, 946] },
  { id: 'second', label: 'Second floor', crop: [780, 226, 1456, 866] },
  { id: 'outside', label: 'Outside' }
];

// Coordinates are percentages of the cropped floor plan.
// Listing numbers are preserved in the image filenames.
const rooms = [
  { id: 'living', name: 'Living Room', floor: 'first', point: [22, 44], photos: [6, 10, 11] },
  { id: 'kitchen', name: 'Kitchen', floor: 'first', point: [52, 45], photos: [5, 7, 8, 9] },
  { id: 'dining', name: 'Dining Area', floor: 'first', point: [52, 21], photos: [12] },
  { id: 'primary', name: 'Primary Bedroom', floor: 'first', point: [81, 19], photos: [13, 14, 54, 55, 65, 66] },
  { id: 'primary-bath', name: 'Primary Bath', floor: 'first', point: [85, 39], photos: [15, 16, 17, 18, 56, 57] },
  { id: 'primary-closet', name: 'Primary Walk-in Closet', floor: 'first', point: [85, 54], photos: [19, 58, 59, 71, 72] },
  { id: 'pantry', name: 'Pantry', floor: 'first', point: [70, 52], photos: [22, 60, 61, 62, 73, 74, 75] },
  { id: 'laundry', name: 'Laundry', floor: 'first', point: [46, 65], photos: [21] },
  { id: 'foyer', name: 'Foyer', floor: 'first', point: [34, 70], photos: [4] },
  { id: 'mudroom', name: 'Garage Entry & Hall', floor: 'first', point: [46, 77], photos: [20], tentative: true },
  { id: 'first-side-bedroom', name: 'Side Bedroom', floor: 'first', point: [16, 59], photos: [23, 51, 52, 53, 70], description: 'Narrow downstairs bedroom with wood floors.' },
  { id: 'first-front-bedroom', name: 'Front Bedroom', floor: 'first', point: [17, 90], photos: [27], tentative: true },
  { id: 'first-bath', name: 'First-floor Hall Bath', floor: 'first', point: [13, 70], photos: [31], tentative: true },
  { id: 'garage', name: 'Garage', floor: 'first', point: [75, 75], photos: [49, 50] },
  { id: 'bonus', name: 'Bonus Room & Wet Bar', floor: 'second', point: [21, 39], photos: [32, 33, 34, 36] },
  { id: 'storage', name: 'Walk-out Storage', floor: 'second', point: [52, 25], photos: [35], tentative: true },
  { id: 'second-left-bedroom', name: 'Upstairs Bedroom · Left on Plan', floor: 'second', point: [40, 75], photos: [24, 46, 45, 63, 68], tentative: true },
  { id: 'second-right-bedroom', name: 'Upstairs Bedroom · Right on Plan', floor: 'second', point: [85, 40], photos: [25, 44, 67] },
  { id: 'second-lower-bedroom', name: 'Upstairs Bedroom · Bottom of Plan', floor: 'second', point: [74, 83], photos: [26, 47, 48, 64, 69], tentative: true },
  { id: 'second-hall-bath', name: 'Upstairs Hall Bath', floor: 'second', point: [52, 40], photos: [29, 30], tentative: true },
  { id: 'second-side-bath', name: 'Upstairs Side Bath', floor: 'second', point: [92, 65], photos: [28, 43], tentative: true },
  { id: 'front', name: 'Front Exterior & Entry', floor: 'outside', photos: [1, 2, 3] },
  { id: 'porch', name: 'Covered Back Porch', floor: 'outside', photos: [37, 38] },
  { id: 'yard', name: 'Backyard', floor: 'outside', photos: [39, 40, 41] }
];

const photoNames = [
  'front-exterior', 'front-exterior-wide', 'front-entry', 'foyer', 'kitchen-island',
  'living-room-toward-kitchen', 'kitchen-wide', 'kitchen-counters', 'kitchen-toward-pantry',
  'living-room-fireplace', 'living-room-seating', 'dining-area', 'primary-bedroom-wide',
  'primary-bedroom-entry', 'primary-bath-vanity', 'primary-bath-wide', 'primary-shower',
  'primary-soaking-tub', 'primary-walk-in-closet', 'mudroom', 'laundry', 'pantry', 'side-bedroom',
  'bedroom-patterned-blue-bedding', 'bedroom-light-blue-bedding', 'bedroom-red-bedding',
  'bedroom-solid-blue-bedding', 'bath-white-vanity', 'bath-double-vanity', 'bath-tub-close-up',
  'bath-subway-tile', 'bonus-room-wide', 'bonus-room-seating', 'bonus-room-wet-bar',
  'walk-out-storage', 'bonus-room-window-and-ceiling-fan', 'covered-porch-toward-house',
  'covered-porch-toward-yard', 'backyard-fire-pit', 'rear-exterior', 'backyard-wide',
  'floor-plan',
  'upstairs-side-bath-visit',
  'upstairs-left-closet-attic-access',
  'upstairs-left-blue-bedroom-visit',
  'upstairs-right-bedroom-closet',
  'upstairs-red-bedroom-visit',
  'upstairs-red-bedroom-closet',
  'garage-door-and-storage',
  'garage-windows-and-shelving',
  'downstairs-side-bedroom-door',
  'downstairs-side-bedroom-window',
  'downstairs-side-bedroom-closet',
  'primary-bedroom-bed-and-doorways',
  'primary-bedroom-reverse-view',
  'primary-bath-tub-visit',
  'primary-bath-shower-visit',
  'primary-closet-rear-shelving',
  'primary-closet-entry-shelving',
  'pantry-under-stairs-shelves',
  'pantry-appliance-shelves',
  'pantry-main-shelves',
  'double-window-bedroom-mockup',
  'red-bedroom-mockup',
  'primary-bedroom-doorways-mockup',
  'primary-bedroom-windows-mockup',
  'attached-bath-bedroom-closet-mockup',
  'double-window-bedroom-closet-mockup',
  'red-bedroom-closet-mockup',
  'downstairs-side-bedroom-closet-mockup',
  'primary-closet-rear-mockup',
  'primary-closet-entry-mockup',
  'pantry-under-stairs-mockup',
  'pantry-appliance-shelves-mockup',
  'pantry-main-shelves-mockup'
];

function photoPath(number) {
  return 'assets/' + String(number).padStart(2, '0') + '-' + photoNames[number - 1] + '.jpg';
}
