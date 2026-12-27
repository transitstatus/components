// Made-up numbers for both demo pages. They're random with a fixed seed, so both pages show the same ones.
const DAY = 24 * 60 * 60 * 1000;
const today = Date.UTC(2026, 11, 26);

let seed = 11;
const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const date = (time, options) => new Intl.DateTimeFormat("en-US", { timeZone: "UTC", ...options }).format(time);
const monthDay = (time) => date(time, { month: "short", day: "numeric" });
const isFirst = (time) => new Date(time).getUTCDate() === 1;

export const dollars = (amount) => `$${Math.round(amount).toLocaleString("en-US")}`;

// ---- totals over time

export const months = [412, 388, 521, 604, 733, 918, 1104, 1067, 842, 760, 915, 683].map((value, i) => ({
  label: date(Date.UTC(2026, i, 1), { month: "short" }),
  name: date(Date.UTC(2026, i, 1), { month: "long", year: "numeric" }),
  value,
  partial: i === 11
}));

const holidays = {
  "Nov 24": 1.7,
  "Nov 25": 2.1,
  "Nov 26": 1.35,
  "Nov 28": 1.6,
  "Nov 29": 2,
  "Dec 23": 1.6,
  "Dec 26": 1.5
};
export const users = Array.from({ length: 90 }, (_, i) => {
  const time = today - (89 - i) * DAY;
  const weekly = [1.12, 0.96, 0.9, 0.93, 1.02, 1.16, 0.98][new Date(time).getUTCDay()];
  return {
    label: monthDay(time),
    name: date(time, { weekday: "short", month: "short", day: "numeric" }),
    value: Math.round((6200 + i * 9) * weekly * (holidays[monthDay(time)] ?? 1) * (0.95 + random() * 0.1)),
    tick: isFirst(time)
  };
});

// ---- live service

export const lines = [
  { label: "Red", color: "#c60c30", values: [39, 7] },
  { label: "Blue", color: "#00a1de", values: [43, 9] },
  { label: "Brown", color: "#62361b", values: [22, 2] },
  { label: "Green", color: "#009b3a", values: [19, 3] },
  { label: "Orange", color: "#f9461c", values: [16, 1] },
  { label: "Purple", color: "#522398", values: [9, 0] },
  { label: "Yellow", color: "#f9e300", values: [2, 0] }
];

// ---- time of day

export const hours = ["12 AM", "3 AM", "6 AM", "9 AM", "12 PM", "3 PM", "6 PM", "9 PM"].map((label, i) => ({
  label,
  tick: i % 2 === 0
}));
export const trainsPerHour = [
  { label: "Mon–Fri", values: [4, 6, 17, 11, 10, 17, 16, 9] },
  { label: "Sat", values: [5, 4, 6, 9, 11, 11, 10, 8] },
  { label: "Sun", values: [5, 4, 5, 8, 10, 10, 9, 7] }
];

const arrivals = (...waits) => {
  let minutes = 0;
  return [0, ...waits].map((wait) => new Date(2026, 11, 26, 10, 32 + (minutes += wait)));
};
export const waits = [
  { label: "To O'Hare", times: arrivals(6, 7, 14, 2, 8, 17, 1, 9, 7) },
  { label: "To Forest Park", times: arrivals(8, 7, 12, 4, 9, 8, 7, 6, 8) }
];

// ---- a recording: 8 minutes at 10 samples a second

export const recording = (() => {
  // seconds, throttle notch, brake pipe reduction in psi
  const controls = [
    [0, 0, 22],
    [14, 0, 0],
    [22, 2, 0],
    [28, 4, 0],
    [36, 6, 0],
    [48, 8, 0],
    [118, 5, 0],
    [142, 3, 0],
    [168, 0, 0],
    [180, 0, 9],
    [196, 0, 14],
    [214, 0, 20],
    [232, 0, 24],
    [268, 0, 0],
    [276, 3, 0],
    [284, 5, 0],
    [294, 8, 0],
    [352, 6, 0],
    [378, 4, 0],
    [398, 0, 0],
    [404, 0, 10],
    [418, 0, 17],
    [436, 0, 23],
    [470, 0, 24]
  ];
  const samples = { speed: [], throttle: [], pipe: [], cylinder: [] };
  let speed = 0;
  let pipe = 88;
  let cylinder = 55;
  for (let i = 0; i < 4800; i++) {
    const [, notch, reduction] = controls.findLast(([second]) => second <= i / 10);
    pipe += (110 - reduction - pipe) * 0.02;
    cylinder += (Math.min(64, reduction * 2.5) - cylinder) * 0.022;
    const pull = notch * Math.min(0.34, 5.2 / Math.max(speed, 1));
    speed = Math.max(0, speed + (pull - 0.05 - speed * 0.0035 - cylinder * 0.038) * 0.1);
    samples.speed.push(Math.max(0, speed && speed + (random() - 0.5) * 0.7));
    samples.throttle.push(notch);
    samples.pipe.push(pipe + (random() - 0.5) * 0.8);
    samples.cylinder.push(Math.max(0, cylinder + (random() - 0.5) * 0.9));
  }
  return samples;
})();

