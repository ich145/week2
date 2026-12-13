# Live location API

The Ionic app uses `location_api.php` for one current location per sharing key.
Deploy it to the path configured by `locationApiUrl` in the Angular environment
files, then run `location_schema.sql` against the API's MySQL database.

Configure these environment variables on the PHP host; do not put database
credentials in the app:

- `LOCATION_DB_DSN`, for example `mysql:host=localhost;dbname=app;charset=utf8mb4`
- `LOCATION_DB_USER`
- `LOCATION_DB_PASSWORD`
- `LOCATION_ALLOWED_ORIGINS`, a comma-separated exact-origin allow-list, such as
  `https://your-app.example,http://localhost:4200`

The API accepts a 64-character hexadecimal bearer key. `POST` stores the
coordinates in the request JSON (`latitude`, `longitude`), `GET` reads the
latest coordinates, and `DELETE` removes them. The database stores only the
SHA-256 hash of the key, and locations older than one hour are removed on API
requests. Anyone who has the key can view the location, so share it privately
and stop sharing when finished.

The app requests location permission only after the user taps **Start sharing**.
It sends and reads locations every five seconds while the page is open. Browser
and operating-system background restrictions may pause updates when the app is
not active.
