import { type RouteSectionProps, useLinkState } from "@solidjs/router";
import type { Component } from "solid-js";
import { paths, Router } from "./router";

/**
 * レイアウトコンポーネント
 * ヘッダー、フッター、メインコンテンツエリアを提供
 */
const Layout: Component<RouteSectionProps> = (props) => {
  // @solidjs/router 2.0.1 のリンク自動判定（aria-current / data-active）は
  // href の pathname を見るため、"#/..." のハッシュ URL では働かない。
  // ヘッダーのリンクは useLinkState で判定して自前で付ける。
  const homeLink = useLinkState(() => paths());
  const reviewLink = useLinkState(() => paths.review);
  const ariaCurrent = (link: { current: () => boolean }) =>
    link.current() ? "page" : undefined;

  return (
    <div class="min-h-screen flex flex-col">
      {/* ヘッダーナビゲーション */}
      <header class="bg-base-200 px-8 py-4 border-b border-base-300">
        <nav class="flex items-center justify-between">
          <div>
            <a
              href={paths()}
              class="text-2xl font-bold text-primary no-underline"
              aria-current={ariaCurrent(homeLink)}
            >
              問題集アプリ
            </a>
          </div>
          <div class="flex gap-4">
            {/*
              @solidjs/router 1 の <A activeClass> は前方一致で判定していたため、
              "/" へのリンクはどのページでも選択中の見た目になっていた。
              router 2 はルートへのリンクを完全一致でしか選択中にしないので、
              従来の見た目を保つために btn-active を常に付けている。
            */}
            <a
              href={paths()}
              class="btn btn-ghost btn-sm btn-active"
              aria-current={ariaCurrent(homeLink)}
            >
              ホーム
            </a>
            <a
              href={paths.review}
              aria-current={ariaCurrent(reviewLink)}
              class={[
                "btn btn-ghost btn-sm",
                { "btn-active": reviewLink.active() },
              ]}
            >
              復習
            </a>
          </div>
        </nav>
      </header>

      {/* メインコンテンツ */}
      <main class="flex-1 p-8">
        <div class="max-w-4xl mx-auto">{props.children}</div>
      </main>

      {/* フッター */}
      <footer class="bg-base-200 px-8 py-4 border-t border-base-300 text-center">
        <p class="text-base-content/70 text-sm">
          Powered by{" "}
          <a
            href="https://github.com/mahito1594/quiz-app-template"
            class="font-bold text-secondary no-underline"
          >
            quiz-app-template
          </a>
        </p>
      </footer>
    </div>
  );
};

/**
 * メインアプリケーションコンポーネント
 * Hash routingでSPA対応
 */
const App: Component = () => {
  return <Router>{(props) => <Layout {...props} />}</Router>;
};

export default App;
