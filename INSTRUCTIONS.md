# TaskFlow Interactive · DOM & Async JS
Run Live Server at the repository root, or use npx vite --host 127.0.0.1. Open index.html over HTTP. The Week 2 layout and Week 3 functions are included.

1. Trace form submission, filter change, and completion through render().
2. Implement loadTasks(storage, key, fallback) in src/taskStorage.js. Read JSON in a try/catch. Confirm every task has a nonempty string ID and title and a status of todo or done. On missing or corrupt data, return fallback. A saved empty array is valid.
3. Implement saveTasks(storage, key, tasks). Store the serialized array and return true, or return false if storage throws. Reload to verify that tasks and statuses persist.
4. Implement loadQuote(fetchImpl) in src/quote.js. Fetch https://dummyjson.com/quotes/random, check response.ok, and return the quote and author. Let failures reject so app.js can show a retry message. Run npm test, then try the button and simulate offline in DevTools.
5. Publish main from /(root) on GitHub Pages. Test add, filter, complete, reload, and quote there.

## Automated grading

Run `npm test` to verify persistence and quote fetching using in-memory storage and a mock HTTP response. The starter stubs will fail until implemented. Check browser interactions locally too.

Open a pull request targeting `main` and complete the submission checklist. The Autograde Submission check runs when you open or update the pull request.
