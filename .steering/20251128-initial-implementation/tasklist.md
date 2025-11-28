# 初回実装タスクリスト

## 概要

本ドキュメントでは、マインスイーパの初回実装における具体的なタスクを定義します。
各タスクは独立して実行可能な作業単位に分割されています。

## タスク進捗の記号

- [ ] 未着手
- [>] 作業中
- [x] 完了

## Phase 1: 環境セットアップ

### 1.1 プロジェクト初期化
- [ ] Vite + React + TypeScript プロジェクト作成
  ```bash
  npm create vite@latest . -- --template react-ts
  ```
- [ ] 依存関係インストール
  ```bash
  npm install
  ```
- [ ] 開発サーバー起動確認
  ```bash
  npm run dev
  ```

### 1.2 Tailwind CSS セットアップ
- [ ] Tailwind CSS インストール
  ```bash
  npm install -D tailwindcss postcss autoprefixer
  npx tailwindcss init -p
  ```
- [ ] tailwind.config.js 設定
- [ ] postcss.config.js 設定
- [ ] src/styles/index.css 作成（Tailwind ディレクティブ追加）

### 1.3 ESLint & Prettier セットアップ
- [ ] ESLint 設定ファイル作成（.eslintrc.json）
- [ ] Prettier 設定ファイル作成（.prettierrc）
- [ ] package.json にスクリプト追加
  - `lint`: ESLint 実行
  - `format`: Prettier 実行

### 1.4 TypeScript 設定
- [ ] tsconfig.json の strict モード確認
- [ ] パスエイリアス設定（@/ で src/ を参照）
- [ ] vite.config.ts にパスエイリアス設定追加

### 1.5 フォルダ構造作成
- [ ] src/components/ ディレクトリ作成
- [ ] src/hooks/ ディレクトリ作成
- [ ] src/types/ ディレクトリ作成
- [ ] src/utils/ ディレクトリ作成
- [ ] src/constants/ ディレクトリ作成
- [ ] src/styles/ ディレクトリ作成

### 1.6 Git セットアップ
- [ ] .gitignore 確認・更新
- [ ] 初回コミット（環境セットアップ）

**Phase 1 完了条件:**
- `npm run dev` でアプリケーションが起動する
- `npm run lint` でエラーがない
- `npm run build` が成功する

---

## Phase 2: 基盤レイヤー実装

### 2.1 型定義作成
- [ ] src/types/game.ts 作成
  - [ ] Cell インターフェース定義
  - [ ] GameStatus 型定義
  - [ ] GameState インターフェース定義

### 2.2 定数定義作成
- [ ] src/constants/game.ts 作成
  - [ ] BOARD_SIZE 定義
  - [ ] MIN_MINES, MAX_MINES 定義
  - [ ] TOTAL_CELLS 定義
  - [ ] CELL_NUMBER_COLORS 定義
  - [ ] DIRECTIONS 定義

### 2.3 セルユーティリティ作成
- [ ] src/utils/cellUtils.ts 作成
  - [ ] createEmptyCell 関数実装
  - [ ] isValidPosition 関数実装

### 2.4 ボードユーティリティ作成
- [ ] src/utils/boardUtils.ts 作成
  - [ ] createEmptyBoard 関数実装
  - [ ] placeMines 関数実装
  - [ ] calculateNeighborMines 関数実装
  - [ ] calculateAllNeighborMines 関数実装
  - [ ] generateRandomMineCount 関数実装

### 2.5 ゲームロジック作成
- [ ] src/utils/gameLogic.ts 作成
  - [ ] revealCell 関数実装（連鎖開示含む）
  - [ ] checkWin 関数実装
  - [ ] revealAllMines 関数実装

### 2.6 基盤レイヤーのテスト
- [ ] ブラウザコンソールで基本関数の動作確認
- [ ] ESLint エラーチェック
- [ ] TypeScript 型エラーチェック

