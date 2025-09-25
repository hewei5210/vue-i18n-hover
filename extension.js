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

          // 匹配 ccfe-xxxxxxxxx 格式，其中x为0-9的数字，且有9位
          const i18nPattern = /ccfe-\d{9}/g;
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

          const i18nKey = closestMatch[0];
          const workspace = vscode.workspace.getWorkspaceFolder(document.uri);

          // 获取工作区路径
          const workspacePath = workspace?.uri.fsPath || '';
          const langDir = path.join(workspacePath, 'src/i18n/lang');
          
          // 定义支持的语言
          const languages = [
            { code: 'zh-CN', name: '简体中文', flag: '🇨🇳' },
            { code: 'en-US', name: 'English', flag: '🇺🇸' },
            { code: 'zh-HK', name: '繁體中文', flag: '🇭🇰' }
          ];
          
          // 读取所有语言文件
          const translations = {};
          let hasAnyTranslation = false;
          
          for (const lang of languages) {
            const langPath = path.join(langDir, `${lang.code}.json`);
            try {
              if (fs.existsSync(langPath)) {
                const langData = JSON.parse(fs.readFileSync(langPath, 'utf-8'));
                if (langData && langData[i18nKey]) {
                  translations[lang.code] = {
                    text: langData[i18nKey],
                    name: lang.name,
                    flag: lang.flag
                  };
                  hasAnyTranslation = true;
                }
              }
            } catch (err) {
              console.error(`Error reading ${lang.code} file:`, err);
            }
          }
          
          // 如果没有找到任何翻译
          if (!hasAnyTranslation) {
            return new vscode.Hover(`❌ **未找到翻译**\n\n**Key**: \`${i18nKey}\`\n\n请检查语言文件是否存在且包含该key。`);
          }
          
          // 构建美观的提示内容
          let hoverContent = `🌐 **i18n 翻译**\n\n`;
          hoverContent += `**Key**: \`${i18nKey}\`\n\n`;
          hoverContent += `---\n\n`;
          
          // 按顺序显示翻译
          for (const lang of languages) {
            if (translations[lang.code]) {
              const translation = translations[lang.code];
              hoverContent += `${translation.flag} **${translation.name}**\n`;
              hoverContent += `\`\`\`\n${translation.text}\n\`\`\`\n\n`;
            }
          }
          
          // 添加分隔线
          hoverContent += `---\n`;
          hoverContent += `💡 *悬停查看多语言翻译*`;
          
          return new vscode.Hover(hoverContent);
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