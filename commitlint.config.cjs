// commitlint.config.cjs
module.exports = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [
      2,
      'always',
      [
        'feat', // 新功能
        'fix', // Bug修复
        'docs', // 文档变更
        'style', // 代码格式
        'refactor', // 代码重构
        'perf', // 性能优化
        'test', // 测试相关
        'chore', // 构建/工具
        'revert', // 回退提交
        'wip' // 开发中
      ]
    ],
    'subject-case': [0] // 允许任意大小写
  }
}
