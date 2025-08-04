<?php
namespace quizaccess_faceauth;

use quiz;
use moodle_page;
use quiz_access_rule_base;

defined('MOODLE_INTERNAL') || die();

class rule extends quiz_access_rule_base {

    public static function make(quiz $quiz, $timenow, ?int $canpreview = null): ?self {
        return new self($quiz, $timenow);
    }

    public function setup_attempt_page(moodle_page $page): void {
        $page->requires->js_call_amd('quizaccess_faceauth/faceauth', 'init');
        $page->requires->css('/mod/quiz/accessrule/faceauth/style.css');
    }

    public function description(): ?string {
        return get_string('description', 'quizaccess_faceauth');
    }
}
