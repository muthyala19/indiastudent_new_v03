<?php
// 1. Detection Logic (Mobile vs Desktop)
$userAgent = $_SERVER['HTTP_USER_AGENT'];
$isMobile = preg_match('/(android|iphone|ipad|iemobile|opera mini)/i', $userAgent);

// 2. The Logic Switch
if ($isMobile) {
    // This silently loads the mobile code you shared in the screenshot
    // include('demo.php'); 
} else {
    // This silently loads the wide-screen desktop version
    // include('demo-web.php'); 
    }
    include('demo-web.php'); 
?>