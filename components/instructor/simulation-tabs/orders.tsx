"use client";

import type {
  SimulationTemplate,
  SimulationOrder,
  SimulationOrderCategory,
} from "@/lib/types/simulation-template";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Trash2, Plus } from "lucide-react";

type OrdersProps = {
  simulation: SimulationTemplate;
  onChange: (simulation: SimulationTemplate) => void;
};

const ORDER_CATEGORIES: SimulationOrderCategory[] = [
  "Nursing",
  "Lab/Diagnostic",
  "Medication",
  "Oxygen Therapy",
  "Consults",
  "Other",
];

export function SimulationOrders({
  simulation,
  onChange,
}: OrdersProps) {
  const orders = simulation.orders ?? [];

  function addOrder() {
    const newOrder: SimulationOrder = {
      id: crypto.randomUUID(),
      category: "Other",
      date: "",
      time: "",
      order: "",
    };
    onChange({ ...simulation, orders: [newOrder, ...orders] });
  }

  function updateOrder<K extends keyof SimulationOrder>(
    id: string,
    field: K,
    value: SimulationOrder[K]
  ) {
    const updated = orders.map((o) =>
      o.id === id ? { ...o, [field]: value } : o
    );
    onChange({ ...simulation, orders: updated });
  }

  function deleteOrder(id: string) {
    onChange({
      ...simulation,
      orders: orders.filter((o) => o.id !== id),
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Orders</h2>
        <Button onClick={addOrder} variant="outline" size="sm">
          <Plus className="mr-2 h-4 w-4" />
          Add Order
        </Button>
      </div>

      {orders.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          No orders added yet.
        </p>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div
              key={order.id}
              className="relative space-y-4 rounded-lg border p-4 shadow-sm"
            >
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-2 top-2 text-muted-foreground hover:text-destructive"
                onClick={() => deleteOrder(order.id)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>

              <div className="grid gap-4 pr-8 sm:grid-cols-3">
                <div className="space-y-2">
                  <Label>Category</Label>
                  <select
                    className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    value={order.category}
                    onChange={(e) =>
                      updateOrder(
                        order.id,
                        "category",
                        e.target.value as SimulationOrderCategory
                      )
                    }
                  >
                    {ORDER_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <Label>Date</Label>
                  <Input
                    type="date"
                    value={order.date ?? ""}
                    onChange={(e) =>
                      updateOrder(order.id, "date", e.target.value)
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label>Time</Label>
                  <Input
                    type="time"
                    value={order.time ?? ""}
                    onChange={(e) =>
                      updateOrder(order.id, "time", e.target.value)
                    }
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Full Order Details</Label>
                <Textarea
                  placeholder="e.g. Diet: NPO, or PT/OT consult parameters..."
                  className="min-h-[80px]"
                  value={order.order}
                  onChange={(e) =>
                    updateOrder(order.id, "order", e.target.value)
                  }
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}