# "I was here" counter: Cloudflare Worker setup

Everything happens in the Cloudflare dashboard. No command line needed.
Cloudflare renames menus from time to time, so the labels may differ a little.

## 1. Create a free account
Sign up at dash.cloudflare.com. The free plan is enough.

## 2. Create the storage
1. Go to **Storage & Databases → Workers KV**.
2. Click **Create** and name it `hello-counter`.

## 3. Create the Worker
1. Go to **Workers & Pages → Create → Start with Hello World**.
2. Name it `hello-counter` and click **Deploy**.
3. Click **Edit code**, replace everything with the contents of `worker.js`, and click **Deploy**.

## 4. Connect the storage to the Worker
1. Open the Worker, go to **Settings → Bindings → Add → KV namespace**.
2. Variable name: `COUNTER`. Namespace: `hello-counter`. Save.

## 5. Turn off logging
In the Worker's **Settings → Observability**, make sure **Workers Logs** is off,
so Cloudflare keeps no per-request records.

## 6. Test it
Your Worker's address appears on its overview page, something like
`https://hello-counter.YOUR-NAME.workers.dev`.
Open it in a browser and you should see `{"count":0}`.

## 7. Hook up the site
Send the Worker's address to Claude, and it wires the button to it.

## Optional: start at a number other than 0
In **Workers KV → hello-counter**, add an entry with key `hello` and the number as the value.
