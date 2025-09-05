const vscode = require('vscode');
const path = require('path');
const fs = require('fs');

// 插件激活时调用
function activate(context) {
  console.log('vue-i18n-hover is now active!');

  // 注册Hover Provider
  const provider = vscode.languages.registerHoverProvider(
    ['vue', 'javascript'], // 支持的文件类型
    {
      provideHover(document, position) {
        try {
          // 获取当前代码行
          const lineText = document.lineAt(position).text;

          // 匹配 $t('key') 格式，支持一行多个匹配
          const i18nPattern = /\$t\(['"](.+?)['"]\)/g;
          const matches = [...lineText.matchAll(i18nPattern)];

          if (!matches || matches.length === 0) return null;

          // 获取鼠标位置最近的匹配项
          const cursorPosition = position.character;
          let closestMatch = null;
          let minDistance = Infinity;

          for (const match of matches) {
            const matchStart = match.index;
            const matchEnd = matchStart + match[0].length;
            
            // 计算鼠标位置到匹配项的距离
            const distance = Math.min(
              Math.abs(cursorPosition - matchStart),
              Math.abs(cursorPosition - matchEnd)
            );
            
            if (distance < minDistance) {
              minDistance = distance;
              closestMatch = match;
            }
          }

          if (!closestMatch) return null;

          const i18nKey = closestMatch[1];
          const workspace = vscode.workspace.getWorkspaceFolder(document.uri);

          // 获取语言文件路径
          const config = vscode.workspace.getConfiguration('vueI18nHover');
          const primaryLang = config.get('primaryLang') || 'zh-CN';
          const localePath = path.join(
            workspace?.uri.fsPath || '',
            'src/i18n/lang',
            `${primaryLang}.json`
          );

          // 检查文件是否存在
          if (!fs.existsSync(localePath)) {
            return new vscode.Hover(`语言文件不存在：${localePath}`);
          }

          // 读取语言文件
          const localeData = JSON.parse(fs.readFileSync(localePath, 'utf-8'));

          // 检查 localeData 是否存在
          if (!localeData) {
            return new vscode.Hover('语言文件为空或格式错误');
          }

          // 检查 key 是否存在
          const translation = localeData[i18nKey];
          if (!translation) {
            return new vscode.Hover(`未找到翻译：${i18nKey}`);
          }

          return new vscode.Hover(`**i18n翻译**：\n\n${translation}`);
        } catch (err) {
          console.error('Error in provideHover:', err);
          return new vscode.Hover('无法加载语言文件');
        }
      }
    }
  );

  context.subscriptions.push(provider);
}

// 插件停用时调用
function deactivate() {
  console.log('vue-i18n-hover is now deactivated!');
}

module.exports = {
  activate,
  deactivate
};