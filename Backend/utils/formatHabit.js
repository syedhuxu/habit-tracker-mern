function getDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0"); // padStart ensure the length of string is 2 (8 => 08)

  return `${year}-${month}-${day}`;
}

function calculateStreak(completedDates) {
  const dateSet = new Set(completedDates); //JavaScript mein Set ek collection hota hai jo unique values store karta hai.

  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1); //getDate() current month ki date return karta hai. setDate() date ko change kar deta hai.

  const todayKey = getDateKey(today); // [todayKey] will receive something like this =>"2026-12-15"
  const yesterdayKey = getDateKey(yesterday); // will receive => "2026-12-14"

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
  const doneToday = habit.completedDates.includes(todayKey); //.includes() check karta hai ki Array ke andar koi particular value present hai ya nahi.
  const streak = calculateStreak(habit.completedDates);

  return {
    ...habit.toObject(),//Yeh Mongoose document ko normal JavaScript object mein convert karta hai.[...]=> Spread Operator= > Iska kaam hai existing object ki properties ko naye object ke andar copy karna. 
    doneToday, 
    streak,
  };
}

module.exports = {
  getDateKey,
  calculateStreak,
  formatHabit,
};
