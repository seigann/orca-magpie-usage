import assert from 'node:assert/strict';
import { test } from 'node:test';
import { setLocale } from '../src/i18n.js';
import { formatResourceErrors, panelErrorLayout } from '../src/panel/errors.js';

const localHost = { id: 'local', name: '本机', origin: 'http://127.0.0.1:3425' };
const unconfiguredHost = { id: 'remote', name: 'Remote', origin: '' };

test('同类资源错误合并去重，三类主资源同错时不重复前缀', () => {
  const err = '无法连接 http://127.0.0.1:3425，请检查地址、端口和网络';
  setLocale('zh-CN');
  assert.equal(
    formatResourceErrors([
      ['usage', err],
      ['quota', err],
      ['active', err],
    ]),
    err,
  );
  assert.equal(
    formatResourceErrors([
      ['quota', '无权限'],
      ['active', '无权限'],
    ]),
    '额度、活动：无权限',
  );
  setLocale('en');
  assert.equal(
    formatResourceErrors([
      ['quota', 'Forbidden'],
      ['active', 'Forbidden'],
    ]),
    'Quota, Activity: Forbidden',
  );
});

test('无数据全量失败与未配置地址走单张空态卡片，局部失败和中途断连不重复堆叠报错', () => {
  setLocale('zh-CN');
  const err = '无法连接 http://127.0.0.1:3425，请检查地址、端口和网络';

  // 1. 首次打开即无法连接：整页空态卡片只显示 1 条错，带重试与连接设置
  const offline = panelErrorLayout({
    host: localHost,
    state: { usage: { error: err }, quota: { error: err }, active: { error: err } },
  });
  assert.deepEqual(offline, {
    emptyState: { message: err, canRetry: true, canConfigure: true },
    banner: '',
  });

  // 2. 远程主机未配置地址：单张引导卡片，仅展示连接设置按钮
  const unconfigured = panelErrorLayout({ host: unconfiguredHost, state: {} });
  assert.deepEqual(unconfigured, {
    emptyState: { message: '请在「连接设置」中填写服务地址。', canRetry: false, canConfigure: true },
    banner: '',
  });

  // 3. 首次加载中：不切空态卡片，避免闪烁
  assert.deepEqual(panelErrorLayout({ host: localHost, state: {} }), {
    emptyState: null,
    banner: '',
  });

  // 4. 局部失败（用量正常，仅额度 403）：顶部不重复提示，额度错误留在额度区原地显示
  assert.deepEqual(
    panelErrorLayout({
      host: localHost,
      state: { usage: { data: { rows: [] } }, quota: { error: '无权限' }, active: { data: [] } },
    }),
    { emptyState: null, banner: '' },
  );

  // 5. 已有数据后中途全量断连：保留页面数据，顶部横幅仅显示 1 条去重后的断连提示
  assert.deepEqual(
    panelErrorLayout({
      host: localHost,
      state: {
        usage: { data: { rows: [] }, error: err },
        quota: { data: [], error: err },
        active: { data: [], error: err },
      },
    }),
    { emptyState: null, banner: err },
  );
});
