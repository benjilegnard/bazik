import { Component } from "@angular/core";
import { RouterModule } from "@angular/router";

@Component({
  imports: [RouterModule],
  selector: "app-root",
  templateUrl: "./app.html",
  styleUrl: "./app.scss",
})
export class App {
  protected title = "Bazik Demo";

  protected navItems: { label: string; path: string }[] = [
    { label: "Tabs", path: "/tabs" },
    { label: "Table", path: "/table" },
    { label: "Map", path: "/map" },
    { label: "Lang", path: "/lang" },
    { label: "Shell", path: "/shell" },
  ];
}
