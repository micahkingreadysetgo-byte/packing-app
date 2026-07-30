import Dexie, { type Table } from "dexie";
import type { SavedItemTemplate, Trip } from "../models/types";

class PackingDatabase extends Dexie {
  trips!: Table<Trip>;
  templates!: Table<SavedItemTemplate>;

  constructor() {
    super("PackingDatabase");

    this.version(1).stores({
      trips: "id,title",
    });

    this.version(2).stores({
      trips: "id,title,updatedAt",
      templates: "id,title,updatedAt",
    });

    this.version(3).stores({
      trips: "id,title,updatedAt",
      templates: "id,title,useCount,updatedAt",
    });
  }
}

export const db = new PackingDatabase();
