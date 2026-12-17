# IgxGrid 列の選択状態が変更された時に発生するイベントを使用する。

IgxGrid で列の選択状態が変わったときに、イベントで処理を実行するサンプルです。
最新の Ignite UI for Angular では、列の選択状態が変更される直前にイベント `columnSelectionChanging` が発生します。
このサンプルでは、このイベントのハンドラーでブラウザーのコンソールにメッセージを出力しています。

詳しい解説は、KB 記事「[IgxGrid 列の選択状態が変更された時に発生するイベントを使用する。](https://kb.jp.infragistics.com/?p=3408)」を参照してください。

## ポイント

- [src/app/home/home.html](src/app/home/home.html): `columnSelection` に `multiple` を指定した IgxGrid の `(columnSelectionChanging)` にハンドラーを登録しています。
- [src/app/home/home.ts](src/app/home/home.ts): ハンドラー `onColumnSelectionChanging` で、コンソールにメッセージを出力しています。
- [src/app/home/customers.ts](src/app/home/customers.ts): グリッドに表示するデータです。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```
