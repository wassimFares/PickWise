from bs4 import BeautifulSoup
import requests
import google.generativeai as genai
import undetected_chromedriver as uc
from dotenv import load_dotenv
import os
import time, random


load_dotenv()
genai.configure(api_key = os.getenv('GENAI_API'))

model = genai.GenerativeModel('gemini-1.5-flash')

custom_headers = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/132.0.0.0 Safari/537.36 OPR/117.0.0.0",
    "Accept-Language": "en-US,en;q=0.9",
    "Accept-Encoding": "gzip, deflate, br",
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8",
    "Referer": "https://www.google.com/",
    "Connection": "keep-alive",
    }

def get_name(url):

    


    if not url.startswith("http"):
        url = "https://" + url
    page = requests.get(url, headers=custom_headers)
    soup = BeautifulSoup(page.content, 'lxml')
    product_name = soup.find('span', {'id':'productTitle'})
    return product_name.text.strip()

# def get_name(url):
#     if not url.startswith("http"):
#         url = "https://" + url

#     # Setup Chrome options
#     options = uc.ChromeOptions()
#     options.add_argument("--no-sandbox")
#     options.add_argument("--disable-blink-features=AutomationControlled")
#     options.add_argument("--start-maximized")
    
#     # Optional: make headless=False for debugging (headless may be blocked)
#     driver = uc.Chrome(options=options, headless=False)

#     try:
#         # Open the product page
#         driver.get(url)

#         # Wait for the page to load
#         time.sleep(random.uniform(5, 8))

#         # Optional: Scroll to simulate human behavior
#         driver.execute_script("window.scrollTo(0, 300);")
#         time.sleep(random.uniform(1, 3))

#         # Get page source
#         soup = BeautifulSoup(driver.page_source, 'lxml')

#         # Try to find the product title
#         product_title = soup.find("span", {"id": "productTitle"})

#         if product_title:
#             return product_title.text.strip()
#         else:
#             return "❌ Could not find product title (captcha?)"
        
#     finally:
#         driver.quit()


def get_reviews(url, lang):
    if not url.startswith("http"):
        url = "https://" + url
    page = requests.get(url, headers=custom_headers)
    soup = BeautifulSoup(page.content, 'lxml')
    comments = soup.find_all('div', {'class':'a-expander-content reviewText review-text-content a-expander-partial-collapse-content'})
    print(comments)
    list = []
    i = 1
    for comment in comments:
        list.append(f"{i}- {comment.contents[1].text}")
        i += 1
    response = model.generate_content(f"Those are reviews on a product on amazon can you summarize them in {lang} one paragraph for positives and one for negatives for me?\n\n{list}\n\nPlease use this format\n\nPositives:\n-line1\nline2\n\nNegatives:\n-line1\nline2\n(No more characters Please and don't change anything on the format and keep the kaywords 'the headers' (Positives and Negatives) in english and the rest in {lang})")
    print(response.text)
    positives = []
    negatives = []
    negatives_started = False
    for line in response.text.split('\n'):
        if line.startswith('Positives:') or line.startswith('**Positives:'):
            continue
        if line.startswith('Negatives:') or line.startswith('**Negatives:'):
            negatives_started = True
            continue
        if negatives_started:
            negatives.append(line)
            continue
        if line != '':
            positives.append(line)
        

    print(positives, negatives)
    return positives, negatives