**Phase 2 完了条件:**
- すべてのユーティリティ関数が正しく動作する
- 型エラーがない
- ESLint エラーがない

---

## Phase 3: カスタムフック実装

### 3.1 タイマーフック作成
- [ ] src/hooks/useTimer.ts 作成
  - [ ] elapsedTime 状態管理
  - [ ] isRunning による開始/停止制御
  - [ ] resetTimer 関数実装
  - [ ] Date.now() による正確な時間計測

### 3.2 ゲーム状態フック作成
- [ ] src/hooks/useGameState.ts 作成
  - [ ] gameState 初期状態設定
  - [ ] handleCellClick 関数実装
    - [ ] 初回クリック判定
    - [ ] 爆弾配置処理
    - [ ] セル開示処理
    - [ ] 勝敗判定
  - [ ] handleCellRightClick 関数実装
    - [ ] フラグ設置/解除
    - [ ] フラグカウント更新
  - [ ] resetGame 関数実装

### 3.3 カスタムフックのテスト
- [ ] 簡易的な動作確認（コンソールログ等）

**Phase 3 完了条件:**
- カスタムフックが正しく動作する
- 型エラーがない

---

## Phase 4: UI コンポーネント実装

### 4.1 Cell コンポーネント作成
- [ ] src/components/Cell.tsx 作成
  - [ ] CellProps インターフェース定義
  - [ ] 表示ロジック実装
    - [ ] 未開示セル（立体ボタン）
    - [ ] フラグ付きセル（🚩）
    - [ ] 開示済み爆弾セル（💣）
    - [ ] 開示済み数字セル（1〜8）
    - [ ] 開示済み空白セル
  - [ ] イベントハンドラー設定（onClick, onContextMenu）
  - [ ] React.memo で最適化
  - [ ] Tailwind CSS でスタイリング

### 4.2 GameBoard コンポーネント作成
- [ ] src/components/GameBoard.tsx 作成
  - [ ] GameBoardProps インターフェース定義
  - [ ] 12×12 グリッドレイアウト実装
  - [ ] Cell コンポーネント配置（144個）
  - [ ] イベントハンドラー接続

### 4.3 MineCounter コンポーネント作成
- [ ] src/components/MineCounter.tsx 作成
  - [ ] MineCounterProps インターフェース定義
  - [ ] 残りフラグ数計算（mineCount - flagCount）
  - [ ] 3桁表示フォーマット（例: 040）

### 4.4 Timer コンポーネント作成
- [ ] src/components/Timer.tsx 作成
  - [ ] TimerProps インターフェース定義
  - [ ] 経過時間を3桁表示（例: 120）

### 4.5 ResetButton コンポーネント作成
- [ ] src/components/ResetButton.tsx 作成
  - [ ] ResetButtonProps インターフェース定義
  - [ ] 状態に応じた絵文字表示
    - idle/playing: 😊
    - won: 😎
    - lost: 😵
  - [ ] クリックイベントハンドラー接続

### 4.6 Header コンポーネント作成
- [ ] src/components/Header.tsx 作成
  - [ ] HeaderProps インターフェース定義
  - [ ] MineCounter、Timer、ResetButton を配置
  - [ ] レイアウト調整

### 4.7 App コンポーネント作成
- [ ] src/components/App.tsx 作成（または既存のApp.tsxを更新）
  - [ ] useGameState フック使用
  - [ ] useTimer フック使用
  - [ ] Header コンポーネント配置
  - [ ] GameBoard コンポーネント配置
  - [ ] ゲーム状態メッセージ表示（勝利/敗北）
  - [ ] 全体レイアウト調整

### 4.8 main.tsx 更新
- [ ] src/main.tsx で App コンポーネントをインポート
- [ ] src/styles/index.css をインポート

**Phase 4 完了条件:**
- すべてのコンポーネントが表示される
- 基本的な操作ができる
- 型エラーがない

---

## Phase 5: スタイリング

