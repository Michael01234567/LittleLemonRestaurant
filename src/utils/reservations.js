import * as Yup from "yup";

// The restaurant is in Chicago; availability uses its local date and time,
// not the visitor's timezone or UTC date.
export const restaurantTimeZone = "America/Chicago";

export const seatingTimes = Object.freeze({
  indoor: Object.freeze(["17:00", "18:00", "19:00", "20:00"]),
  outdoor: Object.freeze(["18:00", "19:00", "21:00", "22:00"]),
});

export const occasions = ["Birthday", "Anniversary", "Casual Dinner"];

const clockFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: restaurantTimeZone,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

export function getRestaurantClock(now = new Date()) {
  const parts = Object.fromEntries(
    clockFormatter.formatToParts(now).map(({ type, value }) => [type, value])
  );
  return {
    date: `${parts.year}-${parts.month}-${parts.day}`,
    time: `${parts.hour}:${parts.minute}`,
  };
}

export function isValidDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const parsed = new Date(`${value}T00:00:00Z`);
  return Number.isFinite(parsed.getTime()) &&
    parsed.toISOString().slice(0, 10) === value;
}

export function getAvailableTimes(date, seating, now = new Date()) {
  const clock = getRestaurantClock(now);
  if (!isValidDate(date) || date < clock.date ||
      !Object.prototype.hasOwnProperty.call(seatingTimes, seating)) {
    return [];
  }
  return seatingTimes[seating].filter(
    (time) => date > clock.date || time > clock.time
  );
}

export function createReservationSchema(now = () => new Date()) {
  return Yup.object({
    date: Yup.string()
      .required("Choose a date")
      .test("valid-date", "Choose a valid date", (value) => !value || isValidDate(value))
      .test("future-date", "Date cannot be in the past", (value) =>
        !value || !isValidDate(value) || value >= getRestaurantClock(now()).date),
    seating: Yup.string()
      .required("Choose indoor or outdoor seating")
      .oneOf(Object.keys(seatingTimes), "Choose indoor or outdoor seating"),
    time: Yup.string()
      .required("Choose a time")
      .test("available-time", "Choose an available time for your date and seating", function (value) {
        return !value || getAvailableTimes(this.parent.date, this.parent.seating, now()).includes(value);
      }),
    guests: Yup.number()
      .typeError("Enter a number of guests")
      .integer("Enter a whole number of guests")
      .min(1, "Minimum 1 guest")
      .max(10, "Maximum 10 guests")
      .required("Enter the number of guests"),
    name: Yup.string().trim().required("Enter your name"),
    email: Yup.string().trim().email("Enter a valid email address").required("Enter your email address"),
    occasion: Yup.string().oneOf(["", ...occasions], "Choose a valid occasion"),
  });
}

// A summary may be revisited after its time has passed, so only validate its
// shape here, not whether the original time is still available.
export function isReservationSummary(value) {
  return Boolean(
    value && typeof value === "object" &&
    typeof value.name === "string" && value.name.trim() &&
    typeof value.email === "string" && value.email.trim() &&
    isValidDate(value.date) &&
    Number.isInteger(value.guests) && value.guests >= 1 && value.guests <= 10 &&
    Object.prototype.hasOwnProperty.call(seatingTimes, value.seating) &&
    seatingTimes[value.seating].includes(value.time) &&
    (value.occasion === "" || occasions.includes(value.occasion))
  );
}
