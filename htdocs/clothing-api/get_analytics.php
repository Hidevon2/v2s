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
    // Descriptive Analytics
    $descriptive = [];
    
    // Total sales, average, min, max
    $sql = "SELECT 
                SUM(quantity_sold) as total_sales,
                AVG(quantity_sold) as avg_sales,
                MIN(quantity_sold) as min_sales,
                MAX(quantity_sold) as max_sales,
                COUNT(*) as total_transactions,
                STDDEV(quantity_sold) as std_dev
            FROM sales";
    $stmt = $conn->prepare($sql);
    $stmt->execute();
    $descriptive['summary'] = $stmt->fetch();
    
    // Sales by month
    $sql = "SELECT 
                month,
                SUM(quantity_sold) as total,
                AVG(quantity_sold) as avg,
                COUNT(*) as count
            FROM sales
            GROUP BY month
            ORDER BY FIELD(month, 'January', 'February', 'March', 'April', 'May', 'June', 
                           'July', 'August', 'September', 'October', 'November', 'December')";
    $stmt = $conn->prepare($sql);
    $stmt->execute();
    $descriptive['by_month'] = $stmt->fetchAll();
    
    // Sales by product
    $sql = "SELECT 
                p.product_name,
                SUM(s.quantity_sold) as total,
                AVG(s.quantity_sold) as avg
            FROM sales s
            JOIN products p ON s.product_id = p.product_id
            GROUP BY p.product_id
            ORDER BY total DESC";
    $stmt = $conn->prepare($sql);
    $stmt->execute();
    $descriptive['by_product'] = $stmt->fetchAll();
    
    // Predictive Analytics (Simple Linear Trend)
    $predictive = [];
    
    // Get monthly trend for prediction
    $sql = "SELECT 
                month,
                SUM(quantity_sold) as total
            FROM sales
            GROUP BY month
            ORDER BY FIELD(month, 'January', 'February', 'March', 'April', 'May', 'June', 
                           'July', 'August', 'September', 'October', 'November', 'December')";
    $stmt = $conn->prepare($sql);
    $stmt->execute();
    $monthlyData = $stmt->fetchAll();
    
    // Simple linear regression for next month prediction
    if (count($monthlyData) >= 2) {
        $lastMonth = end($monthlyData);
        $secondLastMonth = $monthlyData[count($monthlyData) - 2];
        
        $trend = $lastMonth['total'] - $secondLastMonth['total'];
        $predictedNext = $lastMonth['total'] + $trend;
        
        $predictive['next_month_prediction'] = max(0, round($predictedNext));
        $predictive['trend'] = $trend > 0 ? 'increasing' : ($trend < 0 ? 'decreasing' : 'stable');
        $predictive['trend_value'] = $trend;
    }
    
    // Prescriptive Analytics (Recommendations)
    $prescriptive = [];
    
    // Best performing month
    $bestMonth = $descriptive['by_month'][0];
    foreach ($descriptive['by_month'] as $month) {
        if ($month['total'] > $bestMonth['total']) {
            $bestMonth = $month;
        }
    }
    
    // Worst performing month
    $worstMonth = $descriptive['by_month'][0];
    foreach ($descriptive['by_month'] as $month) {
        if ($month['total'] < $worstMonth['total']) {
            $worstMonth = $month;
        }
    }
    
    // Best performing product
    $bestProduct = $descriptive['by_product'][0];
    
    $prescriptive['recommendations'] = [
        [
            'type' => 'optimize',
            'title' => 'Focus on Best Month',
            'description' => "{$bestMonth['month']} is your best performing month with {$bestMonth['total']} total sales. Plan promotions and stock up inventory for this period."
        ],
        [
            'type' => 'improve',
            'title' => 'Improve Low Performance',
            'description' => "{$worstMonth['month']} has the lowest sales ({$worstMonth['total']}). Consider running promotions or marketing campaigns during this period."
        ],
        [
            'type' => 'focus',
            'title' => 'Top Product',
            'description' => "{$bestProduct['product_name']} is your best seller. Ensure adequate stock and consider cross-selling with related products."
        ]
    ];
    
    if ($predictive['trend'] === 'increasing') {
        $prescriptive['recommendations'][] = [
            'type' => 'capitalize',
            'title' => 'Growing Trend',
            'description' => 'Sales are trending upward. Increase inventory and marketing efforts to capitalize on this growth.'
        ];
    } elseif ($predictive['trend'] === 'decreasing') {
        $prescriptive['recommendations'][] = [
            'type' => 'action',
            'title' => 'Declining Trend',
            'description' => 'Sales are declining. Review pricing strategy, run promotions, or introduce new products to reverse the trend.'
        ];
    }
    
    echo json_encode([
        'descriptive' => $descriptive,
        'predictive' => $predictive,
        'prescriptive' => $prescriptive
    ], JSON_PRETTY_PRINT);
    
} catch(PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Query failed: ' . $e->getMessage()]);
}
?>

