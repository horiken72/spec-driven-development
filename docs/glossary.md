# ユビキタス言語定義（用語集）: マインスイーパ

## 1. 概要

本ドキュメントでは、マインスイーパプロジェクトで使用する共通用語を定義します。
チーム内のコミュニケーション、ドキュメント、コードで統一した用語を使用することで、認識の齟齬を防ぎます。

## 2. ドメイン用語

### 2.1 ゲーム要素

| 日本語 | 英語 | コード上の名称 | 定義 |
|--------|------|----------------|------|
| ボード | Board | `board` | 12×12のセルから構成されるゲームフィールド全体 |
| セル | Cell | `cell` | ボード上の個別のマス目。クリック可能な最小単位 |
| 爆弾 | Mine | `isMine` | セルに配置される爆弾。踏むとゲームオーバー |
| フラグ | Flag | `isFlagged` | プレイヤーが爆弾の位置をマークするために設置する目印 |
| 数字 | Number | `neighborMines` | セルに表示される周囲8方向の爆弾数（1〜8） |
| 空白セル | Empty Cell | `neighborMines === 0` | 周囲に爆弾が存在しないセル |

### 2.2 ゲーム状態

| 日本語 | 英語 | コード上の名称 | 定義 |
|--------|------|----------------|------|
| 未開示 | Hidden / Unrevealed | `isRevealed: false` | まだ開かれていないセルの状態 |
| 開示済み | Revealed | `isRevealed: true` | プレイヤーがクリックして内容が表示されたセルの状態 |
| アイドル | Idle | `status: 'idle'` | ゲーム開始前、または初期化直後の状態 |
| プレイ中 | Playing | `status: 'playing'` | ゲームが進行中の状態 |
| クリア | Won / Victory | `status: 'won'` | すべての安全なセルを開示してゲームに勝利した状態 |
| ゲームオーバー | Game Over / Lost | `status: 'lost'` | 爆弾を踏んでゲームに敗北した状態 |

### 2.3 ゲームアクション

| 日本語 | 英語 | コード上の名称 | 定義 |
|--------|------|----------------|------|
| セルを開く | Reveal Cell | `revealCell()` | セルをクリックして内容を表示するアクション |
| フラグを立てる | Set Flag / Flag | `setFlag()` | セルに爆弾マークを設置するアクション（右クリック） |
| フラグを外す | Remove Flag / Unflag | `removeFlag()` | 設置済みのフラグを解除するアクション（右クリック） |
| 連鎖開示 | Cascade Reveal / Flood Fill | `cascadeReveal()` | 空白セルをクリックした際に周囲のセルが自動的に開示される動作 |
| ゲームリセット | Reset Game | `resetGame()` | 現在のゲームを終了して新しいゲームを開始するアクション |
| 爆弾配置 | Place Mines | `placeMines()` | ゲーム開始時に爆弾をランダムに配置する処理 |

### 2.4 ゲームロジック

| 日本語 | 英語 | コード上の名称 | 定義 |
|--------|------|----------------|------|
| 周囲の爆弾数 | Neighbor Mine Count | `neighborMines` | あるセルの周囲8方向に存在する爆弾の総数 |
| 勝利判定 | Win Condition Check | `checkWin()` | 爆弾以外のすべてのセルが開示されたかを確認する処理 |
| 初回クリック保護 | First Click Protection | `isFirstClick` | 最初にクリックしたセルとその周囲に爆弾を配置しない仕組み |
| 有効な位置 | Valid Position | `isValidPosition()` | 指定された座標がボードの範囲内かを判定 |

## 3. UI/UX 用語

### 3.1 コンポーネント

