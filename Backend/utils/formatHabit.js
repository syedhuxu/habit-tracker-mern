function getDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function calculateStreak(completedDates) {
  const dateSet = new Set(completedDates);

  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);

  const todayKey = getDateKey(today);
  const yesterdayKey = getDateKey(yesterday);

  let cursor;
  if (dateSet.has(todayKey)) {
    cursor = today;
  } else if (dateSet.has(yesterdayKey)) {
    cursor = yesterday;
  } else {
    return 0;
  }

  let streak = 0;

  while (dateSet.has(getDateKey(cursor))) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }

  return streak;
}

function formatHabit(habit) {
  const todayKey = getDateKey(new Date());
  const doneToday = habit.completedDates.includes(todayKey);
  const streak = calculateStreak(habit.completedDates);

  return {
    ...habit.toObject(),
    doneToday,
    streak,
  };
}

module.exports = {
  getDateKey,
  calculateStreak,
  formatHabit,
};
