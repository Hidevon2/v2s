<?php
// Error reporting
error_reporting(E_ALL);
ini_set('display_errors', 0);

// CORS headers
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json');

// Handle preflight request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// Only allow POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

require_once 'db.php';

try {
    // Get JSON input
    $input = file_get_contents('php://input');
    $data = json_decode($input, true);
    
    // Check if JSON decode failed
    if (json_last_error() !== JSON_ERROR_NONE) {
        http_response_code(400);
        echo json_encode(['error' => 'Invalid JSON: ' . json_last_error_msg()]);
        exit;
    }
    
    // Validate required fields
    if (!isset($data['product_name']) || !isset($data['category']) || 
        !isset($data['price']) || !isset($data['stock_qty'])) {
        http_response_code(400);
        echo json_encode(['error' => 'Missing required fields']);
        exit;
    }
    
    $product_name = $data['product_name'];
    $category = $data['category'];
    $price = floatval($data['price']);
    $stock_qty = intval($data['stock_qty']);
    
    // Insert new product
    $sql = "INSERT INTO products (product_name, category, price, stock_qty) 
            VALUES (:product_name, :category, :price, :stock_qty)";
    
    $stmt = $conn->prepare($sql);
    $stmt->bindParam(':product_name', $product_name);
    $stmt->bindParam(':category', $category);
    $stmt->bindParam(':price', $price);
    $stmt->bindParam(':stock_qty', $stock_qty);
    $stmt->execute();
    
    $product_id = $conn->lastInsertId();
    
    echo json_encode([
        'success' => true,
        'message' => 'Product added successfully',
        'product_id' => $product_id
    ]);
    
} catch(PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Insert failed: ' . $e->getMessage()]);
}
?>

