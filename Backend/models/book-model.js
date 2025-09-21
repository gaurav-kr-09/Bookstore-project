import mongoose from "mongoose";

const BookSchema = mongoose.Schema({
  name: {
    type:String,
    required: true,
    trim: true
  },
  title: String,
  price: {
    type:String,
    required: [true, 'please enter price, enter ) in case of free'],
    trim: true
  },
  category: String,
  image: {
    type: String,
    default: 'https://img.freepik.com/free-vector/hand-drawn-flat-design-stack-books-illustration_23-2149341898.jpg?t=st=1758347970~exp=1758351570~hmac=1cec1286201bf63cb7e97df0590ef46b114a4bb7d00e35c8d950cc8e348f9391&w=1480'
  }
});

export default mongoose.model('Book', BookSchema);