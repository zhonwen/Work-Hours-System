package com.gsms.gsms.model.entity;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.gsms.gsms.model.enums.WorkHourRecordType;
import com.gsms.gsms.model.enums.WorkHourStatus;
import io.swagger.v3.oas.annotations.media.Schema;
import org.springframework.format.annotation.DateTimeFormat;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

/**
 * 工时记录实体类
 */
@Schema(description = "工时记录信息")
public class WorkHour {
    /**
     * 工时记录ID
     */
    @Schema(description = "工时记录ID")
    private Long id;

    /**
     * 用户ID
     */
    @Schema(description = "用户ID")
    private Long userId;

    /**
     * 用户显示名（关联查询：优先显示名）
     */
    @Schema(description = "账号名/显示名")
    private String userName;

    /**
     * 项目ID
     */
    @Schema(description = "项目ID")
    private Long projectId;

    /**
     * 任务ID
     */
    @Schema(description = "任务ID")
    private Long taskId;

    /**
     * 工作日期
     */
    @Schema(description = "工作日期", example = "2024-01-01")
    @JsonFormat(pattern = "yyyy-MM-dd")
    @DateTimeFormat(pattern = "yyyy-MM-dd")
    private LocalDate workDate;

    /**
     * 工时数
     */
    @Schema(description = "工时数")
    private BigDecimal hours;

    /**
     * 工作内容描述
     */
    @Schema(description = "工作内容描述")
    private String content;

    /**
     * 记录类型：正常工时 / 请假
     */
    @Schema(description = "记录类型 NORMAL/LEAVE")
    private WorkHourRecordType recordType;

    /**
     * 请假类型ID（仅请假）
     */
    @Schema(description = "请假类型ID")
    private Long leaveTypeId;

    /**
     * 请假类型名称（关联查询）
     */
    @Schema(description = "请假类型名称")
    private String leaveTypeName;

    /**
     * 状态
     */
    @Schema(description = "状态")
    private WorkHourStatus status;

    /**
     * 创建人id
     */
    @Schema(description = "创建人id")
    private Long createUserId;

    /**
     * 更新人id
     */
    @Schema(description = "更新人id")
    private Long updateUserId;
    
    /**
     * 创建时间
     */
    @Schema(description = "创建时间", example = "2024-01-01 10:30:00")
    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    @DateTimeFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime createTime;

    /**
     * 更新时间
     */
    @Schema(description = "更新时间", example = "2024-01-01 10:30:00")
    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    @DateTimeFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime updateTime;
    
    /**
     * 是否删除
     */
    @Schema(description = "是否删除")
    private Integer isDeleted;

    /**
     * 项目名称（关联查询，非数据库字段）
     */
    @Schema(description = "项目名称")
    private String projectName;

    /**
     * 任务名称（关联查询，非数据库字段）
     */
    @Schema(description = "任务名称")
    private String taskName;

    // Getter和Setter方法
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public String getUserName() {
        return userName;
    }

    public void setUserName(String userName) {
        this.userName = userName;
    }

    public Long getProjectId() {
        return projectId;
    }

    public void setProjectId(Long projectId) {
        this.projectId = projectId;
    }

    public Long getTaskId() {
        return taskId;
    }

    public void setTaskId(Long taskId) {
        this.taskId = taskId;
    }

    public LocalDate getWorkDate() {
        return workDate;
    }

    public void setWorkDate(LocalDate workDate) {
        this.workDate = workDate;
    }

    public BigDecimal getHours() {
        return hours;
    }

    public void setHours(BigDecimal hours) {
        this.hours = hours;
    }

    public String getContent() {
        return content;
    }

    public void setContent(String content) {
        this.content = content;
    }

    public WorkHourRecordType getRecordType() {
        return recordType;
    }

    public void setRecordType(WorkHourRecordType recordType) {
        this.recordType = recordType;
    }

    public Long getLeaveTypeId() {
        return leaveTypeId;
    }

    public void setLeaveTypeId(Long leaveTypeId) {
        this.leaveTypeId = leaveTypeId;
    }

    public String getLeaveTypeName() {
        return leaveTypeName;
    }

    public void setLeaveTypeName(String leaveTypeName) {
        this.leaveTypeName = leaveTypeName;
    }

    public WorkHourStatus getStatus() {
        return status;
    }

    public void setStatus(WorkHourStatus status) {
        this.status = status;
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

    public String getProjectName() {
        return projectName;
    }

    public void setProjectName(String projectName) {
        this.projectName = projectName;
    }

    public String getTaskName() {
        return taskName;
    }

    public void setTaskName(String taskName) {
        this.taskName = taskName;
    }
}