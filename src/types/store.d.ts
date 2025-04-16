declare interface UseSettingsStoreType {
  /**
   * 系统标题
   */
  systemTitle:string
  /**
   * 菜单是否折叠
   */
  menuCollapse: boolean;
}

declare interface UseUserInfoType {
  /**
   * 用户信息
   */
  username: string
  avatar: string;
  /**
   * 用户token
   */
  token: string;
}