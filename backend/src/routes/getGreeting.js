const GREETINGS = [
  "Whalecome, Prila Fathur Rizqi!",
  "All hands on deck, Prila Fathur Rizqi!",
  "Charting the course ahead, Prila Fathur Rizqi!",
];

module.exports = async (req, res) => {
  res.send({
    greeting: GREETINGS[Math.floor(Math.random() * GREETINGS.length)],
  });
};