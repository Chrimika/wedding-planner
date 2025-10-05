import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Task, Reminder } from '../types';
import { useLanguage } from '../hooks/useLanguage';
import { formatDate, getDaysUntil, isOverdue } from '../utils/dateUtils';

interface RemindersScreenProps {
  tasks: Task[];
  reminders: Reminder[];
  onUpdateReminder: (reminder: Reminder) => void;
}

export default function RemindersScreen({ tasks, reminders, onUpdateReminder }: RemindersScreenProps) {
  const { t } = useLanguage();
  const [activeReminders, setActiveReminders] = useState<(Reminder & { task: Task })[]>([]);

  useEffect(() => {
    // Generate reminders for upcoming tasks
    const upcomingTasks = tasks.filter(task => !task.completed && !isOverdue(task.dueDate));
    const generatedReminders = upcomingTasks.map(task => {
      const existingReminder = reminders.find(r => r.taskId === task.id);
      return {
        id: existingReminder?.id || `reminder-${task.id}`,
        taskId: task.id,
        title: `Reminder: ${task.title}`,
        date: task.dueDate,
        completed: existingReminder?.completed || false,
        task,
      };
    });

    setActiveReminders(generatedReminders);
  }, [tasks, reminders]);

  const handleCompleteReminder = (reminder: Reminder & { task: Task }) => {
    Alert.alert(
      'Complete Reminder',
      `Mark "${reminder.task.title}" as completed?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Complete', 
          onPress: () => {
            onUpdateReminder({ ...reminder, completed: true });
          }
        }
      ]
    );
  };

  const getReminderIcon = (task: Task) => {
    switch (task.category) {
      case 'venue': return 'location';
      case 'catering': return 'restaurant';
      case 'decoration': return 'flower';
      case 'photography': return 'camera';
      case 'music': return 'musical-notes';
      case 'attire': return 'shirt';
      case 'invitations': return 'mail';
      case 'transportation': return 'car';
      case 'legal': return 'document-text';
      case 'honeymoon': return 'airplane';
      default: return 'checkmark-circle';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return '#FF6B6B';
      case 'medium': return '#4ECDC4';
      case 'low': return '#45B7D1';
      default: return '#95A5A6';
    }
  };

  const sortedReminders = activeReminders.sort((a, b) => {
    // Sort by due date, then by priority
    const dateA = new Date(a.date).getTime();
    const dateB = new Date(b.date).getTime();
    if (dateA !== dateB) return dateA - dateB;
    
    const priorityOrder = { high: 0, medium: 1, low: 2 };
    return priorityOrder[a.task.priority] - priorityOrder[b.task.priority];
  });

  const overdueReminders = sortedReminders.filter(r => isOverdue(r.date) && !r.completed);
  const upcomingReminders = sortedReminders.filter(r => !isOverdue(r.date) && !r.completed);
  const completedReminders = sortedReminders.filter(r => r.completed);

  const renderReminderItem = ({ item }: { item: Reminder & { task: Task } }) => {
    const daysUntil = getDaysUntil(item.date);
    const overdue = isOverdue(item.date);

    return (
      <TouchableOpacity 
        style={[
          styles.reminderItem,
          item.completed && styles.completedReminder,
          overdue && !item.completed && styles.overdueReminder
        ]}
        onPress={() => !item.completed && handleCompleteReminder(item)}
      >
        <View style={styles.reminderIcon}>
          <Ionicons 
            name={getReminderIcon(item.task)} 
            size={24} 
            color={getPriorityColor(item.task.priority)} 
          />
        </View>

        <View style={styles.reminderContent}>
          <Text style={[styles.reminderTitle, item.completed && styles.completedText]}>
            {item.task.title}
          </Text>
          <Text style={[styles.reminderDescription, item.completed && styles.completedText]}>
            {item.task.description}
          </Text>
          
          <View style={styles.reminderMeta}>
            <View style={[styles.priorityBadge, { backgroundColor: getPriorityColor(item.task.priority) }]}>
              <Text style={styles.priorityText}>{item.task.priority.toUpperCase()}</Text>
            </View>
            <Text style={[styles.reminderDate, overdue && !item.completed && styles.overdueText]}>
              {overdue && !item.completed ? `${Math.abs(daysUntil)} days overdue` : 
               daysUntil === 0 ? 'Due today' :
               daysUntil > 0 ? `${daysUntil} days left` : 
               `${Math.abs(daysUntil)} days ago`}
            </Text>
          </View>
        </View>

        <View style={styles.reminderActions}>
          {!item.completed && (
            <TouchableOpacity 
              style={styles.completeButton}
              onPress={() => handleCompleteReminder(item)}
            >
              <Ionicons name="checkmark" size={20} color="#4ECDC4" />
            </TouchableOpacity>
          )}
          {item.completed && (
            <Ionicons name="checkmark-circle" size={24} color="#27AE60" />
          )}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>{t('reminders')}</Text>
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{overdueReminders.length}</Text>
            <Text style={styles.statLabel}>Overdue</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{upcomingReminders.length}</Text>
            <Text style={styles.statLabel}>Upcoming</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{completedReminders.length}</Text>
            <Text style={styles.statLabel}>Completed</Text>
          </View>
        </View>
      </View>

      <FlatList
        data={sortedReminders}
        keyExtractor={(item) => item.id}
        renderItem={renderReminderItem}
        contentContainerStyle={styles.remindersList}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="notifications-off" size={64} color="#95A5A6" />
            <Text style={styles.emptyTitle}>No Reminders</Text>
            <Text style={styles.emptySubtitle}>
              All your tasks are completed or you have no upcoming deadlines.
            </Text>
          </View>
        }
        sections={[
          { title: 'Overdue', data: overdueReminders },
          { title: 'Upcoming', data: upcomingReminders },
          { title: 'Completed', data: completedReminders },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    backgroundColor: '#fff',
    padding: 20,
    paddingTop: 60,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 20,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2C3E50',
  },
  statLabel: {
    fontSize: 12,
    color: '#7F8C8D',
    marginTop: 4,
  },
  remindersList: {
    padding: 16,
  },
  reminderItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  completedReminder: {
    backgroundColor: '#f8f9fa',
    opacity: 0.7,
  },
  overdueReminder: {
    borderLeftWidth: 4,
    borderLeftColor: '#FF6B6B',
  },
  reminderIcon: {
    marginRight: 16,
  },
  reminderContent: {
    flex: 1,
  },
  reminderTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 4,
  },
  reminderDescription: {
    fontSize: 14,
    color: '#7F8C8D',
    marginBottom: 8,
    lineHeight: 20,
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#95A5A6',
  },
  reminderMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  priorityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    marginRight: 8,
  },
  priorityText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#fff',
  },
  reminderDate: {
    fontSize: 12,
    color: '#95A5A6',
  },
  overdueText: {
    color: '#FF6B6B',
    fontWeight: '600',
  },
  reminderActions: {
    marginLeft: 12,
  },
  completeButton: {
    padding: 8,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#7F8C8D',
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 40,
  },
});