/**
 * Sensor reading data model — a good candidate for high-volume data / load testing.
 * Represents IoT sensor telemetry from industrial equipment.
 */
export interface SensorReading {
  id: string;
  sensorId: string;
  equipmentName: string;
  location: string;
  type: SensorType;
  value: number;
  unit: string;
  status: SensorStatus;
  timestamp: string; // ISO 8601
  batteryLevel: number;
  firmware: string;
}

/** The column filters exposed by the sensor-readings table. */
export interface SensorReadingFilters {
  sensorId?: string;
  equipmentName?: string;
  location?: string;
  type?: SensorType | "";
  status?: SensorStatus | "";
}

export type SensorType =
  | "TEMPERATURE"
  | "PRESSURE"
  | "VIBRATION"
  | "HUMIDITY"
  | "FLOW_RATE";
export type SensorStatus = "NORMAL" | "WARNING" | "CRITICAL" | "OFFLINE";
