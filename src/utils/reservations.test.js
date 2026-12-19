import {
  createReservationSchema,
  getAvailableTimes,
  getRestaurantClock,
  isReservationSummary,
  isValidDate,
} from "./reservations";

const now = new Date("2026-07-15T23:30:00Z"); // 18:30 in Chicago
const valid = {
  name: "Michael",
  email: "michael@example.com",
  date: "2026-07-16",
  seating: "indoor",
  time: "17:00",
  guests: 2,
  occasion: "",
};
const schema = createReservationSchema(() => now);

describe("reservation availability", () => {
  test("uses the Chicago calendar date even across UTC midnight", () => {
    expect(getRestaurantClock(new Date("2026-07-16T01:15:00Z"))).toEqual({
      date: "2026-07-15",
      time: "20:15",
    });
  });

  test("excludes times that have already started today", () => {
    expect(getAvailableTimes("2026-07-15", "indoor", now)).toEqual(["19:00", "20:00"]);
    expect(getAvailableTimes("2026-07-15", "outdoor", now)).toEqual(["19:00", "21:00", "22:00"]);
    expect(getAvailableTimes("2026-07-15", "outdoor", new Date("2026-07-16T03:00:00Z"))).toEqual([]);
  });

  test("returns seating-specific slots for a future date", () => {
    expect(getAvailableTimes("2026-07-16", "indoor", now)).toEqual(["17:00", "18:00", "19:00", "20:00"]);
    expect(getAvailableTimes("2026-07-16", "outdoor", now)).toEqual(["18:00", "19:00", "21:00", "22:00"]);
  });

  test.each(["", "2026-07-14", "2026-02-30", "2026-13-01"])(
    "returns no times for the invalid date %s",
    (date) => expect(getAvailableTimes(date, "indoor", now)).toEqual([])
  );

  test.each(["", "bar", "constructor", "toString"])(
    "safely rejects invalid seating %s",
    (seating) => expect(getAvailableTimes(valid.date, seating, now)).toEqual([])
  );

  test("validates real calendar dates including leap years", () => {
    expect(isValidDate("2028-02-29")).toBe(true);
    expect(isValidDate("2026-02-29")).toBe(false);
  });
});

describe("reservation validation", () => {
  test("accepts a valid reservation and trims contact details", async () => {
    await expect(schema.validate({ ...valid, name: " Michael ", email: " michael@example.com " }))
      .resolves.toMatchObject(valid);
  });

  test.each([
    ["date", "", "Choose a date"],
    ["date", "2026-07-14", "Date cannot be in the past"],
    ["date", "2026-02-30", "Choose a valid date"],
    ["seating", "bar", "Choose indoor or outdoor seating"],
    ["time", "", "Choose a time"],
    ["time", "22:00", "Choose an available time"],
    ["guests", 0, "Minimum 1 guest"],
    ["guests", 11, "Maximum 10 guests"],
    ["guests", 2.5, "Enter a whole number of guests"],
    ["guests", "", "Enter a number of guests"],
    ["name", "   ", "Enter your name"],
    ["email", "not-an-email", "Enter a valid email address"],
    ["occasion", "Unknown", "Choose a valid occasion"],
  ])("rejects an invalid %s (%s)", async (key, value, message) => {
    await expect(schema.validateAt(key, { ...valid, [key]: value })).rejects.toThrow(message);
  });

  test("rejects a time that has passed on today's date", async () => {
    await expect(schema.validateAt("time", { ...valid, date: "2026-07-15", time: "18:00" }))
      .rejects.toThrow("Choose an available time");
  });

  test("guards confirmation route against missing or malformed state", () => {
    expect(isReservationSummary(valid)).toBe(true);
    expect(isReservationSummary(null)).toBe(false);
    expect(isReservationSummary({ ...valid, guests: "2" })).toBe(false);
    expect(isReservationSummary({ ...valid, seating: "bar" })).toBe(false);
    expect(isReservationSummary({ ...valid, time: "22:00" })).toBe(false);
  });
});
