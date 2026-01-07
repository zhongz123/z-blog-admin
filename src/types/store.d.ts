declare interface UseSettingsStoreType {
  /**
   * 系统标题
   */
  systemTitle: string
  /**
   * 系统主题
   */
  systemTheme: 'light' | 'dark';
  /**
   * 系统布局
   */
  systemLayout: 'verticalLayout' | 'horizontalLayout';
  /**
   * 菜单是否折叠
   */
  menuCollapse: boolean;
  /**
   * 设置栏是否弹出
   */
  settingDrawer: boolean;
  /**
   * 系统主题颜色
   */
  systemThemeColor: string;
}

declare interface UseUserInfoType {
  /**
   * 用户名
   */
  username: string;
  /**
   * 用户头像
   */
  avatar: string;
  /**
   * 用户token
   */
  token: string;
}