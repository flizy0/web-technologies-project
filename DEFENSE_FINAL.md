# Final defence — who shows what and who explains what

> 15 минут на команду: **5 минут питча** (каждый говорит) + **10 минут вопросов**.
> Перед выходом: запустить базу, запустить сервер, открыть <http://localhost:3000>.
> Если проект не стартует — 3 минуты на исправление.

---

## 0. За минуту до выхода

```bash
# 1. служба PostgreSQL уже запущена (проверить: Services → postgresql-x64-18)
# 2. в папке проекта:
npm start          # → Flexus is running at http://localhost:3000
```

Открыть заранее:
- вкладка 1 — <http://localhost:3000/catalog.html>
- вкладка 2 — <http://localhost:3000/contacts.html>
- вкладка 3 — <http://localhost:3000/admin.html>
- F12 → Console открыта (показать, что ошибок нет)

Если база «пустая» или сломана:

```bash
psql -U postgres -d flexus -f database/schema.sql
psql -U postgres -d flexus -f database/seed.sql
```

---

## 1. Питч: 5 минут, по секундам

### 0:00 – 0:30 · Идея — **Ален**

> «Мы делаем Flexus — книжный магазин и библиотеку. Читатель заходит, ищет книгу по
> названию или жанру, смотрит карточку, кладёт в корзину; может отправить нам вопрос
> через форму. Библиотекарь заходит на служебную страницу и видит, что ему написали,
> и может добавить в каталог новую книгу.
> Нас пятеро: Ален, Талгат, Джамиль, Эльдар и Камилла. Сайт — HTML, Tailwind и чистый
> JavaScript, сервер — Node.js с Express, база — PostgreSQL. Покажем живой сайт.»

### 0:30 – 3:00 · Демо — **Талгат → Джамиль → Эльдар**

**Талгат, каталог (40 сек)**
1. Открыть `catalog.html` → «Showing 30 of 30 books», карточки с обложками.
2. Напечатать `dune` в поиске → одна карточка.
3. Снять галочки, оставить Fantasy → 6 карточек.
4. Сказать: «Данные пришли с сервера, из таблицы `books`».

**Джамиль, форма (50 сек)**
1. Открыть `contacts.html`, нажать «Send an inquiry» с пустыми полями → 6 сообщений.
2. Ввести `123` в имя, `abc` в почту → сообщения меняются на ходу.
3. Заполнить правильно → зелёное «Thank you, …».
4. Сказать: «Проверка идёт в браузере и повторно на сервере; заявка ушла в базу».

**Эльдар, админка и доказательство (60 сек)**
1. Открыть `admin.html` → в «Visitor submissions» **сверху уже та заявка**, что только что отправили.
2. В блоке «Add a book»: Title `The Silmarillion`, Author `J.R.R. Tolkien`, Genre Fantasy,
   Price `24.99`, Cover `covers/the-hobbit.jpg` → «Add book».
3. Переключиться на каталог → нажать F5 → новая книга в списке.
4. Вернуться в админку → у любой книги «Delete» → книги стало на одну меньше (показать, что удалилась).
5. **Остановить сервер** (Ctrl+C) → обновить каталог → «Could not load the books…».
   Запустить снова `npm start` → F5 → заявка и книги **на месте**.

### 3:00 – 4:30 · Под капотом — **Камилла → Талгат → Ален**

**Камилла, таблицы (30 сек)**
> «Две таблицы. `books`: id SERIAL, title VARCHAR(200), author VARCHAR(120), genre VARCHAR(30),
> price NUMERIC(6,2) с CHECK price > 0, cover, format с CHECK на два значения и created_at.
> `inquiries`: имя, фамилия, email с проверкой на `@`, телефон, тема, сообщение TEXT
> с CHECK от 20 до 300 символов — как в форме, и created_at.
> Всё создаётся `database/schema.sql`, данные — `database/seed.sql`: 34 реальные книги.»

