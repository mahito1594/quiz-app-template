/**
 * テスト用のユーティリティ関数
 */
import { render } from "@solidjs/testing-library";
import type { JSX } from "@solidjs/web";
import type { ParentComponent } from "solid-js";
import { QuizDataProvider } from "../src/context/QuizDataContext";
import testQuizYaml from "./fixtures/sample-quiz.yaml";

// テスト用のQuizDataProviderラッパー
export const TestQuizDataProvider: ParentComponent = (props) => {
  return (
    <QuizDataProvider data={testQuizYaml}>{props.children}</QuizDataProvider>
  );
};

// カスタムレンダー関数
export function renderWithQuizData(ui: () => JSX.Element) {
  return render(() => <TestQuizDataProvider>{ui()}</TestQuizDataProvider>);
}