| 日本語 | 英語 | コンポーネント名 | 定義 |
|--------|------|------------------|------|
| アプリケーション | Application | `App` | 最上位のルートコンポーネント |
| ヘッダー | Header | `Header` | ゲーム情報を表示する上部領域 |
| 爆弾カウンター | Mine Counter | `MineCounter` | 残りフラグ数を表示するコンポーネント |
| タイマー | Timer | `Timer` | 経過時間を表示するコンポーネント |
| リセットボタン | Reset Button | `ResetButton` | ゲームをリセットするボタン |
| ゲームボード | Game Board | `GameBoard` | 12×12のセル配置を表示するコンポーネント |
| セル | Cell | `Cell` | 個別のマス目を表示するコンポーネント |

### 3.2 インタラクション

| 日本語 | 英語 | 説明 |
|--------|------|------|
| 左クリック | Left Click | セルを開示するための基本操作 |
| 右クリック | Right Click | フラグを設置/解除するための操作 |
| ホバー | Hover | マウスカーソルがセルの上にある状態 |
| 押下 | Press / Click Down | マウスボタンが押されている状態 |

### 3.3 視覚表現

| 日本語 | 英語 | 説明 |
|--------|------|------|
| 立体的なボタン | Raised Button | 未開示セルの3D風の見た目 |
| 平面 | Flat | 開示済みセルのフラットな見た目 |
| グレー背景 | Gray Background | 未開示セルの背景色 |
| 白背景 | White Background | 開示済みセルの背景色 |
| 数字の色分け | Number Color Coding | 周囲の爆弾数に応じた数字の色（1=青、2=緑、など） |

## 4. 技術用語

### 4.1 データ構造

| 日本語 | 英語 | 型名 | 定義 |
|--------|------|------|------|
| セル型 | Cell Type | `Cell` | セルのデータ構造を定義するインターフェース |
| ゲーム状態型 | Game State Type | `GameState` | ゲーム全体の状態を定義するインターフェース |
| ゲーム状態ステータス | Game Status Type | `GameStatus` | ゲームの進行状況を表すユニオン型 |
| セルプロパティ | Cell Props | `CellProps` | Cell コンポーネントが受け取る Props の型 |

### 4.2 アルゴリズム

| 日本語 | 英語 | 説明 |
|--------|------|------|
| Flood Fill | Flood Fill | 連鎖開示に使用される再帰的なアルゴリズム |
| 深さ優先探索 | Depth-First Search (DFS) | Flood Fill の実装方法の一つ |
| 幅優先探索 | Breadth-First Search (BFS) | Flood Fill の実装方法の一つ（代替案） |
| ランダム生成 | Random Generation | 爆弾位置をランダムに決定する処理 |

### 4.3 React 関連

| 日本語 | 英語 | 説明 |
|--------|------|------|
| 状態 | State | コンポーネントが保持するデータ |
| プロパティ | Props | 親コンポーネントから子コンポーネントに渡されるデータ |
| フック | Hook | React の機能を関数コンポーネントで使用するための仕組み |
| カスタムフック | Custom Hook | 再利用可能なロジックをカプセル化したユーザー定義の Hook |
| イベントハンドラー | Event Handler | ユーザーの操作に応じて実行される関数 |
| 再レンダリング | Re-render | 状態変更に応じてコンポーネントが再描画される動作 |

## 5. ビジネス用語

### 5.1 要件関連

| 日本語 | 英語 | 説明 |
|--------|------|------|
| 機能要件 | Functional Requirement | システムが提供すべき機能の要件 |
| 非機能要件 | Non-Functional Requirement | パフォーマンス、セキュリティなどの品質要件 |
| ユーザーストーリー | User Story | ユーザーの視点で記述された機能要求 |
| 受け入れ条件 | Acceptance Criteria | 機能が完成したと判断する基準 |

### 5.2 開発プロセス

| 日本語 | 英語 | 説明 |
|--------|------|------|
| イテレーション | Iteration | 開発の繰り返し単位 |
| スプリント | Sprint | 時間枠を区切った開発期間 |
| バックログ | Backlog | 実装待ちの機能リスト |
| タスク | Task | 具体的な作業単位 |

## 6. 英語・日本語対応表

