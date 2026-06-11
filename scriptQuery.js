const mongoose = require("mongoose");
const user = require("./user copy");

main().catch((err) => console.error(err.message));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/testdb");

  //Find by ID
  //const Quser = await user.findById("68e789d5492ad14532e4f3db");
  //console.log(Quser);

  // name
  // const Quser = await user.find({ name: "asik" });
  //console.log(Quser);

  // const Quser = await user.where("name").equals("asik");
  // console.log(Quser);
  /*  const Quser = await user
    .where("name")
    .equals("asik")
    .where("age")
    .gt(5)
    .limit(2)
    .select("age");
  console.log(Quser);
*/
  /* const Quser = await user
    .where("name")
    .equals("asik")
    .where("age")
    .gt(5)
    .limit(2)
    .populate("bestFriend");
  console.log(Quser);*/

  const dUser = await user.deleteOne({ _id: "68e4300e994a171a486674c9" });
  if (dUser.deletedCount > 0) {
    console.log("✅ User deleted successfully");
  } else {
    console.log("❌ No user found with that ID");
  }
}
//const newUser = new user({ name: "Asik", age: 28 });
//newUser.save().then(() => console.log("Data added"));
