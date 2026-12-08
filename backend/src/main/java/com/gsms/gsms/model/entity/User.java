package com.gsms.gsms.model.entity;

import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableField;
import com.baomidou.mybatisplus.annotation.TableName;
import com.fasterxml.jackson.annotation.JsonFormat;
import com.gsms.gsms.model.enums.UserStatus;
import io.swagger.v3.oas.annotations.media.Schema;
import org.springframework.format.annotation.DateTimeFormat;

import java.time.LocalDateTime;

/**
 * 用户实体类
 */
@Schema(description = "用户信息")
@TableName("sys_user")
public class User {
    /**
     * 用户ID
     */
    @Schema(description = "用户ID")
    @TableId
    private Long id;

    /**
     * 账号名
     */
    @Schema(description = "账号名")
    private String username;

    /**
     * 密码
     */
    @Schema(description = "密码")
    private String password;

    /**
     * 显示名
     */
    @Schema(description = "显示名")
    private String nickname;

    /**
     * 邮箱
     */
    @Schema(description = "邮箱")
    private String email;

    /**
     * 电话
     */
    @Schema(description = "电话")
    private String phone;

    /**
     * 部门ID
     */
    @Schema(description = "部门ID")
    @TableField("department_id")
    private Long departmentId;

    /**
     * 状态
     */
    @Schema(description = "用户状态")
    @TableField(typeHandler = com.baomidou.mybatisplus.core.handlers.MybatisEnumTypeHandler.class)
    private UserStatus status;

    /**
     * 是否需要重置密码
     */
    @Schema(description = "是否需要重置密码（0-否，1-是）")
    @TableField("password_reset_required")
    private Integer passwordResetRequired;

    /**
     * 菜单主题偏好ID
     */
    @Schema(description = "菜单主题偏好ID")
    @TableField("theme_id")
    private String themeId;

    /**
     * 头像：preset:userN 或 /uploads/avatars/...
     */
    @Schema(description = "头像路径或预设标识")
    @TableField("avatar_url")
    private String avatarUrl;

    /**
     * 菜单栏背景：空为主题色，或 /uploads/sidebar-bg/...
     */
    @Schema(description = "菜单栏背景路径")
    @TableField("sidebar_bg_url")
    private String sidebarBgUrl;

    /**
     * 个人资料部门（自由文本，非组织树）
     */
    @Schema(description = "个人资料部门（自由文本）")
    @TableField("department_display")
    private String departmentDisplay;

    /**
     * 创建时间
     */
    @Schema(description = "创建时间", example = "2024-01-01 10:30:00")
    @TableField("create_time")
    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    @DateTimeFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime createTime;

    /**
     * 更新时间
     */
    @Schema(description = "更新时间", example = "2024-01-01 10:30:00")
    @TableField("update_time")
    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    @DateTimeFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime updateTime;
    
    /**
     * 是否删除
     */
    @Schema(description = "是否删除")
    @TableField("is_deleted")
    private Integer isDeleted;

    /**
     * 创建人ID
     */
    @Schema(description = "创建人ID")
    @TableField("create_user_id")
    private Long createUserId;

    /**
     * 更新人ID
     */
    @Schema(description = "更新人ID")
    @TableField("update_user_id")
    private Long updateUserId;

    // Getter和Setter方法
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getNickname() {
        return nickname;
    }

    public void setNickname(String nickname) {
        this.nickname = nickname;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public Long getDepartmentId() {
        return departmentId;
    }

    public void setDepartmentId(Long departmentId) {
        this.departmentId = departmentId;
    }

    public UserStatus getStatus() {
        return status;
    }

    public void setStatus(UserStatus status) {
        this.status = status;
    }

    public Integer getPasswordResetRequired() {
        return passwordResetRequired;
    }

    public void setPasswordResetRequired(Integer passwordResetRequired) {
        this.passwordResetRequired = passwordResetRequired;
    }

    public String getThemeId() {
        return themeId;
    }

    public void setThemeId(String themeId) {
        this.themeId = themeId;
    }

    public String getAvatarUrl() {
        return avatarUrl;
    }

    public void setAvatarUrl(String avatarUrl) {
        this.avatarUrl = avatarUrl;
    }

    public String getSidebarBgUrl() {
        return sidebarBgUrl;
    }

    public void setSidebarBgUrl(String sidebarBgUrl) {
        this.sidebarBgUrl = sidebarBgUrl;
    }

    public String getDepartmentDisplay() {
        return departmentDisplay;
    }

    public void setDepartmentDisplay(String departmentDisplay) {
        this.departmentDisplay = departmentDisplay;
    }

    public LocalDateTime getCreateTime() {
        return createTime;
    }

    public void setCreateTime(LocalDateTime createTime) {
        this.createTime = createTime;
    }

    public LocalDateTime getUpdateTime() {
        return updateTime;
    }

    public void setUpdateTime(LocalDateTime updateTime) {
        this.updateTime = updateTime;
    }
    
    public Integer getIsDeleted() {
        return isDeleted;
    }

    public void setIsDeleted(Integer isDeleted) {
        this.isDeleted = isDeleted;
    }

    public Long getCreateUserId() {
        return createUserId;
    }

    public void setCreateUserId(Long createUserId) {
        this.createUserId = createUserId;
    }

    public Long getUpdateUserId() {
        return updateUserId;
    }

    public void setUpdateUserId(Long updateUserId) {
        this.updateUserId = updateUserId;
    }
}