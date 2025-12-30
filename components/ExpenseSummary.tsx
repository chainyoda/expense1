'use client';

import { Card, CardBody, CardHeader, Divider, Progress } from '@nextui-org/react';

interface ExpenseSummaryProps {
  total: number;
  expensesByCategory: Record<string, number>;
}

export function ExpenseSummary({ total, expensesByCategory }: ExpenseSummaryProps) {
  const categories = Object.entries(expensesByCategory).sort((a, b) => b[1] - a[1]);

  return (
    <Card>
      <CardHeader className="flex flex-col items-start gap-2 pb-0">
        <h2 className="text-xl font-bold">Summary</h2>
      </CardHeader>
      <CardBody className="gap-4">
        <div>
          <p className="text-small text-default-500 mb-1">Total Expenses</p>
          <p className="text-4xl font-bold text-primary">${total.toFixed(2)}</p>
        </div>

        {categories.length > 0 && (
          <>
            <Divider />
            <div>
              <p className="text-small font-semibold mb-3">By Category</p>
              <div className="space-y-3">
                {categories.map(([category, amount]) => {
                  const percentage = total > 0 ? (amount / total) * 100 : 0;
                  return (
                    <div key={category}>
                      <div className="flex justify-between mb-1">
                        <span className="text-small">{category}</span>
                        <span className="text-small font-semibold">
                          ${amount.toFixed(2)} ({percentage.toFixed(1)}%)
                        </span>
                      </div>
                      <Progress
                        value={percentage}
                        color="primary"
                        size="sm"
                        aria-label={`${category} progress`}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </>
        )}
      </CardBody>
    </Card>
  );
}
