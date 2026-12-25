# Vyapari Sathi — SEO Launch & Google Indexing Checklist

Official canonical domain: **`https://vyaparisathi.com`**

---

## 1. Verify Cloudflare `301` Canonical Redirects
After deploy, confirm every alternate host redirects permanently (`301`) to `https://vyaparisathi.com` without chains or loops:
- [ ] `https://www.vyaparisathi.com/` → `301` → `https://vyaparisathi.com/`
- [ ] `http://vyaparisathi.com/` → `301` → `https://vyaparisathi.com/`
- [ ] `https://vyaparisathi.in/` → `301` → `https://vyaparisathi.com/` *(once `.IN` KYC hold clears on GoDaddy and nameservers switch to Cloudflare)*
- [ ] `https://www.vyaparisathi.in/` → `301` → `https://vyaparisathi.com/`

Quick check command:
```bash
curl -sI https://www.vyaparisathi.com/ | head -n 5
curl -sI https://vyaparisathi.in/ | head -n 5
```

---

## 2. Google Search Console (GSC) Verification
1. Open [Google Search Console](https://search.google.com/search-console).
2. Click **Add Property** → choose **Domain** (left column) → enter **`vyaparisathi.com`**.
3. Copy the `google-site-verification=...` TXT record value Google provides.
4. Go to **Cloudflare Dashboard → `vyaparisathi.com` → DNS → Records → Add record**:
   - **Type:** `TXT`
   - **Name:** `@`
   - **Content:** *(paste Google's TXT value)*
   - **TTL:** Auto
5. Back in Google Search Console, click **Verify**.

---

## 3. Submit `sitemap.xml` & Verify `robots.txt`
1. Confirm live crawler files return `200 OK`:
   - `https://vyaparisathi.com/robots.txt`
   - `https://vyaparisathi.com/sitemap.xml`
2. In GSC → **Sitemaps** → enter **`sitemap.xml`** (`https://vyaparisathi.com/sitemap.xml`) → click **Submit**.
3. Wait for status to turn **Success** (shows `50` discovered URLs).

---

## 4. Priority URLs for Immediate Indexing (`URL Inspection → Request Indexing`)
Submit these high-priority URLs first inside GSC **URL Inspection**:
1. `https://vyaparisathi.com/`
2. `https://vyaparisathi.com/services`
3. `https://vyaparisathi.com/locations/odisha`
4. `https://vyaparisathi.com/services/gst-registration-bhubaneswar`
5. `https://vyaparisathi.com/services/private-limited-company-registration-odisha`
6. `https://vyaparisathi.com/services/trademark-registration-india`
7. `https://vyaparisathi.com/tools/mca-name-search`
8. `https://vyaparisathi.com/services/new-gst-registration`
9. `https://vyaparisathi.com/services/private-limited-company-registration`
10. `https://vyaparisathi.com/locations`

---

## 5. Google Business Profile (GBP) Setup — Exact NAP Consistency
Keep **Name, Address, Phone (NAP)** identical to the website footer and `LocalBusiness` JSON-LD schema:

| Field | Exact Value |
|---|---|
| **Business Name** | `Vyapari Sathi` |
| **Primary Category** | `Tax Consultant` *(or `Business Management Consultant`)* |
| **Secondary Categories** | `Company Registry`, `Legal Services`, `Accounting Firm` |
| **Street Address** | `Plot 1024, Ganesh Mandap Chak, Laxmisagar` |
| **City / State / PIN** | `Bhubaneswar, Odisha 751007` |
| **Phone** | `+91 8093556184` |
| **Website** | `https://vyaparisathi.com` |
| **Hours** | `Monday – Saturday, 9:30 AM – 7:00 PM IST` *(Sunday Closed)* |
| **Service Areas** | `Bhubaneswar, Cuttack, Rourkela, Odisha, India` |
| **Logo / Profile Image** | `https://vyaparisathi.com/images/logo-square.png` |

---

## 6. Post-Setup Schema Sync
Once your real social and GBP profiles are live, update the placeholder URLs in `src/config/brand.ts` (`BRAND_CONFIG.social`):
- `linkedin` — real LinkedIn company page URL
- `instagram` — real Instagram handle URL
- `googleBusinessProfile` — real GBP share / Maps link
- `twitter` — real X/Twitter profile URL

Then validate structured data in [Google Rich Results Test](https://search.google.com/test/rich-results):
- `https://vyaparisathi.com/` (expect `Organization`, `WebSite`, `LocalBusiness`, `FAQPage`)
- `https://vyaparisathi.com/services/gst-registration-bhubaneswar` (expect `Service`, `BreadcrumbList`, `FAQPage`)
- `https://vyaparisathi.com/locations/odisha` (expect `ItemList` / `LocalBusiness`, `BreadcrumbList`, `FAQPage`)
