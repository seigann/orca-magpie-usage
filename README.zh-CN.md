# Orca 的 Magpie 用量面板

[English](README.md) · 简体中文

在 Orca 底栏查看所选 Magpie 服务器最近一次请求的模型、输出速度（token/s）、首字/总耗时和缓存命中率（三项均可在插件设置中按需开关）。点击底栏即可打开侧栏，比较各模型用量、查看账户剩余额度及重置时间，或检查最近 30 条请求。

![Magpie 在 Orca 状态栏显示最近请求的模型、速度与耗时，右侧面板展示用量和剩余额度。](assets/listing/zh-CN/cover.png)

## 安装

使用 Orca 1.4.290 或更高版本。运行 `orca plugin install seigann/orca-magpie-usage` 安装，或在 Orca 桌面版「设置 → 插件 → Install from Git」填入 `seigann/orca-magpie-usage`（也可从[最新 GitHub Release](https://github.com/seigann/orca-magpie-usage/releases/latest) 下载 **magpie-usage-vX.Y.Z.zip** 并解压，在含有 `orca-plugin.json` 的目录运行 `orca plugin install "$PWD"`），按提示确认 trusted-worker 权限。点击底栏仪表图标即可打开面板。

一次安装包含简体中文和英文。面板跟随「Orca 设置 → 外观 → 语言」，两种语言下的侧栏标签都叫 **Magpie**。底栏首次打开面板前使用系统语言，之后使用面板同步的 Orca 语言。

## 连接服务器

1. 点击底栏打开面板，选择「本机」或已在 Orca 的 Remote Orca Servers 中配对的服务器。展开主机选择器会刷新列表，底栏会记住选中的机器。
2. 本机默认尝试 `http://127.0.0.1:3425`。如果已经看到读数，配置就完成了。选择远程主机时，有建议地址就会自动尝试；需要改地址时，打开「连接设置」，填写**从桌面能访问**的 Magpie API 服务地址和端口。已有端口转发的本机地址也可以使用。
3. 连接远程网关时，在 Magpie 启用网络共享，填写有权读取所需监控数据的**只读网关密钥**，点击「保存」。远程连接请使用 HTTPS 或 Tailscale、VPN 等加密网络。「测试连接」可选，只验证能否读取用量。如果能看到用量，但额度被拒绝，请检查 Magpie 的额度共享设置和密钥权限。

Orca 按所选机器和服务地址加密保存密钥。密钥栏留空会沿用该地址已保存的密钥。

要使用 **↗** 打开网页，可在「高级选项 → 单独的网页地址」粘贴完整的管理页链接，支持 `https://magpie.example/?view=usage` 这样的地址。未设置时，第一次点箭头会定位到这个输入框。

## 查看数据

<details>
<summary>查看模型用量、剩余额度和最近请求的截图</summary>

![切换主机和时间范围后，按模型查看用量分布。](assets/listing/zh-CN/usage.png)

![额度卡片显示下次重置时间，请求表显示首字耗时、总耗时和输出速度。](assets/listing/zh-CN/requests.png)

</details>

| 位置 | 显示内容 |
| --- | --- |
| 状态栏 | 今天最新一条请求，独立于面板筛选。默认显示输出速度、首字/总耗时和缓存命中率，可在插件设置中分别开关（悬停提示同步生效）。短横线表示该项无读数或未命中。 |
| 用量 | 可选今天、7 日、30 日，也可按 Agent 筛选。总览分三列展示 Token（输入/输出与缓存命中率）、费用与失败请求数、平均输出速度与首字耗时；切换 Token、费用或请求数可比较各模型。切换筛选时会先保留原数据，等新结果返回后再替换。 |
| 剩余额度 | 按账户显示可用的剩余百分比或余额，以及下次重置的具体时间。折叠态优先露出低额度账户（≤ 25%）；「上次读数」表示 Magpie 保留的历史读数。 |
| 最近请求 | 顶部置顶当前进行中的请求（模型、Agent、阶段与已耗时），下方两行紧凑展示所选范围内最近 30 条请求的模型、时间、首字/总耗时、输出速度和缓存命中率。 |

用量周期与图表横轴使用所选 Magpie 服务器的统计时区，悬停柱形可查看 UTC 偏移。请求时间和额度重置时间按桌面时区显示。

收起面板后，只有状态栏继续轮询，默认每 10 秒一次。可在「设置 → 插件 → Magpie Usage」选择 5、10、20 或 30 秒。打开面板时，今日未筛选用量和当前活动每 10 秒检查一次，筛选用量缓存 60 秒；剩余额度会先显示已保存快照，并在面板打开期间每 60 秒后台向 Magpie 查询一次最新额度，收起面板后立即停止。点击「立即刷新」会立即更新当前视图、额度和状态栏。各供应商产生新额度读数的时间由供应商决定。

## 开发与发布

使用 Node.js 22 或更高版本，在仓库根目录运行以下命令。

```sh
npm ci
npm test
npm run build
orca plugin validate dist/magpie-usage
orca plugin install dist/magpie-usage
```

后台、面板和翻译的源码在 `src/`。构建生成一个可安装目录 `dist/magpie-usage/`。每次 CI 运行都会测试源码、验证安装包，并将其上传为 **magpie-usage**。

发布时，在 `orca-plugin.json` 中设置新版本号，从 `main` 手动运行 **Build and validate** 并勾选 **Publish the validated package**。CI 将已验证的安装包放在一个发布提交的根目录，并给它打上新的 `vX.Y.Z` 标签。CI 将同一个双语 ZIP 附到 GitHub Release，核对下载内容后发布。开发源码保留在 `main`。公开仓库添加 `orca-plugin` 主题后，Orca 市场即可发现该标签。发布后可直接运行 `orca plugin install seigann/orca-magpie-usage` 安装。[Orca 市场发布说明](https://orca.dev/plugins/add)

## 许可证

[MIT 许可证](LICENSE) · [第三方许可说明](THIRD_PARTY_NOTICES.txt)
