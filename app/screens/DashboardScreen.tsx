import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Task, BudgetItem, WeddingDetails } from '../types';
import { useLanguage } from '../hooks/useLanguage';
import { getDaysUntil, formatCurrency } from '../utils/dateUtils';
import ProgressCard from '../components/ProgressCard';

interface DashboardScreenProps {
  weddingDetails: WeddingDetails;
  tasks: Task[];
  budgetItems: BudgetItem[];
  onRefresh: () => void;
  refreshing: boolean;
  onNavigateToTasks: () => void;
  onNavigateToBudget: () => void;
}

export default function DashboardScreen({
  weddingDetails,
  tasks,
  budgetItems,
  onRefresh,
  refreshing,
  onNavigateToTasks,
  onNavigateToBudget,
}: DashboardScreenProps) {
  const { t } = useLanguage();

  const daysLeft = getDaysUntil(weddingDetails.weddingDate);
  const completedTasks = tasks.filter(task => task.completed).length;
  const totalTasks = tasks.length;
  
  const totalBudget = weddingDetails.budget;
  const spentAmount = budgetItems
    .filter(item => item.paid)
    .reduce((sum, item) => sum + (item.actualCost || item.estimatedCost), 0);

  const upcomingTasks = tasks
    .filter(task => !task.completed)
    .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
    .slice(0, 5);

  const categoryProgress = tasks.reduce((acc, task) => {
    if (!acc[task.category]) {
      acc[task.category] = { completed: 0, total: 0 };
    }
    acc[task.category].total++;
    if (task.completed) {
      acc[task.category].completed++;
    }
    return acc;
  }, {} as Record<string, { completed: number; total: number }>);

  return (
    <ScrollView 
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      {/* Header */}
      <LinearGradient colors={['#667eea', '#764ba2']} style={styles.header}>
        <View style={styles.headerContent}>
          <Text style={styles.greeting}>
            {new Date().getHours() < 12 ? 'Good Morning' : 
             new Date().getHours() < 18 ? 'Good Afternoon' : 'Good Evening'}
          </Text>
          <Text style={styles.coupleNames}>{weddingDetails.coupleNames}</Text>
          
          <View style={styles.countdownContainer}>
            <Text style={styles.countdownNumber}>{daysLeft}</Text>
            <Text style={styles.countdownText}>{t('daysLeft')}</Text>
          </View>
        </View>
      </LinearGradient>

      {/* Progress Cards */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.progressSection}
        contentContainerStyle={styles.progressContent}
      >
        <ProgressCard
          title={t('tasksCompleted')}
          progress={completedTasks}
          total={totalTasks}
          color={['#4ECDC4', '#44A08D']}
          icon="✅"
        />
        <ProgressCard
          title={t('budgetUsed')}
          progress={spentAmount}
          total={totalBudget}
          color={['#FF6B6B', '#EE5A52']}
          icon="💰"
        />
        <ProgressCard
          title="Vendors Booked"
          progress={budgetItems.filter(item => item.vendor).length}
          total={budgetItems.length}
          color={['#45B7D1', '#2196F3']}
          icon="🤝"
        />
      </ScrollView>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.quickActions}>
          <TouchableOpacity style={styles.actionCard} onPress={onNavigateToTasks}>
            <LinearGradient colors={['#4ECDC4', '#44A08D']} style={styles.actionGradient}>
              <Ionicons name="checkmark-circle" size={32} color="#fff" />
              <Text style={styles.actionTitle}>View Tasks</Text>
              <Text style={styles.actionSubtitle}>{totalTasks - completedTasks} pending</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionCard} onPress={onNavigateToBudget}>
            <LinearGradient colors={['#FF6B6B', '#EE5A52']} style={styles.actionGradient}>
              <Ionicons name="wallet" size={32} color="#fff" />
              <Text style={styles.actionTitle}>Manage Budget</Text>
              <Text style={styles.actionSubtitle}>{formatCurrency(totalBudget - spentAmount)} left</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>

      {/* Category Progress */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Progress by Category</Text>
        {Object.entries(categoryProgress).map(([category, progress]) => {
          const percentage = progress.total > 0 ? (progress.completed / progress.total) * 100 : 0;
          return (
            <View key={category} style={styles.categoryItem}>
              <View style={styles.categoryHeader}>
                <Text style={styles.categoryName}>{t(category as any)}</Text>
                <Text style={styles.categoryProgress}>
                  {progress.completed}/{progress.total}
                </Text>
              </View>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: `${percentage}%` }]} />
              </View>
            </View>
          );
        })}
      </View>

      {/* Upcoming Tasks */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{t('upcomingTasks')}</Text>
          <TouchableOpacity onPress={onNavigateToTasks}>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>
        
        {upcomingTasks.map((task) => (
          <View key={task.id} style={styles.taskPreview}>
            <View style={styles.taskIcon}>
              <Ionicons 
                name={task.priority === 'high' ? 'alert-circle' : 'time'} 
                size={20} 
                color={task.priority === 'high' ? '#FF6B6B' : '#4ECDC4'} 
              />
            </View>
            <View style={styles.taskContent}>
              <Text style={styles.taskTitle}>{task.title}</Text>
              <Text style={styles.taskDue}>
                Due: {new Date(task.dueDate).toLocaleDateString()}
              </Text>
            </View>
            <View style={[styles.priorityDot, { 
              backgroundColor: task.priority === 'high' ? '#FF6B6B' : 
                             task.priority === 'medium' ? '#4ECDC4' : '#45B7D1' 
            }]} />
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 20,
  },
  headerContent: {
    alignItems: 'center',
  },
  greeting: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: 4,
  },
  coupleNames: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 20,
  },
  countdownContainer: {
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderRadius: 20,
  },
  countdownNumber: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#fff',
  },
  countdownText: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 4,
  },
  progressSection: {
    marginTop: -20,
  },
  progressContent: {
    paddingHorizontal: 12,
  },
  section: {
    margin: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  seeAll: {
    fontSize: 14,
    color: '#4ECDC4',
    fontWeight: '600',
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionCard: {
    flex: 1,
    marginHorizontal: 4,
    borderRadius: 16,
    overflow: 'hidden',
  },
  actionGradient: {
    padding: 20,
    alignItems: 'center',
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 8,
  },
  actionSubtitle: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 4,
  },
  categoryItem: {
    marginBottom: 16,
  },
  categoryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  categoryName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2C3E50',
    textTransform: 'capitalize',
  },
  categoryProgress: {
    fontSize: 14,
    color: '#7F8C8D',
  },
  progressBar: {
    height: 6,
    backgroundColor: '#E0E0E0',
    borderRadius: 3,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#4ECDC4',
    borderRadius: 3,
  },
  taskPreview: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  taskIcon: {
    marginRight: 12,
  },
  taskContent: {
    flex: 1,
  },
  taskTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 4,
  },
  taskDue: {
    fontSize: 12,
    color: '#7F8C8D',
  },
  priorityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
});