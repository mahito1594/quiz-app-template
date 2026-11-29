/**
 * アイコンコンポーネント
 *
 * Tabler Icons（https://tabler.io/icons）の outline アイコンのうち、このアプリで
 * 使うものだけを JSX で再定義している。パスデータは @tabler/icons 3.53.0 から
 * 写したもの。
 *
 * 出力する SVG の属性と class 名（`tabler-icon tabler-icon-<name>`）は
 * @tabler/icons-solidjs と同じにしてある。テストや CSS はこの class 名で
 * アイコンを特定できる。
 *
 * Tabler Icons のライセンス:
 *
 * MIT License
 *
 * Copyright (c) 2020-2026 Paweł Kuna
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
import { type Component, For, Show } from "solid-js";

export type IconProps = {
  /** 幅と高さ（px）。省略時は 24 */
  size?: number;
  /** `tabler-icon tabler-icon-<name>` の後ろに追加する class */
  class?: string;
  /** スクリーンリーダー向けのラベル */
  "aria-label"?: string;
  /** SVG の `<title>` として出力するツールチップ文字列 */
  title?: string;
};

/**
 * 線幅 2 の outline アイコンを作る
 * @param name Tabler Icons のアイコン名（class 名に使う）
 * @param paths 各 `<path>` の `d` 属性
 */
const createIcon =
  (name: string, paths: readonly string[]): Component<IconProps> =>
  (props) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.size ?? 24}
      height={props.size ?? 24}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-label={props["aria-label"]}
      class={`tabler-icon tabler-icon-${name}${props.class ? ` ${props.class}` : ""}`}
    >
      <Show when={props.title}>
        <title>{props.title}</title>
      </Show>
      <For each={paths}>{(d) => <path d={d} />}</For>
    </svg>
  );

export const IconAlertCircle = createIcon("alert-circle", [
  "M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0",
  "M12 8v4",
  "M12 16h.01",
]);

export const IconAlertTriangle = createIcon("alert-triangle", [
  "M12 9v4",
  "M10.363 3.591l-8.106 13.534a1.914 1.914 0 0 0 1.636 2.871h16.214a1.914 1.914 0 0 0 1.636 -2.87l-8.106 -13.536a1.914 1.914 0 0 0 -3.274 0",
  "M12 16h.01",
]);

export const IconArrowRight = createIcon("arrow-right", [
  "M5 12l14 0",
  "M13 18l6 -6",
  "M13 6l6 6",
]);

export const IconBooks = createIcon("books", [
  "M5 5a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -14",
  "M9 5a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -14",
  "M5 8h4",
  "M9 16h4",
  "M13.803 4.56l2.184 -.53c.562 -.135 1.133 .19 1.282 .732l3.695 13.418a1.02 1.02 0 0 1 -.634 1.219l-.133 .041l-2.184 .53c-.562 .135 -1.133 -.19 -1.282 -.732l-3.695 -13.418a1.02 1.02 0 0 1 .634 -1.219l.133 -.041",
  "M14 9l4 -1",
  "M16 16l3.923 -.98",
]);

export const IconBulb = createIcon("bulb", [
  "M3 12h1m8 -9v1m8 8h1m-15.4 -6.4l.7 .7m12.1 -.7l-.7 .7",
  "M9 16a5 5 0 1 1 6 0a3.5 3.5 0 0 0 -1 3a2 2 0 0 1 -4 0a3.5 3.5 0 0 0 -1 -3",
  "M9.7 17l4.6 0",
]);

export const IconCheck = createIcon("check", ["M5 12l5 5l10 -10"]);

export const IconCircleCheck = createIcon("circle-check", [
  "M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0",
  "M9 12l2 2l4 -4",
]);

export const IconConfetti = createIcon("confetti", [
  "M4 5h2",
  "M5 4v2",
  "M11.5 4l-.5 2",
  "M18 5h2",
  "M19 4v2",
  "M15 9l-1 1",
  "M18 13l2 -.5",
  "M18 19h2",
  "M19 18v2",
  "M14 16.518l-6.518 -6.518l-4.39 9.58a1 1 0 0 0 1.329 1.329l9.579 -4.39",
]);

export const IconMoodSad = createIcon("mood-sad", [
  "M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0",
  "M9 10l.01 0",
  "M15 10l.01 0",
  "M9.5 15.25a3.5 3.5 0 0 1 5 0",
]);

export const IconTarget = createIcon("target", [
  "M11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",
  "M7 12a5 5 0 1 0 10 0a5 5 0 1 0 -10 0",
  "M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0",
]);

export const IconThumbUp = createIcon("thumb-up", [
  "M7 11v8a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1v-7a1 1 0 0 1 1 -1h3a4 4 0 0 0 4 -4v-1a2 2 0 0 1 4 0v5h3a2 2 0 0 1 2 2l-1 5a2 3 0 0 1 -2 2h-7a3 3 0 0 1 -3 -3",
]);

export const IconX = createIcon("x", ["M18 6l-12 12", "M6 6l12 12"]);
