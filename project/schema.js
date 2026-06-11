const mongoose = require("mongoose");

const addressSchema = new mongoose.Schema({
  street: String,
  No: Number,
});

const schemaUser = new mongoose.Schema({
  name: { type: String, minLength: 10 },
  age: {
    type: mongoose.SchemaTypes.Number,
    min: 1,
    max: 120,
    validate: {
      validator: (v) => v % 2 === 0,
      message: (props) => `${props.value} is invalid`,
    },
  },
  email: { type: mongoose.SchemaTypes.String, required: true, lowercase: true },
  createdDate: { type: Date, default: () => Date.now(), immutable: true },
  updatedDate: { type: Date, default: () => Date.now() },
  bestFriend: { type: mongoose.SchemaTypes.ObjectId, ref: "user" },
  hobbies: [String],
  address: addressSchema,
});

schemaUser.methods.sayHello = function () {
  console.log(` Hi , I am ${this.name}`);
};

schemaUser.statics.findByName = function (name) {
  return this.where({ name: new RegExp(name, "i") });
};

schemaUser.query.byName = function (name) {
  return this.where({ name: new RegExp(name, "i") });
};

schemaUser.virtual("namedAge").get(function () {
  return `${this.name} < ${this.age}>`;
});

schemaUser.pre("save", function (next) {
  this.updatedDate = Date.now();
  next();
});
schemaUser.post("save", function (doc, next) {
  doc.sayHello();
  next();
});
const modelUser = mongoose.model("user", schemaUser);

module.exports = modelUser;
