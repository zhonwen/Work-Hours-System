-- 个人资料封面背景
ALTER TABLE `sys_user`
    ADD COLUMN `cover_url` VARCHAR(255) DEFAULT NULL COMMENT '封面：空为默认图，或 /uploads/covers/...' AFTER `avatar_url`;
