package com.gsms.gsms.dto.user;

import io.swagger.v3.oas.annotations.media.Schema;

import javax.validation.constraints.NotBlank;
import javax.validation.constraints.Size;

/**
 * 更新当前用户个人资料
 */
@Schema(description = "个人资料更新请求")
public class UserProfileUpdateReq {

    @NotBlank(message = "显示名不能为空")
    @Size(max = 50, message = "显示名长度不能超过50")
    @Schema(description = "显示名", example = "张三")
    private String nickname;

    @Schema(description = "部门ID（选填，关联部门管理；传 null 清空）")
    private Long departmentId;

    @Schema(description = "手机（选填）", example = "13800138000")
    private String phone;

    @Schema(description = "邮箱（选填）", example = "zhangsan@example.com")
    private String email;

    @Schema(description = "头像：仅允许 preset:user1～user4；自定义请走上传接口")
    private String avatarUrl;

    public String getNickname() {
        return nickname;
    }

    public void setNickname(String nickname) {
        this.nickname = nickname;
    }

    public Long getDepartmentId() {
        return departmentId;
    }

    public void setDepartmentId(Long departmentId) {
        this.departmentId = departmentId;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getAvatarUrl() {
        return avatarUrl;
    }

    public void setAvatarUrl(String avatarUrl) {
        this.avatarUrl = avatarUrl;
    }
}
