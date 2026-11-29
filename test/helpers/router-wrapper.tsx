import { createRouter, memoryHistory } from "@solidjs/router";
import type { JSX } from "@solidjs/web";

/**
 * ルーター依存コンポーネントのテスト用ラッパー
 *
 * "/" だけを持つルーターをメモリ上の履歴で作り、children をそのルートに描画する。
 * ルート定義は作成後に変えられないため、描画ごとにルーターを作る。
 */
export const RouterWrapper = (props: { children: JSX.Element }) => {
  const TestRouter = createRouter({
    history: memoryHistory("/"),
    routes: [{ path: "/", component: () => props.children }],
  });
  return <TestRouter />;
};
