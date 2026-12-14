const express = require('express');
const { readFileSync } = require('node:fs');
const path = require('node:path');

const app = express();
const port = process.env.PORT || 3000;

// Loeme sama JSON-faili, mida kasutab 13. nädala GitHub Pagesi leht.
const cv = JSON.parse(readFileSync(path.join(__dirname, 'cv.json'), 'utf8'));

app.disable('x-powered-by');
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use('/assets/images', express.static(path.join(__dirname, 'assets', 'images')));
app.get('/style.css', (req, res) => res.sendFile(path.join(__dirname, 'style.css')));
app.get('/carousel.js', (req, res) => res.sendFile(path.join(__dirname, 'carousel.js')));

// EJS lisab JSON-i andmed HTML-i serveris enne lehe saatmist.
app.get('/', (req, res) => res.render('cv', { cv }));

app.listen(Number(port), '0.0.0.0', () => {
    console.log(`CV töötab pordil ${port}`);
});
