// Helper functions for testing the reminder system

export const createTestEventInTwoDays = () => {
  const today = new Date();
  const twoDaysFromNow = new Date(today);
  twoDaysFromNow.setDate(today.getDate() + 2);
  
  return {
    date: twoDaysFromNow.toISOString().split('T')[0],
    time: '10:00',
  };
};

export const createTestEventTomorrow = () => {
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  
  return {
    date: tomorrow.toISOString().split('T')[0],
    time: '14:00',
  };
};

export const createTestEventToday = () => {
  const today = new Date();
  
  return {
    date: today.toISOString().split('T')[0],
    time: '18:00',
  };
};
