# Contributing

Thanks for taking a look at BountyRadar. Issues and pull requests are welcome.

## Before you start

- For anything bigger than a typo or a small fix, open an issue first so we can agree on the approach.
- Keep pull requests small and focused on one change.
- Check the open issues for something already assigned or in progress.

## Local setup

```bash
git clone https://github.com/abdelrahmanashour86-stack/bounty-radar-platform.git
cd bounty-radar-platform
npm install
npm run dev      # http://localhost:3000
```

The site is plain HTML, CSS and JavaScript, so there is no compile step while you work. `npm run build` produces the `dist/` folder that GitHub Pages deploys.

## Guidelines

- Stay dependency-free. This project deliberately uses no framework, bundler or runtime package; a dependency needs to be discussed in an issue first.
- Keep the existing style: four-space indentation in `index.html` and `script.js`, CSS custom properties declared in `:root` and reused everywhere else.
- Do not hard-code colors outside `:root`. The palette is defined once in `style.css`.
- Keep user-visible text in English and match the lowercase section headings.
- Run `npm run build` before opening a pull request. CI runs the same build on every push and pull request.

## Commit messages

Short, imperative, present tense: `Add retry button to the radar feed`, not `Added` or `Adds`.

## Reporting a security problem

If you find a security problem in this site itself (for example a way to inject markup through feed content), do not open a public issue. Contact the maintainer through their GitHub profile first and give them time to ship a fix.

## License

By contributing you agree that your contributions are licensed under the MIT License (see [LICENSE](LICENSE)).
