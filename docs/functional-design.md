# 機能設計書: マインスイーパ

## 1. システム概要

マインスイーパは、クライアントサイドのみで動作するシングルページアプリケーション（SPA）です。
Reactを使用したコンポーネントベースの設計により、状態管理とUI表示を明確に分離します。

## 2. システム構成図

```mermaid
graph TB
    User[ユーザー] -->|操作| UI[UIレイヤー]
    UI -->|イベント| Logic[ゲームロジック]
    Logic -->|状態更新| State[状態管理]
    State -->|再レンダリング| UI

    subgraph "フロントエンド（React + TypeScript）"
        UI
        Logic
        State
    end
```

## 3. データモデル定義

### 3.1 Cell（セル）

個々のマス目を表すデータ構造。

```typescript
interface Cell {
  id: string;              // セルの一意識別子 "row-col" (例: "0-0")
  row: number;             // 行番号 (0-11)
  col: number;             // 列番号 (0-11)
  isMine: boolean;         // 爆弾かどうか
  isRevealed: boolean;     // 開示されているか
  isFlagged: boolean;      // フラグが立っているか
  neighborMines: number;   // 周囲の爆弾数 (0-8)
}
```

### 3.2 GameState（ゲーム状態）

ゲーム全体の状態を管理。

```typescript
type GameStatus = 'idle' | 'playing' | 'won' | 'lost';

interface GameState {
  board: Cell[][];           // 12x12のセル配列
  status: GameStatus;        // ゲーム状態
  mineCount: number;         // 爆弾総数 (1-80)
  flagCount: number;         // 設置済みフラグ数
  revealedCount: number;     // 開示済みセル数
  startTime: number | null;  // ゲーム開始時刻（タイムスタンプ）
  elapsedTime: number;       // 経過時間（秒）
  isFirstClick: boolean;     // 最初のクリックかどうか
}
```

### 3.3 データ関係図

```mermaid
erDiagram
    GameState ||--o{ Board : contains
    Board ||--o{ Cell : "has 144"

    GameState {
        string status
        number mineCount
        number flagCount
        number revealedCount
        number startTime
        number elapsedTime
        boolean isFirstClick
    }

    Board {
        Cell[][] grid
    }

    Cell {
        string id
        number row
        number col
        boolean isMine
        boolean isRevealed
        boolean isFlagged
        number neighborMines
    }
```

## 4. コンポーネント設計

### 4.1 コンポーネント構造

```mermaid
graph TD
    App[App] --> Header[Header]
    App --> GameBoard[GameBoard]

    Header --> MineCounter[MineCounter]
    Header --> Timer[Timer]
    Header --> ResetButton[ResetButton]

    GameBoard --> Cell1[Cell]
    GameBoard --> Cell2[Cell]
    GameBoard --> CellN[Cell ...]

    style App fill:#e1f5ff
    style GameBoard fill:#fff4e1
    style Cell1 fill:#f0f0f0
    style Cell2 fill:#f0f0f0
    style CellN fill:#f0f0f0
```

### 4.2 コンポーネント一覧

#### App
- **責務**: アプリケーション全体の状態管理とレイアウト
- **状態**: GameState
- **子コンポーネント**: Header, GameBoard

#### Header
- **責務**: ゲーム情報の表示とリセット機能
- **Props**: mineCount, flagCount, elapsedTime, onReset
- **子コンポーネント**: MineCounter, Timer, ResetButton

#### MineCounter
- **責務**: 残りフラグ数の表示
- **Props**: mineCount, flagCount
- **表示**: `mineCount - flagCount`

#### Timer
- **責務**: 経過時間の表示
- **Props**: elapsedTime
- **表示**: 秒単位の経過時間

#### ResetButton
- **責務**: ゲームのリセット
- **Props**: onReset
- **機能**: クリックで新規ゲーム開始

#### GameBoard
- **責務**: ゲームボードの描画とセルイベントの管理
- **Props**: board, onCellClick, onCellRightClick
- **子コンポーネント**: Cell（144個）

#### Cell
- **責務**: 個別セルの表示と操作
- **Props**: cell, onClick, onRightClick
- **状態表示**: 未開示、開示済み、フラグ付き、爆弾、数字

## 5. ゲームロジック

### 5.1 ゲームフロー

```mermaid
stateDiagram-v2
    [*] --> Idle: アプリ起動
    Idle --> Playing: 最初のクリック
    Playing --> Playing: セル開示/フラグ設置
    Playing --> Won: 全安全セル開示
    Playing --> Lost: 爆弾クリック
    Won --> Idle: リセット
    Lost --> Idle: リセット
```

### 5.2 ユースケース図