**Талгат, маршруты (30 сек)**
> «Пять маршрутов: GET и POST `/api/items`, DELETE `/api/items/:id`,
> POST и GET `/api/requests`. Все отвечают JSON: 200, 201, 204, а на плохие данные
> 400 с сообщением, на неизвестный id — 404. SQL везде с $1, $2 — значения
> подставляет драйвер, а не склейка строк, поэтому SQL-инъекции нет.»

**Ален, секреты и статика (30 сек)**
> «Пароль от базы лежит только в `.env`, а `.env` и `node_modules` — в `.gitignore`,
> в репозитории есть только `.env.example` с фиктивным паролем.
> `express.static('public')` отдаёт только папку сайта, поэтому `.env` и код сервера
> снаружи недоступны.»

### 4:30 – 5:00 · Закрытие — **по одной фразе каждый**

- **Ален**: «Сложнее всего было перевести сайт с готовых файлов на сервер, ничего не сломав».
- **Талгат**: «Я понял, зачем `await` и почему `fetch` сам не считает 404 ошибкой».
- **Джамиль**: «Проверять данные дважды — в браузере и на сервере — оказалось важнее, чем я думал».
- **Эльдар**: «Научился выводить данные посетителей через `textContent`, а не `innerHTML`».
- **Камилла**: «Поняла, зачем нужны типы и CHECK: база сама не даст сохранить мусор».

> ⚠️ Лектор останавливает питч на 5:00. Репетировать с таймером минимум дважды.

---

## 2. Кто какой файл защищает (личная защита кода)

| Кто | Открывает файл | Что объясняет |
| --- | -------------- | ------------- |
| **Ален** | `server/index.js`, `server/db.js` | `express.json()`, подключение роутов, `express.static`, обработчик ошибок с `next(error)`, пул `pg` и `.env` |
| **Талгат** | `server/routes/items.js`, `public/js/catalog.js` | `router.get/post/delete`, проверки на `400`, `$1` в `INSERT`, `await`, `response.ok`; на фронте `fetch('/api/items')`, `filter()`, `sort()` с компараторами |
| **Джамиль** | `server/routes/requests.js`, `public/js/contacts.js` | проверки полей, `RETURNING`, коды `201/400`; на фронте `preventDefault`, `JSON.stringify`, заголовок `Content-Type`, показ ответа сервера |
| **Эльдар** | `public/admin.html`, `public/js/admin.js` | три блока админки, `fetch` с методом `DELETE`, `textContent` вместо `innerHTML`, `replaceChildren` |
| **Камилла** | `database/schema.sql`, `database/seed.sql` | типы колонок, `SERIAL`, `NUMERIC(6,2)`, `CHECK`, `NOT NULL`, `DEFAULT NOW()`, зачем seed и как он пересоздаёт данные |

---

## 3. Вопросы из документа — кто отвечает

