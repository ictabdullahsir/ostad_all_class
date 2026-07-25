const express = require("express");
const app = express();

app.get("/", (req, res) => {
  //res.send("Hello, World! 6666666666666666666name");
  res.json({
        id: 101,
        username: 'dev_peer',
        active: true
    });
});

//const PORT = process.env.PORT || 3000;  
app.listen(3000, () => {
  console.log(`Server is running on port 3000`);
});