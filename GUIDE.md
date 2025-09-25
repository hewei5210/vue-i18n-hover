# Vue i18n Hover 扩展开发指南

## 📋 目录
- [插件介绍与文件结构](#插件介绍与文件结构)
- [本地测试指南](#本地测试指南)
- [VSCode扩展市场发布](#vscode扩展市场发布)

---

## 🔧 插件介绍与文件结构

### 插件简介
Vue i18n Hover 是一个VSCode扩展，用于在Vue项目中提供i18n国际化代码的悬浮提示功能。当开发者将鼠标悬停在 `ccfe-xxxxxxxxx` 格式的代码上时，扩展会显示对应的中文、英文、繁体中文翻译。支持多种使用场景，包括$t()函数、直接字符串、注释等。

### 主要功能
- ✅ 支持 `ccfe-xxxxxxxxx` 格式识别（9位数字）
- ✅ 支持多种使用场景（$t()函数、直接字符串、注释等）
- ✅ 支持一行多个匹配项的智能提示
- ✅ 多语言显示（中文、英文、繁体中文）
- ✅ 美观的提示框格式
- ✅ 智能错误处理和友好提示

### 核心文件结构

```
vue-i18n-hover/
├── extension.js              # 主扩展文件（核心逻辑）
├── package.json              # 扩展配置文件
├── README.md                 # 项目说明文档
├── LICENSE                   # MIT许可证
├── CHANGELOG.md              # 更新日志
├── images/                   # 扩展图标
│   ├── logo.png
│   └── logo2.png
├── test/                     # 测试文件
│   └── extension.test.js
├── .vscode/                  # VSCode配置
│   ├── launch.json
│   └── extensions.json
└── .vscodeignore             # 发布忽略文件
```

### 关键文件说明

#### `extension.js` - 主扩展文件
- **作用**: 扩展的核心逻辑实现
- **主要功能**:
  - 注册悬浮提示提供器（Hover Provider）
  - 匹配 `ccfe-xxxxxxxxx` 格式的代码（9位数字）
  - 读取多语言文件并显示翻译
  - 智能选择距离鼠标最近的匹配项
  - 支持多种使用场景（$t()函数、直接字符串、注释等）

#### `package.json` - 扩展配置
- **作用**: 定义扩展的基本信息和配置
- **关键字段**:
  - `name`: 扩展名称
  - `publisher`: 发布者ID
  - `version`: 版本号
  - `activationEvents`: 激活事件
  - `contributes`: 扩展贡献点

### 管理插件的命令

#### 开发环境命令
```bash
# 安装依赖
npm install

# 运行测试
npm test

# 代码检查
npm run lint

# 启动调试模式
F5 (在VSCode中)
```

#### 打包和发布命令
```bash
# 打包扩展
npx @vscode/vsce package

# 发布到扩展市场
npx @vscode/vsce publish

# 查看扩展信息
npx @vscode/vsce show hewei.vue-i18n-hover

# 登录发布者
npx @vscode/vsce login hewei
```

#### Git管理命令
```bash
# 提交代码
git add .
git commit -m "描述信息"

# 创建版本标签
git tag v0.0.6

# 推送到远程仓库
git push origin master --tags
```

---

## 🧪 本地测试指南

### 测试环境准备

#### 1. 创建测试项目结构
```
test-project/
├── src/
│   └── i18n/
│       └── lang/
│           ├── zh-CN.json
│           ├── en-US.json
│           └── zh-HK.json
└── test.vue
```

#### 2. 创建语言文件
```json
// src/i18n/lang/zh-CN.json
{
  "ccfe-000001234": "欢迎使用",
  "ccfe-000003682": "趋势数据",
  "ccfe-000004611": "用户统计",
  "ccfe-000005678": "系统设置",
  "ccfe-000009876": "数据导出"
}

// src/i18n/lang/en-US.json
{
  "ccfe-000001234": "Welcome",
  "ccfe-000003682": "Trend Data",
  "ccfe-000004611": "User Statistics",
  "ccfe-000005678": "System Settings",
  "ccfe-000009876": "Data Export"
}

// src/i18n/lang/zh-HK.json
{
  "ccfe-000001234": "歡迎使用",
  "ccfe-000003682": "趨勢數據",
  "ccfe-000004611": "用戶統計",
  "ccfe-000005678": "系統設置",
  "ccfe-000009876": "數據導出"
}
```

#### 3. 创建测试文件
```vue
<!-- test.vue -->
<template>
  <div>
    <!-- $t() 函数中的使用 -->
    <h1>{{ $t("ccfe-000001234") }}</h1>
    <p>{{ $t("ccfe-000003682") }}</p>
    
    <!-- 直接字符串使用 -->
    <p>错误代码: ccfe-000004611</p>
    <div>配置项: ccfe-000005678</div>
    
    <!-- 多个匹配项测试 -->
    <div>{{ [$t("ccfe-000003682"), $t("ccfe-000004611")] }}</div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      // $t() 函数中的使用
      messages: [this.$t("ccfe-000003682"), this.$t("ccfe-000004611")],
      
      // 直接字符串使用
      errorCode: "ccfe-000006789",
      configKey: "ccfe-000007890"
    }
  }
}
</script>
```

### 测试方法

#### 方法1: 使用VSCode调试模式（推荐）

1. **启动调试模式**
   - 在VSCode中按 `F5`
   - 选择"扩展开发主机"
   - 新窗口会自动打开

2. **在新窗口中测试**
   - 打开测试文件 `test.vue`
   - 将鼠标悬停在任意 `ccfe-xxxxxxxxx` 格式的代码上
   - 应该会显示美观的多语言提示框
   - 支持多种使用场景：$t()函数、直接字符串、注释等

#### 方法2: 安装VSIX文件测试

1. **打包扩展**
   ```bash
   npx @vscode/vsce package
   ```

2. **安装扩展**
   - 在VSCode中按 `Ctrl+Shift+P`
   - 输入: `Extensions: Install from VSIX...`
   - 选择生成的 `.vsix` 文件

3. **重启VSCode并测试**

### 测试检查清单

#### 基础功能测试
- [ ] 悬停提示正常显示
- [ ] 显示三种语言翻译（中文、英文、繁体中文）
- [ ] 一行多个 `ccfe-xxxxxxxxx` 格式都能识别
- [ ] 鼠标位置检测准确（显示最近的匹配项）
- [ ] 支持多种使用场景（$t()函数、直接字符串、注释等）

#### 边界情况测试
- [ ] 无效key显示友好错误提示
- [ ] 语言文件不存在时跳过该语言
- [ ] 空值翻译正常显示
- [ ] 特殊字符翻译正常显示
- [ ] 非9位数字格式不匹配（如ccfe-12345）
- [ ] 非ccfe格式不匹配（如other-key）

#### 性能测试
- [ ] 悬停响应速度快（< 100ms）
- [ ] 内存使用正常
- [ ] 无卡顿现象

### 调试技巧

#### 查看扩展日志
1. 在扩展开发主机中按 `Ctrl+Shift+I`
2. 查看Console标签页的日志输出
3. 检查是否有错误信息

#### 重新加载扩展
1. 在扩展开发主机中按 `Ctrl+Shift+P`
2. 输入: `Developer: Reload Window`
3. 重新测试功能

---

## 🚀 VSCode扩展市场发布

### 发布前准备

#### 1. 检查项目状态
```bash
# 确保所有文件已提交
git status

# 检查package.json版本号
cat package.json | grep version
```

#### 2. 更新版本号
```bash
# 编辑package.json，更新version字段
# 例如: "version": "0.0.7"
```

#### 3. 完善项目信息
确保以下文件完整：
- ✅ `README.md` - 项目说明
- ✅ `LICENSE` - 许可证文件
- ✅ `CHANGELOG.md` - 更新日志
- ✅ `package.json` - 包含repository、homepage、bugs字段

### 获取发布权限

#### 1. 创建Microsoft开发者账号
- 访问: https://marketplace.visualstudio.com/manage
- 使用Microsoft账号登录

#### 2. 获取Personal Access Token
1. 访问: https://dev.azure.com/hewei1995/_usersSettings/tokens
2. 点击 "New Token"
3. 配置Token:
   - **Name**: `VSCode Extension Publishing`
   - **Organization**: `hewei1995`
   - **Expiration**: `1 year`
   - **Scopes**: `Custom defined`
   - **Marketplace**: `Manage`
4. 复制生成的Token（只显示一次）

### 发布步骤

#### 1. 登录vsce
```bash
npx @vscode/vsce login hewei
# 当提示输入Personal Access Token时，粘贴你的Token
```

#### 2. 验证登录状态
```bash
npx @vscode/vsce ls
```

#### 3. 发布扩展
```bash
npx @vscode/vsce publish
```

#### 4. 验证发布结果
```bash
# 查看扩展信息
npx @vscode/vsce show hewei.vue-i18n-hover
```

### 发布后验证

#### 1. 检查Marketplace页面
访问: https://marketplace.visualstudio.com/items?itemName=hewei.vue-i18n-hover

#### 2. 在VSCode中搜索
1. 打开VSCode
2. 按 `Ctrl+Shift+X` 打开扩展面板
3. 搜索 `vue-i18n-hover`
4. 确认新版本已发布

#### 3. 检查发布者管理页面
访问: https://marketplace.visualstudio.com/manage/publishers/hewei

### 常见问题解决

#### 问题1: 发布者不存在
```bash
# 解决方案: 在Azure DevOps中创建发布者
# 访问: https://marketplace.visualstudio.com/manage
# 点击 "Create publisher"
```

#### 问题2: 扩展名称已存在
```bash
# 解决方案: 修改package.json中的name字段
# 例如: "vue-i18n-hover-hewei"
```

#### 问题3: 权限不足
```bash
# 解决方案: 检查PAT权限设置
# 确保包含 "Marketplace" -> "Manage" 权限
```

#### 问题4: 网络连接问题
```bash
# 解决方案: 检查网络连接，或使用VPN
# 重试发布命令
```

### 更新扩展

#### 发布新版本
```bash
# 1. 修改代码
# 2. 更新package.json版本号
# 3. 提交代码
git add .
git commit -m "Release v0.0.7: 新功能描述"
git tag v0.0.7
git push origin master --tags

# 4. 重新发布
npx @vscode/vsce publish
```

#### 预发布版本
```bash
# 发布beta版本
npx @vscode/vsce publish --pre-release
```

### 发布后管理

#### 扩展统计
- 访问发布者管理页面查看下载量
- 查看用户评分和评论
- 分析用户反馈

#### 版本管理
- 保持版本号递增
- 及时修复bug
- 定期更新功能

---

## 📞 技术支持

### 获取帮助
1. 查看VSCode扩展开发文档: https://code.visualstudio.com/api
2. 查看vsce工具文档: https://code.visualstudio.com/api/working-with-extensions/publishing-extension
3. 在Gitee仓库提交Issue: https://gitee.com/SShewei/vue-i18n-hover/issues

### 联系方式
- **Gitee仓库**: https://gitee.com/SShewei/vue-i18n-hover
- **扩展市场**: https://marketplace.visualstudio.com/items?itemName=hewei.vue-i18n-hover

---

**最后更新**: 2025年9月5日  
**文档版本**: 1.1.0
