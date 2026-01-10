# XRift World - 太陽と地球と月

太陽、地球、月の公転・自転をリアルタイムでシミュレーションする教育的な3D空間です。

![サムネイル](public/thumbnail.png)

![XRift World](https://img.shields.io/badge/XRift-World-blue)
![React Three Fiber](https://img.shields.io/badge/React_Three_Fiber-v9.3-orange)
![License](https://img.shields.io/badge/license-MIT-green)

## 概要

このプロジェクトは、[XRift](https://xrift.jp)プラットフォームで動作するWebXRワールドです。React Three FiberとRapier物理エンジンを使用して構築されています。太陽系の主要な天体の動きを視覚的に理解できる教育的なワールドです。

## 特徴

- ☀️ リアルな太陽系シミュレーション
  - 太陽の自転（約25日周期）
  - 地球の公転（1年 = 10分）と自転（1日 = 10秒）
  - 月の地球周りの公転（約27日周期）と潮汰ロック
- 🌍 科学的に正確なパラメータ
  - 地球の自転軸傾斜（23.44°）
  - 月の軌道傾斜（5.145°）
  - 実際の公転・自転速度比率を再現
- ✨ 美しい宇宙空間
  - 10,000個のランダムな星による星空背景
  - リアルな天体テクスチャ
  - 太陽光による影の表現
- 🎯 分かりやすいインターフェース
  - 透明な床で空間移動をサポート
  - グリッド表示による距離感の把握

## 技術スタック

- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber/) - React向けThree.jsレンダラー
- [React Three Drei](https://github.com/pmndrs/drei) - React Three Fiber用ヘルパー
- [React Three Rapier](https://github.com/pmndrs/react-three-rapier) - 物理エンジン
- [Vite](https://vitejs.dev/) - 高速ビルドツール
- [Module Federation](https://module-federation.io/) - 動的モジュールローディング

## 開発

### 前提条件

- Node.js 18以上
- npm または yarn

### セットアップ

```bash
# 依存関係のインストール
npm install

# 開発サーバー起動
npm run dev
```

開発サーバーは http://localhost:5173 で起動します。

### ビルド

```bash
# プロダクションビルド
npm run build

# 型チェック
npm run typecheck
```

### XRiftへのアップロード

```bash
# XRift CLIを使用してアップロード
xrift upload world
```

## プロジェクト構成

```
sun-earth-moon/
├── public/                  # 静的アセット
│   ├── textures/           # テクスチャファイル
│   │   ├── earth.jpg       # 地球テクスチャ
│   │   ├── moon.jpg        # 月テクスチャ
│   │   └── sun.jpg         # 太陽テクスチャ
│   └── thumbnail.png       # サムネイル画像
├── src/
│   ├── components/         # 3Dコンポーネント
│   │   ├── SolarSystem.tsx # 太陽系メインコンポーネント
│   │   └── StarrySkybox.tsx # 星空背景
│   ├── constants.ts        # 定数定義
│   ├── dev.tsx             # 開発用エントリーポイント
│   ├── index.tsx           # 本番用エクスポート
│   └── World.tsx           # メインワールドコンポーネント
├── xrift.json              # XRift設定ファイル
└── vite.config.ts          # Vite設定
```

## シミュレーションパラメータ

### タイムスケール
- **1年（地球の公転）**: 10分（実時間）
- **1日（地球の自転）**: 10秒（実時間）
- **1か月（月の公転）**: 約27日 → 約48秒（実時間）

### 天体サイズ（相対比）
- **太陽**: 半径 3.0
- **地球**: 半径 1.0
- **月**: 半径 0.27

### 軌道パラメータ
- **地球の公転軌道半径**: 12.0
- **月の公転軌道半径**: 2.5（地球からの距離）
- **地球の自転軸傾斜**: 23.44°
- **月の軌道傾斜**: 5.145°

## ライセンス

MIT

## クレジット

- 天体テクスチャ: [Solar System Scope](https://www.solarsystemscope.com/textures/)
- XRift Platform: [https://xrift.jp](https://xrift.jp)

## 関連リンク

- [XRift Platform](https://xrift.jp)
- [XRift World Template](https://github.com/WebXR-JP/xrift-world-template)
- [React Three Fiber Documentation](https://docs.pmnd.rs/react-three-fiber/)
