راهنمای اجرای Volleyball Scoreboard PWA

محتویات:
- index.html: صفحه اصلی
- style.css: طراحی واکنش‌گرا برای موبایل
- app.js: امتیازدهی، مدیریت ست، Undo و ذخیره نتایج
- manifest.json: مشخصات نصب PWA
- service-worker.js: کش فایل‌ها برای اجرای آفلاین
- icons/: آیکون برنامه

روش ساده انتشار با GitHub Pages:
1) فایل ZIP را استخراج کنید.
2) وارد GitHub شوید و یک repository جدید بسازید (مثلاً volleyball-scoreboard).
3) تمام محتویات پوشه را در ریشه repository آپلود کنید؛ خود پوشه volleyball-scoreboard را داخل repository قرار ندهید.
4) به Settings > Pages بروید.
5) در بخش Build and deployment، گزینه Deploy from a branch را انتخاب کنید.
6) Branch را روی main و folder را روی /(root) قرار دهید و Save را بزنید.
7) پس از انتشار، آدرس https://USERNAME.github.io/volleyball-scoreboard/ را در Chrome گوشی باز کنید.
8) منوی سه‌نقطه Chrome > Install app یا Add to Home screen را انتخاب کنید.

نکته:
- نصب PWA و Service Worker به HTTPS نیاز دارند؛ GitHub Pages این مورد را فراهم می‌کند.
- بار اول برای دریافت فایل‌ها اینترنت لازم است. پس از یک بار باز کردن کامل برنامه، فایل‌های اصلی کش می‌شوند و برنامه می‌تواند آفلاین اجرا شود.
- نتایج و نام تیم‌ها در Local Storage همان مرورگر/دستگاه ذخیره می‌شوند. پاک کردن داده‌های سایت یا استفاده از مرورگر دیگر ممکن است آن‌ها را حذف کند.
- برای نصب iPhone: در Safari از Share > Add to Home Screen استفاده کنید.

قوانین:
- ست‌های ۱ تا ۴ تا حداقل ۲۵ امتیاز و با اختلاف ۲ امتیاز ادامه دارند.
- ست پنجم تا حداقل ۱۵ امتیاز و با اختلاف ۲ امتیاز ادامه دارد.
- مسابقه با بردن ۳ ست تمام می‌شود.
