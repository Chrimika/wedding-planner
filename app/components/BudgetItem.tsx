import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BudgetItem } from '../types';
import { formatCurrency } from '../utils/dateUtils';

interface BudgetItemProps {
  item: BudgetItem;
  onTogglePaid: (itemId: string) => void;
  onEdit: (item: BudgetItem) => void;
}

export default function BudgetItemComponent({ item, onTogglePaid, onEdit }: BudgetItemProps) {
  const actualCost = item.actualCost || item.estimatedCost;
  const isOverBudget = actualCost > item.estimatedCost;

  return (
    <TouchableOpacity style={[styles.container, item.paid && styles.paid]} onPress={() => onEdit(item)}>
      <View style={styles.leftSection}>
        <TouchableOpacity 
          style={[styles.checkbox, item.paid && styles.checkboxPaid]}
          onPress={() => onTogglePaid(item.id)}
        >
          {item.paid && <Ionicons name="checkmark" size={16} color="#fff" />}
        </TouchableOpacity>
        
        <View style={styles.content}>
          <Text style={[styles.title, item.paid && styles.paidText]}>
            {item.item}
          </Text>
          <Text style={styles.category}>{item.category}</Text>
          
          <View style={styles.costRow}>
            <Text style={styles.estimatedCost}>
              Est: {formatCurrency(item.estimatedCost)}
            </Text>
            {item.actualCost && (
              <Text style={[styles.actualCost, isOverBudget && styles.overBudget]}>
                Actual: {formatCurrency(item.actualCost)}
              </Text>
            )}
          </View>
          
          {item.vendor && (
            <Text style={styles.vendor}>Vendor: {item.vendor}</Text>
          )}
        </View>
      </View>

      <View style={styles.rightSection}>
        <Text style={[styles.amount, item.paid && styles.paidText]}>
          {formatCurrency(actualCost)}
        </Text>
        {isOverBudget && (
          <Ionicons name="warning" size={16} color="#FF6B6B" />
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    marginVertical: 4,
    marginHorizontal: 16,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  paid: {
    backgroundColor: '#f8f9fa',
    opacity: 0.8,
  },
  leftSection: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  checkboxPaid: {
    backgroundColor: '#27AE60',
    borderColor: '#27AE60',
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 4,
  },
  category: {
    fontSize: 12,
    color: '#95A5A6',
    textTransform: 'capitalize',
    marginBottom: 8,
  },
  costRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  estimatedCost: {
    fontSize: 12,
    color: '#7F8C8D',
    marginRight: 12,
  },
  actualCost: {
    fontSize: 12,
    color: '#27AE60',
    fontWeight: '600',
  },
  overBudget: {
    color: '#FF6B6B',
  },
  vendor: {
    fontSize: 12,
    color: '#95A5A6',
    fontStyle: 'italic',
  },
  paidText: {
    textDecorationLine: 'line-through',
    color: '#95A5A6',
  },
  rightSection: {
    alignItems: 'flex-end',
  },
  amount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2C3E50',
  },
});