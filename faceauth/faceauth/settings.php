<?php
defined('MOODLE_INTERNAL') || die();

if ($ADMIN->fulltree) {
    $settings->add(new admin_setting_configcheckbox(
        'quizaccess_faceauth/enable',
        get_string('enable', 'quizaccess_faceauth'),
        get_string('enable_desc', 'quizaccess_faceauth'),
        0
    ));
}
