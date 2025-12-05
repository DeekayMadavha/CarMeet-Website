import { MeetupEvent } from './auth';

export interface EventReminder {
  eventId: string;
  lastShown: string;
}

const REMINDERS_KEY = 'carmeetup_reminders';

// Get already shown reminders
export const getShownReminders = (): EventReminder[] => {
  const reminders = localStorage.getItem(REMINDERS_KEY);
  return reminders ? JSON.parse(reminders) : [];
};

// Mark reminder as shown
export const markReminderShown = (eventId: string): void => {
  const reminders = getShownReminders();
  const existingIndex = reminders.findIndex(r => r.eventId === eventId);
  
  if (existingIndex !== -1) {
    reminders[existingIndex].lastShown = new Date().toISOString();
  } else {
    reminders.push({
      eventId,
      lastShown: new Date().toISOString()
    });
  }
  
  localStorage.setItem(REMINDERS_KEY, JSON.stringify(reminders));
};

// Check if reminder was shown in last 24 hours
export const wasReminderShownRecently = (eventId: string): boolean => {
  const reminders = getShownReminders();
  const reminder = reminders.find(r => r.eventId === eventId);
  
  if (!reminder) return false;
  
  const lastShown = new Date(reminder.lastShown);
  const now = new Date();
  const hoursSinceShown = (now.getTime() - lastShown.getTime()) / (1000 * 60 * 60);
  
  // Only show reminder once per day
  return hoursSinceShown < 24;
};

// Check if event is within 2 days
export const isEventWithinTwoDays = (eventDate: string): boolean => {
  const event = new Date(eventDate);
  const now = new Date();
  
  // Reset time to start of day for accurate comparison
  event.setHours(0, 0, 0, 0);
  now.setHours(0, 0, 0, 0);
  
  const diffTime = event.getTime() - now.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  // Event is within 2 days (0, 1, or 2 days away)
  return diffDays >= 0 && diffDays <= 2;
};

// Get events that need reminders
export const getEventsNeedingReminders = (savedEventIds: string[], allEvents: MeetupEvent[]): MeetupEvent[] => {
  const savedEvents = allEvents.filter(event => savedEventIds.includes(event.id));
  
  return savedEvents.filter(event => {
    const needsReminder = isEventWithinTwoDays(event.date);
    const notShownRecently = !wasReminderShownRecently(event.id);
    return needsReminder && notShownRecently;
  });
};
