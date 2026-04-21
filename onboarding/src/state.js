export const initialState = {
  // Step 1
  firstName: '',
  ageRange: '',
  genderIdentity: '',
  city: '',
  // Step 2
  introExtrovert: '',
  hangoutStyle: '',
  meetupFrequency: '',
  // Step 3
  interests: [],
  // Step 4
  activities: [],
  // Step 5
  importantFactors: [],
  verifiedBadge: '',
  bio: '',
  // Step 6
  genderPreference: [],
  distanceComfort: '',
  additionalInfo: '',
}

export function reducer(state, action) {
  switch (action.type) {
    case 'SET':
      return { ...state, [action.field]: action.value }
    case 'TOGGLE': {
      const arr = state[action.field]
      return {
        ...state,
        [action.field]: arr.includes(action.value)
          ? arr.filter(v => v !== action.value)
          : [...arr, action.value],
      }
    }
    default:
      return state
  }
}
