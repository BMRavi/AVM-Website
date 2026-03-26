import urllib.request
import re

url = "https://luxeport.ae/our-brands/"
req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
try:
    html = urllib.request.urlopen(req).read().decode('utf-8')
    brands = ['versace', 'atkinsons', 'michael', 'moschino', 'missoni', 'dsquared2', 'trussardi', 'baldessarini']
    
    found_imgs = []
    # Find all image tags
    imgs = re.findall(r'<img[^>]+src="([^">]+)"', html)
    for img in imgs:
        for b in brands:
            if b in img.lower():
                found_imgs.append((b, img))
                
    for b, img in set(found_imgs):
        print(f"{b}: {img}")
except Exception as e:
    print(f"Error: {e}")
