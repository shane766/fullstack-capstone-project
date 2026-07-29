require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const pino = require('pino');
const natural = require('natural');   // import the natural npm package

const logger = pino();
const app = express();
app.use(bodyParser.json());

const port = process.env.PORT || 3070;

// POST /sentiment - analyze the sentiment of a piece of text
app.post('/sentiment', async (req, res) => {
  const { sentence } = req.body;
  if (!sentence) {
    return res.status(400).json({ error: 'No sentence provided' });
  }
  const Analyzer = natural.SentimentAnalyzer;
  const stemmer = natural.PorterStemmer;
  const analyzer = new Analyzer('English', stemmer, 'afinn');
  const tokenizer = new natural.WordTokenizer();

  const score = analyzer.getSentiment(tokenizer.tokenize(sentence));
  let sentiment = 'neutral';
  if (score < 0) sentiment = 'negative';
  else if (score > 0.33) sentiment = 'positive';

  logger.info(`Sentiment analysis result: ${sentiment}`);
  res.status(200).json({ sentimentScore: score, sentiment });
});

app.listen(port, () => logger.info(`Sentiment service running on port ${port}`));