const unit = (name) => (value) => `${Math.round(value)} ${name}`;
const topSpeed = Math.max(...recording.speed);
export const recorder = {
  title: "Event recorder",
  value: unit("mph")(topSpeed),
  note: "top speed",
  marked: recording.speed.indexOf(topSpeed),
  lanes: [
    { label: "Speed", max: 80, format: unit("mph"), values: recording.speed },
    { label: "Throttle", max: 8, range: "notch 0 to 8", values: recording.throttle },
    { label: "Brake pipe", min: 60, max: 120, format: unit("psi"), values: recording.pipe },
    { label: "Brake cylinder", max: 80, format: unit("psi"), values: recording.cylinder }
  ],
  name: (i) => `at 2:${24 + Math.floor(i / 600)}:${String(Math.floor(i / 10) % 60).padStart(2, "0")} PM`,
  ticks: [0, 2, 4, 6, 8].map((minute) => ({ at: minute * 600, label: `2:${24 + minute} PM` }))
};

// ---- a year with a value for some days

export const hoursOnTrains = {};
for (let day = 2; day < 360; day += 5 + Math.floor(random() * 14)) {
  for (let i = 0; i < 1 + Math.floor(random() * 3); i++) {
    hoursOnTrains[new Date(Date.UTC(2026, 0, day + i)).toISOString().slice(0, 10)] = 1 + Math.floor(random() * 13);
  }
}

// ---- apartment prices: every day for 90 days, the price of moving in on each of the next 60

const checks = 90;
const ahead = 60;
const firstCheck = today - (checks - 1) * DAY;
const dates = Array.from({ length: checks + ahead - 1 }, (_, i) => firstCheck + i * DAY);
const extraForLease = { 12: 0, 9: 87, 6: 236, 3: 610 };
export const leases = Object.keys(extraForLease).map(Number).reverse();

const levels = [];
for (let level = 0, next = 0; levels.length < checks; ) {
  if (levels.length >= next) {
    level += (random() - 0.52) * 58;
    next += 2 + Math.floor(random() * 5);
  }
  levels.push(level + (levels.length >= 47 && levels.length < 58 ? -104 : 0));
}

const price = (lease, check, i) => {
  const daysAhead = i - check;
  const isClosed = new Date(dates[i]).getUTCDay() === 0;
  if (daysAhead < 0 || daysAhead >= ahead || isClosed || check === 31 || check === 32) return null;
  const season = 118 * Math.cos(((i - 4) / 112) * Math.PI);
  const notice = daysAhead < 7 ? -46 : daysAhead < 21 ? 0 : daysAhead < 42 ? 38 : 71;
  return Math.round(3420 + extraForLease[lease] + levels[check] + season + notice + ((i * 7) % 5) * 3);
};

export const rent = (lease) => {
  const columns = dates.map((time) => ({
    label: monthDay(time),
    name: `Move in ${date(time, { weekday: "short", month: "short", day: "numeric" })}`,
    tick: isFirst(time)
  }));
  const rows = dates.slice(0, checks).map((time, check) => ({
    label: monthDay(time),
    name: `checked ${monthDay(time)}`,
    tick: isFirst(time),
    values: dates.map((_, i) => price(lease, check, i))
  }));
  const versions = rows.map((row) => row.values);
  const latest = columns.map((column, i) => ({ ...column, value: versions.at(-1)[i] }));
  const known = versions.at(-1).filter((value) => value !== null);
  return { columns, rows, past: versions.slice(0, -1), latest, lowest: Math.min(...known) };
};

export const change = ({ first, last }) => {
  const difference = last.value - first.value;
  if (!difference) return `same as on ${first.row.label}`;
  return `${difference < 0 ? "down" : "up"} ${dollars(Math.abs(difference))} since ${first.row.label}`;
};

// ---- average delay for every hour of 60 days

export const delays = {
  columns: Array.from({ length: 60 }, (_, i) => {
    const time = today - (59 - i) * DAY;
    return { label: monthDay(time), name: date(time, { weekday: "short", month: "short", day: "numeric" }) };
  }),
  rows: Array.from({ length: 24 }, (_, hour) => {
    const label = `${hour % 12 || 12} ${hour < 12 ? "AM" : "PM"}`;
    const rush = Math.max(0, 5 - Math.abs(hour - 8) * 2, 7 - Math.abs(hour - 17) * 2);
    return {
      label,
      tick: hour % 6 === 0,
      values: Array.from({ length: 60 }, (_, i) => {
        const isWeekend = [0, 6].includes(new Date(today - (59 - i) * DAY).getUTCDay());
        const storm = i > 37 && i < 41 ? 9 : 0;
        return Math.round((isWeekend ? 1 : rush + 1) + storm * random() + random() * 3);
      })
    };
  })
};
