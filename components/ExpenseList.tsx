'use client';

import { Expense } from '@/types/expense';
import { Card, CardBody, Button, Chip, Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, useDisclosure, Input, Select, SelectItem } from '@nextui-org/react';
import { CATEGORIES } from '@/types/expense';
import { useState } from 'react';

interface ExpenseListProps {
  expenses: Expense[];
  onDelete: (id: string) => void;
  onUpdate: (id: string, updates: Partial<Expense>) => void;
}

export function ExpenseList({ expenses, onDelete, onUpdate }: ExpenseListProps) {
  const {isOpen, onOpen, onClose} = useDisclosure();
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState('');

  const handleEdit = (expense: Expense) => {
    setEditingExpense(expense);
    setDescription(expense.description);
    setAmount(expense.amount.toString());
    setCategory(expense.category);
    setDate(expense.date);
    onOpen();
  };

  const handleUpdate = () => {
    if (editingExpense && description && amount && category && date) {
      onUpdate(editingExpense.id, {
        description,
        amount: parseFloat(amount),
        category,
        date,
      });
      onClose();
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  if (expenses.length === 0) {
    return (
      <Card>
        <CardBody className="text-center py-12">
          <p className="text-default-500">No expenses yet. Add your first expense above!</p>
        </CardBody>
      </Card>
    );
  }

  return (
    <>
      <div className="space-y-3">
        {expenses.map((expense) => (
          <Card key={expense.id} className="hover:shadow-md transition-shadow">
            <CardBody>
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-semibold text-lg">{expense.description}</h3>
                    <Chip size="sm" variant="flat" color="primary">
                      {expense.category}
                    </Chip>
                  </div>
                  <p className="text-small text-default-500">{formatDate(expense.date)}</p>
                </div>
                <div className="flex items-center gap-4">
                  <p className="text-2xl font-bold text-success">
                    ${expense.amount.toFixed(2)}
                  </p>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      color="primary"
                      variant="flat"
                      onPress={() => handleEdit(expense)}
                    >
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      color="danger"
                      variant="flat"
                      onPress={() => onDelete(expense.id)}
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            </CardBody>
          </Card>
        ))}
      </div>

      <Modal isOpen={isOpen} onClose={onClose}>
        <ModalContent>
          <ModalHeader className="flex flex-col gap-1">Edit Expense</ModalHeader>
          <ModalBody>
            <Input
              label="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              variant="bordered"
            />
            <Input
              label="Amount"
              type="number"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              variant="bordered"
              startContent={
                <div className="pointer-events-none flex items-center">
                  <span className="text-default-400 text-small">$</span>
                </div>
              }
            />
            <Select
              label="Category"
              selectedKeys={category ? [category] : []}
              onChange={(e) => setCategory(e.target.value)}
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
              variant="bordered"
            />
          </ModalBody>
          <ModalFooter>
            <Button color="danger" variant="light" onPress={onClose}>
              Cancel
            </Button>
            <Button color="primary" onPress={handleUpdate}>
              Update
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
}
