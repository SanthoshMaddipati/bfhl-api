const express = require("express");
const bodyParser = require("body-parser");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());


const userInfo = {
  user_id: "john_doe_17091999",
  email: "john@xyz.com",
  roll_number: "ABCD123"
};

app.post("/bfhl", (req, res) => {
  try {
    const { data } = req.body;

    if (!Array.isArray(data)) {
      return res.status(400).json({ is_success: false, message: "Input must be an array" });
    }

    let odd_numbers = [];
    let even_numbers = [];
    let alphabets = [];
    let special_characters = [];
    let sum = 0;
    let alpha_concat = "";

    data.forEach((item) => {
      const strItem = item.toString();

      if (!isNaN(strItem)) {
        const num = Number(strItem);
        sum += num;

        if (num % 2 === 0) {
          even_numbers.push(strItem);
        } else {
          odd_numbers.push(strItem);
        }
      } else if (/^[a-zA-Z]+$/.test(strItem)) {
        alphabets.push(strItem.toUpperCase());
        alpha_concat += strItem;
      } else {
        special_characters.push(strItem);
      }
    });

    // Reverse alpha_concat with alternating caps
    const reversed = alpha_concat.split("").reverse();
    let concat_string = "";
    reversed.forEach((char, index) => {
      concat_string += index % 2 === 0 ? char.toUpperCase() : char.toLowerCase();
    });

    const response = {
      is_success: true,
      ...userInfo,
      odd_numbers,
      even_numbers,
      alphabets,
      special_characters,
      sum: sum.toString(),
      concat_string
    };

    res.status(200).json(response);
  } catch (err) {
    console.error(err);
    res.status(500).json({ is_success: false, message: "Internal server error" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
