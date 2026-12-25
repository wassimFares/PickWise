# PickWise

A Flask web app that analyzes public feedback with an LLM to help you decide what to watch or buy:

- **YouTube comment sentiment:** classifies a video's comments as positive, negative or neutral.
- **Amazon review summary:** summarizes the reviews of an Amazon product into what customers like and dislike, and suggests YouTube review videos for the same product.

Users can create an account (with email confirmation) and keep a history of the videos they analyzed.

> **Status: legacy project.** The Amazon review feature no longer works. Amazon does not include review text in the product page it serves to logged-out requests (only the title and basic product data), so the scraper finds no reviews. See [Known limitations](#known-limitations).

## Features

- **Comment analysis.** Fetches comments through the YouTube Data API and labels each one with Gemini (`positive`, `negative`, `neutral`, or `unknown` when the model's answer can't be used).
- **Product review summary.** Takes an Amazon product URL and a language (English, French or Arabic), scrapes the reviews from the product page, and asks Gemini for a short list of positives and negatives.
- **Related videos.** Searches YouTube for review videos of the product, in the chosen language.
- **Accounts and history.** Sign-up with a 6-digit email confirmation code, login, and a per-user history of analyzed videos (SQLite).

## Tech stack

Python, Flask, SQLite, Google Gemini API (`google-generativeai`), YouTube Data API v3 (`google-api-python-client`), `requests` and BeautifulSoup (`beautifulsoup4`, `lxml`) for scraping.

## Project structure

```
PickWise/
├── main.py            # Flask app: routes, auth, history
├── model.py           # YouTube comment sentiment with Gemini
├── data.py            # fetches YouTube comments
├── scrapper.py        # Amazon scraping + Gemini review summary
├── yt_search.py       # YouTube video search / video details
├── templates/         # HTML templates
├── requirements.txt
└── users.db           # created automatically on first run
```

## Setup

### 1. Install

```bash
git clone https://github.com/<your-username>/PickWise.git
cd PickWise
python -m venv venv
venv\Scripts\activate          # Windows  (macOS/Linux: source venv/bin/activate)
pip install -r requirements.txt
```

`requirements.txt` should include `Flask`, `requests`, `beautifulsoup4`, `lxml`, `python-dotenv`, `google-api-python-client` and `google-generativeai`.

### 2. Get the keys

| Variable | Where to get it |
|---|---|
| `YT_API` | YouTube Data API v3 key from the Google Cloud Console |
| `GENAI_API` | Gemini API key from Google AI Studio |
| `MAIL_ADDRESS` / `MAIL_APP_PASSWORD` | A Gmail account with 2-step verification and an [app password](https://myaccount.google.com/apppasswords), used to send confirmation codes |
| `SECRET_KEY` | Any long random string, see below |

Generate a secret key:

```bash
python -c "import secrets; print(secrets.token_hex(32))"
```

### 3. Create a `.env` file in the project root

```
SECRET_KEY=your-long-random-string
YT_API=your-youtube-api-key
GENAI_API=your-gemini-api-key
GEMINI_MODEL=<a current Gemini model name>
MAIL_ADDRESS=your-gmail-address
MAIL_APP_PASSWORD=your-gmail-app-password
```

`GEMINI_MODEL` is optional if your code sets a default, but model names are retired over time (the original `gemini-1.5-flash` is no longer available), so check Google's docs for a current one. Never commit `.env` or `users.db`; add both to `.gitignore`.

### 4. Run

```bash
python main.py
```

Open http://127.0.0.1:5000. Set `FLASK_DEBUG=1` in `.env` for debug mode during development.

## Usage

- **Analyze comments:** paste a YouTube video link. The app extracts the video ID and returns the number of positive, negative, neutral and unknown comments. If you are logged in, the result is saved to your history.
- **Summarize product reviews (currently broken):** paste an Amazon product URL and choose a language. The intended output is a list of positives, a list of negatives, and three YouTube review videos.

## Known limitations

- **Amazon reviews can't be retrieved.** The scraper reads the review text from the product page HTML. Amazon no longer serves that content to logged-out scripts (the request succeeds and contains the product title, but no reviews), so the feature fails with "No reviews found". Working around it would need a logged-in browser session, which is fragile and against Amazon's terms. Realistic alternatives are a public review dataset (e.g. the Amazon Reviews 2023 dataset), an official API from another store, or letting the user paste reviews.
- **Comment sample is small.** `data.py` fetches one page of 3 comments (`maxResults=3`, `max_pages=1`), and `model.py` waits 5 seconds between comments to stay under the free-tier rate limit. The result is a quick demo, not a statistically meaningful sentiment score. The API allows up to 100 comments per page, and comments could be sent to the model in batches.
- **LLM-based labels are not evaluated.** Sentiment comes straight from Gemini, with no accuracy measurement against labeled data.
- **API quotas.** YouTube Data API calls (especially search) and Gemini's free tier have daily and per-minute limits.
- **Security.** Passwords are hashed and signup codes are stored server-side with expiry and attempt limits, but there is no CSRF protection, and the app is meant to run locally or as a demo, not as a hardened production service.

## Possible improvements

- Replace Amazon scraping with a dataset or API source, or add a paste-your-reviews input.
- Process more comments, batch them in one model call, or compare Gemini against a local sentiment model on a labeled sample.
- Add CSRF protection (Flask-WTF) and rate limiting on login and signup.
- Cache results per video and per product, and move long analyses to a background job.
