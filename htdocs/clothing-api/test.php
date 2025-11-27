<?php
// Simple test endpoint
header('Access-Control-Allow-Origin: *');
header('Content-Type: application/json');
echo json_encode(['status' => 'ok', 'message' => 'API is working!']);
?>

