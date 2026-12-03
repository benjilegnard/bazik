import { Injectable } from "@angular/core";
import { Observable, of } from "rxjs";
import { delay } from "rxjs/operators";
import type {
  SensorReading,
  SensorType,
  SensorStatus,
} from "../models/sensor-reading.model";
import {
  toHttpParams,
  filtersToHttpParams,
  isFilterActive,
} from "bazik/hateoas";
import type { EntityModel, PagedModel, Pageable, Filters } from "bazik/hateoas";

const SENSOR_TYPES: SensorType[] = [
  "TEMPERATURE",
  "PRESSURE",
  "VIBRATION",
  "HUMIDITY",
  "FLOW_RATE",
];
const STATUSES: SensorStatus[] = [
  "NORMAL",
  "NORMAL",
  "NORMAL",
  "WARNING",
  "CRITICAL",
  "OFFLINE",
];
const LOCATIONS = [
  "Plant A - Hall 1",
  "Plant A - Hall 2",
  "Plant B - Exterior",
  "Plant B - Reactor",
  "Refinery - Tower 3",
  "Refinery - Pipeline North",
  "Storage - Tank Farm",
  "Offshore - Platform Delta",
];
const EQUIPMENT = [
  "Compressor CP-101",
  "Pump PU-220",
  "Turbine TB-005",
  "Heat Exchanger HX-44",
  "Valve VL-312",
  "Motor MT-078",
  "Generator GN-003",
  "Boiler BL-019",
];
const UNITS: Record<SensorType, string> = {
  TEMPERATURE: "°C",
  PRESSURE: "bar",
  VIBRATION: "mm/s",
  HUMIDITY: "%",
  FLOW_RATE: "m³/h",
};

const TOTAL_ITEMS = 2347;

function seededRandom(seed: number): number {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

function generateReading(index: number): SensorReading {
  const r = (offset: number) => seededRandom(index * 13 + offset);
  const type = SENSOR_TYPES[Math.floor(r(1) * SENSOR_TYPES.length)];

  return {
    id: `sr-${String(index).padStart(6, "0")}`,
    sensorId: `SNS-${String(Math.floor(r(2) * 500)).padStart(4, "0")}`,
    equipmentName: EQUIPMENT[Math.floor(r(3) * EQUIPMENT.length)],
    location: LOCATIONS[Math.floor(r(4) * LOCATIONS.length)],
    type,
    value: Math.round(r(5) * 1000) / 10,
    unit: UNITS[type],
    status: STATUSES[Math.floor(r(6) * STATUSES.length)],
    timestamp: new Date(
      Date.now() -
        Math.floor(
          r(7) *
            30 /*days*/ *
            24 /*hours*/ *
            60 /*minutes*/ *
            60 /*seconds*/ *
            1000 /*milliseconds*/,
        ),
    ).toISOString(),
    batteryLevel: Math.round(r(8) * 100),
    firmware: `v${1 + Math.floor(r(9) * 3)}.${Math.floor(r(10) * 10)}.${Math.floor(r(11) * 20)}`,
  };
}

/** Case-insensitive match of a single column filter against a reading field. */
function matchesFilter(
  reading: SensorReading,
  column: string,
  value: Filters[string],
): boolean {
  const field = reading[column as keyof SensorReading];
  if (field === undefined) {
    return true; // unknown column → not a constraint
  }
  const haystack = String(field).toLowerCase();
  if (Array.isArray(value)) {
    // multi-select: keep the row if its value is one of the selected options
    return value.some((option) => haystack === String(option).toLowerCase());
  }
  // scalar: substring match (also covers exact select / number / boolean)
  return haystack.includes(String(value).toLowerCase());
}

/** Keeps the rows that satisfy every active filter. */
function applyFilters(
  rows: SensorReading[],
  filters: Filters,
): SensorReading[] {
  const active = Object.entries(filters).filter(([, value]) =>
    isFilterActive(value),
  );
  if (active.length === 0) {
    return rows;
  }
  return rows.filter((row) =>
    active.every(([column, value]) => matchesFilter(row, column, value)),
  );
}

/** Compares two readings on a single field (numeric when both are numbers). */
function compareField(
  a: SensorReading,
  b: SensorReading,
  field: keyof SensorReading,
): number {
  const av = a[field];
  const bv = b[field];
  if (typeof av === "number" && typeof bv === "number") {
    return av - bv;
  }
  return String(av).localeCompare(String(bv));
}

/** Sorts by the Spring `sort` clauses (`"field,dir"`), in priority order. */
function applySort(
  rows: SensorReading[],
  sort: Pageable["sort"],
): SensorReading[] {
  let sortClauses: string[];
  if (Array.isArray(sort)) {
    sortClauses = sort;
  } else if (sort) {
    sortClauses = [sort];
  } else {
    sortClauses = [];
  }
  const clauses = sortClauses.filter((clause) => clause.length > 0);
  if (clauses.length === 0) {
    return rows;
  }
  const parsed = clauses.map((clause) => {
    const [field, direction] = clause.split(",");
    return {
      field: field as keyof SensorReading,
      sign: direction === "desc" ? -1 : 1,
    };
  });
  return [...rows].sort((a, b) => {
    for (const { field, sign } of parsed) {
      const cmp = compareField(a, b, field);
      if (cmp !== 0) {
        return cmp * sign;
      }
    }
    return 0;
  });
}

@Injectable({ providedIn: "root" })
export class SensorReadingService {
  /** Full dataset, generated once so timestamps and ordering stay stable. */
  private allReadings?: SensorReading[];

  private get readings(): SensorReading[] {
    if (!this.allReadings) {
      this.allReadings = Array.from({ length: TOTAL_ITEMS }, (_, i) =>
        generateReading(i),
      );
    }
    return this.allReadings;
  }

  getPage(
    pageable: Pageable,
    filters: Filters = {},
  ): Observable<PagedModel<SensorReading>> {
    // filter → sort → paginate, mirroring how a Spring repository would.
    const matched = applySort(
      applyFilters(this.readings, filters),
      pageable.sort,
    );

    const totalElements = matched.length;
    const totalPages = Math.ceil(totalElements / pageable.size);
    const start = pageable.page * pageable.size;
    const end = Math.min(start + pageable.size, totalElements);

    const items: EntityModel<SensorReading>[] = matched
      .slice(start, end)
      .map((reading) => ({
        ...reading,
        _links: { self: { href: `/api/sensor-readings/${reading.id}` } },
      }));

    const href = (page: number) =>
      `/api/sensor-readings?${toHttpParams(
        { ...pageable, page },
        filtersToHttpParams(filters),
      ).toString()}`;

    const response: PagedModel<SensorReading> = {
      _embedded: { sensorReadings: items },
      _links: {
        self: { href: href(pageable.page) },
        first: { href: href(0) },
        last: { href: href(Math.max(0, totalPages - 1)) },
        ...(pageable.page > 0 && { prev: { href: href(pageable.page - 1) } }),
        ...(pageable.page < totalPages - 1 && {
          next: { href: href(pageable.page + 1) },
        }),
      },
      page: {
        size: pageable.size,
        totalElements,
        totalPages,
        number: pageable.page,
      },
    };

    return of(response).pipe(delay(200));
  }
}
