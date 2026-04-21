import { INTERESTS, ACTIVITIES, IMPORTANT_FACTORS, GENDER_PREFS, DISTANCE_OPTIONS,
         PERSONALITY_CARDS, HANGOUT_CARDS } from '../constants'

function lookup(list, id) { return list.find(x => x.id === id) }
function lookupAll(list, ids) { return ids.map(id => lookup(list, id)).filter(Boolean) }

function Section({ title, children }) {
  return (
    <div className="mb-6">
      <h3 className="text-xs font-bold uppercase tracking-widest text-warm-muted mb-3">{title}</h3>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  )
}

function Pill({ children }) {
  return <span className="summary-pill">{children}</span>
}

export default function ProfileSummary({ data, onSubmit }) {
  const personality = lookup(PERSONALITY_CARDS, data.introExtrovert)
  const hangout     = lookup(HANGOUT_CARDS, data.hangoutStyle)
  const interests   = lookupAll(INTERESTS, data.interests)
  const activities  = lookupAll(ACTIVITIES, data.activities)
  const factors     = lookupAll(IMPORTANT_FACTORS, data.importantFactors)
  const genderPrefs = lookupAll(GENDER_PREFS, data.genderPreference)
  const distance    = lookup(DISTANCE_OPTIONS, data.distanceComfort)

  const handleSubmit = () => {
    const profile = {
      identity: {
        firstName: data.firstName,
        ageRange: data.ageRange,
        genderIdentity: data.genderIdentity || null,
        city: data.city || null,
      },
      socialStyle: {
        personality: data.introExtrovert,
        hangoutPreference: data.hangoutStyle,
        meetupFrequency: data.meetupFrequency,
      },
      interests: data.interests,
      activities: data.activities,
      trustAndSafety: {
        importantFactors: data.importantFactors,
        wantsVerifiedBadge: data.verifiedBadge === 'yes',
        bio: data.bio || null,
      },
      matchPreferences: {
        genderPreference: data.genderPreference,
        distanceComfort: data.distanceComfort,
        additionalInfo: data.additionalInfo || null,
      },
    }
    console.log('🤝 Friendr profile ready for matching API:', JSON.stringify(profile, null, 2))
    onSubmit(profile)
  }

  return (
    <div className="step-enter-forward">
      {/* Hero */}
      <div className="text-center mb-8">
        <div className="text-5xl mb-4">🎉</div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-warm-dark">
          Here's your friendship profile
        </h1>
        <p className="text-warm-muted mt-2 text-sm">
          This is what we'll use to find your people
        </p>
      </div>

      <div className="bg-white rounded-3xl shadow-card border border-warm-border overflow-hidden">
        {/* Profile header */}
        <div className="bg-gradient-to-r from-terracotta to-coral p-6 text-white">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center text-2xl font-bold">
              {data.firstName ? data.firstName[0].toUpperCase() : '?'}
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold">{data.firstName || 'Friend'}</h2>
              <p className="text-white/80 text-sm">
                {[data.ageRange, data.city].filter(Boolean).join(' · ')}
                {data.genderIdentity && ` · ${data.genderIdentity}`}
              </p>
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          {/* Social style */}
          {(personality || hangout || data.meetupFrequency) && (
            <Section title="Social style">
              {personality && <Pill>{personality.emoji} {personality.label}</Pill>}
              {hangout     && <Pill>{hangout.emoji} {hangout.label}</Pill>}
              {data.meetupFrequency && <Pill>🗓️ {data.meetupFrequency.replace(/-/g, ' ')}</Pill>}
            </Section>
          )}

          {/* Interests */}
          {interests.length > 0 && (
            <Section title={`Interests (${interests.length})`}>
              {interests.map(i => <Pill key={i.id}>{i.emoji} {i.label}</Pill>)}
            </Section>
          )}

          {/* Activities */}
          {activities.length > 0 && (
            <Section title={`Activities I'd say yes to (${activities.length})`}>
              {activities.map(a => <Pill key={a.id}>{a.emoji} {a.label}</Pill>)}
            </Section>
          )}

          {/* Bio */}
          {data.bio && (
            <div className="mb-6">
              <h3 className="text-xs font-bold uppercase tracking-widest text-warm-muted mb-2">About me</h3>
              <p className="text-warm-dark text-sm leading-relaxed italic bg-cream rounded-xl p-4 border border-warm-border">
                "{data.bio}"
              </p>
            </div>
          )}

          {/* What matters */}
          {factors.length > 0 && (
            <Section title="What matters most to me">
              {factors.map(f => <Pill key={f.id}>{f.label}</Pill>)}
            </Section>
          )}

          {/* Verified badge */}
          {data.verifiedBadge && (
            <Section title="Verified profile">
              <Pill>{data.verifiedBadge === 'yes' ? '✅ Yes, get me verified' : '⏳ Maybe later'}</Pill>
            </Section>
          )}

          {/* Match prefs */}
          {(genderPrefs.length > 0 || distance) && (
            <Section title="Looking for">
              {genderPrefs.map(g => <Pill key={g.id}>{g.label}</Pill>)}
              {distance && <Pill>{distance.label}</Pill>}
            </Section>
          )}

          {data.additionalInfo && (
            <div className="mb-6">
              <h3 className="text-xs font-bold uppercase tracking-widest text-warm-muted mb-2">Extra note</h3>
              <p className="text-warm-dark text-sm italic bg-cream rounded-xl p-4 border border-warm-border">
                "{data.additionalInfo}"
              </p>
            </div>
          )}
        </div>
      </div>

      {/* CTA */}
      <button
        onClick={handleSubmit}
        className="w-full mt-6 py-4 rounded-2xl text-lg font-bold text-white
                   bg-gradient-to-r from-terracotta to-coral
                   hover:from-terracotta-dark hover:to-terracotta
                   active:scale-98 transition-all duration-200 shadow-card-selected
                   flex items-center justify-center gap-3"
      >
        <span>🤝</span> Find My People
      </button>
      <p className="text-center text-xs text-warm-muted mt-3">
        Your profile data is logged to console (check DevTools)
      </p>
    </div>
  )
}