### 6.1 ゲーム用語

| 英語 | 日本語 | 備考 |
|------|--------|------|
| Minesweeper | マインスイーパ | ゲームの正式名称 |
| Mine | 爆弾 / 地雷 | 本プロジェクトでは「爆弾」を使用 |
| Flag | フラグ / 旗 | 本プロジェクトでは「フラグ」を使用 |
| Cell | セル / マス目 | 本プロジェクトでは「セル」を使用 |
| Board | ボード / 盤面 | 本プロジェクトでは「ボード」を使用 |
| Reveal | 開示 / 開く / めくる | 本プロジェクトでは「開示」を使用 |
| Game Over | ゲームオーバー | そのまま使用 |
| Win / Victory | 勝利 / クリア | 本プロジェクトでは「クリア」を使用 |
| Reset | リセット / やり直し | 本プロジェクトでは「リセット」を使用 |

### 6.2 技術用語

| 英語 | 日本語 | 備考 |
|------|--------|------|
| Component | コンポーネント | そのまま使用 |
| Hook | フック | そのまま使用 |
| State | 状態 / ステート | 文脈に応じて使い分け |
| Props | プロパティ / Props | コードでは Props、説明では「プロパティ」 |
| Handler | ハンドラー | そのまま使用 |
| Callback | コールバック | そのまま使用 |
| Render | レンダリング / 描画 | 文脈に応じて使い分け |

## 7. コード上の命名規則

### 7.1 変数・関数名の対応

| 概念 | 変数名 | 関数名 |
|------|--------|--------|
| ボード | `board` | `createBoard()`, `initializeBoard()` |
| セル | `cell` | `createCell()`, `getCell()` |
| 爆弾 | `isMine`, `mineCount` | `placeMines()`, `isMineCell()` |
| フラグ | `isFlagged`, `flagCount` | `setFlag()`, `removeFlag()`, `toggleFlag()` |
| 開示 | `isRevealed`, `revealedCount` | `revealCell()`, `cascadeReveal()` |
| ゲーム状態 | `gameState`, `status` | `updateGameState()`, `resetGame()` |
| 周囲の爆弾数 | `neighborMines` | `calculateNeighborMines()` |
| 経過時間 | `elapsedTime`, `startTime` | `updateTimer()`, `startTimer()` |

### 7.2 Boolean 変数の命名

| 意味 | 命名パターン | 例 |
|------|-------------|-----|
| 〜である | `is + 名詞/形容詞` | `isMine`, `isRevealed`, `isFlagged`, `isFirstClick` |
| 〜を持っている | `has + 名詞` | `hasMine`, `hasFlag` |
| 〜できる | `can + 動詞` | `canReveal`, `canFlag` |

### 7.3 関数の命名

| アクション | 動詞 | 例 |
|-----------|------|-----|
| 作成する | `create` | `createBoard()`, `createEmptyCell()` |
| 初期化する | `initialize` / `init` | `initializeGame()` |
| 取得する | `get` | `getCell()`, `getCellAt()` |
| 設定する | `set` | `setFlag()`, `setState()` |
| 更新する | `update` | `updateGameState()`, `updateTimer()` |
| 計算する | `calculate` | `calculateNeighborMines()` |
| チェックする | `check` / `is` / `has` | `checkWin()`, `isValidPosition()`, `hasMine()` |
| 処理する | `handle` | `handleCellClick()`, `handleReset()` |
| 開示する | `reveal` | `revealCell()`, `cascadeReveal()` |
| 配置する | `place` | `placeMines()` |
| リセットする | `reset` | `resetGame()`, `resetBoard()` |

### 7.4 イベントハンドラーの命名

| イベント | ハンドラー名 | 説明 |
|---------|-------------|------|
| セルクリック | `handleCellClick` | 左クリック時の処理 |
| セル右クリック | `handleCellRightClick` | 右クリック時の処理 |
| リセットボタンクリック | `handleReset` | リセットボタンクリック時の処理 |
| コンテキストメニュー | `handleContextMenu` | 右クリックメニューの抑制 |