```mermaid
graph LR
    Player((プレイヤー))

    Player --> UC1[新規ゲーム開始]
    Player --> UC2[セルを開く]
    Player --> UC3[フラグを設置]
    Player --> UC4[ゲームリセット]

    UC2 --> UC2A[安全なセルを開く]
    UC2 --> UC2B[爆弾を開く]

    UC2A --> UC2A1{周囲に爆弾?}
    UC2A1 -->|いいえ| UC2A2[連鎖開示]
    UC2A1 -->|はい| UC2A3[数字表示]

    UC2A --> UC5{全セル開示?}
    UC5 -->|はい| UC6[ゲームクリア]

    UC2B --> UC7[ゲームオーバー]
```

### 5.3 主要アルゴリズム

#### 5.3.1 爆弾の配置

```
関数 placeMines(board, mineCount, firstClickRow, firstClickCol):
  配置済み爆弾 = 0

  while 配置済み爆弾 < mineCount:
    row = ランダム(0, 11)
    col = ランダム(0, 11)

    if board[row][col]が爆弾でない AND
       (row, col)が最初のクリック位置でない:
      board[row][col].isMine = true
      配置済み爆弾++

  各セルの周囲爆弾数を計算()
```

#### 5.3.2 周囲の爆弾数計算

```
関数 calculateNeighborMines(board, row, col):
  count = 0

  for dr in [-1, 0, 1]:
    for dc in [-1, 0, 1]:
      if dr == 0 AND dc == 0:
        continue

      newRow = row + dr
      newCol = col + dc

      if 範囲内(newRow, newCol) AND board[newRow][newCol].isMine:
        count++

  return count
```

#### 5.3.3 連鎖開示（Flood Fill）

```
関数 revealCell(board, row, col):
  if 範囲外(row, col) OR
     board[row][col].isRevealed OR
     board[row][col].isFlagged:
    return

  board[row][col].isRevealed = true

  if board[row][col].neighborMines == 0:
    // 8方向の隣接セルを再帰的に開示
    for dr in [-1, 0, 1]:
      for dc in [-1, 0, 1]:
        if dr != 0 OR dc != 0:
          revealCell(board, row + dr, col + dc)
```

#### 5.3.4 勝利判定

```
関数 checkWin(board):
  for 各セル in board:
    if NOT セル.isMine AND NOT セル.isRevealed:
      return false

  return true
```

## 6. 画面設計

### 6.1 ワイヤフレーム

```
┌─────────────────────────────────────────┐
│           マインスイーパ                 │
├─────────────────────────────────────────┤
│                                         │
│  ┌────┐  ┌─────────┐  ┌────┐          │
│  │ 40 │  │  😊     │  │120 │          │
│  └────┘  └─────────┘  └────┘          │
│   残数      リセット      時間           │
│                                         │
│  ┌───────────────────────────────┐     │
│  │ ┌─┬─┬─┬─┬─┬─┬─┬─┬─┬─┬─┬─┐ │     │
│  │ │ │ │ │ │ │ │ │ │ │ │ │ │ │     │
│  │ ├─┼─┼─┼─┼─┼─┼─┼─┼─┼─┼─┼─┤ │     │
│  │ │ │1│2│ │ │ │ │🚩│ │ │ │ │ │     │
│  │ ├─┼─┼─┼─┼─┼─┼─┼─┼─┼─┼─┼─┤ │     │
│  │ │ │ │ │ │ │ │ │ │ │ │ │ │ │     │
│  │ ├─┼─┼─┼─┼─┼─┼─┼─┼─┼─┼─┼─┤ │     │
│  │ │ │ │ │ │ │ │ │ │ │ │ │ │ │     │
│  │ ├─┼─┼─┼─┼─┼─┼─┼─┼─┼─┼─┼─┤ │     │
│  │ │ │ │ │ │ │ │ │ │ │ │ │ │ │     │
│  │ ├─┼─┼─┼─┼─┼─┼─┼─┼─┼─┼─┼─┤ │     │
│  │ │ │ │ │ │ │ │ │ │ │ │ │ │ │     │
│  │ ├─┼─┼─┼─┼─┼─┼─┼─┼─┼─┼─┼─┤ │     │
│  │ │ │ │ │ │ │ │ │ │ │ │ │ │ │     │
│  │ ├─┼─┼─┼─┼─┼─┼─┼─┼─┼─┼─┼─┤ │     │
│  │ │ │ │ │ │ │ │ │ │ │ │ │ │ │     │
│  │ ├─┼─┼─┼─┼─┼─┼─┼─┼─┼─┼─┼─┤ │     │
│  │ │ │ │ │ │ │ │ │ │ │ │ │ │ │     │
│  │ ├─┼─┼─┼─┼─┼─┼─┼─┼─┼─┼─┼─┤ │     │
│  │ │ │ │ │ │ │ │ │ │ │ │ │ │ │     │
│  │ ├─┼─┼─┼─┼─┼─┼─┼─┼─┼─┼─┼─┤ │     │
│  │ │ │ │ │ │ │ │ │ │ │ │ │ │ │     │
│  │ ├─┼─┼─┼─┼─┼─┼─┼─┼─┼─┼─┼─┤ │     │
│  │ │ │ │ │ │ │ │ │ │ │ │ │ │ │     │
│  │ └─┴─┴─┴─┴─┴─┴─┴─┴─┴─┴─┴─┘ │     │
│  └───────────────────────────────┘     │
│            12 × 12 ボード               │
│                                         │
└─────────────────────────────────────────┘
```

