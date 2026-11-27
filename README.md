# Docker starter for SakooCloud

پروژهٔ نمونهٔ آماده برای استقرار **Docker** روی [سکو کلود](https://sakoocloud.ir). این مخزن کوچک‌ترین پروژهٔ قابل‌اجرا را دارد تا مسیر ساخت و استقرار را در چند دقیقه امتحان کنید و بعد کد خودتان را جایگزین کنید.

| | |
| --- | --- |
| رانتایم | `docker` |
| پورت | `3000` |
| راهنما | [Docker در مستندات سکو کلود](https://docs.sakoocloud.ir/paas/docker) |

## اجرای محلی

```sh
docker build -t sakoo-docker . && docker run --rm -p 3000:3000 sakoo-docker
```

## استقرار با CLI

```sh
npm install -g @sakoocloud/cli
sakoo login
sakoo projects list
sakoo apps create --project YOUR_PROJECT_ID --name docker-starter --runtime docker --port 3000
sakoo link --app YOUR_APP_ID
sakoo deploy
```

شناسهٔ پروژه را از `sakoo projects list` و شناسهٔ اپلیکیشن را از خروجی `sakoo apps create` بردارید.
پس از استقرار، مسیر `/healthz` باید پاسخ HTTP 200 برگرداند.

## استقرار از GitHub

این مخزن را fork کنید. در [کنسول سکو کلود](https://console.sakoocloud.ir) اپلیکیشن را با رانتایم `docker` و پورت `3000` بسازید، مخزن را وصل کنید و مسیر پروژه را خالی بگذارید. هر push روی شاخهٔ انتخاب‌شده دوباره مستقر می‌شود.

## لینک‌ها

- [مستندات سکو کلود](https://docs.sakoocloud.ir)
- [مرجع CLI](https://docs.sakoocloud.ir/cli/reference)
- [همهٔ پروژه‌های نمونه](https://github.com/sakoocloud)

مجوز: MIT