## 8. 定数の命名

| 概念 | 定数名 | 値 | 説明 |
|------|--------|-----|------|
| ボードサイズ | `BOARD_SIZE` | 12 | 12×12の固定サイズ |
| 最小爆弾数 | `MIN_MINES` | 1 | 爆弾の最小数 |
| 最大爆弾数 | `MAX_MINES` | 80 | 爆弾の最大数 |
| セルの色 | `CELL_COLORS` | オブジェクト | 数字ごとの色定義 |
| 方向ベクトル | `DIRECTIONS` | 配列 | 8方向の座標変化 |

## 9. 略語と省略形

| 略語 | 完全形 | 使用箇所 |
|------|--------|---------|
| `props` | properties | React コンポーネントの引数 |
| `btn` | button | ❌ 使用しない（`button` と書く） |
| `num` | number | ❌ 使用しない（`count` や `number` と書く） |
| `pos` | position | ✅ 使用可能（`row`, `col` を推奨） |
| `idx` | index | ❌ 使用しない（`index` と書く） |
| `calc` | calculate | ❌ 使用しない（`calculate` と書く） |

**原則**: 略語は使わず、完全な単語を使用する。ただし、広く認知された略語（`props` など）は例外。

## 10. 禁止用語

以下の用語は混乱を招くため使用しません：

| 禁止用語 | 理由 | 代替用語 |
|---------|------|---------|
| Bomb | Mine と混同される | Mine（爆弾） |
| Tile | Cell と意味が重複 | Cell（セル） |
| Grid | Board と意味が重複 | Board（ボード） |
| Open | Reveal の方が明確 | Reveal（開示） |
| Mark | Flag の方が明確 | Flag（フラグ） |
| Lose | Lost の方が状態として明確 | Lost（敗北） |

## 11. 用語の使用例

### 11.1 ドキュメントでの使用例

**Good**:
> "プレイヤーが左クリックでセルを開示すると、そのセルが爆弾の場合はゲームオーバーになります。爆弾でない場合は、周囲の爆弾数が表示されます。"

**Bad**:
> "ユーザーがクリックでタイルを開くと、そのタイルが bomb の場合は負けます。bomb でない場合は、近くの bomb の数が出ます。"

### 11.2 コードでの使用例

**Good**:
```typescript
const revealCell = (board: Cell[][], row: number, col: number): void => {
  const cell = board[row][col];
  if (cell.isRevealed || cell.isFlagged) return;

  cell.isRevealed = true;

  if (cell.isMine) {
    // ゲームオーバー処理
  } else if (cell.neighborMines === 0) {
    cascadeReveal(board, row, col);
  }
};
```

**Bad**:
```typescript
const openTile = (grid, r, c) => {
  const tile = grid[r][c];
  if (tile.opened || tile.marked) return;

  tile.opened = true;

  if (tile.bomb) {
    // 処理
  } else if (tile.nearbyBombs === 0) {
    openNearby(grid, r, c);
  }
};
```

## 12. 用語の更新

### 12.1 新しい用語の追加
新しい概念や機能を追加する際は、このドキュメントに用語を追加してください。

### 12.2 用語の変更
既存の用語を変更する場合は、以下の手順を踏んでください：
1. このドキュメントを更新
2. コード内のすべての該当箇所を変更
3. 他のドキュメントも更新
4. チームメンバーに周知

## 13. まとめ

このユビキタス言語（用語集）は、プロジェクト全体で共通の言語を確立するためのものです。

**使用場面**:
- ドキュメント作成時
- コーディング時（変数名、関数名、コメント）
- コードレビュー時
- チームミーティング時
- 仕様の議論時

すべてのチームメンバーがこの用語集を参照し、統一された言語でコミュニケーションを取ることで、認識の齟齬を防ぎ、効率的な開発を実現します。
