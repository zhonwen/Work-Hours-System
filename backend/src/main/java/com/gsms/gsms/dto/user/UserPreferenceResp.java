package com.gsms.gsms.dto.user;

import io.swagger.v3.oas.annotations.media.Schema;

/**
 * 用户偏好响应
 */
@Schema(description = "用户偏好响应")
public class UserPreferenceResp {

    @Schema(description = "菜单主题ID")
    private String themeId;

    @Schema(description = "菜单栏背景图路径，空表示使用主题色")
    private String sidebarBgUrl;

    public UserPreferenceResp() {
    }

    public UserPreferenceResp(String themeId) {
        this.themeId = themeId;
    }

    public String getThemeId() {
        return themeId;
    }

    public void setThemeId(String themeId) {
        this.themeId = themeId;
    }

    public String getSidebarBgUrl() {
        return sidebarBgUrl;
    }

    public void setSidebarBgUrl(String sidebarBgUrl) {
        this.sidebarBgUrl = sidebarBgUrl;
    }
}
