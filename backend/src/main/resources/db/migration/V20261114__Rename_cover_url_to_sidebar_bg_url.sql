-- 封面字段改作菜单栏背景
ALTER TABLE `sys_user`
    CHANGE COLUMN `cover_url` `sidebar_bg_url` VARCHAR(255) DEFAULT NULL COMMENT '菜单栏背景：空为主题色，或 /uploads/sidebar-bg/...';
