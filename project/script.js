//connec to mongoDB database though mongoose
const mongoose = require("mongoose");
const user = require("./schema");

main().catch((err) => console.log(err.message));
async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/practicedb");

  /*const newUser = await user.create({
    name: "Balachandra",
    age: 56,
    email: "Azure@gmail.com",
    hobbies: ["code", "play"],
    address: {
      street: "main road",
      No: 15,
    },
  });
  newUser.name = "Kayle";
  newUser.createdDate = 10; // cant execute
  console.log(newUser);*/
  /*
  const quser = await user.findById("68f0c837c89551d2168c4441");
  console.log(quser);*/
  /*const nuser = await user.find({ age: 56 });
  console.log(nuser);*/
  /*  const nuser = await user.findOne({ age: 56 });
  console.log(nuser); */
  /* const euser = await user.exists({ age: 56 });
  console.log(euser);*/
  /*  const suser = await user.where("name").equals("Balachandra");
  console.log(suser); */
  /*const suser = await user
    .where("name")
    .equals("Balachandra")
    .where("age")
    .lt(60)
    .limit(2)
    .populate("bestFriend");
  console.log(suser);*/
  const count = await user.find().limit(1);
  console.log(count);
  count.forEach((u) => u.sayHello());
  const statmd = await user.findByName("Balachandra").limit(1);
  console.log(statmd);
  const qmd = await user.findOne().byName("balachandra").limit(1);
  console.log(qmd);
  qmd.save();
  console.log(qmd);
  qmd.forEach((u) => console.log(u.namedAge));

  /*suser[0].bestFriend = "68f02b596d7944c72380e401";
  await suser[0].save();*/
}

/* 
1.Validation
2.Range Limit

3.Quesry
*/
