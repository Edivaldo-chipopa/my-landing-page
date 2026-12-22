/**
 * Portfolio screenshots live in src/assets/portfolio and are named by number: 01 to 10.
 *
 *   01 02 03      Vitalia Modern Dental
 *   04 05 06      Crown & Blade Barbershop
 *   07 08 09 10   Forno Vivo Pizzeria
 *
 * The .webp files are stand-ins. To use a real screenshot, save it here under the same number
 * (04.png, 04.jpg, ...). A .png or .jpg always wins over the .webp stand-in with that number.
 */
const files = import.meta.glob<string>("../assets/portfolio/*.{png,jpg,jpeg,avif,webp}", {
  eager: true,
  import: "default",
});

const screens = new Map<number, string>();
for (const [path, url] of Object.entries(files)) {
  const match = path.match(/(\d+)\.(\w+)$/);
  if (!match) continue;
  const number = Number(match[1]);
  if (!screens.has(number) || match[2] !== "webp") screens.set(number, url);
}

const pick = (...numbers: number[]) =>
  numbers.map((n) => screens.get(n)).filter((url): url is string => Boolean(url));

export type Project = {
  slug: string;
  name: string;
  category: string;
  screens: string[];
};

export const PROJECTS: Project[] = [
  {
    slug: "vitalia",
    name: "Vitalia Modern Dental",
    category: "Healthcare & Online Booking",
    screens: pick(1, 2, 3),
  },
  {
    slug: "crown-and-blade",
    name: "Crown & Blade Barbershop",
    category: "Grooming & Appointments",
    screens: pick(4, 5, 6),
  },
  {
    slug: "forno-vivo",
    name: "Forno Vivo Pizzeria",
    category: "Restaurant & Online Ordering",
    screens: pick(7, 8, 9, 10),
  },
];
