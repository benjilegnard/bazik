import { Component, inject } from "@angular/core";
import { DataTableModule } from "bazik/table";
import { SensorReadingStore } from "../../state/data.store";
import { FormsModule } from "@angular/forms";
import type {
  SensorStatus,
  SensorType,
} from "../../models/sensor-reading.model";
import { Input } from "libs/bazik/table/src/lib/input/input";

const DISPLAYED_COLUMNS = [
  "sensorId",
  "equipmentName",
  "location",
  "type",
  "value",
  "unit",
  "status",
  "timestamp",
  "batteryLevel",
  "firmware",
];

@Component({
  imports: [DataTableModule, FormsModule, Input],
  selector: "app-table-page",
  template: `
    <h2>Table Component</h2>
    <section class="demo-section">
      <div class="controls">
        <label
          ><input bzk-checkbox type="checkbox" [(ngModel)]="withCheckbox" />
          With checkbox</label
        >
        <label
          ><input bzk-checkbox type="checkbox" [(ngModel)]="withActions" /> With
          actions</label
        >
        @if (store.hasActiveFilters()) {
          <button type="button" (click)="store.clearFilters()">
            Clear filters
          </button>
        }
      </div>

      <bzk-data-table
        [style.max-height]="'80vh'"
        [rows]="rows()"
        [displayedColumns]="displayedColumns"
        [totalRecords]="store.totalElements()"
        [loading]="store.loading()"
        [withCheckbox]="withCheckbox"
        [withActions]="withActions"
        [sortableColumns]="true"
        (sortChange)="store.changeSort($event)"
      >
        <ng-container bzkColumnDef="sensorId" width="160px" [sortable]="true">
          <ng-template bzkHeaderCellDef>Sensor ID</ng-template>
          <ng-template bzkCellDef let-row>{{ row.sensorId }}</ng-template>
          <ng-template bzkFilterCellDef>
            <input
              bzk-input
              type="text"
              placeholder="Filter"
              [ngModel]="store.filters()['sensorId']"
              (ngModelChange)="store.setFilter('sensorId', $event)"
            />
          </ng-template>
        </ng-container>
        <ng-container
          bzkColumnDef="equipmentName"
          width="240px"
          [sortable]="true"
        >
          <ng-template bzkHeaderCellDef>Equipment Name</ng-template>
          <ng-template bzkCellDef let-row>{{ row.equipmentName }}</ng-template>
          <ng-template bzkFilterCellDef>
            <input
              bzk-input
              type="text"
              placeholder="Filter"
              [ngModel]="store.filters()['equipmentName']"
              (ngModelChange)="store.setFilter('equipmentName', $event)"
            />
          </ng-template>
        </ng-container>
        <ng-container bzkColumnDef="location" width="240px">
          <ng-template bzkHeaderCellDef>Location</ng-template>
          <ng-template bzkCellDef let-row>{{ row.location }}</ng-template>
          <ng-template bzkFilterCellDef>
            <input
              bzk-input
              type="text"
              placeholder="Filter"
              [ngModel]="store.filters()['location']"
              (ngModelChange)="store.setFilter('location', $event)"
            />
          </ng-template>
        </ng-container>
        <ng-container bzkColumnDef="type" width="140px" [sortable]="true">
          <ng-template bzkHeaderCellDef>Type</ng-template>
          <ng-template bzkCellDef let-row>{{ row.type }}</ng-template>
          <ng-template bzkFilterCellDef>
            <select
              bzk-input
              [ngModel]="store.filters()['type']"
              (ngModelChange)="store.setFilter('type', $event)"
            >
              <option value="">All</option>
              @for (t of types; track t) {
                <option [value]="t">{{ t }}</option>
              }
            </select>
          </ng-template>
        </ng-container>
        <ng-container bzkColumnDef="value" width="100px" [sortable]="true">
          <ng-template bzkHeaderCellDef>Value</ng-template>
          <ng-template bzkCellDef let-row>{{ row.value }}</ng-template>
        </ng-container>
        <ng-container bzkColumnDef="unit" width="80px">
          <ng-template bzkHeaderCellDef>Unit</ng-template>
          <ng-template bzkCellDef let-row>{{ row.unit }}</ng-template>
        </ng-container>
        <ng-container bzkColumnDef="status" width="120px" [sortable]="true">
          <ng-template bzkHeaderCellDef>Status</ng-template>
          <ng-template bzkCellDef let-row>{{ row.status }}</ng-template>
          <ng-template bzkFilterCellDef>
            <select
              bzk-input
              [ngModel]="store.filters()['status']"
              (ngModelChange)="store.setFilter('status', $event)"
            >
              <option value="">All</option>
              @for (s of statuses; track s) {
                <option [value]="s">{{ s }}</option>
              }
            </select>
          </ng-template>
        </ng-container>
        <ng-container bzkColumnDef="timestamp" width="220px" [sortable]="true">
          <ng-template bzkHeaderCellDef>Timestamp</ng-template>
          <ng-template bzkCellDef let-row>{{ row.timestamp }}</ng-template>
        </ng-container>
        <ng-container
          bzkColumnDef="batteryLevel"
          width="120px"
          [sortable]="true"
        >
          <ng-template bzkHeaderCellDef>Battery %</ng-template>
          <ng-template bzkCellDef let-row>{{ row.batteryLevel }}</ng-template>
        </ng-container>
        <ng-container bzkColumnDef="firmware" width="120px">
          <ng-template bzkHeaderCellDef>Firmware</ng-template>
          <ng-template bzkCellDef let-row>{{ row.firmware }}</ng-template>
        </ng-container>

        <ng-template bzkRowDef let-row>
          <bzk-table-actions>
            <button
              bzk-table-action-button
              type="button"
              icon="visibility"
              label="View"
            ></button>
            <button
              bzk-table-action-button
              type="button"
              icon="edit"
              label="Edit"
            ></button>
          </bzk-table-actions>
        </ng-template>

        <bzk-table-pagination
          [currentPage]="store.currentPage()"
          [totalPages]="store.totalPages()"
          [totalElements]="store.totalElements()"
          [pageSize]="store.pageSize()"
          (pageChange)="store.goToPage($event)"
          (pageSizeChange)="store.changePageSize($event)"
        />
      </bzk-data-table>
    </section>
  `,
  styles: `
    .controls {
      display: flex;
      gap: 16px;
      margin-bottom: 16px;
      font-size: 14px;
    }

    .controls label {
      display: flex;
      align-items: center;
      gap: 6px;
      cursor: pointer;
    }
    .demo-section {
      margin-top: 1rem;
      padding: 1.5rem;
      background: #fff;
      border-radius: 8px;
    }
  `,
})
export class TablePage {
  withCheckbox = true;
  withActions = true;
  protected readonly store = inject(SensorReadingStore);
  protected readonly displayedColumns = DISPLAYED_COLUMNS;
  protected readonly rows = this.store.pagedEntities;
  protected readonly statuses: SensorStatus[] = [
    "NORMAL",
    "WARNING",
    "CRITICAL",
    "OFFLINE",
  ];
  protected readonly types: SensorType[] = [
    "TEMPERATURE",
    "PRESSURE",
    "VIBRATION",
    "HUMIDITY",
    "FLOW_RATE",
  ];
}
