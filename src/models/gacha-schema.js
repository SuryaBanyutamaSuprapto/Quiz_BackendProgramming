module.exports = (db) =>
  db.model(
    'gachas',
    db.Schema({
      user_name: String,
      timestamp: { type: Date, default: Date.now },
      win_prize: Boolean,
      reward_name: String,
    })
  );
