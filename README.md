# GitHub Pages版 整理券・呼び出しシステム

このフォルダは GitHub Pages にそのままアップロードできます。
Node.js / npm / アプリのインストールは不要です。

## 画面
- `display.html` : お客さん用の呼び出しモニター
- `staff.html` : スタッフ操作
- `admin.html` : コーナー追加・削除・並べ替えなど

## 1. Firebaseで最初の設定
Firebase Consoleでプロジェクトを作成します。

### Realtime Database
Realtime Databaseを作成し、`database.rules.json` の内容を「ルール」に貼り付けて公開します。

### 初期データ
Realtime Databaseのデータ画面から `initial-database.json` をインポートします。

### Authentication
Authentication → Sign-in method で「メール/パスワード」を有効にします。
Users からスタッフ用アカウントを1つ作成します。
このメールアドレスとパスワードで staff.html / admin.html にログインします。

### Webアプリ
Firebaseのプロジェクト設定 → マイアプリ → Webアプリを追加します。
表示された `firebaseConfig` を、このフォルダの `firebase-config.js` に貼り替えます。
特に `databaseURL` が入っていることを確認してください。

## 2. GitHubへアップロード
`event-queue` リポジトリで Add file → Upload files を開きます。
ZIPそのものではなく、ZIPを展開した中にあるファイルを全部アップロードしてください。

## 3. GitHub Pagesを有効化
リポジトリの Settings → Pages を開きます。

- Source: `Deploy from a branch`
- Branch: `main`
- Folder: `/ (root)`

Saveを押します。
数分後、GitHub PagesのURLが表示されます。

## 公開後
たとえばユーザー名が `sample` なら、

- トップ: `https://sample.github.io/event-queue/`
- モニター: `https://sample.github.io/event-queue/display.html`
- スタッフ: `https://sample.github.io/event-queue/staff.html`
- 管理: `https://sample.github.io/event-queue/admin.html`

スタッフのスマホが4G/5G、モニターが別のWi-Fiでも、Firebaseを介して同期できます。
