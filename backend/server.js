const express = require("express")
const cors = require("cors")
const { connectWithRetry } = require("./db")
const { router: usersRouter, createTable } = require("./routes/users")  

const app = express()
app.use(cors())
app.use(express.json())

app.get("/", (req, res) => {
  res.send("Hello from backend!")
});

app.use("/users", usersRouter)  

console.log("⏳ Waiting 10s for MySQL to initialize...");
setTimeout(() => {
  connectWithRetry(() => {
    createTable()  
    app.listen(3000, () => {
      console.log("Server running on port 3000")
    })
  })
}, 10000);