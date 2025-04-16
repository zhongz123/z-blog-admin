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
   * 菜单是否折叠
   */
  menuCollapse: boolean;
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