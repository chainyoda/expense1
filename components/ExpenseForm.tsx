'use client';

import { useState } from 'react';
import { Button, Input, Select, SelectItem, Card, CardBody } from '@nextui-org/react';
import { CATEGORIES } from '@/types/expense';

interface ExpenseFormProps {
  onSubmit: (expense: {
    description: string;
    amount: number;
    category: string;
    date: string;
  }) => void;
}

export function ExpenseForm({ onSubmit }: ExpenseFormProps) {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!description || !amount || !category || !date) {
      return;
    }

    onSubmit({
      description,
      amount: parseFloat(amount),
      category,
      date,
    });

    setDescription('');
    setAmount('');
    setCategory('');
    setDate(new Date().toISOString().split('T')[0]);
  };

  return (
    <Card>
      <CardBody>
        <form onSubmit={handleSubmit} className="space-y-4">
          <h2 className="text-xl font-bold mb-4">Add New Expense</h2>

          <Input
            label="Description"
            placeholder="Enter expense description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            variant="bordered"
          />

          <Input
            label="Amount"
            placeholder="0.00"
            type="number"
            step="0.01"
            min="0"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
            variant="bordered"
            startContent={
              <div className="pointer-events-none flex items-center">
                <span className="text-default-400 text-small">$</span>
              </div>
            }
          />

          <Select
            label="Category"
            placeholder="Select a category"
            selectedKeys={category ? [category] : []}
            onChange={(e) => setCategory(e.target.value)}
            required
            variant="bordered"
          >
            {CATEGORIES.map((cat) => (
              <SelectItem key={cat} value={cat}>
                {cat}
              </SelectItem>
            ))}
          </Select>

          <Input
            label="Date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
            variant="bordered"
          />

          <Button
            type="submit"
            color="primary"
            className="w-full"
            size="lg"
          >
            Add Expense
          </Button>
        </form>
      </CardBody>
    </Card>
  );
}
