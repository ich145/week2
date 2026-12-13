CREATE TABLE shared_locations (
  token_hash CHAR(64) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  latitude DECIMAL(10, 7) NOT NULL,
  longitude DECIMAL(10, 7) NOT NULL,
  updated_at DATETIME NOT NULL,
  PRIMARY KEY (token_hash)
);
