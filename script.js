const mongoose = require("mongoose");
const user = require("./user.js");

main().catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/testdb");

  const newUser = await user.create({ name: "Asik", age: 28 });
  newUser.name = "Izzad";
  console.log(newUser);
}
//const newUser = new user({ name: "Asik", age: 28 });
//newUser.save().then(() => console.log("Data added"));
