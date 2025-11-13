import db from "#db/client";
import { createEmployee } from "#db/queries/employees";
import { faker } from "@faker-js/faker";

await db.connect();
await seedEmployees();
await db.end();
console.log("🌱 Database seeded.");

async function seedEmployees() {
  // TODO
  const MIN_EMPLOYEES = 10;

  for (let i = 0; i < MIN_EMPLOYEES; i++) {
    const name = `${faker.person.firstName()} ${faker.person.lastName()}`;
    const birthday = faker.date.between({
      from: "1960-01-01",
      to: "2005-12-31",
    });
    const salary = faker.number.int({ min: 50000, max: 150000 });

    const birthdayStr = birthday.toISOString().split("T")[0];

    await createEmployee({ name, birthday: birthdayStr, salary });
  }
}
