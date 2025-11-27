<?php
// Error reporting
error_reporting(E_ALL);
ini_set('display_errors', 0);

// CORS headers
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json');

// Handle preflight request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once 'db.php';

try {
    // Get weekly sales aggregated by week
    $sql = "SELECT 
                YEARWEEK(sale_date) as week_number,
                MIN(sale_date) as week_start,
                MAX(sale_date) as week_end,
                SUM(quantity_sold) as total_sales,
                COUNT(*) as transaction_count,
                AVG(quantity_sold) as avg_sales
            FROM sales
            GROUP BY YEARWEEK(sale_date)
            ORDER BY week_number ASC";
    
    $stmt = $conn->prepare($sql);
    $stmt->execute();
    $results = $stmt->fetchAll();
    
    echo json_encode($results, JSON_PRETTY_PRINT);
    
} catch(PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Query failed: ' . $e->getMessage()]);
}
?>

