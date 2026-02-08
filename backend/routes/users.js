const router = require('express').Router()
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const User = require('../models/User')
const auth = require('../middleware/auth')

// Create user
router.post('/', async (req, res) => {
  const hash = await bcrypt.hash(req.body.password, 10)
  await new User({ username: req.body.username, password: hash }).save()
  res.send('User created')
})

// List users
router.get('/', async (_, res) => {
  res.json(await User.find())
})

// Login (single device)
router.post('/login', async (req, res) => {
  const user = await User.findOne({ username: req.body.username })
  if (!user) return res.status(400).send('Invalid username/password')

  if (user.token) {
    return res.status(403).send('You cannot login on another device')
  }

  const valid = await bcrypt.compare(req.body.password, user.password)
  if (!valid) return res.status(400).send('Invalid username/password')

  const token = jwt.sign({ _id: user._id }, process.env.JWT_SECRET)
  user.token = token
  await user.save()

  res.json({ token })
})

// Logout
router.post('/logout', auth, async (req, res) => {
  req.user.token = null
  await req.user.save()
  res.send('Logged out')
})

module.exports = router
