import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  type jest as Jest,
} from '@jest/globals';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { notification } from 'antd';
import axios from 'axios';
import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';

import { Config } from '@/config/env.config';

import { Navbar } from './navbar.component';

declare const jest: typeof Jest;

jest.mock('@ant-design/icons', () => new Proxy({}, { get: () => () => null }));

jest.mock('@/api/hooks/users/current-user.query', () => ({
  useCurrentUser: () => ({ isLoading: false }),
}));

jest.mock('@/components/logo', () => ({ Logo: () => null }));
jest.mock('react-router', () => ({
  Link: 'a',
  useLocation: () => ({ pathname: '/' }),
}));
jest.mock('@/config/env.config', () => ({
  Config: {
    API_BASE_PATH: '/api',
    API_REQUEST_TIMEOUT: 1000,
    BUILD_VERSION: 'develop-c084499',
    SHOW_VERSIONS: false,
  },
}));

const reactTestGlobal = globalThis as typeof globalThis & {
  IS_REACT_ACT_ENVIRONMENT?: boolean;
};

describe(Navbar, () => {
  let container: HTMLDivElement;
  let root: Root;
  let client: QueryClient;
  let get: Jest.SpiedFunction<typeof axios.get>;
  const writeText = jest
    .fn<Clipboard['writeText']>()
    .mockResolvedValue(undefined);

  beforeEach(() => {
    reactTestGlobal.IS_REACT_ACT_ENVIRONMENT = true;
    container = document.createElement('div');
    document.body.append(container);
    root = createRoot(container);
    client = new QueryClient();
    get = jest.spyOn(axios, 'get');
    jest.spyOn(notification, 'success').mockImplementation(() => {});
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });
  });

  afterEach(async () => {
    await act(async () => root.unmount());
    container.remove();
    client.clear();
    jest.restoreAllMocks();
    writeText.mockClear();
    Reflect.deleteProperty(navigator, 'clipboard');
    delete reactTestGlobal.IS_REACT_ACT_ENVIRONMENT;
  });

  const render = async (enabled: boolean, isCollapsed = false) => {
    Object.assign(Config, { SHOW_VERSIONS: enabled });
    await act(async () => {
      root.render(
        <QueryClientProvider client={client}>
          <Navbar isCollapsed={isCollapsed} onToggleSidebar={jest.fn()} />
        </QueryClientProvider>,
      );
    });
    if (enabled) {
      // Flush the React Query observer's scheduled notification.
      await act(async () => new Promise((resolve) => setTimeout(resolve, 0)));
    }
  };

  it('skips the version request when disabled', async () => {
    await render(false);
    expect(container.querySelector('.versions')).toBeNull();
    expect(get).not.toHaveBeenCalled();
  });

  it('prevents copying while the API version is pending', async () => {
    get.mockReturnValue(new Promise(() => {}));
    await render(true);
    expect(
      container.querySelector('.versions span:last-child')?.textContent,
    ).toBe('API: …');
    for (const collapsed of [false, true]) {
      if (collapsed) await render(true, true);
      const button =
        container.querySelector<HTMLButtonElement>('.versionButton');
      expect(button?.getAttribute('aria-disabled')).toBe('true');
      await act(async () => button?.click());
      expect(writeText).not.toHaveBeenCalled();
    }
  });

  it('shows both builds below account actions and reuses them on collapse', async () => {
    get.mockResolvedValue({ data: { version: 'develop-21f2dbb' } });
    await render(true);
    const versions = container.querySelectorAll(
      '.bottomSection > .versionButton:last-child .versions > span',
    );
    expect(Array.from(versions, (item) => item.textContent)).toEqual([
      'WEB: develop-c084499',
      'API: develop-21f2dbb',
    ]);

    for (const collapsed of [false, true]) {
      if (collapsed) await render(true, true);
      const button =
        container.querySelector<HTMLButtonElement>('.versionButton');
      await act(async () => button?.click());
      expect(writeText).toHaveBeenCalledWith(
        'WEB: develop-c084499\nAPI: develop-21f2dbb',
      );
      writeText.mockClear();
    }
    expect(get).toHaveBeenCalledTimes(1);
  });

  it('keeps the frontend build visible if the backend request fails', async () => {
    get.mockRejectedValue(new Error('API unavailable'));
    await render(true);
    expect(
      container.querySelector('.versions span:first-child')?.textContent,
    ).toBe('WEB: develop-c084499');
    expect(
      container.querySelector('.versions span:last-child')?.textContent,
    ).toBe('API: Unknown');
  });
});
