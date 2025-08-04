const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const LoginModel = require('./models/Login');

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/loginDB', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log("MongoDB Error:", err));

app.post('/login', async (req, res) => {
  try {
    const { loginType, email, mobile, countryCode, otp } = req.body;
    const newLogin = new LoginModel({
      loginType,
      email,
      mobile,
      countryCode,
      otp,
    });
    await newLogin.save();
    res.status(200).json({ message: 'Login saved successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3002, () => {
  console.log('Server running on http://localhost:3002');
});
