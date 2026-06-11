const mongoose = require("mongoose");
const user = require("./user copy");

main().catch((err) => console.error(err.message));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/testdb");

  const newUser = await user.create({
    name: "Asik",
    age: 32,
    email: "contact@gmail.com",
    hobbies: ["Coding", "Playing", "Running"],
    address: { street: 45, City: "Colombo" },
  });
  newUser.name = "Aaseek";
  await newUser.save();
  console.log(newUser);
}
//const newUser = new user({ name: "Asik", age: 28 });
//newUser.save().then(() => console.log("Data added"));
