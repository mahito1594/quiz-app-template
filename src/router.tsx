import { createRouter, hashHistory } from "@solidjs/router";

import CategoryList from "./components/CategoryList";
import NotFound from "./components/NotFound";
import Quiz from "./components/Quiz";
import QuizResult from "./components/QuizResult";
import Review from "./components/Review";

/**
 * アプリケーションのルーター
 *
 * GitHub Pages は History API のパスを解決できないため、Hash routing を使う。
 * `paths` は型付きの URL ビルダーで、hashHistory の下では `#/` 付きの href を返す。
 * リンクは `<a href={paths.review}>` のように書く。
 */
export const Router = createRouter({
  history: hashHistory(),
  routes: [
    { path: "/", component: CategoryList },
    { path: "/category/:categoryId", component: CategoryList },
    { path: "/quiz/:categoryId", component: Quiz },
    { path: "/quiz/:categoryId/result", component: QuizResult },
    { path: "/review", component: Review },
    { path: "*all", component: NotFound },
  ],
});

export const { paths } = Router;
