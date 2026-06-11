const mongoose = require("mongoose");

const addressSchema = new mongoose.Schema({
  street: Number,
  City: String,
});
const userSchema = new mongoose.Schema({
  name: { type: String, uppercase: true },
  age: {
    type: Number,
    min: 1,
    max: 90,
    validate: {
      validator: (v) => v % 2 === 0,
      message: (props) => `${props.value} is not an even Number`,
    },
  },
  email: { type: String, required: true, lowercase: true, minLength: 15 },
  createdAt: { type: Date, default: () => Date.now(), immutable: true },
  UpdatedAt: { type: Date, default: () => Date.now() },
  bestFriend: { type: mongoose.SchemaTypes.ObjectId, ref: "users" },
  hobbies: [String],
  address: addressSchema,
});
userSchema.methods.sayHi = function () {
  console.log(`hi , my name is ${this.name}`);
};

userSchema.statics.findByName = function (name) {
  return this.where({ name: new RegExp(name, "i") });
};
//“Find all documents where the name field matches this regular expression (case-insensitive).”
userSchema.query.ByName = function (name) {
  return this.where({ name: new RegExp(name, "i") });
};
//“Find all documents where the name field matches this pattern, ignoring case.”

userSchema.virtual("namedEmail").get(function () {
  return `${this.name} <${this.email}>`;
});

userSchema.pre("save", function (next) {
  this.UpdatedAt = Date.now();
  next();
});
//This middleware automatically sets UpdatedAt to the current date every time
// a document is saved. It ensures timestamps are always updated without manually setting them.

userSchema.post("save", function (doc, next) {
  doc.sayHi();
  next();
});
/*This middleware runs after a document is saved.
It receives the saved document (doc) 
and can perform actions like logging, sending notifications, or calling instance methods like sayHi(). */
const userModel = mongoose.model("users", userSchema);

module.exports = userModel;
