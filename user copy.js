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
const userModel = mongoose.model("users", userSchema);

module.exports = userModel;
