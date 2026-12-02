// Activities on the website are labelled from their date: Upcoming, In progress or Completed.
// Times are Malaysia time (UTC+8), as entered in the form.
const PUBLIC_STATUSES = ["published", "completed", "verified"];
const malaysiaTime = (value) => new Date(/T\d\d:\d\d$/.test(value || "") ? value + ":00+08:00" : value);
export const timeStatus = (a, now = new Date()) => {
  if (!PUBLIC_STATUSES.includes(a.status) || a.cancelledAt || a.postponedAt) return a.status;
  const start = malaysiaTime(a.date);
  if (Number.isNaN(start.getTime())) return a.status;
  const end = a.endDate ? malaysiaTime(a.endDate) : new Date(start.getTime() + (Number(a.plannedHours) || 0) * 3600000);
  if (now < start) return "upcoming";
  return now <= end ? "inprogress" : "completed";
};
