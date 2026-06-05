import { createContext, useContext, useState, useCallback } from 'react';

const EVENT_KEY = 'eventCriteria';

const defaultCriteria = {
  date: '',
  time: '',
  location: '',
  genres: [],
  eventType: '',
};

function loadCriteria() {
  try {
    const stored = sessionStorage.getItem(EVENT_KEY);
    return stored ? { ...defaultCriteria, ...JSON.parse(stored) } : defaultCriteria;
  } catch {
    return defaultCriteria;
  }
}

const EventContext = createContext(null);

export function EventProvider({ children }) {
  const [eventCriteria, setEventCriteriaState] = useState(loadCriteria);

  const setEventCriteria = useCallback((criteria) => {
    setEventCriteriaState(criteria);
    sessionStorage.setItem(EVENT_KEY, JSON.stringify(criteria));
  }, []);

  return (
    <EventContext.Provider value={{ eventCriteria, setEventCriteria }}>
      {children}
    </EventContext.Provider>
  );
}

export function useEvent() {
  const context = useContext(EventContext);
  if (!context) {
    throw new Error('useEvent must be used within EventProvider');
  }
  return context;
}

export { defaultCriteria };
