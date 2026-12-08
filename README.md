# Magpie Usage for Orca

English · [简体中文](README.zh-CN.md)

See the model, output speed in token/s, time to first token / total duration, and cache hit rate (each toggleable in plugin settings) of the latest request on your selected Magpie server, right in Orca’s status bar. Click it to open the sidebar. You can compare usage by model, check account quotas and reset times, and inspect the 30 most recent requests.

![Orca’s status bar shows the latest model, token rate, and latency. The Magpie sidebar shows usage and remaining quota.](assets/listing/cover.png)

## Install

Use Orca 1.4.290 or later. Run `orca plugin install seigann/orca-magpie-usage` or enter `seigann/orca-magpie-usage` under **Settings → Plugins → Install from Git** (or download **magpie-usage-vX.Y.Z.zip** from the [latest GitHub Release](https://github.com/seigann/orca-magpie-usage/releases/latest), extract it, and run `orca plugin install "$PWD"` in the directory containing `orca-plugin.json`) and review Orca’s trusted-worker prompt. Open the monitor from its gauge icon in the status bar.

One installation includes English and Simplified Chinese. The panel follows **Orca Settings → Appearance → Language**. The native sidebar tab is named **Magpie** in both languages. The status bar uses the system locale until the panel opens and syncs the Orca language.

## Connect a server

1. Open the monitor from the status bar and select **Local** or a server paired under **Remote Orca Servers**. Opening the server selector refreshes the list. The status bar remembers the selected machine.
2. On your own computer the plugin tries `http://127.0.0.1:3425` automatically. If the readings appear, setup is complete. For a paired server, the plugin tries a suggested address when available. If it needs a different address, open **Connection settings** and enter the Magpie API base URL reachable **from your desktop**, including its port. An existing port forward also works.
3. For a remote gateway, enable network sharing in Magpie and enter a **read-only gateway key** with access to the monitoring data you want. Use HTTPS or an encrypted network such as Tailscale or a VPN. Choose **Save**. **Test connection** is optional and checks usage access. If usage works but quotas are denied, check quota sharing and the key’s permissions in Magpie.

Orca stores each key in its encrypted secret store for the selected machine and service URL. Leave the key field blank to reuse the saved key for that address.

To use the **↗** shortcut, paste the full dashboard link into **Advanced options → Separate web URL**. Links such as `https://magpie.example/?view=usage` are supported. On first click, the arrow opens this setting if the web URL is empty.

## Read the monitor

<details>
<summary>View model usage, remaining quota, and recent requests</summary>

![The server picker and a stacked chart of token usage by model for the selected day.](assets/listing/usage.png)

![The account’s remaining quota and next reset, followed by recent requests with time to first token, total duration, and output speed.](assets/listing/requests.png)

</details>

| View | What it shows |
| --- | --- |
| Status bar | The latest request today, even when the panel has a filter. Shows output speed, TTFT/total latency, and cache hit rate by default; each metric can be toggled individually in plugin settings (tooltips follow the same toggles). A dash means no reading or no cache hit. |
| Usage | Choose today, 7 days, or 30 days and filter by agent. Overview cards show tokens (non-cached input/output and cache hit rate), cost and failed request count, and average output speed with average time to first token. Switch the chart between tokens, cost, and requests to compare models. The previous result stays visible while a new filter loads. |
| Remaining quota | Read each account’s remaining percentage or balance and its next reset time, when available. Collapsed view prioritizes low-quota accounts (≤ 25%). **Last known reading** identifies a retained reading. |
| Recent requests | Active requests appear at the top with their model, agent, phase, and elapsed time, followed by up to 30 recent requests in a two-line layout showing model, timestamp, TTFT/total time, output speed, and cache hit rate. |

The usage periods and chart axis follow the selected Magpie server’s reporting time. Hover a bar to see its UTC offset. Request timestamps and quota reset times use your desktop time.

With the panel closed, only the status bar polls. Its default interval is 10 seconds. Choose 5, 10, 20, or 30 seconds under **Settings → Plugins → Magpie Usage**. The open panel checks today’s unfiltered usage and current activity every 10 seconds, and caches filtered usage for 60 seconds. Remaining quota shows the saved snapshot immediately and requests a live quota reading from Magpie in the background every 60 seconds while the panel is open, stopping as soon as the panel closes. **Refresh now** immediately refreshes the selected view, quotas, and status bar through their shared cache. Each provider determines when a new quota reading becomes available.

## Develop and release

With Node.js 22 or later, run these commands from the repository root.

```sh
npm ci
npm test
npm run build
orca plugin validate dist/magpie-usage
orca plugin install dist/magpie-usage
```

Edit the worker, panel and translations in `src/`. The build writes one installable directory to `dist/magpie-usage/`. Every CI run tests the source, validates that package and uploads it as **magpie-usage**.

To publish, set a new version in `orca-plugin.json`, then run **Build and validate** on `main` with **Publish the validated package** enabled. CI creates a release commit containing the validated package at its root and pushes a new `vX.Y.Z` tag to that commit. CI attaches the same bilingual ZIP to the GitHub Release, checks the download, and publishes it. Source stays on `main`. Add the `orca-plugin` topic to the public repository for catalog discovery. Once a version is published, install it with `orca plugin install seigann/orca-magpie-usage`. [Orca catalog submission](https://orca.dev/plugins/add)

## License

[MIT license](LICENSE) · [Third-party notices](THIRD_PARTY_NOTICES.txt)