### 5.1 グローバルスタイル作成
- [ ] src/styles/index.css 更新
  - [ ] Tailwind ディレクティブ追加
  - [ ] カスタムセルクラス定義
    - .cell
    - .cell-hidden
    - .cell-revealed
    - .cell-mine
    - .cell-flagged
  - [ ] body スタイル設定

### 5.2 Cell スタイリング
- [ ] 未開示セルの立体効果実装（box-shadow）
- [ ] ホバー時のスタイル変化
- [ ] 数字の色分け実装（CELL_NUMBER_COLORS 使用）
- [ ] フラグの表示スタイル調整
- [ ] 爆弾の表示スタイル調整

### 5.3 Header スタイリング
- [ ] MineCounter、Timer、ResetButton のレイアウト調整
- [ ] 3桁表示のスタイル（等幅フォント）
- [ ] ResetButton のホバー効果

### 5.4 GameBoard スタイリング
- [ ] グリッドレイアウトの調整
- [ ] ボードの中央配置
- [ ] ボードの境界線

### 5.5 App 全体スタイリング
- [ ] ページ全体のレイアウト
- [ ] タイトル表示
- [ ] ゲーム状態メッセージのスタイル
- [ ] レスポンシブ調整（デスクトップ優先）

### 5.6 視覚的フィードバック
- [ ] セルのホバー時カーソル変化
- [ ] 開示済みセルのカーソル変化
- [ ] ゲーム終了時の視覚的変化

**Phase 5 完了条件:**
- デザインが完成している
- ホバー効果が動作する
- 数字の色分けが正しい

---

## Phase 6: 統合とテスト

### 6.1 機能テスト
- [ ] 初回クリックで爆弾が配置される
- [ ] セル開示が正しく動作する
- [ ] 連鎖開示が正しく動作する
- [ ] フラグ設置/解除が正しく動作する
- [ ] 爆弾を踏むとゲームオーバーになる
- [ ] 全セル開示でクリアになる
- [ ] タイマーが正しくカウントアップする
- [ ] リセットボタンで新しいゲームが開始される
- [ ] 残りフラグ数が正しく表示される

### 6.2 UI/UX テスト
- [ ] 未開示セルが立体的に見える
- [ ] 開示済みセルが平面に見える
- [ ] ホバー時にフィードバックがある
- [ ] 数字の色が正しく表示される
- [ ] 右クリックメニューが表示されない
- [ ] ゲーム状態に応じたメッセージが表示される

### 6.3 エッジケーステスト
- [ ] 最初のクリック位置に爆弾が配置されない
- [ ] ボードの端をクリックしてもエラーにならない
- [ ] 爆弾数80個で正常に動作する
- [ ] 爆弾数1個で正常に動作する
- [ ] ゲーム終了後の操作が無効化される
- [ ] フラグ付きセルが開けない

### 6.4 パフォーマンステスト
- [ ] セルクリックの応答が素早い（< 100ms）
- [ ] 連鎖開示が滑らか（< 300ms）
- [ ] 不要な再レンダリングがない（React DevTools で確認）

### 6.5 コード品質チェック
- [ ] ESLint 実行（エラーゼロ）
  ```bash
  npm run lint
  ```
- [ ] TypeScript 型チェック（エラーゼロ）
  ```bash
  npx tsc --noEmit
  ```
- [ ] Prettier でフォーマット
  ```bash
  npm run format
  ```
- [ ] development-guidelines.md 準拠確認

### 6.6 ビルドテスト
- [ ] プロダクションビルド成功
  ```bash
  npm run build
  ```
- [ ] ビルド結果のプレビュー
  ```bash
  npm run preview
  ```
- [ ] ビルドサイズ確認（< 200KB gzip）

### 6.7 ブラウザ互換性テスト
- [ ] Chrome で動作確認
- [ ] Firefox で動作確認
- [ ] Safari で動作確認（可能であれば）
- [ ] Edge で動作確認（可能であれば）

