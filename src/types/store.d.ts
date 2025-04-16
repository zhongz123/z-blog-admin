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
  userInfo: any;
  /**
   * 用户token
   */
  token: string;
}