### 6.2 セルの表示状態

| 状態 | 表示 | 説明 |
|------|------|------|
| 未開示 | グレーの立体的なボタン | 何もクリックされていない状態 |
| フラグ付き | 🚩 | 右クリックでフラグ設置 |
| 開示済み（空） | 白い平面 | 周囲に爆弾なし |
| 開示済み（数字） | 1〜8 | 周囲の爆弾数（色分け） |
| 爆弾（ゲームオーバー） | 💣 | 爆弾を踏んだ |
| 爆弾（クリア後） | 💣 | ゲームクリア後に全表示 |

### 6.3 数字の色分け

| 数字 | 色 | 説明 |
|------|-----|------|
| 1 | 青 (#0000FF) | 周囲に1個 |
| 2 | 緑 (#008000) | 周囲に2個 |
| 3 | 赤 (#FF0000) | 周囲に3個 |
| 4 | 紺 (#000080) | 周囲に4個 |
| 5 | 茶 (#800000) | 周囲に5個 |
| 6 | シアン (#008080) | 周囲に6個 |
| 7 | 黒 (#000000) | 周囲に7個 |
| 8 | グレー (#808080) | 周囲に8個 |

## 7. 画面遷移

マインスイーパは単一画面アプリケーションのため、画面遷移はありません。
ゲーム状態（idle/playing/won/lost）に応じて、同一画面内で表示内容が変化します。

```mermaid
stateDiagram-v2
    state "ゲーム画面" as Game {
        [*] --> Idle: 初期表示
        Idle --> Playing: セルクリック
        Playing --> Playing: 操作継続
        Playing --> Won: クリア
        Playing --> Lost: 爆弾踏み
        Won --> Idle: リセット
        Lost --> Idle: リセット
    }
```

## 8. インタラクション仕様

### 8.1 マウス操作

| 操作 | 条件 | 動作 |
|------|------|------|
| 左クリック | 未開示セル | セルを開示 |
| 左クリック | フラグ付きセル | 何もしない |
| 左クリック | 開示済みセル | 何もしない |
| 右クリック | 未開示セル | フラグ設置 |
| 右クリック | フラグ付きセル | フラグ解除 |
| 右クリック | 開示済みセル | 何もしない |
| リセットボタンクリック | 任意 | 新規ゲーム開始 |

### 8.2 視覚的フィードバック

| 状態 | フィードバック |
|------|---------------|
| セルホバー | カーソル変化、微妙な色変化 |
| セルクリック | 押下アニメーション |
| ゲームクリア | 勝利メッセージ表示、リセットボタン強調 |
| ゲームオーバー | 全爆弾表示、敗北メッセージ表示 |
| フラグ設置 | フラグアイコン表示、カウンター更新 |

## 9. エラーハンドリング

### 9.1 想定されるエッジケース

| ケース | 対応 |
|--------|------|
| 右クリックでコンテキストメニュー | `preventDefault()` で抑制 |
| ゲームオーバー後の操作 | 操作を無効化 |
| 負の残りフラグ数 | 爆弾数を超えるフラグ設置を許可（警告なし） |
| ブラウザの最小化中のタイマー | 実経過時間を計算して正確に表示 |

## 10. パフォーマンス最適化

### 10.1 レンダリング最適化
- `React.memo` を使用してセルコンポーネントの不要な再レンダリングを防止
- 状態更新を最小限に抑える
- 連鎖開示はバッチ処理で一度に状態更新

### 10.2 アルゴリズム最適化
- Flood Fillアルゴリズムの効率的な実装
- 勝利判定は状態変更時のみ実行

## 11. 将来の拡張性

以下の機能は初回実装には含まれませんが、将来的に追加可能な設計とします。

- **難易度選択**: ボードサイズと爆弾数の設定
- **ベストタイム記録**: LocalStorageを使用した記録保持
- **統計情報**: 勝率、平均クリアタイム
- **カスタムスキン**: セルのデザイン変更
- **アンドゥ機能**: 操作の取り消し