### 6.8 最終調整
- [ ] 不要なコンソールログ削除
- [ ] 不要なコメント削除
- [ ] TODO コメント確認
- [ ] README.md 作成（使い方、起動方法）

**Phase 6 完了条件:**
- すべてのテストケースが合格
- ESLint、TypeScript エラーゼロ
- ビルドが成功する
- README.md が作成されている

---

## Phase 7: ドキュメント化とデプロイ準備

### 7.1 README.md 作成
- [ ] プロジェクト概要
- [ ] 機能一覧
- [ ] セットアップ手順
- [ ] 起動方法
- [ ] ビルド方法
- [ ] 技術スタック

### 7.2 最終コミット
- [ ] 全変更をコミット
  ```bash
  git add .
  git commit -m "feat: マインスイーパ初回実装完了"
  ```

### 7.3 デプロイ準備（オプション）
- [ ] Vercel / Netlify / GitHub Pages の設定
- [ ] デプロイ実行

**Phase 7 完了条件:**
- README.md が完成している
- Git コミットが完了している
- （オプション）デプロイが成功している

---

## 完了チェックリスト

### 機能要件
- [ ] FR-1: ボード生成
- [ ] FR-2: 爆弾配置
- [ ] FR-3: 周囲の爆弾数計算
- [ ] FR-4: セル開示
- [ ] FR-5: 連鎖開示
- [ ] FR-6: フラグ設置/解除
- [ ] FR-7: 勝利判定
- [ ] FR-8: 敗北判定
- [ ] FR-9: タイマー機能
- [ ] FR-10: リセット機能

### 非機能要件
- [ ] NFR-1: パフォーマンス（応答時間 < 100ms）
- [ ] NFR-2: ユーザビリティ（直感的操作）
- [ ] NFR-3: ブラウザ互換性
- [ ] NFR-4: コード品質（ESLint、TypeScript）
- [ ] NFR-5: 保守性（コンポーネント分離）

### コード品質
- [ ] TypeScript strict モード有効
- [ ] ESLint エラーゼロ
- [ ] Prettier フォーマット済み
- [ ] development-guidelines.md 準拠

### ドキュメント
- [ ] README.md 作成済み
- [ ] コード内に適切なコメント
- [ ] 複雑なロジックに説明あり

---

## トラブルシューティング

### 問題: npm install でエラー
**解決策**: Node.js のバージョンを確認（18+ 必須）

### 問題: Tailwind CSS が適用されない
**解決策**:
1. tailwind.config.js の content 設定を確認
2. src/styles/index.css で Tailwind ディレクティブを確認
3. main.tsx で index.css をインポートしているか確認

### 問題: ESLint エラーが多数
**解決策**:
1. .eslintrc.json の設定を確認
2. `npm run lint -- --fix` で自動修正

### 問題: 型エラーが解決しない
**解決策**:
1. tsconfig.json の設定を確認
2. パスエイリアスの設定を確認
3. VSCode を再起動

### 問題: 連鎖開示が遅い
**解決策**:
1. React.memo を Cell に適用
2. 状態更新を一度にまとめる
3. 不要な再レンダリングを確認

---

## 推定作業時間

| Phase | タスク | 推定時間 |
|-------|--------|----------|
| Phase 1 | 環境セットアップ | 1時間 |
| Phase 2 | 基盤レイヤー実装 | 1時間 |
| Phase 3 | カスタムフック実装 | 1.5時間 |
| Phase 4 | UI コンポーネント実装 | 2時間 |
| Phase 5 | スタイリング | 1時間 |
| Phase 6 | 統合とテスト | 1時間 |
| Phase 7 | ドキュメント化 | 0.5時間 |
| **合計** | | **8時間** |

---

## 次のステップ

1. 本タスクリストの承認
2. Phase 1（環境セットアップ）から開始
3. 各タスク完了後にチェックマークを更新
4. 問題があれば design.md や requirements.md を参照

タスクリストを確認し、問題なければ実装を開始します！
