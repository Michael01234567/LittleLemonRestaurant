import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { Simulate } from "react-dom/test-utils";
import { MemoryRouter } from "react-router-dom";
import App from "./App";
import { getRestaurantClock } from "./utils/reservations";

let container;
let root;

function tomorrow() {
  const date = getRestaurantClock().date;
  const next = new Date(`${date}T00:00:00Z`);
  next.setUTCDate(next.getUTCDate() + 1);
  return next.toISOString().slice(0, 10);
}

beforeEach(() => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  window.scrollTo = jest.fn();
  Element.prototype.scrollIntoView = jest.fn();
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(async () => {
  await act(async () => root.unmount());
  container.remove();
  delete global.IS_REACT_ACT_ENVIRONMENT;
});

async function renderApp(path = "/") {
  await act(async () => {
    root.render(
      <MemoryRouter initialEntries={[path]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <App />
      </MemoryRouter>
    );
  });
}

const find = (selector) => container.querySelector(selector);
const heading = () => find("main h1").textContent;
const options = () => Array.from(find("#time").options).map(({ value }) => value);

async function click(element) {
  await act(async () => { element.click(); });
}

async function change(selector, value) {
  const element = find(selector);
  await act(async () => {
    element.value = value;
    Simulate.change(element);
  });
}

async function submit() {
  await act(async () => { Simulate.submit(find("form")); });
}

describe("Little Lemon user journeys", () => {
  test("homepage links to the reservation form and all main fields have labels", async () => {
    await renderApp();
    expect(heading()).toBe("Little Lemon");
    expect(find("#specials")).not.toBeNull();
    await click(find("main a[href='/reserve']"));
    expect(heading()).toBe("Reserve a Table");
    expect(find("#time").disabled).toBe(true);
    for (const name of ["date", "time", "guests", "occasion", "name", "email"]) {
      expect(find(`label[for="${name}"]`)).not.toBeNull();
      expect(find(`#${name}`)).not.toBeNull();
    }
    expect(find("#date").min).toBe(getRestaurantClock().date);
    expect(find("#email").type).toBe("email");
  });

  test("a blank form cannot submit and shows required field errors", async () => {
    await renderApp("/reserve");
    await submit();
    expect(heading()).toBe("Reserve a Table");
    expect(find("#date-error").textContent).toBe("Choose a date");
    expect(find("#seating-error").textContent).toBe("Choose indoor or outdoor seating");
    expect(find("#name-error").textContent).toBe("Enter your name");
    expect(find("#email-error").textContent).toBe("Enter your email address");
    expect(find("#date").getAttribute("aria-invalid")).toBe("true");
  });

  test("switching seating clears an invalid time and updates the available slots", async () => {
    await renderApp("/reserve");
    await change("#date", tomorrow());
    await click(find("#seating-indoor"));
    expect(options()).toEqual(["", "17:00", "18:00", "19:00", "20:00"]);
    await change("#time", "17:00");
    await click(find("#seating-outdoor"));
    expect(find("#time").value).toBe("");
    expect(options()).toEqual(["", "18:00", "19:00", "21:00", "22:00"]);
    await change("#time", "19:00");
    await click(find("#seating-indoor"));
    expect(find("#time").value).toBe("19:00");
    await change("#date", "2020-01-01");
    expect(find("#time").value).toBe("");
    expect(find("#time").disabled).toBe(true);
  });

  test("a valid reservation displays its exact details and does not promise an email", async () => {
    await renderApp("/reserve");
    await change("#date", tomorrow());
    await click(find("#seating-outdoor"));
    await change("#time", "21:00");
    await change("#guests", "4");
    await change("#occasion", "Birthday");
    await change("#name", " Michael ");
    await change("#email", "michael@example.com");
    await submit();
    expect(heading()).toBe("Reservation Confirmed (Demo)");
    const details = find(".confirmation-card").textContent;
    for (const value of ["Michael", "michael@example.com", tomorrow(), "21:00", "4", "Birthday", "outdoor"]) {
      expect(details).toContain(value);
    }
    expect(find("main [role='status']").textContent).toContain("no email has been sent");
    await click(find("main a[href='/']"));
    expect(heading()).toBe("Little Lemon");
  });

  test("menu link from the reservation page navigates to the homepage specials", async () => {
    await renderApp("/reserve");
    await click(find("nav[aria-label='Main navigation'] a[href='/#specials']"));
    expect(heading()).toBe("Little Lemon");
    expect(find("#specials")).toBe(document.activeElement);
    expect(Element.prototype.scrollIntoView).toHaveBeenCalled();
  });

  test("mobile navigation toggles and closes when navigating", async () => {
    await renderApp();
    const toggle = find(".navbar-toggler");
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    await click(toggle);
    expect(find("#mainNav").classList.contains("show")).toBe(true);
    await click(find("#mainNav a[href='/reserve']"));
    expect(heading()).toBe("Reserve a Table");
    expect(find(".navbar-toggler").getAttribute("aria-expanded")).toBe("false");
    expect(find("#mainNav").classList.contains("show")).toBe(false);
  });

  test("direct confirmation visits recover safely without reservation state", async () => {
    await renderApp("/confirmation");
    expect(heading()).toBe("No Reservation Found");
    await click(find("main a[href='/reserve']"));
    expect(heading()).toBe("Reserve a Table");
  });

  test("unknown routes show a helpful recovery link", async () => {
    await renderApp("/not-a-page");
    expect(heading()).toBe("Page Not Found");
    await click(find("main a[href='/']"));
    expect(heading()).toBe("Little Lemon");
  });
});
