/**
 * The entry of an hourly series (`{ time, ... }`, ISO 8601) that is in force at `now`: the latest one that has started, or the first when none has.
 * The series covers two days and is fetched twice a day, so the screen picks its own hour.
 */
export default function currentHour(series, now = Date.now()) {
  if (!Array.isArray(series) || series.length === 0) return null;
  let current = series[0];
  series.forEach((entry) => {
    if (Date.parse(entry.time) <= now) current = entry;
  });
  return current;
}