| Вопрос лектора | Кто | Короткий ответ |
| --- | --- | --- |
| Show the route that saves the form | **Джамиль** | `server/routes/requests.js`, `router.post('/')` → проверки → `INSERT INTO inquiries … VALUES ($1…) RETURNING *` → `201` |
| What happens if the name is empty? | **Джамиль** | Браузер покажет «Please enter your name», а если обойти — сервер вернёт `400 { error: 'Name is required' }`, потому что проверяет после `trim()` |
| What do `req.params`, `req.query`, `req.body` contain? | **Талгат** | `params` — часть пути (`:id` в `DELETE`), `query` — параметры после `?`, `body` — распарсенный JSON от `express.json()`; у нас `req.body` в `POST /api/items` и `req.params.id` в `DELETE` |
| Why `$1` / what is SQL injection? | **Талгат** | `$1` — плейсхолдер: драйвер отправляет значение отдельно от текста запроса. Если склеивать строки, посетитель может вписать `'; DROP TABLE books; --` — это SQL-инъекция |
| Where is the database password, why not on GitHub? | **Ален** | В `.env`, он в `.gitignore`; в репозитории только `.env.example` с фиктивным значением. Пароль в коде — минус 5 баллов и утечка |
| What does `await` do here? Why check `response.ok`? | **Талгат** | `await` ждёт ответа сервера, не блокируя страницу; `fetch` НЕ отклоняет промис на 404/500, поэтому проверяем `response.ok` и только потом `json()` |
| Show your two tables. Why these column types? | **Камилла** | `books` и `inquiries`; `SERIAL` — автонумерация, `VARCHAR(n)` — ограничение длины по смыслу поля, `NUMERIC(6,2)` — деньги без ошибок округления, `TEXT` — длинное сообщение, `TIMESTAMP` — дата отправки |
| Which mistake from the Midterm feedback did you fix? | **Ален** | «Фидбэк не выдавали, поэтому в README пометка “No mistakes in the Midterm feedback”. Дополнительно мы сами нашли и исправили три ошибки — они в README» |
| What does the visitor see if the server is stopped? | **Джамиль / Талгат** | Каталог — «Could not load the books. Please reload the page»; форма — красное «The server is not answering…». Сайт не падает, просто честно сообщает |

### Дополнительные вопросы, к которым стоит быть готовым

| Вопрос | Ответ |
| --- | --- |
| Why `204` on delete, not `200`? | `204 No Content` — операция прошла, тела ответа нет, удалять уже нечего показывать |
| What if you `DELETE` a book twice? | Второй раз `rowCount === 0` → `404 { error: 'Book not found' }` |
| Why is `price` cast to `float8` in the query? | `pg` отдаёт `NUMERIC` строкой, а на странице нужен `toFixed(2)`; приведение в SQL решает это в одном месте |
| Why does the basket use `localStorage` and not the database? | Корзина — личный выбор до заказа; сервер её не хранит, чтобы не заводить третью таблицу. Заказ сохраняется только как заявка в форме |
| Where do the 4 books outside the catalog come from? | Они в `books` с жанрами вне пяти (Fiction, Self-help, Non-fiction) — нужны для блока «Bestsellers» и «You may also like», каталог их не показывает |
| How do you avoid XSS? | Всё, что ввёл посетитель, выводится через `textContent` и `createTextNode`; `innerHTML` с данными не используется |

---

## 4. Чек-лист перед сдачей (по документу)

- [ ] Ошибки из фидбэка исправлены и есть в README (у нас — «No mistakes in the Midterm feedback» + таблица своих трёх)
- [ ] Сервер стартует одной командой `npm start`, все 5 маршрутов отдают JSON
- [ ] Кривые данные → `400` с сообщением от сервера
- [ ] `schema.sql` + `seed.sql` пересоздают базу с нуля, 34 реальные книги
- [ ] Во всех запросах с данными посетителя — `$1, $2`
- [ ] Пароль только в `.env`; `.env` и `node_modules` не в git
- [ ] Карточки из базы, форма сохраняется, админка листает/добавляет/удаляет
- [ ] Данные на месте после перезапуска сервера
- [ ] В консоли нет красных ошибок, сайт работает на 375px
- [ ] README полный, `docs/presentation.pdf` готов, питч укладывается в 5 минут
- [ ] Каждый может объяснить свой код

---

## 5. Если что-то сломалось прямо на защите

| Симптом | Что делать |
| --- | --- |
| `ECONNREFUSED 5432` | Служба PostgreSQL не запущена: Services → `postgresql-x64-18` → Start |
| `password authentication failed` | В `.env` неверный `DB_PASSWORD`; исправить и перезапустить `npm start` |
| Порт 3000 занят | `PORT=3001 npm start` (на Windows: `set PORT=3001 && npm start`) |
| Каталог пустой, «Could not load the books» | Сервер не запущен или упал — смотреть терминал, там `console.error` |
| Админка пустая | Сервер не отвечает; проверить <http://localhost:3000/api/items> |
