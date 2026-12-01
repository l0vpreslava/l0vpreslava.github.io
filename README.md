# l0vpre / l0vpreslava

Англоязычное портфолио художницы на SvelteKit и Vite. Главная, портфолио, персонажи и заказы собираются в статические HTML-страницы. Из интерактивных данных браузер сохраняет только выбранную тему. Текст заявки посетитель копирует и отправляет художнице в Telegram самостоятельно.

## Локальный запуск

Для работы нужны Node.js 24 LTS, npm и Git LFS. В клоне репозитория выполните

```sh
git lfs install --local
git lfs pull
npm ci
npm run dev
```

Для предпросмотра production-сборки выполните `npm run build` и `npm run preview`. Каталог `build/` можно раздавать обычным статическим HTTP-сервером.

## Правка материалов

- Работы и теги описаны в `src/lib/artworks.ts`. Для каждой работы положите в `static/art/` полноразмерный WebP и превью с именами `<id>.webp` и `<id>-thumb.webp`. Дата в каталоге определяет порядок. Для первой подборки даты взяты из имён исходных файлов.
- Досье персонажей находятся в `src/lib/characters.ts`, скачиваемые оригиналы — в `static/references/`.
- Обложки тем находятся в `static/images/`, выбор работ для главной — в `src/routes/+page.svelte`, палитры — в `src/app.css`.
- Тарифы и условия заказа находятся в `src/routes/commissions/+page.svelte`. Расчёт ведётся в рублях. Для ориентировочной оценки в долларах используется коэффициент из макета — 100 ₽ за $1.
- Папка `artifacts/` предназначена для рабочих материалов и внесена в `.gitignore`. Сборка использует только изображения из `static/`. Форматы изображений, для которых включён Git LFS, перечислены в `.gitattributes`.

## GitHub Pages

Сайт рассчитан на репозиторий `l0vpreslava/l0vpreslava.github.io` и корень домена `l0vpreslava.github.io`. Обновления отправляются обычным `git push origin main` из клона с настроенным Git LFS.

Для первой настройки выберите в репозитории **Settings → Pages → Build and deployment → Source → GitHub Actions**. Для настройки через CLI от имени владелицы

```sh
gh auth switch --hostname github.com --user l0vpreslava
gh api user --jq .login
gh api repos/l0vpreslava/l0vpreslava.github.io/pages --jq .build_type
```

Если Pages ещё не включён, используйте `gh api --method POST repos/l0vpreslava/l0vpreslava.github.io/pages -f build_type=workflow`. Для переключения уже созданного сайта на Actions используйте тот же запрос с `--method PUT`.

При каждом push в `main` рабочий процесс `.github/workflows/pages.yml` скачивает LFS-объекты, устанавливает зависимости из lock-файла, собирает сайт и публикует содержимое `build/`. Запуск можно повторить вручную через Actions.

```sh
gh run list -R l0vpreslava/l0vpreslava.github.io --workflow pages.yml --limit 1
gh api repos/l0vpreslava/l0vpreslava.github.io/pages --jq .html_url
```
