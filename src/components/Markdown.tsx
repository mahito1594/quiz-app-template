import { micromark } from "micromark";
import type { Component } from "solid-js";

export type MarkdownProps = {
  /** Markdown（CommonMark）形式の文字列 */
  content: string;
};

/**
 * Markdown 表示コンポーネント
 *
 * micromark を既定のオプションで使い、CommonMark を HTML に変換して表示する。
 * 既定では `allowDangerousHtml: false` と `allowDangerousProtocol: false` が有効で、
 * 生の HTML はエスケープされてテキストとして表示され、`javascript:` などの
 * 危険なプロトコルの URL は取り除かれる。この 2 つを有効にすると
 * `innerHTML` 経由の XSS を許すことになるため、オプションは渡さない。
 */
const Markdown: Component<MarkdownProps> = (props) => {
  return <div innerHTML={micromark(props.content)} />;
};

export default Markdown;
