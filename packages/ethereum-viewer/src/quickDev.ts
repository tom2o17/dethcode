import * as vscode from "vscode";

/**
 * Replaced by webpack's DefinePlugin. It is `undefined` in every build except
 * `pnpm dev:quick`, which bakes in the DETH_EXPLORER / DETH_ADDRESS env vars.
 */
declare const QUICK_DEV_DEFAULTS:
  | { explorer: string; address: string }
  | undefined;

export interface QuickDevTarget {
  explorer?: string;
  address?: string;
}

/**
 * Contract to open in quick dev mode (stock VS Code web, no DethCode host).
 * `ethereum-viewer.dev.explorer` / `ethereum-viewer.dev.address` settings win
 * over the env defaults, so the target can be changed without a rebuild.
 */
export function getQuickDevTarget(): QuickDevTarget | undefined {
  if (!QUICK_DEV_DEFAULTS) return undefined;

  const config = vscode.workspace.getConfiguration("ethereum-viewer.dev");

  return {
    explorer:
      config.get<string>("explorer") ||
      QUICK_DEV_DEFAULTS.explorer ||
      undefined,
    address:
      config.get<string>("address") || QUICK_DEV_DEFAULTS.address || undefined,
  };
}
