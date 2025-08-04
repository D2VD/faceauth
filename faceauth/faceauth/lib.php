<?php
defined('MOODLE_INTERNAL') || die();

/**
 * 
 */
function quizaccess_faceauth_before_http_headers() {
    global $PAGE;
    global $OUTPUT;

$PAGE->requires->js_call_amd('quizaccess_faceauth/faceauth', 'init');
$PAGE->requires->css('/mod/quiz/accessrule/faceauth/styles.css');
echo $OUTPUT->render_from_template('quizaccess_faceauth/camera', []);

}