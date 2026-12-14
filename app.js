import express from 'express'
const app = express()

// Express middleware
app.use(express.json()) // To read JSON data from client
app.use(express.urlencoded({ extended: true })) // To parse URL encoded form data

/**
 * -------------- ERROR HANDLER MIDDLEWARE ----------------
 */

// app.use(errorHandler)

/**
 * -------------- SERVER ----------------
 */

// Port to listen on
const PORT = process.env.PORT || 3000
app.listen(PORT, (error) => {
  if (error) {
    throw error
  }
  console.log(`Messaging App - listening on port ${PORT}!`)
})
