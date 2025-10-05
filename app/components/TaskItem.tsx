import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Task } from '../types';
import { formatCurrency, isOverdue } from '../utils/dateUtils';

interface TaskItemProps {
  task: Task;
  onToggleComplete: (taskId: string) => void;
  onEdit: (task: Task) => void;
  language: 'en' | 'fr';
  isPremiumUser: boolean;
}

export default function TaskItem({ task, onToggleComplete, onEdit, language, isPremiumUser }: TaskItemProps) {
  const overdue = isOverdue(task.dueDate) && !task.completed;
  const isLocked = task.isPremium && !isPremiumUser;

  const handlePress = () => {
    if (isLocked) {
      Alert.alert(
        language === 'en' ? 'Premium Feature' : 'Fonctionnalité Premium',
        language === 'en' 
          ? 'This feature requires a premium subscription.' 
          : 'Cette fonctionnalité nécessite un abonnement premium.'
      );
      return;
    }
    onToggleComplete(task.id);
  };

  const getPriorityColor = () => {
    switch (task.priority) {
      case 'high': return '#FF6B6B';
      case 'medium': return '#4ECDC4';
      case 'low': return '#45B7D1';
      default: return '#95A5A6';
    }
  };

  return (
    <TouchableOpacity 
      style={[
        styles.container, 
        task.completed && styles.completed,
        overdue && styles.overdue,
        isLocked && styles.locked
      ]}
      onPress={handlePress}
      disabled={isLocked}
    >
      <View style={styles.leftSection}>
        <TouchableOpacity 
          style={[styles.checkbox, task.completed && styles.checkboxCompleted]}
          onPress={handlePress}
          disabled={isLocked}
        >
          {task.completed && <Ionicons name="checkmark" size={16} color="#fff" />}
        </TouchableOpacity>
        
        <View style={styles.content}>
          <View style={styles.titleRow}>
            <Text style={[styles.title, task.completed && styles.completedText]}>
              {task.title}
            </Text>
            {task.isPremium && (
              <View style={styles.premiumBadge}>
                <Ionicons name="star" size={12} color="#FFD700" />
              </View>
            )}
          </View>
          
          <Text style={[styles.description, task.completed && styles.completedText]}>
            {task.description}
          </Text>
          
          <View style={styles.metaRow}>
            <View style={[styles.priorityBadge, { backgroundColor: getPriorityColor() }]}>
              <Text style={styles.priorityText}>
                {task.priority.toUpperCase()}
              </Text>
            </View>
            
            <Text style={[styles.dueDate, overdue && styles.overdueText]}>
              {new Date(task.dueDate).toLocaleDateString()}
            </Text>
            
            {task.estimatedCost && (
              <Text style={styles.cost}>
                {formatCurrency(task.estimatedCost)}
              </Text>
            )}
          </View>
        </View>
      </View>

      <TouchableOpacity 
        style={styles.editButton}
        onPress={() => onEdit(task)}
        disabled={isLocked}
      >
        <Ionicons name="ellipsis-vertical" size={20} color="#95A5A6" />
      </TouchableOpacity>

      {isLocked && (
        <View style={styles.lockOverlay}>
          <Ionicons name="lock-closed" size={20} color="#95A5A6" />
        </View>
      )}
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
  completed: {
    opacity: 0.7,
    backgroundColor: '#f8f9fa',
  },
  overdue: {
    borderLeftWidth: 4,
    borderLeftColor: '#FF6B6B',
  },
  locked: {
    opacity: 0.5,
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
  checkboxCompleted: {
    backgroundColor: '#4ECDC4',
    borderColor: '#4ECDC4',
  },
  content: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2C3E50',
    flex: 1,
  },
  premiumBadge: {
    marginLeft: 8,
  },
  description: {
    fontSize: 14,
    color: '#7F8C8D',
    marginBottom: 8,
    lineHeight: 20,
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#95A5A6',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  priorityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    marginRight: 8,
    marginBottom: 4,
  },
  priorityText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#fff',
  },
  dueDate: {
    fontSize: 12,
    color: '#95A5A6',
    marginRight: 8,
    marginBottom: 4,
  },
  overdueText: {
    color: '#FF6B6B',
    fontWeight: '600',
  },
  cost: {
    fontSize: 12,
    color: '#27AE60',
    fontWeight: '600',
    marginBottom: 4,
  },
  editButton: {
    padding: 8,
  },
  lockOverlay: {
    position: 'absolute',
    right: 16,
    top: 16,
  },
});