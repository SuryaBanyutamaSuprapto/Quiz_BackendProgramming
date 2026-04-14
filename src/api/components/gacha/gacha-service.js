const repo = require('./gacha-repository');
const { errorResponder, errorTypes } = require('../../../core/errors');

// Inisialisasi database hadiah
repo.initializePrizes();

async function playGacha(userName) {
  const todayCount = await repo.countGachaToday(userName);
  if (todayCount >= 5) {
    throw errorResponder(
      errorTypes.UNPROCESSABLE_ENTITY,
      'Limit gacha harian sudah habis (maksimal 5 kali per hari).'
    );
  }

  const availablePrizes = await repo.getAvailablePrizes();
  let isWin = false;
  let wonPrize = null;

  if (availablePrizes.length > 0) {
    const chance = Math.random();
    if (chance <= 0.25) {
      const randomIndex = Math.floor(Math.random() * availablePrizes.length);
      const selectedPrize = availablePrizes[randomIndex];

      const updateResult = await repo.decreasePrizeAmount(selectedPrize._id);
      if (updateResult.modifiedCount > 0) {
        isWin = true;
        wonPrize = selectedPrize.name;
      }
    }
  }

  await repo.recordGacha(userName, isWin, wonPrize);

  return {
    message: isWin
      ? 'Selamat! Anda menang hadiah.'
      : 'Maaf, Anda belum beruntung.',
    prize: wonPrize,
  };
}

async function getHistory(userName) {
  return repo.getHistoryByUser(userName);
}

async function getPrizesAmount() {
  const prizes = await repo.getAllPrizes();
  return prizes.map((p) => ({
    hadiah: p.name,
    amount_awal: p.amount,
    sisa_amount: p.remaining_amount,
  }));
}

function maskName(name) {
  const words = name.split(' ');
  const maskedWords = words.map((word) => {
    if (word.length <= 2) return word;
    const firstLetter = word[0];
    const lastLetter = word[word.length - 1];
    const middleMask = '*'.repeat(word.length - 2);
    return `${firstLetter}${middleMask}${lastLetter}`;
  });
  return maskedWords.join(' ');
}

async function getWinners() {
  const winningHistories = await repo.getWinningHistories();
  const winnersByPrize = {};

  winningHistories.forEach((history) => {
    if (!winnersByPrize[history.prize_name]) {
      winnersByPrize[history.prize_name] = [];
    }
    winnersByPrize[history.prize_name].push(maskName(history.user_name));
  });

  return winnersByPrize;
}

module.exports = { playGacha, getHistory, getPrizesAmount, getWinners };
