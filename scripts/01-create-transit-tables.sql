-- Create comprehensive transit system tables for Delhi
CREATE TABLE IF NOT EXISTS routes (
    id SERIAL PRIMARY KEY,
    route_number VARCHAR(20) UNIQUE NOT NULL,
    route_name VARCHAR(200) NOT NULL,
    start_location VARCHAR(100) NOT NULL,
    end_location VARCHAR(100) NOT NULL,
    distance_km DECIMAL(5,2) NOT NULL,
    estimated_time_minutes INTEGER NOT NULL,
    fare_rs DECIMAL(6,2) NOT NULL,
    route_type VARCHAR(20) DEFAULT 'regular', -- regular, express, ac
    status VARCHAR(20) DEFAULT 'active',
    polyline_coordinates JSONB, -- Store route polyline coordinates
    stops JSONB, -- Array of stops with coordinates
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS vehicles (
    id SERIAL PRIMARY KEY,
    vehicle_number VARCHAR(20) UNIQUE NOT NULL,
    vehicle_type VARCHAR(20) NOT NULL, -- bus, auto, metro
    route_id INTEGER REFERENCES routes(id),
    driver_name VARCHAR(100),
    driver_phone VARCHAR(15),
    capacity INTEGER NOT NULL,
    fuel_type VARCHAR(20) DEFAULT 'diesel', -- diesel, cng, electric
    status VARCHAR(20) DEFAULT 'active', -- active, inactive, maintenance
    current_lat DECIMAL(10,8),
    current_lng DECIMAL(11,8),
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS trips (
    id SERIAL PRIMARY KEY,
    vehicle_id INTEGER REFERENCES vehicles(id),
    route_id INTEGER REFERENCES routes(id),
    start_time TIMESTAMP NOT NULL,
    end_time TIMESTAMP,
    start_location VARCHAR(100),
    end_location VARCHAR(100),
    passengers_count INTEGER DEFAULT 0,
    fare_collected DECIMAL(8,2) DEFAULT 0,
    distance_covered DECIMAL(6,2),
    status VARCHAR(20) DEFAULT 'ongoing', -- ongoing, completed, cancelled
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS stops (
    id SERIAL PRIMARY KEY,
    stop_name VARCHAR(100) NOT NULL,
    stop_code VARCHAR(20) UNIQUE,
    latitude DECIMAL(10,8) NOT NULL,
    longitude DECIMAL(11,8) NOT NULL,
    area VARCHAR(50),
    facilities JSONB, -- amenities like shelter, bench, etc
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS route_stops (
    id SERIAL PRIMARY KEY,
    route_id INTEGER REFERENCES routes(id),
    stop_id INTEGER REFERENCES stops(id),
    stop_sequence INTEGER NOT NULL,
    arrival_time_offset INTEGER, -- minutes from start
    UNIQUE(route_id, stop_sequence)
);

CREATE TABLE IF NOT EXISTS operators (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(15),
    role VARCHAR(20) DEFAULT 'operator', -- admin, operator, driver
    department VARCHAR(50),
    status VARCHAR(20) DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_vehicles_route ON vehicles(route_id);
CREATE INDEX IF NOT EXISTS idx_trips_vehicle ON trips(vehicle_id);
CREATE INDEX IF NOT EXISTS idx_trips_route ON trips(route_id);
CREATE INDEX IF NOT EXISTS idx_route_stops_route ON route_stops(route_id);
