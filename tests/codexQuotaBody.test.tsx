import { describe, expect, test } from 'bun:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import i18n from '../src/i18n/index';
import { CodexQuotaBody } from '../src/features/quota/providers/codex/CodexQuotaBody';
import type { QuotaClassMap } from '../src/features/quota/types';
import type { CodexQuotaState } from '../src/types';

const classes = new Proxy({} as Record<string, string>, {
  get: (_target, key) => String(key),
}) as QuotaClassMap;

const quota: CodexQuotaState = {
  status: 'success',
  planType: 'teams',
  subscriptionActiveUntil: '2027-01-13T09:06:00Z',
  windows: [
    {
      id: 'weekly',
      label: '周限额',
      usedPercent: 0,
      resetLabel: '12/20 16:00',
      resetAtMs: new Date('2026-12-20T08:00:00Z').getTime(),
      periodHours: 168,
    },
  ],
};

describe('CodexQuotaBody', () => {
  test('can hide the plan chip while keeping the subscription expiry', async () => {
    await i18n.changeLanguage('zh-CN');
    const markup = renderToStaticMarkup(
      createElement(CodexQuotaBody, { quota, classes, hidePlan: true })
    );

    expect(markup).toContain(i18n.t('codex_quota.expires_label'));
    expect(markup).not.toContain(i18n.t('codex_quota.plan_label'));
    expect(markup).not.toContain('Teams');
  });

  test('keeps the plan chip by default', async () => {
    await i18n.changeLanguage('zh-CN');
    const markup = renderToStaticMarkup(createElement(CodexQuotaBody, { quota, classes }));

    expect(markup).toContain(i18n.t('codex_quota.plan_label'));
    expect(markup).toContain('teams');
  });
});
