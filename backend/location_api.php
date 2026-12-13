<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function respond(int $status, array $body): never
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_SLASHES);
    exit;
}

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$allowedOrigins = array_filter(array_map(
    'trim',
    explode(',', getenv('LOCATION_ALLOWED_ORIGINS') ?: '')
));

if ($origin !== '') {
    if (!in_array($origin, $allowedOrigins, true)) {
        respond(403, ['success' => false, 'error' => 'origin_not_allowed']);
    }

    header("Access-Control-Allow-Origin: {$origin}");
    header('Vary: Origin');
}

header('Access-Control-Allow-Methods: GET, POST, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Authorization, Content-Type');

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($method === 'OPTIONS') {
    http_response_code(204);
    exit;
}

$dsn = getenv('LOCATION_DB_DSN');
$dbUser = getenv('LOCATION_DB_USER');
$dbPassword = getenv('LOCATION_DB_PASSWORD');
if (!$dsn || $dbUser === false || $dbPassword === false) {
    error_log('Location API database configuration is missing.');
    respond(500, ['success' => false, 'error' => 'server_configuration_error']);
}

$authorization = $_SERVER['HTTP_AUTHORIZATION']
    ?? $_SERVER['REDIRECT_HTTP_AUTHORIZATION']
    ?? '';
if (!preg_match('/^Bearer ([a-f0-9]{64})$/D', $authorization, $matches)) {
    respond(401, ['success' => false, 'error' => 'invalid_share_key']);
}
$tokenHash = hash('sha256', $matches[1]);

try {
    $pdo = new PDO($dsn, $dbUser, $dbPassword, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ]);
    $pdo->exec(
        'DELETE FROM shared_locations
         WHERE updated_at < UTC_TIMESTAMP() - INTERVAL 1 HOUR'
    );

    if ($method === 'POST') {
        $body = json_decode(file_get_contents('php://input'), true);
        if (
            !is_array($body)
            || !isset($body['latitude'], $body['longitude'])
            || !is_numeric($body['latitude'])
            || !is_numeric($body['longitude'])
        ) {
            respond(400, ['success' => false, 'error' => 'invalid_coordinates']);
        }

        $latitude = (float) $body['latitude'];
        $longitude = (float) $body['longitude'];
        if (
            !is_finite($latitude)
            || !is_finite($longitude)
            || $latitude < -90
            || $latitude > 90
            || $longitude < -180
            || $longitude > 180
        ) {
            respond(400, ['success' => false, 'error' => 'invalid_coordinates']);
        }

        $statement = $pdo->prepare(
            'INSERT INTO shared_locations (token_hash, latitude, longitude, updated_at)
             VALUES (:token_hash, :latitude, :longitude, UTC_TIMESTAMP())
             ON DUPLICATE KEY UPDATE
               latitude = VALUES(latitude),
               longitude = VALUES(longitude),
               updated_at = UTC_TIMESTAMP()'
        );
        $statement->execute([
            'token_hash' => $tokenHash,
            'latitude' => $latitude,
            'longitude' => $longitude,
        ]);
        respond(200, ['success' => true]);
    }

    if ($method === 'GET') {
        $statement = $pdo->prepare(
            "SELECT latitude, longitude,
                    DATE_FORMAT(updated_at, '%Y-%m-%dT%H:%i:%sZ') AS updatedAt
             FROM shared_locations
             WHERE token_hash = :token_hash"
        );
        $statement->execute(['token_hash' => $tokenHash]);
        $location = $statement->fetch();
        if (!$location) {
            respond(404, ['success' => false, 'error' => 'location_not_found']);
        }

        respond(200, [
            'success' => true,
            'location' => [
                'latitude' => (float) $location['latitude'],
                'longitude' => (float) $location['longitude'],
                'updatedAt' => $location['updatedAt'],
            ],
        ]);
    }

    if ($method === 'DELETE') {
        $statement = $pdo->prepare(
            'DELETE FROM shared_locations WHERE token_hash = :token_hash'
        );
        $statement->execute(['token_hash' => $tokenHash]);
        respond(200, ['success' => true]);
    }

    header('Allow: GET, POST, DELETE, OPTIONS');
    respond(405, ['success' => false, 'error' => 'method_not_allowed']);
} catch (Throwable $error) {
    error_log('Location API request failed: ' . $error->getMessage());
    respond(500, ['success' => false, 'error' => 'server_error']);
}
