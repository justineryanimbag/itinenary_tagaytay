export interface ItineraryDestination {
  id: string
  day: 1 | 2
  time: string
  name: string
  place: string
  activity: string
  description: string
  duration: string
  photo?: string
  mapsUrl: string
  coordinates?: [number, number]
  transportation: string
  verifiedLocation?: boolean
}

export interface CustomDestination {
  id: string
  time: string
  name: string
  description: string
  mapsUrl: string
  photo?: string
}

export interface ChecklistItem {
  id: string
  label: string
  completed: boolean
  category: 'Custom'
}
