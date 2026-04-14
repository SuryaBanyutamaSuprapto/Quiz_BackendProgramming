module.exports = (db) =>
  db.model(
    'prizes',
    db.Schema({
      name: String,
      amount: Number,
      remaining_amount: Number,
    })
  );
