<!-- nav:start -->
<p>
  <a href="./architecture.md"><img alt="← 🏛️ Architecture" src="https://img.shields.io/badge/%E2%86%90_%F0%9F%8F%9B%EF%B8%8F_Architecture-0969DA?style=for-the-badge" /></a>
  <a href="../README.md"><img alt="Все темы" src="https://img.shields.io/badge/%F0%9F%93%9A_%D0%92%D1%81%D0%B5_%D1%82%D0%B5%D0%BC%D1%8B-24292F?style=for-the-badge" /></a>
  <a href="./browser-rendering.md"><img alt="🖥️ Browser Rendering →" src="https://img.shields.io/badge/%F0%9F%96%A5%EF%B8%8F_Browser_Rendering_%E2%86%92-0969DA?style=for-the-badge" /></a>
</p>
<!-- nav:end -->

---

### 🔒 Security:

Одна слабая точка на сайте может открыть чужие данные или позволить действовать от имени пользователя. Секция учит замечать такие риски заранее: как проверяют, кто перед вами, как ограничивают доступ и какие типичные уловки против сайтов стоит знать в лицо. После неё проще объяснить, зачем нужны осторожные куки и правила, кому браузер вообще имеет право доверять.

**Уровни:** [🟢 Junior (4)](#-junior) · [🟡 Middle (20)](#-middle) · [🟠 Senior (14)](#-senior) · [🔴 Lead (1)](#-lead)

#### 🟢 Junior

- [Какие основные угрозы безопасности могут возникать на веб-страницах?](https://youtu.be/RKFu0MC1aUs?t=38)
- [Разница между идентификацией, аутентификацией, авторизацией?](https://youtu.be/-mWa7erZu64?t=735)
- [Что такое same-origin policy в контексте JavaScript?](https://youtu.be/IooJ3P2VUYs?t=612)
- [Что такое межсайтовый скриптинг (XSS)?](https://youtu.be/ovV8GhIkzBE?t=292)

#### 🟡 Middle

- [Что такое принцип наименьших привилегий (POLP)?](https://youtu.be/RKFu0MC1aUs?t=349)
- [Методы повышения безопасности веб-приложений?](https://youtu.be/DZjIcc6KdjE?t=347)
- [Виды аутентификации?](https://youtu.be/-mWa7erZu64?t=770)
- [Что такое токены JWT (JSON Web Token)? Как их можно использовать для аутентификации пользователей?](https://youtu.be/3bC0orWHc5g?t=771)
- [Что такое безопасные (Secure) и `HttpOnly` cookies?](https://youtu.be/ovV8GhIkzBE?t=158)
- [Какие меры безопасности следует принять при работе с cookie на стороне клиента?](https://youtu.be/RKFu0MC1aUs?t=799)
- [Лучшие практики при работе с веб-хранилищем?](https://youtu.be/Tx5ABBxYs-Y?t=632)
- [Что такое SSL/TLS (Secure Sockets Layer/Transport Layer Security)? Зачем они используются в веб-разработке?](https://youtu.be/-mWa7erZu64?t=663)
- [Что такое CORS (Cross-Origin Resource Sharing)?](https://youtu.be/w-vUj0gHGgg?t=360)
- [Подходы для междоменных запросов в JavaScript?](https://youtu.be/Tx5ABBxYs-Y?t=511)
- [Как можно защищаться от межсайтового скриптинга (XSS)?](https://youtu.be/RKFu0MC1aUs?t=596)
- [Как можно защищаться от CSRF-атак (Cross-Site Request Forgery)?](https://youtu.be/RKFu0MC1aUs?t=509)
- [Как можно защититься от кликджекинг-атак (Clickjacking)?](https://youtu.be/V39eEU9Pwv0?t=845)
- [Разница между обфускацией и минификацией кода?](https://youtu.be/NxPUaFAIyL0?t=514)
- [Какие настройки сервера требуются для CORS (Cross-Origin Resource Sharing)?](https://youtu.be/t36qUdDLaH4?t=29)
- [Как реализуется авторизация на фронтенде?](https://youtu.be/t36qUdDLaH4?t=112)
- [Зачем используется запрос с методом `OPTIONS`?](https://youtu.be/t36qUdDLaH4?t=293)
- [Способы безопасной передачи конфиденциальных данных через API?](https://youtu.be/21-v1wNlTT4?t=535)
- [Как работает Same-Site атрибут у cookies?](https://youtu.be/21-v1wNlTT4?t=667)
- [Что такое OAuth 2.0? Как он работает на фронтенде?](https://youtu.be/L0fhVDXVQQM?t=585)

#### 🟠 Senior

- [Что такое OWASP (Open Web Application Security Project) Top 10?](https://youtu.be/DZjIcc6KdjE?t=419)
- [Что такое "распределённая система аутентификации"?](https://youtu.be/RKFu0MC1aUs?t=793)
- [Что такое CSP (Content Security Policy)?](https://youtu.be/ovV8GhIkzBE?t=231)
- [Какие типы HTTP-заголовков могут быть полезны для обеспечения безопасности веб-приложений?](https://youtu.be/RKFu0MC1aUs?t=164)
- [Что такое SRI (Subresource Integrity)? Как его использовать для улучшения безопасности?](https://youtu.be/Tx5ABBxYs-Y?t=736)
- [Как можно защищаться от DDoS-атак (Distributed Denial of Service)?](https://youtu.be/RKFu0MC1aUs?t=407)
- [Что такое обфускация кода? Зачем она может быть использована в JavaScript проектах?](https://youtu.be/NxPUaFAIyL0?t=442)
- [Как защитить данные в LocalStorage от стороннего JavaScript?](https://youtu.be/t36qUdDLaH4?t=203)
- [Что такое Trusted Types?](https://youtu.be/21-v1wNlTT4?t=475)
- [Что такое Permissions Policy?](https://youtu.be/x3ZAkbEd2SA?t=701)
- [Как безопасно хранить токены на фронтенде?](https://youtu.be/x3ZAkbEd2SA?t=751)
- [Как работает HSTS (HTTP Strict Transport Security)?](https://youtu.be/x3ZAkbEd2SA?t=820)
- [Что такое OpenID Connect? Разница между OpenID Connect и OAuth 2.0?](https://youtu.be/L0fhVDXVQQM?t=655)
- [Что такое CSP (Content Security Policy) nonce и как его использовать?](https://youtu.be/L0fhVDXVQQM?t=711)

#### 🔴 Lead

- [Какие принципы следует учитывать при разработке стратегии безопасности?](https://youtu.be/RKFu0MC1aUs?t=246)

---

<!-- nav:start -->
<p>
  <a href="./architecture.md"><img alt="← 🏛️ Architecture" src="https://img.shields.io/badge/%E2%86%90_%F0%9F%8F%9B%EF%B8%8F_Architecture-0969DA?style=for-the-badge" /></a>
  <a href="../README.md"><img alt="Все темы" src="https://img.shields.io/badge/%F0%9F%93%9A_%D0%92%D1%81%D0%B5_%D1%82%D0%B5%D0%BC%D1%8B-24292F?style=for-the-badge" /></a>
  <a href="./browser-rendering.md"><img alt="🖥️ Browser Rendering →" src="https://img.shields.io/badge/%F0%9F%96%A5%EF%B8%8F_Browser_Rendering_%E2%86%92-0969DA?style=for-the-badge" /></a>
</p>
<!-- nav:end -->
