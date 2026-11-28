import type { ItineraryDestination } from './types'

const maps = (query: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`

export const dayOneDestinations: ItineraryDestination[] = [
  {
    id: 'peoples-park', day: 1, time: '7:00–8:00 AM', name: "People's Park in the Sky", place: 'Palace in the Sky, Tagaytay',
    activity: 'Panoramic sightseeing and photography.', description: 'Start with cool morning air, wide views, and an unhurried photo session from the ridge.', duration: '1 hour',
    photo: '/img/peoples-park.jpg', mapsUrl: maps("People's Park in the Sky Tagaytay"), coordinates: [14.1399, 120.9968], verifiedLocation: true,
    transportation: 'Confirm a jeepney or tricycle transfer from Tagaytay Rotonda or Olivarez. Exact routes and fares require confirmation.'
  },
  {
    id: 'crosswinds', day: 1, time: '8:00–10:00 AM', name: 'Crosswinds Tagaytay', place: 'Crosswinds, Tagaytay',
    activity: 'Breakfast, sightseeing, and photography.', description: 'Enjoy breakfast and take photos beneath the pine-lined, Swiss-inspired surroundings.', duration: '2 hours',
    photo: '/img/crosswinds-front.jpg', mapsUrl: maps('Crosswinds Tagaytay'), coordinates: [14.0954, 120.9508], verifiedLocation: true,
    transportation: 'Ask for the current tricycle or jeepney route from Tagaytay Rotonda or Olivarez. Public fares and schedules require confirmation.'
  },
  {
    id: 'tierra-maria', day: 1, time: '10:00–11:00 AM', name: 'Our Lady of Manaoag Church at Tierra de Maria', place: 'Barangay Sungay, Tagaytay',
    activity: 'Prayer, sightseeing, and photography.', description: 'Pause for prayer and quiet reflection, then take a few photographs in the peaceful surroundings.', duration: '1 hour',
    photo: '/img/manaoag-final.jpg', mapsUrl: maps('Our Lady of Manaoag at Tierra de Maria Tagaytay'), coordinates: [14.1372, 121.0051], verifiedLocation: true,
    transportation: 'Confirm a tricycle or jeepney drop-off along the Nasugbu–Tagaytay Highway via Tagaytay Rotonda or Olivarez.'
  },
  {
    id: 'picnic-grove', day: 1, time: '11:00 AM–12:00 PM', name: 'Tagaytay Picnic Grove', place: 'Barangay Sungay, Tagaytay',
    activity: 'Viewing decks, walking areas, and optional activities.', description: 'Visit the viewing decks and walking areas for more ridge scenery before lunch.', duration: '1 hour',
    photo: '/img/picnic-grove.jpg', mapsUrl: maps('Tagaytay Picnic Grove'), coordinates: [14.1275, 120.9762], verifiedLocation: true,
    transportation: 'Ask for a tricycle or jeepney toward Picnic Grove from Tagaytay Rotonda or Olivarez. Confirm routes and fares locally.'
  },
  {
    id: 'sinta-lunch', day: 1, time: '12:00–1:30 PM', name: 'Sinta, All Day Dining', place: 'Tagaytay — exact address to confirm',
    activity: 'Lunch together.', description: 'Enjoy lunch at Sinta, All Day Dining before returning to the staycation.', duration: '1.5 hours',
    photo: '/img/sinta-all-dining.jpg', mapsUrl: maps('Sinta All Day Dining Tagaytay'), verifiedLocation: false,
    transportation: 'Confirm the exact Sinta All Day Dining address and public-transfer point before leaving. Routes and fares require confirmation.'
  },
  {
    id: 'cool-residence', day: 1, time: '1:30–4:30 PM', name: 'Cool Residence Tower A', place: 'Tagaytay — exact address to confirm',
    activity: 'Return to the staycation and rest.', description: 'Head back to the staycation to rest, reset, and get ready for the late-afternoon outing.', duration: '3 hours',
    photo: '/img/cool-residence-1.jpg', mapsUrl: maps('Cool Residence Tower A Tagaytay'), verifiedLocation: false,
    transportation: 'Use Olivarez or Tagaytay Rotonda as a transfer landmark and confirm the tricycle or jeepney connection to the exact Tower A address.'
  },
  {
    id: 'taal-vista', day: 1, time: 'Around 5:00 PM', name: 'Taal Vista Hotel', place: 'Tagaytay–Nasugbu Highway',
    activity: 'Afternoon view, sightseeing, and photography.', description: 'Spend the late afternoon by the ridge for Taal Lake scenery and soft evening photographs.', duration: '1.5 hours',
    photo: '/img/taal-vista.jpg', mapsUrl: maps('Taal Vista Hotel Tagaytay'), coordinates: [14.1041, 120.9558], verifiedLocation: true,
    transportation: 'Public transport along the Tagaytay–Nasugbu corridor is possible from Olivarez or Tagaytay Rotonda. Confirm the nearest stop and return ride.'
  },
  {
    id: 'staycation-dinner', day: 1, time: 'Around 6:30 PM', name: 'Dinner at the Staycation', place: 'Cool Residence Tower A — exact address to confirm',
    activity: 'Dinner together at the staycation.', description: 'End the day with a comfortable dinner back at the staycation.', duration: '1.5 hours',
    photo: '/img/cool-residence-2.jpg', mapsUrl: maps('Cool Residence Tower A Tagaytay'), verifiedLocation: false,
    transportation: 'Confirm the exact Tower A address and the tricycle or jeepney route back to the staycation.'
  }
]

export const defaultDayTwo: ItineraryDestination[] = [
  {
    id: 'day-two-breakfast', day: 2, time: 'Morning', name: 'Food Delivery or Bag of Beans near SMDC Tagaytay', place: 'Staycation or near SMDC Tagaytay',
    activity: 'Breakfast together.', description: 'Choose a slow breakfast through food delivery at the staycation or head to Bag of Beans near SMDC Tagaytay.', duration: '1.5 hours',
    photo: '/img/bag-of-beans.jpg', mapsUrl: maps('Bag of Beans near SMDC Tagaytay'), verifiedLocation: true,
    transportation: 'If dining outside, confirm a tricycle or jeepney transfer from Tagaytay Rotonda or Olivarez. Delivery availability and fares require confirmation.'
  },
  {
    id: 'sinta-lunch-day-2', day: 2, time: 'Around 12:00 PM', name: 'Sinta, All Day Dining', place: 'Tagaytay — exact address to confirm',
    activity: 'Lunch together.', description: 'End the morning with lunch at Sinta, All Day Dining before continuing or preparing to leave.', duration: '1.5 hours',
    photo: '/img/sinta-all-dining.jpg', mapsUrl: maps('Sinta All Day Dining Tagaytay'), verifiedLocation: false,
    transportation: 'Confirm the exact restaurant address and public-transport connection before departure.'
  }
]

export const initialChecklist = []
