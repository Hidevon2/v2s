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
    // Get sales aggregated by month, ordered Jan-Dec
    $sql = "SELECT 
                month,
                SUM(quantity_sold) as total_sales
            FROM sales
            GROUP BY month
            ORDER BY FIELD(month, 'January', 'February', 'March', 'April', 'May', 'June', 
                           'July', 'August', 'September', 'October', 'November', 'December')";
    
    $stmt = $conn->prepare($sql);
    $stmt->execute();
    $results = $stmt->fetchAll();
    
    // Ensure all 12 months are present (fill missing months with 0)
    $monthOrder = ['January', 'February', 'March', 'April', 'May', 'June', 
                   'July', 'August', 'September', 'October', 'November', 'December'];
    
    $monthlySales = [];
    foreach ($monthOrder as $month) {
        $found = false;
        foreach ($results as $row) {
            if ($row['month'] === $month) {
                $monthlySales[] = [
                    'month' => $month,
                    'total_sales' => (int)$row['total_sales']
                ];
                $found = true;
                break;
            }
        }
        if (!$found) {
            $monthlySales[] = [
                'month' => $month,
                'total_sales' => 0
            ];
        }
    }
    
    echo json_encode($monthlySales, JSON_PRETTY_PRINT);
    
} catch(PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Query failed: ' . $e->getMessage()]);
}
?>

