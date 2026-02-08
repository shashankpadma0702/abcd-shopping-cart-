const mongoose = require('mongoose')

module.exports = mongoose.model('Cart', new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  items: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Item' }]
}))
